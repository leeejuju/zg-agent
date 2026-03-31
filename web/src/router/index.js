import { createRouter, createWebHistory } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import AgentSectionLayout from '@/layouts/AgentSectionLayout.vue'
import BlankLayout from '@/layouts/BlankLayout.vue'
import { useUserStore } from '@/stores/user'
import { useAgentStore } from '@/stores/agent'

const demoMeta = (pageTitle, pageDescription, demoCards = []) => ({
  keepAlive: true,
  requiresAuth: true,
  requiresAdmin: true,
  pageTitle,
  pageDescription,
  demoCards
})

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'main',
      component: BlankLayout,
      children: [
        {
          path: '',
          name: 'Home',
          component: () => import('../views/HomeView.vue'),
          meta: { keepAlive: true, requiresAuth: false }
        }
      ]
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
      meta: { requiresAuth: false }
    },
    {
      path: '/agent/:agent_id',
      name: 'AgentSinglePage',
      component: () => import('../views/AgentSingleView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/workspace',
      name: 'workspace',
      component: AppLayout,
      children: [
        {
          path: '',
          redirect: '/workspace/interaction/agent'
        },
        {
          path: 'control-center',
          name: 'ControlCenterDemo',
          component: () => import('../views/ControlCenterView.vue'),
          meta: demoMeta('控制中心', '控制中心模块演示页，用于承载后续综合监控、指挥调度与总览能力。', [
            { title: '态势总览', text: '预留给全局指标、关键状态和综合看板。' },
            { title: '指挥调度', text: '预留给任务分发、状态跟踪和协同调度能力。' },
            { title: '告警联动', text: '预留给告警事件和应急处理入口。' }
          ])
        },
        {
          path: 'task-board',
          name: 'TaskBoardDemo',
          component: () => import('../views/ModuleDemoView.vue'),
          meta: demoMeta('任务看板', '任务看板模块演示页，用于展示任务列表、执行状态和流转入口。', [
            { title: '任务池', text: '预留给多类型任务的统一汇总和筛选入口。' },
            { title: '执行跟踪', text: '预留给任务进度、节点状态和异常提示。' },
            { title: '排程配置', text: '预留给调度策略和优先级配置。' }
          ])
        },
        {
          path: 'map-visualization',
          name: 'MapVisualizationDemo',
          component: () => import('../views/ModuleDemoView.vue'),
          meta: demoMeta('地图可视化', '地图可视化模块演示页，用于承载空间态势展示、图层控制和地理交互。', [
            { title: '地图场景', text: '预留给主地图、场景切换和多底图能力。' },
            { title: '图层面板', text: '预留给目标标注、轨迹和专题图层控制。' },
            { title: '时空分析', text: '预留给空间检索、测量和时序回放。' }
          ])
        },
        {
          path: 'interaction',
          component: AgentSectionLayout,
          meta: {
            requiresAuth: true,
            requiresAdmin: true
          },
          children: [
            {
              path: '',
              redirect: '/workspace/interaction/agent'
            },
            {
              path: 'agent',
              name: 'AgentComp',
              component: () => import('../views/AgentView.vue'),
              meta: {
                keepAlive: true,
                requiresAuth: true,
                requiresAdmin: true
              }
            },
            {
              path: 'graph',
              name: 'GraphComp',
              component: () => import('../views/GraphView.vue'),
              meta: {
                keepAlive: false,
                requiresAuth: true,
                requiresAdmin: true
              }
            },
            {
              path: 'database',
              name: 'DatabaseComp',
              component: () => import('../views/DataBaseView.vue'),
              meta: {
                keepAlive: true,
                requiresAuth: true,
                requiresAdmin: true
              }
            },
            {
              path: 'database/:database_id',
              name: 'DatabaseInfoComp',
              component: () => import('../views/DataBaseInfoView.vue'),
              meta: {
                keepAlive: false,
                requiresAuth: true,
                requiresAdmin: true
              }
            },
            {
              path: 'dashboard',
              name: 'DashboardComp',
              component: () => import('../views/DashboardView.vue'),
              meta: {
                keepAlive: false,
                requiresAuth: true,
                requiresAdmin: true
              }
            }
          ]
        },
        {
          path: 'operator-library',
          name: 'OperatorLibraryDemo',
          component: () => import('../views/OperatorLibraryView.vue'),
          meta: demoMeta('算法算子库', '算法算子库模块演示页，用于沉淀算法组件、编排单元和能力资产。', [
            { title: '算子目录', text: '预留给算子分组、标签和检索能力。' },
            { title: '编排面板', text: '预留给算子组合、流程连接和参数配置。' },
            { title: '能力资产', text: '预留给算法版本、状态和发布信息。' }
          ])
        },
        {
          path: 'resource-center',
          name: 'ResourceCenterDemo',
          component: () => import('../views/ModuleDemoView.vue'),
          meta: demoMeta('资源中心', '资源中心模块演示页，用于管理数据、模型、任务和系统资源。', [
            { title: '资源目录', text: '预留给多类型资源的统一编目和标签管理。' },
            { title: '容量状态', text: '预留给存储、算力和使用情况展示。' },
            { title: '资源调度', text: '预留给资源分配、申请和权限入口。' }
          ])
        },
        {
          path: 'space-ground',
          name: 'SpaceGroundDemo',
          component: () => import('../views/ModuleDemoView.vue'),
          meta: demoMeta('星地协同', '星地协同模块演示页，用于承载星地链路、协同任务和态势联动能力。', [
            { title: '链路协同', text: '预留给星地通信、链路状态和切换信息。' },
            { title: '协同任务', text: '预留给星地一体化任务编排与执行面板。' },
            { title: '态势联动', text: '预留给多源感知数据融合和联动分析。' }
          ])
        }
      ]
    },
    {
      path: '/agent',
      redirect: '/workspace/interaction/agent'
    },
    {
      path: '/graph',
      redirect: '/workspace/interaction/graph'
    },
    {
      path: '/database',
      redirect: '/workspace/interaction/database'
    },
    {
      path: '/database/:database_id',
      redirect: (to) => `/workspace/interaction/database/${to.params.database_id}`
    },
    {
      path: '/dashboard',
      redirect: '/workspace/interaction/dashboard'
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../views/EmptyView.vue'),
      meta: { requiresAuth: false }
    }
  ]
})

router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth === true)
  const requiresAdmin = to.matched.some((record) => record.meta.requiresAdmin)

  const userStore = useUserStore()

  if (userStore.token && !userStore.userId) {
    try {
      await userStore.getCurrentUser()
    } catch (error) {
      console.error('获取用户信息失败:', error)
      userStore.logout()
    }
  }

  const isLoggedIn = userStore.isLoggedIn
  const isAdmin = userStore.isAdmin

  if (requiresAuth && !isLoggedIn) {
    sessionStorage.setItem('redirect', to.fullPath)
    next('/login')
    return
  }

  if (requiresAdmin && !isAdmin) {
    try {
      const agentStore = useAgentStore()
      if (!agentStore.isInitialized) {
        await agentStore.initialize()
      }

      const defaultAgent = agentStore.defaultAgent
      if (defaultAgent && defaultAgent.id) {
        next(`/agent/${defaultAgent.id}`)
      } else {
        const agentIds = Object.keys(agentStore.agents)
        if (agentIds.length > 0) {
          next(`/agent/${agentIds[0]}`)
        } else {
          next('/')
        }
      }
    } catch (error) {
      console.error('获取智能体信息失败:', error)
      next('/')
    }
    return
  }

  if (to.path === '/login' && isLoggedIn) {
    next('/')
    return
  }

  next()
})

export default router
