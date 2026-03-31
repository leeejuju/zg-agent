<script setup>
import { onMounted, provide, ref } from 'vue'

import HeaderBar from '@/components/HeaderBar.vue'
import DebugComponent from '@/components/DebugComponent.vue'
import SettingsModal from '@/components/SettingsModal.vue'
import TaskCenterDrawer from '@/components/TaskCenterDrawer.vue'
import { useConfigStore } from '@/stores/config'
import { useDatabaseStore } from '@/stores/database'
import { useInfoStore } from '@/stores/info'
import { useTaskerStore } from '@/stores/tasker'

const configStore = useConfigStore()
const databaseStore = useDatabaseStore()
const infoStore = useInfoStore()
const taskerStore = useTaskerStore()

const showDebugModal = ref(false)
const showSettingsModal = ref(false)

const openSettingsModal = () => {
  showSettingsModal.value = true
}

const handleDebugModalClose = () => {
  showDebugModal.value = false
}

onMounted(async () => {
  await infoStore.loadInfoConfig()
  await Promise.allSettled([
    configStore.refreshConfig(),
    databaseStore.loadDatabases(),
    taskerStore.loadTasks()
  ])
})

provide('settingsModal', {
  openSettingsModal
})
</script>

<template>
  <div class="app-layout">
    <HeaderBar />

    <main class="workspace-content">
      <router-view v-slot="{ Component, route: currentRoute }" id="workspace-router-view">
        <keep-alive v-if="currentRoute.meta.keepAlive !== false">
          <component :is="Component" />
        </keep-alive>
        <component :is="Component" v-else />
      </router-view>
    </main>

    <a-modal
      v-model:open="showDebugModal"
      title="调试面板"
      width="90%"
      :footer="null"
      @cancel="handleDebugModalClose"
      :maskClosable="true"
      :destroyOnClose="true"
      class="debug-modal"
    >
      <DebugComponent />
    </a-modal>

    <TaskCenterDrawer />
    <SettingsModal v-model:visible="showSettingsModal" @close="() => (showSettingsModal = false)" />
  </div>
</template>

<style lang="less" scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: var(--min-width);
  height: 100vh;
  background: var(--gray-0);
}

.workspace-content {
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}

#workspace-router-view {
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}
</style>
