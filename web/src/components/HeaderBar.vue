<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import UserInfoComponent from '@/components/UserInfoComponent.vue'

const route = useRoute()
const currentTime = ref('')

const navItems = [
  { label: '控制中心', path: '/workspace/control-center', matchPrefix: '/workspace/control-center' },
  { label: '任务看板', path: '/workspace/task-board', matchPrefix: '/workspace/task-board' },
  { label: '地图可视化', path: '/workspace/map-visualization', matchPrefix: '/workspace/map-visualization' },
  { label: '智能体交互', path: '/workspace/interaction/agent', matchPrefix: '/workspace/interaction' },
  { label: '算法算子库', path: '/workspace/operator-library', matchPrefix: '/workspace/operator-library' },
  { label: '资源中心', path: '/workspace/resource-center', matchPrefix: '/workspace/resource-center' },
  { label: '星地协同', path: '/workspace/space-ground', matchPrefix: '/workspace/space-ground' }
]

const updateTime = () => {
  currentTime.value = new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(new Date())
}

let timer = null

onMounted(() => {
  updateTime()
  timer = window.setInterval(updateTime, 1000)
})

onBeforeUnmount(() => {
  if (timer) {
    window.clearInterval(timer)
  }
})

const isActive = computed(() => (path) => route.path.startsWith(path))
</script>

<template>
  <header class="header-bar">
    <div class="header-side header-left">
      <RouterLink class="brand" to="/workspace/interaction/agent">灵鹊堪舆</RouterLink>
    </div>

    <div class="header-center">
      <nav class="nav">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ active: isActive(item.matchPrefix) }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>
    </div>

    <div class="header-side header-right">
      <div class="right-panel">
        <span class="time-text">{{ currentTime }}</span>
        <UserInfoComponent />
      </div>
    </div>
  </header>
</template>

<style lang="less" scoped>
.header-bar {
  display: grid;
  grid-template-columns: minmax(220px, 1fr) auto minmax(220px, 1fr);
  align-items: center;
  height: 76px;
  padding: 0 28px;
  background: linear-gradient(90deg, var(--main-1000) 0%, var(--main-900) 100%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.header-side {
  min-width: 0;
  display: flex;
  align-items: center;
}

.header-left {
  justify-content: flex-start;
}

.header-right {
  justify-content: flex-end;
}

.header-center {
  min-width: 0;
  display: flex;
  justify-content: center;
  overflow: hidden;
}

.brand {
  color: var(--gray-1000);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-decoration: none;
  white-space: nowrap;
}

.nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.nav::-webkit-scrollbar {
  display: none;
}

.nav-item {
  flex: 0 0 auto;
  padding: 10px 18px;
  border-radius: 999px;
  border: 1px solid transparent;
  color: var(--gray-700);
  text-decoration: none;
  font-size: 16px;
  line-height: 22px;
  transition:
    color 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease;

  &:hover {
    color: var(--gray-1000);
    background: rgba(255, 255, 255, 0.08);
  }

  &.active {
    color: var(--gray-1000);
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.14);
  }
}

.right-panel {
  display: flex;
  align-items: center;
  gap: 14px;
  justify-content: flex-end;
  min-width: 0;
}

.time-text {
  color: var(--gray-800);
  font-size: 16px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

@media (max-width: 1200px) {
  .header-bar {
    grid-template-columns: minmax(160px, 1fr) auto minmax(160px, 1fr);
    height: 70px;
    padding: 0 20px;
  }

  .brand {
    font-size: 22px;
  }

  .nav-item {
    padding: 8px 14px;
    font-size: 15px;
  }

  .time-text {
    display: none;
  }
}

@media (max-width: 900px) {
  .header-bar {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto;
    row-gap: 10px;
    height: auto;
    padding: 14px 16px;
  }

  .header-left,
  .header-right,
  .header-center {
    width: 100%;
  }

  .header-left,
  .header-right {
    justify-content: space-between;
  }

  .header-center {
    justify-content: flex-start;
  }

  .nav {
    justify-content: flex-start;
  }
}
</style>
