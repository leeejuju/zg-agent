<template>
  <section class="control-center-view">
    <div class="control-center-grid">
      <aside class="info-rail">
        <div class="rail-header">
          <p>任务动态</p>
          <span>当前进入处理队列的数据与指令</span>
        </div>
        <div class="ticker-shell">
          <div class="ticker-track ticker-track-left">
            <article v-for="(item, index) in leftTickerItems" :key="`${item.title}-${index}`" class="ticker-card">
              <div class="card-topline">
                <span class="card-tag" :style="{ '--tag-color': item.color }">
                  <component :is="item.icon" :size="14" />
                  {{ item.tag }}
                </span>
                <span class="card-time">{{ item.time }}</span>
              </div>
              <h2>{{ item.title }}</h2>
              <p>{{ item.summary }}</p>
            </article>
          </div>
        </div>
      </aside>

      <main class="globe-stage">
        <div ref="mapContainer" class="map-container"></div>

        <div v-if="mapLoadError" class="stage-overlay stage-map-notice">
          <strong>{{ mapLoadError }}</strong>
          <span>完成地图配置后可在此查看区域分布与节点状态。</span>
        </div>

        <div class="stage-overlay stage-title">
          <p class="overlay-label">运行视图</p>
          <h2>任务监控总览</h2>
          <p>集中展示当前任务流转、区域节点分布以及处理结果回传状态。</p>
        </div>

        <div class="stage-overlay stage-kpis">
          <div v-for="metric in summaryMetrics" :key="metric.label" class="kpi-card">
            <span>{{ metric.label }}</span>
            <strong>{{ metric.value }}</strong>
          </div>
        </div>

        <div class="stage-overlay stage-footer">
          <div class="footer-card">
            <span>当前阶段</span>
            <strong>数据接入 -> 模型处理 -> 结果汇总 -> 状态回传</strong>
          </div>
          <div class="footer-card">
            <span>状态更新</span>
            <strong>任务列表持续刷新，区域节点按固定节奏更新展示</strong>
          </div>
        </div>
      </main>

      <aside class="info-rail info-rail-right">
        <div class="rail-header">
          <p>处理结果</p>
          <span>当前已返回的识别、分析与汇总信息</span>
        </div>
        <div class="ticker-shell">
          <div class="ticker-track ticker-track-right">
            <article v-for="(item, index) in rightTickerItems" :key="`${item.title}-${index}`" class="ticker-card">
              <div class="card-topline">
                <span class="card-tag" :style="{ '--tag-color': item.color }">
                  <component :is="item.icon" :size="14" />
                  {{ item.tag }}
                </span>
                <span class="card-time">{{ item.time }}</span>
              </div>
              <h2>{{ item.title }}</h2>
              <p>{{ item.summary }}</p>
            </article>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  Activity,
  Cpu,
  Globe2,
  Layers3,
  Orbit,
  Radar,
  RadioTower,
  Satellite,
  ScanSearch,
  Shapes,
  ShieldAlert,
  Sparkles,
  Target,
  Workflow
} from 'lucide-vue-next'

const summaryMetrics = [
  { label: '活跃任务', value: '07' },
  { label: '处理消息', value: '14' },
  { label: '区域节点', value: '05' },
  { label: '平均耗时', value: '43 ms' }
]

const modelMessageSeeds = [
  {
    model: 'BIT',
    inputTitle: '接收东部岸线双时相遥感影像',
    inputSummary: '对比 2026-03-28 与 2026-03-31 的海岸带数据，已切入 BIT 变化检测流程。',
    outputTitle: '输出岸线新增堆场疑似区域',
    outputSummary: 'BIT 完成差异提取，发现 3 处高置信变化斑块，建议进入人工复核。',
    leftTag: '变化检测',
    rightTag: '检测结果',
    time: '14:05',
    color: '#4f8fdb',
    leftIcon: Radar,
    rightIcon: Workflow
  },
  {
    model: 'ChangeFormer',
    inputTitle: '云南矿区序列影像已发往 ChangeFormer',
    inputSummary: '当前任务聚焦露天开采范围变化，输入含多波段遥感图像与基线掩膜。',
    outputTitle: '矿区扩张边界已自动矢量化',
    outputSummary: 'ChangeFormer 将变化像素聚合为边界面，可直接用于管控图层叠加。',
    leftTag: '模型调度',
    rightTag: '图层生成',
    time: '14:08',
    color: '#13c2c2',
    leftIcon: RadioTower,
    rightIcon: Layers3
  },
  {
    model: 'ResNet50-vd',
    inputTitle: '新一批场景切片正在进行预分类',
    inputSummary: '港口、居住区、农田和工业园区切片已分发给 ResNet50-vd 进行粗粒度判别。',
    outputTitle: '场景分组队列已生成',
    outputSummary: 'ResNet50-vd 已将 240 张切片按 4 类场景完成归档，后续可按类型分批下发算子。',
    leftTag: '场景预分类',
    rightTag: '分组完成',
    time: '14:10',
    color: '#72aae8',
    leftIcon: Orbit,
    rightIcon: Globe2
  },
  {
    model: 'SwinIR',
    inputTitle: '低照度道路监控帧进入 SwinIR 增强',
    inputSummary: '当前对车辆密集路口的夜间图像执行清晰化，为后续检测提供更稳定输入。',
    outputTitle: '图像清晰度提升，已回流检测链路',
    outputSummary: 'SwinIR 完成超分辨率重建，车道纹理和车顶轮廓更清晰，继续交给 PP-YOLOv2 推理。',
    leftTag: '图像增强',
    rightTag: '增强输出',
    time: '14:13',
    color: '#9cc3f0',
    leftIcon: Sparkles,
    rightIcon: Cpu
  },
  {
    model: 'PP-YOLOv2',
    inputTitle: '重点库区高分影像正在检测车辆与箱体',
    inputSummary: '已对堆场画面启用 PP-YOLOv2，目标是快速统计车辆流量和集装箱堆叠情况。',
    outputTitle: '目标检出框和数量统计已可用',
    outputSummary: 'PP-YOLOv2 返回 48 个检测框，包含重卡车、集装箱与装卸设备，可直接生成监管摘要。',
    leftTag: '目标检测',
    rightTag: '统计返回',
    time: '14:16',
    color: '#52c41a',
    leftIcon: ScanSearch,
    rightIcon: Target
  },
  {
    model: 'FarSeg',
    inputTitle: '城区道路与建筑提取请求已提交 FarSeg',
    inputSummary: '多波段遥感图像正在执行像素级分割，用于后续更新底图专题图层。',
    outputTitle: '道路/建筑分割结果已写入专题图层',
    outputSummary: 'FarSeg 输出的掩膜已同步到控制中心，可用于叠加显示与面积测算。',
    leftTag: '像素分割',
    rightTag: '专题图层',
    time: '14:19',
    color: '#faad14',
    leftIcon: Shapes,
    rightIcon: Satellite
  },
  {
    model: 'FactSeg',
    inputTitle: '水体异常扩散区域进入 FactSeg 精细解译',
    inputSummary: '针对河道与湖库周边圈定区域，系统正在提取水体与非水体边界。',
    outputTitle: '水体变化边界已输出告警摘要',
    outputSummary: 'FactSeg 识别到下游水域外扩 12.6%，系统已生成异常区域描述并等待上报。',
    leftTag: '水体解译',
    rightTag: '告警摘要',
    time: '14:22',
    color: '#ff4d4f',
    leftIcon: Activity,
    rightIcon: ShieldAlert
  }
]

const leftRailItems = modelMessageSeeds.map((item) => ({
  title: `${item.model} ${item.inputTitle}`,
  summary: item.inputSummary,
  tag: item.leftTag,
  time: item.time,
  color: item.color,
  icon: item.leftIcon
}))

const rightRailItems = modelMessageSeeds.map((item) => ({
  title: `${item.model} ${item.outputTitle}`,
  summary: item.outputSummary,
  tag: item.rightTag,
  time: item.time,
  color: item.color,
  icon: item.rightIcon
}))

const leftTickerItems = computed(() => [...leftRailItems, ...leftRailItems])
const rightTickerItems = computed(() => [...rightRailItems, ...rightRailItems])

const globePoints = [
  { name: '西安主站', lon: 108.9398, lat: 34.3416, color: '#72aae8' },
  { name: '东部岸线', lon: 121.4737, lat: 31.2304, color: '#4f8fdb' },
  { name: '云南矿区', lon: 102.7123, lat: 25.0406, color: '#13c2c2' },
  { name: '港口库区', lon: 120.3826, lat: 36.0671, color: '#52c41a' },
  { name: '下游水域', lon: 114.3055, lat: 30.5928, color: '#ff4d4f' }
]

const globeLinks = [
  ['西安主站', '东部岸线'],
  ['西安主站', '云南矿区'],
  ['西安主站', '港口库区'],
  ['西安主站', '下游水域']
]

const mapContainer = ref(null)
const mapLoadError = ref('')
const amapEnabled = import.meta.env.VITE_ENABLE_AMAP === 'true'
const amapKey = import.meta.env.VITE_AMAP_KEY
const amapSecurityJsCode = import.meta.env.VITE_AMAP_SECURITY_JS_CODE

let mapInstance = null
let pulseTimer = null

const formatMapError = (message) => {
  if (!message) return '地图初始化失败'

  if (message.includes('VITE_ENABLE_AMAP')) {
    return '当前环境未启用高德地图，如需展示地图请配置 VITE_ENABLE_AMAP=true。'
  }

  if (message.includes('USERKEY_PLAT_NOMATCH')) {
    return `高德 Key 与当前来源不匹配，请在高德控制台把 ${window.location.origin} 加入 JS API 安全域名。`
  }

  if (message.includes('VITE_AMAP_KEY')) {
    return '缺少 VITE_AMAP_KEY，请在 web/.env 或本地启动环境中配置。'
  }

  if (message.includes('AMap SDK')) {
    return '高德地图 SDK 加载失败，请检查网络和 Key 配置。'
  }

  return message
}

const handleMapRuntimeError = (event) => {
  const message = event?.message || ''
  const filename = event?.filename || ''

  if (!message.includes('USERKEY_PLAT_NOMATCH') && !filename.includes('webapi.amap.com')) {
    return
  }

  mapLoadError.value = formatMapError(message || 'USERKEY_PLAT_NOMATCH')
}

const loadAmapSdk = () =>
  new Promise((resolve, reject) => {
    if (window.AMap) {
      resolve(window.AMap)
      return
    }

    if (!amapEnabled) {
      reject(new Error('缺少 VITE_ENABLE_AMAP'))
      return
    }

    if (!amapKey) {
      reject(new Error('缺少 VITE_AMAP_KEY'))
      return
    }

    if (amapSecurityJsCode) {
      window._AMapSecurityConfig = {
        securityJsCode: amapSecurityJsCode
      }
    }

    const existingScript = document.querySelector('script[data-amap-sdk="true"]')
    if (existingScript) {
      existingScript.addEventListener('load', () => resolve(window.AMap), { once: true })
      existingScript.addEventListener('error', () => reject(new Error('AMap SDK 加载失败')), {
        once: true
      })
      return
    }

    const script = document.createElement('script')
    script.src = `https://webapi.amap.com/maps?v=2.0&key=${amapKey}`
    script.async = true
    script.dataset.amapSdk = 'true'
    script.onload = () => resolve(window.AMap)
    script.onerror = () => reject(new Error('AMap SDK 加载失败'))
    document.head.appendChild(script)
  })

const createMarkerContent = (point) => `
  <div class="control-map-marker">
    <span class="control-map-marker__dot" style="--marker-color: ${point.color}"></span>
    <span class="control-map-marker__label">${point.name}</span>
  </div>
`

const startPulseAnimation = (circles) => {
  let frame = 0
  pulseTimer = window.setInterval(() => {
    frame += 1
    const wave = (Math.sin(frame / 6) + 1) / 2
    circles.forEach((circle, index) => {
      const baseRadius = 40000 + index * 3000
      circle.setOptions({
        radius: baseRadius + wave * 12000,
        fillOpacity: 0.08 + wave * 0.12,
        strokeOpacity: 0.24 + wave * 0.2
      })
    })
  }, 180)
}

const initializeMap = async () => {
  if (!mapContainer.value) return

  try {
    const AMap = await loadAmapSdk()
    mapLoadError.value = ''

    mapInstance = new AMap.Map(mapContainer.value, {
      zoom: 4.8,
      center: [108.9398, 34.3416],
      viewMode: '3D',
      mapStyle: 'amap://styles/satellite',
      pitch: 25,
      rotation: 8
    })

    const pointMap = new Map()

    globePoints.forEach((point) => {
      pointMap.set(point.name, point)

      new AMap.Marker({
        position: [point.lon, point.lat],
        anchor: 'center',
        offset: new AMap.Pixel(0, 0),
        content: createMarkerContent(point),
        map: mapInstance
      })
    })

    const circles = globePoints.map(
      (point) =>
        new AMap.Circle({
          center: [point.lon, point.lat],
          radius: 42000,
          strokeColor: point.color,
          strokeWeight: 1,
          strokeOpacity: 0.28,
          fillColor: point.color,
          fillOpacity: 0.12,
          map: mapInstance
        })
    )

    globeLinks.forEach(([fromName, toName]) => {
      const from = pointMap.get(fromName)
      const to = pointMap.get(toName)
      if (!from || !to) return

      new AMap.Polyline({
        path: [
          [from.lon, from.lat],
          [to.lon, to.lat]
        ],
        strokeColor: '#72aae8',
        strokeWeight: 2,
        strokeOpacity: 0.7,
        strokeStyle: 'dashed',
        map: mapInstance
      })
    })

    startPulseAnimation(circles)
  } catch (error) {
    mapLoadError.value = formatMapError(error instanceof Error ? error.message : '地图初始化失败')
  }
}

onMounted(() => {
  window.addEventListener('error', handleMapRuntimeError)
  initializeMap()
})

onBeforeUnmount(() => {
  window.removeEventListener('error', handleMapRuntimeError)

  if (pulseTimer) {
    window.clearInterval(pulseTimer)
    pulseTimer = null
  }

  if (mapInstance) {
    mapInstance.destroy()
    mapInstance = null
  }
})
</script>

<style lang="less" scoped>
.control-center-view {
  min-height: calc(100vh - 120px);
  padding: 20px;
  background:
    radial-gradient(circle at top left, rgba(79, 143, 219, 0.14), transparent 24%),
    radial-gradient(circle at top right, rgba(250, 173, 20, 0.1), transparent 22%),
    linear-gradient(180deg, #08111f 0%, #0c1627 100%);
}

.control-center-grid {
  display: grid;
  grid-template-columns: 320px minmax(0, 1fr) 320px;
  gap: 18px;
  min-height: calc(100vh - 160px);
}

.info-rail,
.globe-stage {
  border: 1px solid rgba(114, 170, 232, 0.18);
  background: rgba(7, 18, 34, 0.82);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(12px);
}

.info-rail {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.rail-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 18px 18px 14px;
  border-bottom: 1px solid rgba(114, 170, 232, 0.14);
}

.rail-header p,
.rail-header span,
.overlay-label,
.stage-title p,
.kpi-card span,
.footer-card span,
.card-time {
  color: rgba(220, 234, 255, 0.72);
}

.rail-header p,
.stage-title h2,
.ticker-card h2,
.kpi-card strong,
.footer-card strong {
  margin: 0;
  color: #eef5ff;
}

.rail-header p,
.overlay-label {
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.rail-header span {
  font-size: 12px;
}

.ticker-shell {
  position: relative;
  overflow: hidden;
  flex: 1;
  min-height: 0;
  padding: 16px 12px;
}

.ticker-shell::before,
.ticker-shell::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 24px;
  z-index: 1;
  pointer-events: none;
}

.ticker-shell::before {
  top: 0;
  background: linear-gradient(180deg, rgba(7, 18, 34, 0.96), rgba(7, 18, 34, 0));
}

.ticker-shell::after {
  bottom: 0;
  background: linear-gradient(0deg, rgba(7, 18, 34, 0.96), rgba(7, 18, 34, 0));
}

.ticker-track {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ticker-track-left {
  animation: ticker-scroll 24s linear infinite;
}

.ticker-track-right {
  animation: ticker-scroll 28s linear infinite;
}

.ticker-card {
  padding: 14px;
  border: 1px solid rgba(114, 170, 232, 0.12);
  background: linear-gradient(180deg, rgba(15, 32, 58, 0.94), rgba(11, 22, 38, 0.96));
}

.card-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
}

.card-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  font-size: 12px;
  color: #eef5ff;
  background: color-mix(in srgb, var(--tag-color) 18%, rgba(255, 255, 255, 0));
  border: 1px solid color-mix(in srgb, var(--tag-color) 55%, rgba(255, 255, 255, 0));
}

.card-time {
  font-size: 12px;
  white-space: nowrap;
}

.ticker-card h2 {
  font-size: 16px;
  line-height: 1.5;
}

.ticker-card p,
.stage-title p {
  margin: 8px 0 0;
  line-height: 1.7;
  color: rgba(220, 234, 255, 0.82);
}

.globe-stage {
  position: relative;
  overflow: hidden;
  min-height: 720px;
}

.map-container {
  position: absolute;
  inset: 0;
}

.stage-overlay {
  position: absolute;
  z-index: 2;
}

.stage-title {
  top: 18px;
  left: 18px;
  max-width: 420px;
  padding: 18px;
  background: rgba(7, 18, 34, 0.64);
  border: 1px solid rgba(114, 170, 232, 0.12);
}

.stage-title h2 {
  margin-top: 6px;
  font-size: 28px;
}

.stage-kpis {
  top: 18px;
  right: 18px;
  display: grid;
  grid-template-columns: repeat(2, minmax(120px, 1fr));
  gap: 12px;
  width: min(320px, calc(100% - 36px));
}

.kpi-card,
.footer-card,
.stage-map-notice {
  padding: 14px 16px;
  background: rgba(7, 18, 34, 0.68);
  border: 1px solid rgba(114, 170, 232, 0.12);
}

.kpi-card strong {
  display: block;
  margin-top: 8px;
  font-size: 24px;
}

.stage-footer {
  left: 18px;
  right: 18px;
  bottom: 18px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.footer-card strong {
  display: block;
  margin-top: 8px;
  line-height: 1.6;
}

.stage-map-notice {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.control-center-view :deep(.amap-copyright),
.control-center-view :deep(.amap-logo) {
  display: none !important;
}

.control-center-view :deep(.control-map-marker) {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  color: #eef5ff;
  background: rgba(7, 18, 34, 0.86);
  border: 1px solid rgba(114, 170, 232, 0.18);
  white-space: nowrap;
}

.control-center-view :deep(.control-map-marker__dot) {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: var(--marker-color);
  box-shadow: 0 0 12px var(--marker-color);
}

.control-center-view :deep(.control-map-marker__label) {
  font-size: 12px;
}

@keyframes ticker-scroll {
  from {
    transform: translateY(0);
  }

  to {
    transform: translateY(-50%);
  }
}

@media (max-width: 1200px) {
  .control-center-grid {
    grid-template-columns: 280px minmax(0, 1fr) 280px;
  }
}

@media (max-width: 960px) {
  .control-center-grid {
    grid-template-columns: 1fr;
  }

  .globe-stage {
    order: -1;
    min-height: 560px;
  }

  .info-rail {
    min-height: 320px;
  }

  .stage-kpis,
  .stage-footer {
    position: static;
    margin: 18px;
  }

  .stage-title {
    max-width: none;
    right: 18px;
  }

  .map-container {
    opacity: 0.7;
  }
}
</style>
