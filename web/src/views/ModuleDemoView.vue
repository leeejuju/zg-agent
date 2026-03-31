<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const pageTitle = computed(() => route.meta.pageTitle || '模块页面')
const pageDescription = computed(
  () => route.meta.pageDescription || '该页面为演示入口，用于承载后续模块能力。'
)
const pageCards = computed(
  () =>
    route.meta.demoCards || [
      { title: '概览', text: '这里将展示当前模块的核心状态与总览信息。' },
      { title: '能力区', text: '这里预留给后续功能组件、图表或交互入口。' },
      { title: '工作台', text: '这里预留给该模块的操作流和上下文区域。' }
    ]
)
</script>

<template>
  <section class="module-demo-view">
    <div class="hero">
      <p class="eyebrow">模块演示</p>
      <h1>{{ pageTitle }}</h1>
      <p class="description">{{ pageDescription }}</p>
    </div>

    <div class="card-grid">
      <article v-for="card in pageCards" :key="card.title" class="demo-card">
        <h2>{{ card.title }}</h2>
        <p>{{ card.text }}</p>
      </article>
    </div>
  </section>
</template>

<style lang="less" scoped>
.module-demo-view {
  min-height: 100%;
  padding: 28px;
  background:
    radial-gradient(circle at top right, rgba(79, 143, 219, 0.18), transparent 28%),
    linear-gradient(180deg, rgba(10, 35, 71, 0.96) 0%, rgba(6, 21, 44, 0.98) 100%);
}

.hero {
  padding: 28px 32px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.04);

  h1 {
    margin: 8px 0 14px;
    color: var(--gray-1000);
    font-size: 32px;
    line-height: 1.2;
  }
}

.eyebrow {
  margin: 0;
  color: var(--main-200);
  font-size: 13px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.description {
  max-width: 720px;
  margin: 0;
  color: var(--gray-700);
  font-size: 15px;
  line-height: 1.8;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
  margin-top: 22px;
}

.demo-card {
  min-height: 180px;
  padding: 22px;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.05);

  h2 {
    margin: 0 0 12px;
    color: var(--gray-1000);
    font-size: 18px;
  }

  p {
    margin: 0;
    color: var(--gray-700);
    font-size: 14px;
    line-height: 1.7;
  }
}

@media (max-width: 768px) {
  .module-demo-view {
    padding: 16px;
  }

  .hero {
    padding: 22px 20px;

    h1 {
      font-size: 26px;
    }
  }
}
</style>
