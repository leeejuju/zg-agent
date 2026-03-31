<template>
  <section class="operator-library-view">
    <!-- <div class="page-header">
      <div>
        <p class="eyebrow">Operator Library</p>
        <h1>{{ ui.title }}</h1>
        <p class="description">{{ ui.description }}</p>
      </div>
      <div class="header-metrics">
        <article class="metric-card">
          <span>{{ ui.categoryMetric }}</span>
          <strong>{{ categorySummaries.length }}</strong>
        </article>
        <article class="metric-card">
          <span>{{ ui.currentMetric }}</span>
          <strong>{{ filteredAlgorithms.length }}</strong>
        </article>
      </div>
    </div> -->

    <div class="library-layout">
      <aside class="category-panel">
        <div class="panel-title">
          <h2>{{ ui.categoryTitle }}</h2>
          <span>{{ ui.categoryHint }}</span>
        </div>
        <button v-for="category in categorySummaries" :key="category.name" type="button" class="category-item"
          :class="{ active: category.name === activeCategory }" @click="handleCategoryChange(category.name)">
          <span class="category-name">{{ category.name }}</span>
          <span class="category-count">({{ category.count }})</span>
        </button>
      </aside>

      <main class="card-panel">
        <div class="panel-title">
          <div>
            <h2>{{ activeCategory }}</h2>
          </div>
          <div class="panel-summary">{{ filteredAlgorithms.length }} {{ ui.algorithmUnit }}</div>
        </div>

        <div class="card-grid">
          <article v-for="algorithm in filteredAlgorithms" :key="algorithm.id" class="algorithm-card"
            @click="openDetail(algorithm)">
            <div class="card-topline">
              <div class="brand-badge">
                <img :src="paddleLogo" alt="飞桨" class="brand-logo" />
                <span>{{ algorithm.brand }}</span>
              </div>
              <span class="version-badge">{{ algorithm.version }}</span>
              <span class="status-badge" :class="algorithm.statusClass">{{ algorithm.status }}</span>
            </div>
            <h3>{{ algorithm.name }}</h3>
            <p class="summary">{{ algorithm.summary }}</p>
            <div class="tag-row">
              <span v-for="tag in algorithm.tags" :key="tag" class="tag-chip">{{ tag }}</span>
            </div>
            <div class="param-preview">
              <div v-for="param in algorithm.params.slice(0, 3)" :key="param.name" class="param-item">
                <span>{{ param.name }}</span>
                <strong>{{ param.default }}</strong>
              </div>
            </div>
          </article>
        </div>
      </main>
    </div>

    <a-modal v-model:open="detailOpen" :footer="null" :width="620" @cancel="closeDetail"
      class="operator-detail-modal">
      <template #title>
        <div v-if="selectedAlgorithm" class="drawer-title">
          <div class="drawer-brand">
            <img :src="paddleLogo" alt="飞桨" class="brand-logo" />
            <span>{{ selectedAlgorithm.brand }}</span>
          </div>
          <strong>{{ selectedAlgorithm.name }}</strong>
        </div>
      </template>

      <div v-if="selectedAlgorithm" class="detail-body">
        <section class="detail-section">
          <div class="detail-meta">
            <span class="version-badge">{{ selectedAlgorithm.version }}</span>
            <span class="status-badge" :class="selectedAlgorithm.statusClass">
              {{ selectedAlgorithm.status }}
            </span>
          </div>
          <p class="detail-description">{{ selectedAlgorithm.description }}</p>
        </section>

        <section class="detail-section">
          <h3>{{ ui.caseTitle }}</h3>
          <div class="case-list">
            <article v-for="item in selectedAlgorithm.cases" :key="item.title" class="case-card">
              <strong>{{ item.title }}</strong>
              <p>{{ item.description }}</p>
            </article>
          </div>
        </section>

        <section class="detail-section">
          <h3>{{ ui.paramTitle }}</h3>
          <div class="parameter-list">
            <article v-for="param in selectedAlgorithm.params" :key="param.name" class="parameter-card">
              <div class="parameter-head">
                <strong>{{ param.name }}</strong>
                <span>{{ param.type }}</span>
              </div>
              <div class="parameter-default">{{ ui.defaultValue }}{{ param.default }}</div>
              <p>{{ param.description }}</p>
            </article>
          </div>
        </section>

        <section class="detail-section">
          <h3>{{ ui.codeTitle }}</h3>
          <div class="code-example-card">
            <div class="code-example-header">
              <span class="code-lang">Python</span>
              <span class="code-hint">PaddleRS</span>
            </div>
            <pre><code>{{ selectedAlgorithm.codeExample }}</code></pre>
          </div>
        </section>
      </div>
    </a-modal>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'

const paddleLogo = '/paddle.png'

const zh = {
  title: '\u7b97\u6cd5\u7b97\u5b50\u5e93',
  description:
    '\u6309\u4efb\u52a1\u7c7b\u522b\u6d4f\u89c8 PaddleRS \u5df2\u652f\u6301\u7684\u6a21\u578b\uff0c\u70b9\u51fb\u5361\u7247\u67e5\u770b\u6a21\u578b\u529f\u80fd\u3001\u9065\u611f\u9002\u7528\u65b9\u5411\u548c\u57fa\u672c\u5c5e\u6027\u3002',
  categoryMetric: '\u7b97\u6cd5\u5206\u7c7b',
  currentMetric: '\u5f53\u524d\u7b97\u6cd5',
  categoryTitle: '\u7b97\u6cd5\u7c7b\u522b',
  cardHint: '\u70b9\u51fb\u5361\u7247\u67e5\u770b\u6a21\u578b\u80fd\u529b\u4e0e\u5c5e\u6027',
  algorithmUnit: '\u4e2a\u7b97\u6cd5',
  caseTitle: '\u9002\u7528\u573a\u666f',
  paramTitle: '\u6a21\u578b\u5c5e\u6027',
  codeTitle: '\u4f7f\u7528\u6837\u4f8b',
  defaultValue: '\u5c5e\u6027\u503c\uff1a',
  changeDetection: '\u53d8\u5316\u68c0\u6d4b',
  sceneClassification: '\u573a\u666f\u5206\u7c7b',
  imageRestoration: '\u56fe\u50cf\u590d\u539f',
  objectDetection: '\u76ee\u6807\u68c0\u6d4b',
  imageSegmentation: '\u56fe\u50cf\u5206\u5272',
  released: '\u5df2\u53d1\u5e03',
  sourceLabel: 'PaddleRS \u6a21\u578b\u5e93',
  remoteModel: '\u9065\u611f\u4e13\u7528',
  genericModel: '\u901a\u7528 CV \u6a21\u578b',
  multiBandYes: '\u652f\u6301',
  multiBandNo: '\u4e0d\u652f\u6301'
}

const ui = zh

const taskMeta = {
  [zh.changeDetection]: {
    summary: '\u7528\u4e8e\u591a\u65f6\u76f8\u9065\u611f\u5f71\u50cf\u5bf9\u6bd4\uff0c\u8bc6\u522b\u5730\u7269\u3001\u5efa\u7b51\u3001\u9053\u8def\u6216\u690d\u88ab\u7684\u53d8\u5316\u3002',
    description:
      '\u53d8\u5316\u68c0\u6d4b\u6a21\u578b\u9002\u5408\u56fd\u571f\u53d8\u66f4\u76d1\u6d4b\uff0c\u707e\u540e\u8bc4\u4f30\uff0c\u5de5\u7a0b\u65bd\u5de5\u5bf9\u6bd4\u4e0e\u65f6\u5e8f\u9065\u611f\u5206\u6790\u7b49\u573a\u666f\u3002',
    tags: ['\u53d8\u5316\u68c0\u6d4b', '\u65f6\u5e8f\u9065\u611f', '\u4e8c\u671f\u5f71\u50cf'],
    cases: [
      { title: '\u56fd\u571f\u53d8\u66f4\u76d1\u6d4b', description: '\u5bf9\u6bd4\u4e0d\u540c\u65f6\u76f8\u5f71\u50cf\uff0c\u5feb\u901f\u5b9a\u4f4d\u65b0\u589e\u6216\u6d88\u5931\u533a\u57df\u3002' },
      { title: '\u707e\u540e\u5bf9\u6bd4\u8bc4\u4f30', description: '\u901a\u8fc7\u707e\u524d\u707e\u540e\u5f71\u50cf\u5dee\u5f02\uff0c\u5206\u6790\u53d7\u635f\u8303\u56f4\u4e0e\u5904\u7f6e\u91cd\u70b9\u3002' }
    ]
  },
  [zh.sceneClassification]: {
    summary: '\u7528\u4e8e\u5bf9\u9065\u611f\u56fe\u5757\u6216\u5f71\u50cf\u5207\u7247\u8fdb\u884c\u573a\u666f\u7ea7\u522b\u7c7b\uff0c\u5224\u65ad\u5176\u4e3b\u8981\u5730\u7269\u7c7b\u578b\u3002',
    description:
      '\u573a\u666f\u5206\u7c7b\u6a21\u578b\u9002\u5408\u533a\u57df\u5feb\u901f\u666e\u67e5\uff0c\u5f71\u50cf\u7c97\u7c92\u5ea6\u7406\u89e3\u4e0e\u540e\u7eed\u68c0\u7d22\u5206\u7ec4\u3002',
    tags: ['\u573a\u666f\u5206\u7c7b', '\u56fe\u5757\u8bc6\u522b', '\u9065\u611f\u5f71\u50cf'],
    cases: [
      { title: '\u573a\u666f\u5feb\u901f\u666e\u67e5', description: '\u5bf9\u5927\u8303\u56f4\u5f71\u50cf\u5206\u5757\u8fdb\u884c\u6279\u91cf\u573a\u666f\u6807\u6ce8\u3002' },
      { title: '\u6570\u636e\u9884\u5206\u7ec4', description: '\u5148\u6309\u573a\u666f\u7c7b\u578b\u5206\u5c42\uff0c\u518d\u8fdb\u5165\u68c0\u6d4b\u6216\u5206\u5272\u7b49\u4e0b\u6e38\u73af\u8282\u3002' }
    ]
  },
  [zh.imageRestoration]: {
    summary: '\u7528\u4e8e\u9065\u611f\u5f71\u50cf\u589e\u5f3a\u3001\u8d85\u5206\u8fa8\u7387\u91cd\u5efa\u548c\u56fe\u50cf\u8d28\u91cf\u4fee\u590d\u3002',
    description:
      '\u56fe\u50cf\u590d\u539f\u6a21\u578b\u9002\u5408\u4f4e\u8d28\u91cf\u5f71\u50cf\u6e05\u6670\u5316\uff0c\u4e3a\u540e\u7eed\u76ee\u6807\u68c0\u6d4b\u3001\u573a\u666f\u5206\u7c7b\u6216\u5206\u5272\u63d0\u4f9b\u66f4\u597d\u7684\u8f93\u5165\u3002',
    tags: ['\u56fe\u50cf\u590d\u539f', '\u8d85\u5206\u8fa8\u7387', '\u5f71\u50cf\u589e\u5f3a'],
    cases: [
      { title: '\u4f4e\u6e05\u5f71\u50cf\u589e\u5f3a', description: '\u63d0\u5347\u4f4e\u5206\u8fa8\u7387\u6216\u5bf9\u6bd4\u5ea6\u4e0d\u4f73\u5f71\u50cf\u7684\u53ef\u89e3\u6790\u6027\u3002' },
      { title: '\u9884\u5904\u7406\u63d0\u8d28', description: '\u5728\u4e0b\u6e38\u5efa\u6a21\u524d\u5148\u8fdb\u884c\u4fee\u590d\uff0c\u6539\u5584\u8bc6\u522b\u6548\u679c\u3002' }
    ]
  },
  [zh.objectDetection]: {
    summary: '\u7528\u4e8e\u5728\u5f71\u50cf\u4e2d\u5b9a\u4f4d\u548c\u8bc6\u522b\u76ee\u6807\uff0c\u8f93\u51fa\u6846\u9009\u7ed3\u679c\u4e0e\u7c7b\u522b\u4fe1\u606f\u3002',
    description:
      '\u76ee\u6807\u68c0\u6d4b\u6a21\u578b\u9002\u5408\u8239\u8236\u3001\u8f66\u8f86\u3001\u5de5\u7a0b\u8bbe\u65bd\u7b49\u5bf9\u8c61\u7684\u6279\u91cf\u53d1\u73b0\u3001\u7edf\u8ba1\u4e0e\u76d1\u7ba1\u3002',
    tags: ['\u76ee\u6807\u68c0\u6d4b', '\u76ee\u6807\u5b9a\u4f4d', '\u9065\u611f\u89e3\u8bd1'],
    cases: [
      { title: '\u76ee\u6807\u666e\u67e5\u7edf\u8ba1', description: '\u5bf9\u8239\u8236\u3001\u8f66\u8f86\u6216\u8bbe\u65bd\u8fdb\u884c\u6279\u91cf\u68c0\u51fa\u4e0e\u6570\u91cf\u7edf\u8ba1\u3002' },
      { title: '\u91cd\u70b9\u533a\u57df\u76d1\u7ba1', description: '\u5728\u6e2f\u53e3\u3001\u77ff\u533a\u3001\u56ed\u533a\u7b49\u573a\u666f\u4e2d\u8ddf\u8e2a\u91cd\u70b9\u76ee\u6807\u3002' }
    ]
  },
  [zh.imageSegmentation]: {
    summary: '\u7528\u4e8e\u50cf\u7d20\u7ea7\u5730\u7269\u89e3\u8bd1\uff0c\u751f\u6210\u5efa\u7b51\u3001\u9053\u8def\u3001\u6c34\u4f53\u7b49\u7cbe\u7ec6\u5206\u5272\u7ed3\u679c\u3002',
    description:
      '\u56fe\u50cf\u5206\u5272\u6a21\u578b\u9002\u5408\u5730\u7269\u63d0\u53d6\uff0c\u4e13\u9898\u5236\u56fe\u548c\u7ec6\u7c92\u5ea6\u9065\u611f\u89e3\u8bd1\uff0c\u5176\u4e2d\u90e8\u5206\u6a21\u578b\u4e3a\u9065\u611f\u4e13\u7528\u7ed3\u6784\u3002',
    tags: ['\u56fe\u50cf\u5206\u5272', '\u5730\u7269\u63d0\u53d6', '\u50cf\u7d20\u7ea7\u89e3\u8bd1'],
    cases: [
      { title: '\u5730\u7269\u7cbe\u7ec6\u63d0\u53d6', description: '\u63d0\u53d6\u5efa\u7b51\u3001\u9053\u8def\u3001\u6c34\u4f53\u3001\u690d\u88ab\u7b49\u533a\u57df\uff0c\u751f\u6210\u7cbe\u7ec6\u6805\u683c\u6210\u679c\u3002' },
      { title: '\u4e13\u9898\u56fe\u5c42\u5236\u4f5c', description: '\u4e3a\u9065\u611f\u76d1\u6d4b\u4e0e\u4e13\u9898\u5206\u6790\u751f\u6210\u53ef\u76f4\u63a5\u4f7f\u7528\u7684\u5206\u5272\u56fe\u5c42\u3002' }
    ]
  }
}

const paddlersModels = [
  { task: zh.changeDetection, name: 'BIT', multiBand: true, remote: true },
  { task: zh.changeDetection, name: 'CDNet', multiBand: true, remote: true },
  { task: zh.changeDetection, name: 'ChangeFormer', multiBand: true, remote: true },
  { task: zh.changeDetection, name: 'ChangeStar', multiBand: false, remote: true },
  { task: zh.changeDetection, name: 'DSAMNet', multiBand: true, remote: true },
  { task: zh.changeDetection, name: 'DSIFN', multiBand: false, remote: true },
  { task: zh.changeDetection, name: 'FC-EF', multiBand: true, remote: true },
  { task: zh.changeDetection, name: 'FC-Siam-conc', multiBand: true, remote: true },
  { task: zh.changeDetection, name: 'FC-Siam-diff', multiBand: true, remote: true },
  { task: zh.changeDetection, name: 'FCCDN', multiBand: true, remote: true },
  { task: zh.changeDetection, name: 'P2V-CD', multiBand: true, remote: true },
  { task: zh.changeDetection, name: 'SNUNet', multiBand: true, remote: true },
  { task: zh.changeDetection, name: 'STANet', multiBand: true, remote: true },
  { task: zh.sceneClassification, name: 'CondenseNet V2', multiBand: true, remote: false },
  { task: zh.sceneClassification, name: 'HRNet', multiBand: false, remote: false },
  { task: zh.sceneClassification, name: 'MobileNetV3', multiBand: false, remote: false },
  { task: zh.sceneClassification, name: 'ResNet50-vd', multiBand: false, remote: false },
  { task: zh.imageRestoration, name: 'DRN', multiBand: false, remote: false },
  { task: zh.imageRestoration, name: 'ESRGAN', multiBand: true, remote: false },
  { task: zh.imageRestoration, name: 'LESRCNN', multiBand: false, remote: false },
  { task: zh.imageRestoration, name: 'NAFNet', multiBand: true, remote: false },
  { task: zh.imageRestoration, name: 'SwinIR', multiBand: true, remote: false },
  { task: zh.objectDetection, name: 'Faster R-CNN', multiBand: false, remote: false },
  { task: zh.objectDetection, name: 'FCOSR', multiBand: false, remote: false },
  { task: zh.objectDetection, name: 'PP-YOLO', multiBand: false, remote: false },
  { task: zh.objectDetection, name: 'PP-YOLO Tiny', multiBand: false, remote: false },
  { task: zh.objectDetection, name: 'PP-YOLOv2', multiBand: false, remote: false },
  { task: zh.objectDetection, name: 'YOLOv3', multiBand: false, remote: false },
  { task: zh.imageSegmentation, name: 'BiSeNet V2', multiBand: true, remote: false },
  { task: zh.imageSegmentation, name: 'DeepLab V3+', multiBand: true, remote: false },
  { task: zh.imageSegmentation, name: 'FactSeg', multiBand: true, remote: true },
  { task: zh.imageSegmentation, name: 'FarSeg', multiBand: true, remote: true },
  { task: zh.imageSegmentation, name: 'Fast-SCNN', multiBand: true, remote: false },
  { task: zh.imageSegmentation, name: 'HRNet', multiBand: true, remote: false },
  { task: zh.imageSegmentation, name: 'UNet', multiBand: true, remote: false }
]

const buildDescription = (model) => {
  const taskInfo = taskMeta[model.task]
  const multiBandText = model.multiBand ? '\u652f\u6301\u591a\u6ce2\u6bb5\u9065\u611f\u5f71\u50cf\u8f93\u5165' : '\u4e3b\u8981\u9762\u5411\u5e38\u89c1\u5f71\u50cf\u8f93\u5165'
  const modelTypeText = model.remote
    ? '\u5c5e\u4e8e PaddleRS \u9065\u611f\u7279\u8272\u6a21\u578b'
    : '\u5c5e\u4e8e PaddleRS \u96c6\u6210\u7684 Paddle-CV \u57fa\u7840\u6a21\u578b'
  return `${model.name} \u7528\u4e8e${model.task}\uff0c${multiBandText}\uff0c${modelTypeText}\u3002${taskInfo.description}`
}

const buildParams = (model) => [
  {
    name: '\u4efb\u52a1\u7c7b\u578b',
    type: 'string',
    default: model.task,
    description: '\u6a21\u578b\u5728 PaddleRS \u4e2d\u6240\u5f52\u5c5e\u7684\u4e3b\u8981\u4efb\u52a1\u65b9\u5411\u3002'
  },
  {
    name: '\u591a\u6ce2\u6bb5\u652f\u6301',
    type: 'boolean',
    default: model.multiBand ? zh.multiBandYes : zh.multiBandNo,
    description: '\u662f\u5426\u652f\u6301\u591a\u5149\u8c31\u6216\u591a\u6ce2\u6bb5\u9065\u611f\u5f71\u50cf\u8f93\u5165\u3002'
  },
  {
    name: '\u6a21\u578b\u6765\u6e90',
    type: 'string',
    default: model.remote ? zh.remoteModel : zh.genericModel,
    description: '\u7528\u4e8e\u533a\u5206\u9065\u611f\u4e13\u7528\u6a21\u578b\u4e0e Paddle-CV \u7cfb\u5217\u96c6\u6210\u6a21\u578b\u3002'
  },
  {
    name: '\u6240\u5c5e\u5e73\u53f0',
    type: 'string',
    default: zh.sourceLabel,
    description: '\u8be5\u6a21\u578b\u5df2\u5728 PaddleRS \u6a21\u578b\u5e93\u4e2d\u88ab\u652f\u6301\u3002'
  }
]

const buildCodeExample = (model) => {
  const modelName = model.name

  if (model.task === zh.changeDetection) {
    return `from paddlers.tasks import load_model

model = load_model("output/${modelName}")
result = model.predict(
    img_file=["./data/time1.tif", "./data/time2.tif"]
)
print(result)`
  }

  if (model.task === zh.sceneClassification) {
    return `from paddlers.tasks import load_model

model = load_model("output/${modelName}")
result = model.predict(img_file="./data/scene.tif")
print(result)`
  }

  if (model.task === zh.imageRestoration) {
    return `from paddlers.tasks import load_model

model = load_model("output/${modelName}")
result = model.predict(img_file="./data/low_quality.tif")
print(result)`
  }

  if (model.task === zh.objectDetection) {
    return `from paddlers.tasks import load_model

model = load_model("output/${modelName}")
result = model.predict(img_file="./data/detection.jpg")
print(result)`
  }

  return `from paddlers.tasks import load_model

model = load_model("output/${modelName}")
result = model.predict(img_file="./data/segmentation.tif")
print(result)`
}

const algorithmLibrary = paddlersModels.map((model, index) => {
  const taskInfo = taskMeta[model.task]
  return {
    id: `paddlers-model-${index + 1}`,
    category: model.task,
    name: model.name,
    brand: '飞桨 PaddleRS',
    version: 'v1.0.0',
    status: zh.released,
    statusClass: 'published',
    summary: `${taskInfo.summary}${model.multiBand ? '\u652f\u6301\u591a\u6ce2\u6bb5\u3002' : '\u4e0d\u652f\u6301\u591a\u6ce2\u6bb5\u3002'}`,
    description: buildDescription(model),
    tags: [
      model.task,
      model.multiBand ? '\u591a\u6ce2\u6bb5' : '\u5355/\u4e09\u901a\u9053',
      model.remote ? zh.remoteModel : zh.genericModel
    ],
    params: buildParams(model),
    cases: taskInfo.cases,
    codeExample: buildCodeExample(model)
  }
})

const categorySummaries = computed(() =>
  [...new Set(algorithmLibrary.map((item) => item.category))].map((name) => ({
    name,
    count: algorithmLibrary.filter((item) => item.category === name).length
  }))
)

const activeCategory = ref(categorySummaries.value[0]?.name ?? '')
const selectedAlgorithm = ref(null)
const detailOpen = ref(false)

const filteredAlgorithms = computed(() =>
  algorithmLibrary.filter((item) => item.category === activeCategory.value)
)

const handleCategoryChange = (categoryName) => {
  activeCategory.value = categoryName
  selectedAlgorithm.value = null
  detailOpen.value = false
}

const openDetail = (algorithm) => {
  selectedAlgorithm.value = algorithm
  detailOpen.value = true
}

const closeDetail = () => {
  detailOpen.value = false
}
</script>

<style lang="less" scoped>
.operator-library-view {
  height: 100%;
  min-height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 20px;
  color: var(--gray-1000);
  background:
    radial-gradient(circle at top left, rgba(79, 143, 219, 0.14), transparent 28%),
    linear-gradient(180deg, rgba(10, 35, 71, 0.96) 0%, rgba(6, 21, 44, 0.98) 100%);
}

.page-header,
.category-panel,
.card-panel {
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(7, 22, 43, 0.74);
  backdrop-filter: blur(10px);
}

.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
  padding: 22px 24px;
  border-radius: 22px;
}

.eyebrow {
  margin: 0 0 8px;
  color: var(--main-200);
  font-size: 12px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.page-header h1 {
  margin: 0 0 10px;
  font-size: 30px;
  line-height: 1.2;
}

.description {
  max-width: 720px;
  margin: 0;
  color: var(--gray-700);
  font-size: 14px;
  line-height: 1.7;
}

.header-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(120px, 1fr));
  gap: 12px;
  min-width: 280px;
}

.metric-card {
  padding: 16px 18px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.05);
}

.metric-card span {
  display: block;
  color: var(--gray-600);
  font-size: 12px;
  margin-bottom: 8px;
}

.metric-card strong {
  font-size: 28px;
  line-height: 1;
}

.library-layout {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 18px;
  margin-top: 18px;
  min-height: 100%;
  align-content: start;
}

.category-panel,
.card-panel {
  border-radius: 22px;
}

.category-panel {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px 14px;
}

.panel-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}

.panel-title h2 {
  margin: 0 0 4px;
  font-size: 18px;
}

.panel-title span {
  color: var(--gray-600);
  font-size: 12px;
}

.category-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 14px 16px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.03);
  color: var(--gray-700);
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease;
}

.category-item:hover,
.category-item.active {
  border-color: rgba(114, 170, 232, 0.3);
  background: rgba(79, 143, 219, 0.14);
  color: var(--gray-1000);
}

.category-name {
  font-size: 15px;
  font-weight: 600;
}

.category-count {
  color: var(--gray-500);
  font-size: 13px;
}

.card-panel {
  padding: 18px;
}

.panel-summary {
  display: inline-flex;
  align-items: center;
  height: 34px;
  padding: 0 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.05);
  color: var(--gray-700);
  font-size: 13px;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.algorithm-card {
  padding: 18px;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 18px;
  background: linear-gradient(180deg, rgba(19, 51, 88, 0.62) 0%, rgba(9, 24, 43, 0.9) 100%);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.algorithm-card:hover {
  border-color: rgba(114, 170, 232, 0.32);
  background: linear-gradient(180deg, rgba(24, 63, 107, 0.78) 0%, rgba(9, 24, 43, 0.96) 100%);
}

.algorithm-card h3 {
  margin: 14px 0 10px;
  font-size: 18px;
  line-height: 1.45;
}

.card-topline,
.detail-meta,
.parameter-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.card-topline,
.detail-meta {
  justify-content: flex-start;
  flex-wrap: wrap;
}

.version-badge,
.status-badge,
.tag-chip {
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
}

.brand-badge,
.drawer-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--gray-700);
  font-size: 12px;
  font-weight: 600;
}

.brand-badge {
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
}

.brand-logo {
  width: 18px;
  height: 18px;
  object-fit: contain;
  flex-shrink: 0;
}

.version-badge {
  padding: 6px 10px;
  background: rgba(255, 255, 255, 0.07);
  color: var(--gray-700);
  font-size: 12px;
}

.status-badge {
  padding: 6px 10px;
  font-size: 12px;
}

.status-badge.published {
  background: rgba(82, 196, 26, 0.14);
  color: #9bdc7a;
}

.status-badge.testing {
  background: rgba(250, 173, 20, 0.14);
  color: #ffd267;
}

.summary,
.detail-description,
.case-card p,
.parameter-card p {
  margin: 0;
  color: var(--gray-700);
  font-size: 14px;
  line-height: 1.7;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.tag-chip {
  padding: 6px 10px;
  background: rgba(79, 143, 219, 0.14);
  color: var(--gray-700);
  font-size: 12px;
}

.param-preview {
  display: grid;
  gap: 8px;
  margin-top: 16px;
}

.param-item,
.parameter-default {
  color: var(--gray-600);
  font-size: 12px;
}

.param-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.param-item strong {
  color: var(--gray-1000);
  font-size: 12px;
}

.drawer-title {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.drawer-title span {
  color: var(--gray-600);
  font-size: 12px;
}

.drawer-title strong {
  color: var(--gray-1000);
  font-size: 18px;
  line-height: 1.4;
}

.detail-body {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.detail-section {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.detail-section h3 {
  margin: 0;
  font-size: 15px;
}

.case-list,
.parameter-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.case-list,
.parameter-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.code-example-card,
.case-card,
.parameter-card {
  padding: 12px 14px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.03);
}

.case-card strong,
.parameter-card strong {
  color: var(--gray-1000);
  font-size: 13px;
}

.parameter-head span {
  color: var(--gray-500);
  font-size: 12px;
}

.code-example-card {
  overflow-x: auto;
  padding: 0;
  border-color: rgba(114, 170, 232, 0.18);
  background: #0b1526;
}

.code-example-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
}

.code-lang,
.code-hint {
  font-size: 12px;
  line-height: 1;
}

.code-lang {
  color: #dbe8ff;
  font-weight: 600;
}

.code-hint {
  color: #89a6d8;
}

.code-example-card pre {
  margin: 0;
  padding: 12px 14px 14px;
  color: #e7f0ff;
  font-size: 12px;
  line-height: 1.6;
  font-family: Consolas, 'Courier New', monospace;
  white-space: pre;
}

.operator-library-view :deep(.ant-modal-content),
.operator-library-view :deep(.ant-modal-header) {
  background: var(--gray-10);
}

.operator-library-view :deep(.ant-modal-content) {
  max-height: 500px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.operator-library-view :deep(.ant-modal-body) {
  max-height: 380px;
  overflow-y: auto;
  padding-right: 4px;
  flex: 1 1 auto;
}

.operator-library-view :deep(.ant-modal) {
  top: 96px;
  padding-bottom: 24px;
}

.operator-library-view :deep(.ant-modal-title),
.operator-library-view :deep(.ant-modal-close) {
  color: var(--gray-1000);
}

@media (max-width: 1024px) {
  .page-header {
    flex-direction: column;
  }

  .header-metrics {
    width: 100%;
    min-width: 0;
  }

  .library-layout {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .category-panel {
    overflow-x: auto;
    flex-direction: row;
    align-items: stretch;
    padding: 14px;
  }

  .category-panel .panel-title {
    min-width: 180px;
    margin-bottom: 0;
  }

  .category-item {
    min-width: 180px;
  }
}

@media (max-width: 768px) {
  .operator-library-view {
    padding: 14px;
  }

  .page-header {
    padding: 18px;
  }

  .page-header h1 {
    font-size: 24px;
  }

  .header-metrics {
    grid-template-columns: 1fr 1fr;
  }

  .card-panel,
  .category-panel {
    border-radius: 18px;
  }

  .card-grid {
    grid-template-columns: 1fr;
  }

  .case-list,
  .parameter-list {
    grid-template-columns: 1fr;
  }

  .operator-library-view :deep(.ant-modal) {
    max-width: calc(100vw - 24px);
  }
}
</style>
