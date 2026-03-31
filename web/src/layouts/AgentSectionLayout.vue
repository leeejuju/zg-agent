<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Bot, Waypoints, LibraryBig, BarChart3, CircleCheck } from 'lucide-vue-next'
import { storeToRefs } from 'pinia'

import UserInfoComponent from '@/components/UserInfoComponent.vue'
import { useInfoStore } from '@/stores/info'
import { useTaskerStore } from '@/stores/tasker'

const route = useRoute()
const infoStore = useInfoStore()
const taskerStore = useTaskerStore()
const { activeCount: activeCountRef, isDrawerOpen } = storeToRefs(taskerStore)

const sidebarItems = [
  {
    name: '智能体',
    path: '/workspace/interaction/agent',
    icon: Bot,
    activeIcon: Bot
  },
  {
    name: '图谱',
    path: '/workspace/interaction/graph',
    icon: Waypoints,
    activeIcon: Waypoints
  },
  {
    name: '知识库',
    path: '/workspace/interaction/database',
    icon: LibraryBig,
    activeIcon: LibraryBig
  },
  {
    name: 'Dashboard',
    path: '/workspace/interaction/dashboard',
    icon: BarChart3,
    activeIcon: BarChart3
  }
]

const activeTaskCount = computed(() => activeCountRef.value || 0)
const isSidebarItemActive = (path) => route.path.startsWith(path)
</script>

<template>
  <section class="agent-section-layout">
    <aside class="sidebar">
      <div class="sidebar-logo">
        <router-link to="/workspace/interaction/agent">
          <img :src="infoStore.organization.avatar" alt="organization avatar" />
        </router-link>
      </div>

      <div class="sidebar-nav">
        <RouterLink
          v-for="item in sidebarItems"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ active: isSidebarItemActive(item.path) }"
        >
          <a-tooltip placement="right">
            <template #title>{{ item.name }}</template>
            <component
              :is="isSidebarItemActive(item.path) ? item.activeIcon : item.icon"
              class="icon"
              size="22"
            />
          </a-tooltip>
        </RouterLink>

        <div
          class="nav-item task-center"
          :class="{ active: isDrawerOpen }"
          @click="taskerStore.openDrawer()"
        >
          <a-tooltip placement="right">
            <template #title>任务中心</template>
            <a-badge
              :count="activeTaskCount"
              :overflow-count="99"
              class="task-center-badge"
              size="small"
            >
              <CircleCheck class="icon" size="22" />
            </a-badge>
          </a-tooltip>
        </div>
      </div>

      <div class="sidebar-fill"></div>

      <div class="sidebar-user">
        <UserInfoComponent />
      </div>
    </aside>

    <div class="agent-content">
      <router-view v-slot="{ Component, route: currentRoute }" id="agent-router-view">
        <keep-alive v-if="currentRoute.meta.keepAlive !== false">
          <component :is="Component" />
        </keep-alive>
        <component :is="Component" v-else />
      </router-view>
    </div>
  </section>
</template>

<style lang="less" scoped>
@sidebar-width: 56px;

.agent-section-layout {
  display: flex;
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}

.sidebar {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: @sidebar-width;
  padding: 10px 0 8px;
  background-color: var(--main-0);
  border-right: 1px solid var(--gray-100);
}

.sidebar-logo {
  width: 34px;
  height: 34px;
  margin-bottom: 18px;

  img {
    width: 100%;
    height: 100%;
    border-radius: 4px;
  }
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.sidebar-fill {
  flex: 1 1 auto;
}

.sidebar-user {
  margin-bottom: 8px;
}

.agent-content {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  background: var(--gray-0);
}

#agent-router-view {
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
}

.nav-item {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 4px;
  border: 1px solid transparent;
  border-radius: 12px;
  background-color: transparent;
  color: var(--gray-1000);
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color 0.2s ease-in-out,
    color 0.2s ease-in-out;

  &.active {
    background-color: var(--gray-100);
    color: var(--main-color);
  }

  &:hover {
    color: var(--main-color);
  }
}

.task-center-badge {
  width: 100%;
  display: flex;
  justify-content: center;
}

@media (max-width: 768px) {
  .sidebar {
    width: 48px;
  }

  .nav-item {
    width: 32px;
    height: 32px;
  }
}
</style>
