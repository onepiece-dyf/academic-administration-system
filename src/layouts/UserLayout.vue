
<template>
  <div class="user-layout">
    <el-container>
      <!-- 侧边栏 -->
      <el-aside :width="isCollapse ? '64px' : '250px'" class="sidebar">
        <div class="sidebar-header">
          <div class="logo">
            <el-icon class="logo-icon"><User /></el-icon>
            <span v-show="!isCollapse" class="logo-text">EduVision Elite</span>
          </div>
          <el-button
            type="text"
            @click="toggleCollapse"
            class="collapse-btn"
          >
            <el-icon><Fold v-if="!isCollapse" /><Expand v-else /></el-icon>
          </el-button>
        </div>
        
        <el-menu
          :default-active="activeMenu"
          :collapse="isCollapse"
          :unique-opened="true"
          router
          class="sidebar-menu"
        >
          <!-- 首页 -->
          <el-menu-item :index="getDashboardPath()">
            <el-icon><House /></el-icon>
            <span>首页</span>
          </el-menu-item>
          
          <!-- 学生功能 -->
          <template v-if="userRole === 'student'">
            <!-- 学习管理 -->
            <el-sub-menu index="academic-management">
              <template #title>
                <el-icon><Reading /></el-icon>
                <span>学习管理</span>
              </template>
              <el-menu-item index="/student/schedule">
                <el-icon><Calendar /></el-icon>
                <span>我的课表</span>
              </el-menu-item>
              <el-menu-item index="/student/course-selection">
                <el-icon><Select /></el-icon>
                <span>选课中心</span>
              </el-menu-item>
              <el-menu-item index="/student/grades">
                <el-icon><Document /></el-icon>
                <span>成绩查询</span>
              </el-menu-item>
              <el-menu-item index="/student/credits">
                <el-icon><Trophy /></el-icon>
                <span>学分查询</span>
              </el-menu-item>
            </el-sub-menu>
            
            <!-- 生活服务 -->
            <el-sub-menu index="life-services">
              <template #title>
                <el-icon><User /></el-icon>
                <span>生活服务</span>
              </template>
              <el-menu-item index="/student/leave-application">
                <el-icon><EditPen /></el-icon>
                <span>请假申请</span>
              </el-menu-item>
              <el-menu-item index="/student/repair">
                <el-icon><Tools /></el-icon>
                <span>报修申请</span>
              </el-menu-item>
            </el-sub-menu>
            
            <!-- 学术服务 -->
            <el-sub-menu index="academic-services">
              <template #title>
                <el-icon><Reading /></el-icon>
                <span>学术服务</span>
              </template>
              <el-menu-item index="/student/exam-schedule">
                <el-icon><Calendar /></el-icon>
                <span>考试安排</span>
              </el-menu-item>
              <el-menu-item index="/student/grade-analysis">
                <el-icon><TrendCharts /></el-icon>
                <span>成绩分析</span>
              </el-menu-item>
              <el-menu-item index="/student/study-plan">
                <el-icon><List /></el-icon>
                <span>学习计划</span>
              </el-menu-item>
              <el-menu-item index="/student/academic-calendar">
                <el-icon><Calendar /></el-icon>
                <span>学术日历</span>
              </el-menu-item>
            </el-sub-menu>
            
            <!-- 校园服务 -->
            <el-sub-menu index="campus-services">
              <template #title>
                <el-icon><House /></el-icon>
                <span>校园服务</span>
              </template>
              <el-menu-item index="/student/library">
                <el-icon><Reading /></el-icon>
                <span>图书馆</span>
              </el-menu-item>
              <el-menu-item index="/student/dormitory">
                <el-icon><House /></el-icon>
                <span>宿舍管理</span>
              </el-menu-item>
              <el-menu-item index="/student/sports">
                <el-icon><Basketball /></el-icon>
                <span>体育设施</span>
              </el-menu-item>
            </el-sub-menu>
            
            <!-- 个人工具 -->
            <el-sub-menu index="personal-tools">
              <template #title>
                <el-icon><Setting /></el-icon>
                <span>个人工具</span>
              </template>
              <el-menu-item index="/student/notes">
                <el-icon><Edit /></el-icon>
                <span>学习笔记</span>
              </el-menu-item>
              <el-menu-item index="/student/calculator">
                <el-icon><Operation /></el-icon>
                <span>GPA计算器</span>
              </el-menu-item>
              <el-menu-item index="/student/ai-assistant">
                <el-icon><ChatDotRound /></el-icon>
                <span>AI助手</span>
              </el-menu-item>
            </el-sub-menu>
          </template>
          
          <!-- 教师功能 -->
          <template v-if="userRole === 'teacher'">
            <!-- 教学管理 -->
            <el-sub-menu index="teaching-management">
              <template #title>
                <el-icon><Reading /></el-icon>
                <span>教学管理</span>
              </template>
              <el-menu-item index="/teacher/courses">
                <el-icon><Management /></el-icon>
                <span>我的课程</span>
              </el-menu-item>
              <el-menu-item index="/teacher/schedule">
                <el-icon><Calendar /></el-icon>
                <span>课程安排</span>
              </el-menu-item>
              <el-menu-item index="/teacher/attendance">
                <el-icon><UserFilled /></el-icon>
                <span>考勤管理</span>
              </el-menu-item>
            </el-sub-menu>
            
            <!-- 学生管理 -->
            <el-sub-menu index="student-management">
              <template #title>
                <el-icon><UserFilled /></el-icon>
                <span>学生管理</span>
              </template>
              <el-menu-item index="/teacher/students">
                <el-icon><User /></el-icon>
                <span>学生列表</span>
              </el-menu-item>
              <el-menu-item index="/teacher/grades">
                <el-icon><Document /></el-icon>
                <span>成绩管理</span>
              </el-menu-item>
              <el-menu-item index="/teacher/grade-analysis">
                <el-icon><TrendCharts /></el-icon>
                <span>成绩分析</span>
              </el-menu-item>
            </el-sub-menu>
            
            <!-- 审批管理 -->
            <el-sub-menu index="approval-management">
              <template #title>
                <el-icon><Check /></el-icon>
                <span>审批管理</span>
              </template>
              <el-menu-item index="/teacher/leave-approval">
                <el-icon><EditPen /></el-icon>
                <span>请假审批</span>
              </el-menu-item>
              <el-menu-item index="/teacher/repair-approval">
                <el-icon><Tools /></el-icon>
                <span>报修审批</span>
              </el-menu-item>
            </el-sub-menu>
            
            <!-- 教学资源 -->
            <el-sub-menu index="teaching-resources">
              <template #title>
                <el-icon><Folder /></el-icon>
                <span>教学资源</span>
              </template>
              <el-menu-item index="/teacher/materials">
                <el-icon><Document /></el-icon>
                <span>教学资料</span>
              </el-menu-item>
              <el-menu-item index="/teacher/homework">
                <el-icon><Edit /></el-icon>
                <span>作业管理</span>
              </el-menu-item>
              <el-menu-item index="/teacher/exams">
                <el-icon><List /></el-icon>
                <span>考试管理</span>
              </el-menu-item>
            </el-sub-menu>
            
            <!-- 个人工具 -->
            <el-sub-menu index="personal-tools">
              <template #title>
                <el-icon><Setting /></el-icon>
                <span>个人工具</span>
              </template>
              <el-menu-item index="/teacher/notes">
                <el-icon><Edit /></el-icon>
                <span>教学笔记</span>
              </el-menu-item>
              <el-menu-item index="/teacher/calendar">
                <el-icon><Calendar /></el-icon>
                <span>教学日历</span>
              </el-menu-item>
              <el-menu-item index="/teacher/ai-assistant">
                <el-icon><ChatDotRound /></el-icon>
                <span>AI助手</span>
              </el-menu-item>
            </el-sub-menu>
          </template>
          
          <!-- 个人中心 -->
          <el-menu-item :index="getProfilePath()">
            <el-icon><User /></el-icon>
            <span>个人中心</span>
          </el-menu-item>
        </el-menu>
      </el-aside>
      
      <!-- 主内容区 -->
      <el-container>
        <!-- 顶部导航 -->
        <el-header class="header" :class="{ 'collapsed': isCollapse }">
          <div class="header-left">
            <el-breadcrumb separator="/" class="breadcrumb-nav">
              <el-breadcrumb-item v-for="item in breadcrumbs" :key="item.path">
                {{ item.name }}
              </el-breadcrumb-item>
            </el-breadcrumb>
          </div>
          
          <div class="header-right">
            <!-- 通知中心 -->
            <el-badge :value="notificationCount" :hidden="notificationCount === 0" class="notification-badge">
              <el-button type="text" @click="showNotifications = true">
                <el-icon><Bell /></el-icon>
              </el-button>
            </el-badge>
            
            <!-- 用户信息 -->
            <el-dropdown @command="handleUserCommand">
              <div class="user-info">
                <el-avatar :size="32" :src="userInfo.avatar">
                  <el-icon><User /></el-icon>
                </el-avatar>
                <span class="username">{{ userInfo.name }}</span>
                <el-icon><ArrowDown /></el-icon>
              </div>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">
                    <el-icon><User /></el-icon>
                    个人中心
                  </el-dropdown-item>
                  <el-dropdown-item command="settings">
                    <el-icon><Setting /></el-icon>
                    账户设置
                  </el-dropdown-item>
                  <el-dropdown-item divided command="logout">
                    <el-icon><SwitchButton /></el-icon>
                    退出登录
                  </el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </el-header>
        
        <!-- 主内容 -->
        <el-main class="main-content" :class="{ 'collapsed': isCollapse }">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
    
    <!-- 通知中心 -->
    <el-drawer
      v-model="showNotifications"
      title="通知中心"
      direction="rtl"
      size="400px"
    >
      <div class="notification-content">
        <p>暂无新通知</p>
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  User, Fold, Expand, House, Calendar, Select, Document, Trophy,
  EditPen, Tools, Management, UserFilled, Check, Bell, ArrowDown,
  SwitchButton, Setting, Reading, TrendCharts, List, Basketball,
  Edit, Operation, ChatDotRound
} from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const isCollapse = ref(false)
const showNotifications = ref(false)
const notificationCount = ref(1)

const userInfo = computed(() => authStore.user || {
  name: '用户',
  avatar: '',
  role: 'student'
})

const userRole = computed(() => authStore.userRole || 'student')

const activeMenu = computed(() => {
  const path = route.path
  
  // 确保路径正确匹配菜单项
  if (path === '/user/dashboard' || path === '/user' || path === '/user/') {
    return '/user/dashboard'
  }
  
  // 返回当前路径，确保菜单项能正确激活
  return path
})

// 强制更新菜单状态
const forceUpdateMenu = () => {
  // 通过重新设置 default-active 来强制更新菜单状态
  nextTick(() => {
    // Element Plus 菜单组件会自动响应 activeMenu 的变化
  })
}

// 监听路由变化
watch(() => route.path, () => {
  forceUpdateMenu()
})

const breadcrumbs = computed(() => {
  const parts = route.path.split('/').filter(Boolean)
  if (parts.length === 0) return []

  const role = parts[0] // 'student' | 'teacher'
  const page = parts[1] || 'dashboard'

  // 顶级名称
  const portalName = role === 'teacher' ? '教师门户' : '学生门户'

  // 二级分组名称（与左侧导航一致）
  const groupNameMap = {
    // 学生端
    schedule: '学习管理',
    'course-selection': '学习管理',
    grades: '学习管理',
    credits: '学习管理',
    'leave-application': '生活服务',
    repair: '生活服务',
    'exam-schedule': '学术服务',
    'grade-analysis': '学术服务',
    'study-plan': '学术服务',
    'academic-calendar': '学术服务',
    library: '校园服务',
    dormitory: '校园服务',
    sports: '校园服务',
    notes: '个人工具',
    calculator: '个人工具',
    'ai-assistant': '个人工具',
    profile: '个人中心',
    dashboard: '首页',
    // 教师端
    courses: '教学管理',
    schedule_teacher: '教学管理',
    attendance: '教学管理',
    students: '学生管理',
    grades_teacher: '学生管理',
    'grade-analysis_teacher': '学生管理',
    'leave-approval': '审批管理',
    'repair-approval': '审批管理',
    materials: '教学资源',
    homework: '教学资源',
    exams: '教学资源',
    notes_teacher: '个人工具',
    calendar: '个人工具',
    'ai-assistant_teacher': '个人工具'
  }

  // 末级页面名称
  const pageNameMap = {
    dashboard: '首页',
    profile: '个人中心',
    // 学生端
    schedule: '我的课表',
    'course-selection': '选课中心',
    grades: '成绩查询',
    credits: '学分查询',
    'leave-application': '请假申请',
    repair: '报修申请',
    'exam-schedule': '考试安排',
    'grade-analysis': '成绩分析',
    'study-plan': '学习计划',
    'academic-calendar': '学术日历',
    library: '图书馆',
    dormitory: '宿舍管理',
    sports: '体育设施',
    notes: '学习笔记',
    calculator: 'GPA计算器',
    'ai-assistant': 'AI助手',
    // 教师端
    courses: '我的课程',
    attendance: '考勤管理',
    students: '学生列表',
    grades_teacher: '成绩管理',
    'grade-analysis_teacher': '成绩分析',
    materials: '教学资料',
    homework: '作业管理',
    exams: '考试管理',
    calendar: '教学日历',
    notes_teacher: '教学笔记',
    schedule_teacher: '课程安排',
    'ai-assistant_teacher': 'AI助手',
    // 教师端审批
    'leave-approval': '请假审批',
    'repair-approval': '报修审批'
  }

  // 规范化教师端一些键名（避免与学生端冲突）
  const normalizedKey = () => {
    if (role === 'teacher') {
      if (page === 'grades') return 'grades_teacher'
      if (page === 'grade-analysis') return 'grade-analysis_teacher'
      if (page === 'notes') return 'notes_teacher'
      if (page === 'ai-assistant') return 'ai-assistant_teacher'
      if (page === 'schedule') return 'schedule_teacher'
    }
    return page
  }

  const key = normalizedKey()
  const groupName = groupNameMap[key] || (role === 'teacher' ? '教师功能' : '学生功能')
  const pageName = pageNameMap[key] || page

  // 首页/个人中心直接两级
  if (page === 'dashboard' || page === 'profile') {
    return [
      { name: portalName, path: `/${role}` },
      { name: pageName, path: route.path }
    ]
  }

  return [
    { name: portalName, path: `/${role}` },
    { name: groupName, path: `/${role}` },
    { name: pageName, path: route.path }
  ]
})

const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
}

// 动态设置悬停时的颜色
const setupHoverColors = () => {
  nextTick(() => {
    // 主导航栏悬停效果
    const mainMenuItems = document.querySelectorAll('.sidebar-menu .el-menu-item:not(.el-sub-menu .el-menu-item), .sidebar-menu .el-sub-menu__title')
    mainMenuItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        const spans = item.querySelectorAll('span')
        const icons = item.querySelectorAll('.el-icon, i')
        spans.forEach(span => {
          span.style.setProperty('color', '#2c3e50', 'important')
        })
        icons.forEach(icon => {
          icon.style.setProperty('color', '#2c3e50', 'important')
        })
      })
      item.addEventListener('mouseleave', () => {
        const spans = item.querySelectorAll('span')
        const icons = item.querySelectorAll('.el-icon, i')
        spans.forEach(span => {
          span.style.setProperty('color', '#ffffff', 'important')
        })
        icons.forEach(icon => {
          icon.style.setProperty('color', '#ffffff', 'important')
        })
      })
    })

    // 子菜单悬停效果 - 强制保持白色
    const subMenuItems = document.querySelectorAll('.sidebar-menu .el-sub-menu .el-menu-item')
    subMenuItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        const spans = item.querySelectorAll('span')
        const icons = item.querySelectorAll('.el-icon, i')
        spans.forEach(span => {
          span.style.setProperty('color', '#ffffff', 'important')
        })
        icons.forEach(icon => {
          icon.style.setProperty('color', '#ffffff', 'important')
        })
      })
      item.addEventListener('mouseleave', () => {
        const spans = item.querySelectorAll('span')
        const icons = item.querySelectorAll('.el-icon, i')
        spans.forEach(span => {
          span.style.setProperty('color', '#ffffff', 'important')
        })
        icons.forEach(icon => {
          icon.style.setProperty('color', '#ffffff', 'important')
        })
      })
    })
  })
}

const handleUserCommand = (command) => {
  switch (command) {
    case 'profile':
      router.push(getProfilePath())
      break
    case 'settings':
      router.push('/user/settings')
      break
    case 'logout':
      handleLogout()
      break
  }
}

// 组件挂载时设置悬停颜色
onMounted(() => {
  setupHoverColors()
})

const handleLogout = async () => {
  try {
    await ElMessageBox.confirm(
      '确定要退出登录吗？',
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    authStore.logout()
    ElMessage.success('已退出登录')
    router.push('/user/login')
  } catch (error) {
    // 用户取消
  }
}

// 监听路由变化，自动收起侧边栏（移动端）
watch(route, () => {
  if (window.innerWidth < 768) {
    isCollapse.value = true
  }
})

// 获取dashboard路径
const getDashboardPath = () => {
  return userRole.value === 'teacher' ? '/teacher/dashboard' : '/student/dashboard'
}

// 获取个人中心路径
const getProfilePath = () => {
  return userRole.value === 'teacher' ? '/teacher/profile' : '/student/profile'
}
</script>

<style scoped>
.user-layout {
  height: 100vh;
  background: #f5f5f5;
}

.sidebar {
  background: #2c3e50;
  transition: all 0.3s ease;
  overflow: hidden;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  z-index: 1000;
}

.sidebar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px;
  border-bottom: 1px solid #34495e;
  background: #34495e;
}

.logo {
  display: flex;
  align-items: center;
  color: white;
  transition: all 0.3s ease;
}

.logo-icon {
  font-size: 16px;
  margin-right: 10px;
  color: #ffffff;
  transition: all 0.3s ease;
}

.logo-text {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  transition: all 0.3s ease;
}

.collapse-btn {
  color: white;
  font-size: 16px;
  padding: 8px;
  border-radius: 6px;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.1);
}

.collapse-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: scale(1.1);
}

.sidebar-menu {
  border: none;
  background: transparent;
  position: relative;
  z-index: 1;
}

.sidebar-menu .el-menu-item,
.sidebar-menu .el-sub-menu__title {
  color: #ffffff !important;
  font-weight: 600 !important;
  font-size: 16px !important;
  margin: 2px 8px !important;
  border-radius: 6px !important;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
  height: 44px !important;
  line-height: 44px !important;
  padding: 0 12px !important;
  position: relative !important;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
}

.sidebar-menu .el-menu-item:hover,
.sidebar-menu .el-sub-menu__title:hover {
  background: #34495e !important;
  color: #ffffff !important;
  transform: translateX(4px) !important;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
}

/* 悬停时强制文字和图标变黑色 - 使用更强的选择器 */
.sidebar-menu .el-menu-item:hover span,
.sidebar-menu .el-sub-menu__title:hover span,
.sidebar-menu .el-menu-item:hover .el-menu-item-content,
.sidebar-menu .el-sub-menu__title:hover .el-sub-menu__title-content {
  color: #2c3e50 !important;
}

.sidebar-menu .el-menu-item:hover .el-icon,
.sidebar-menu .el-sub-menu__title:hover .el-icon,
.sidebar-menu .el-menu-item:hover i,
.sidebar-menu .el-sub-menu__title:hover i {
  color: #2c3e50 !important;
}

/* 悬停时强制所有子元素变黑色 - 使用更强的选择器 */
.sidebar-menu .el-menu-item:hover *,
.sidebar-menu .el-sub-menu__title:hover *,
.sidebar-menu .el-menu-item:hover .el-menu-item-content *,
.sidebar-menu .el-sub-menu__title:hover .el-sub-menu__title-content * {
  color: #2c3e50 !important;
}

/* 额外的强制覆盖样式 */
.sidebar-menu .el-menu-item:hover,
.sidebar-menu .el-sub-menu__title:hover {
  color: #2c3e50 !important;
}

.sidebar-menu .el-menu-item:hover *,
.sidebar-menu .el-sub-menu__title:hover * {
  color: #2c3e50 !important;
}

/* 最高优先级的强制覆盖 - 确保悬停时文字变黑色 */
.sidebar-menu .el-menu-item:hover,
.sidebar-menu .el-sub-menu__title:hover,
.sidebar-menu .el-menu-item:hover *,
.sidebar-menu .el-sub-menu__title:hover *,
.sidebar-menu .el-menu-item:hover span,
.sidebar-menu .el-sub-menu__title:hover span,
.sidebar-menu .el-menu-item:hover .el-icon,
.sidebar-menu .el-sub-menu__title:hover .el-icon {
  color: #2c3e50 !important;
}

/* 使用更具体的选择器强制覆盖Element Plus的默认样式 */
.user-layout .sidebar-menu .el-menu-item:hover,
.user-layout .sidebar-menu .el-sub-menu__title:hover {
  color: #2c3e50 !important;
}

.user-layout .sidebar-menu .el-menu-item:hover span,
.user-layout .sidebar-menu .el-sub-menu__title:hover span {
  color: #2c3e50 !important;
}

.user-layout .sidebar-menu .el-menu-item:hover .el-icon,
.user-layout .sidebar-menu .el-sub-menu__title:hover .el-icon {
  color: #2c3e50 !important;
}

.user-layout .sidebar-menu .el-menu-item:hover *,
.user-layout .sidebar-menu .el-sub-menu__title:hover * {
  color: #2c3e50 !important;
}

/* 首页激活状态 - 白色背景，黑色文字，无移动，无圆角 */
.sidebar-menu .el-menu-item.is-active[data-index="/user/dashboard"] {
  background: #ffffff !important;
  color: #2c3e50 !important;
  transform: none !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1) !important;
  border: none !important;
  outline: none !important;
  border-radius: 0 !important;
}

/* 首页激活时文字和图标变黑色 */
.sidebar-menu .el-menu-item.is-active[data-index="/user/dashboard"] span {
  color: #2c3e50 !important;
}

.sidebar-menu .el-menu-item.is-active[data-index="/user/dashboard"] .el-icon {
  color: #2c3e50 !important;
}

/* 其他菜单项激活状态 - 保持原有样式，白色文字 */
.sidebar-menu .el-menu-item.is-active:not([data-index="/user/dashboard"]) {
  background: #3498db !important;
  color: #ffffff !important;
  transform: translateX(4px) !important;
  box-shadow: 0 2px 8px rgba(52, 152, 219, 0.3) !important;
  border: none !important;
  outline: none !important;
}

.sidebar-menu .el-menu-item.is-active:not([data-index="/user/dashboard"]) span {
  color: #ffffff !important;
}

.sidebar-menu .el-menu-item.is-active:not([data-index="/user/dashboard"]) .el-icon {
  color: #ffffff !important;
}

.sidebar-menu .el-menu-item.is-active::after {
  display: none;
}

/* 子菜单样式 */
.sidebar-menu .el-sub-menu .el-menu-item {
  margin: 0 !important;
  height: 38px !important;
  line-height: 38px !important;
  font-size: 14px !important;
  font-weight: 500 !important;
  padding: 0 20px !important;
  background: #34495e !important;
  border-radius: 0 !important;
  color: #ffffff !important;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
  position: relative !important;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
}

.sidebar-menu .el-sub-menu .el-menu-item:hover {
  background: #2c3e50 !important;
  color: #ffffff !important; /* 强制保持白色 */
  transform: translateX(6px) !important;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
}

.sidebar-menu .el-sub-menu .el-menu-item.is-active {
  background: #2980b9 !important;
  color: #ffffff !important;
  transform: translateX(6px) !important;
  box-shadow: 0 2px 6px rgba(41, 128, 185, 0.3) !important;
  border: none !important;
  outline: none !important;
}

/* 图标样式优化 */
.sidebar-menu .el-menu-item .el-icon,
.sidebar-menu .el-sub-menu__title .el-icon {
  font-size: 16px !important;
  margin-right: 8px !important;
  color: #ffffff !important;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
}

.sidebar-menu .el-menu-item:hover .el-icon,
.sidebar-menu .el-sub-menu__title:hover .el-icon {
  color: #ffffff !important;
  transform: scale(1.1) !important;
}

.sidebar-menu .el-menu-item.is-active .el-icon {
  color: #ffffff !important;
  transform: scale(1.1) !important;
}

/* 子菜单图标样式 */
.sidebar-menu .el-sub-menu .el-menu-item .el-icon {
  font-size: 14px !important;
  color: #ffffff !important;
}

.sidebar-menu .el-sub-menu .el-menu-item:hover .el-icon {
  /* 保持原有颜色，不改变图标颜色 */
  transform: scale(1.05) !important;
}

.sidebar-menu .el-sub-menu .el-menu-item.is-active .el-icon {
  color: #ffffff !important;
  transform: scale(1.05) !important;
}

/* 移除子菜单的边框和轮廓 */
.sidebar-menu .el-sub-menu .el-menu-item:focus,
.sidebar-menu .el-sub-menu .el-menu-item:active {
  outline: none !important;
  border: none !important;
  box-shadow: none !important;
}

/* 确保子菜单容器没有边框 */
.sidebar-menu .el-sub-menu .el-menu {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
}

/* 强制覆盖 Element Plus 的默认样式 */
.sidebar-menu .el-sub-menu .el-menu-item span {
  color: #ffffff !important;
}

/* 子菜单悬停时强制保持白色 - 使用更强的选择器 */
.sidebar-menu .el-sub-menu .el-menu-item:hover span,
.sidebar-menu .el-sub-menu .el-menu-item:hover .el-menu-item-content,
.sidebar-menu .el-sub-menu .el-menu-item:hover .el-menu-item-content span {
  color: #ffffff !important;
}

.sidebar-menu .el-sub-menu .el-menu-item:hover .el-icon,
.sidebar-menu .el-sub-menu .el-menu-item:hover i,
.sidebar-menu .el-sub-menu .el-menu-item:hover .el-menu-item-content .el-icon {
  color: #ffffff !important;
}

.sidebar-menu .el-sub-menu .el-menu-item:hover *,
.sidebar-menu .el-sub-menu .el-menu-item:hover .el-menu-item-content * {
  color: #ffffff !important;
}

/* 最高优先级覆盖 */
.user-layout .sidebar-menu .el-sub-menu .el-menu-item:hover,
.user-layout .sidebar-menu .el-sub-menu .el-menu-item:hover span,
.user-layout .sidebar-menu .el-sub-menu .el-menu-item:hover .el-icon,
.user-layout .sidebar-menu .el-sub-menu .el-menu-item:hover * {
  color: #ffffff !important;
}

.sidebar-menu .el-sub-menu .el-menu-item.is-active span {
  color: #ffffff !important;
}

/* 覆盖所有可能的状态 */
.sidebar-menu .el-sub-menu .el-menu-item * {
  color: #ffffff !important;
}

/* 子菜单悬停时保持所有子元素原有颜色 */

.sidebar-menu .el-sub-menu .el-menu-item.is-active * {
  color: #ffffff !important;
}

/* 强制覆盖主菜单项的文字和图标 */
.sidebar-menu .el-menu-item span,
.sidebar-menu .el-sub-menu__title span {
  color: #ffffff !important;
}

/* 强制覆盖子菜单标题的字体大小 */
.sidebar-menu .el-sub-menu__title,
.sidebar-menu .el-sub-menu__title span,
.sidebar-menu .el-sub-menu__title * {
  font-size: 16px !important;
}

/* 确保子菜单标题与普通菜单项字体大小一致 */
.user-layout .sidebar-menu .el-sub-menu__title,
.user-layout .sidebar-menu .el-sub-menu__title span,
.user-layout .sidebar-menu .el-sub-menu__title * {
  font-size: 16px !important;
}

.sidebar-menu .el-menu-item:hover span,
.sidebar-menu .el-sub-menu__title:hover span {
  color: #ffffff !important;
}

.sidebar-menu .el-menu-item.is-active span,
.sidebar-menu .el-sub-menu__title.is-active span {
  color: #2c3e50 !important;
}

/* 覆盖所有主菜单项的子元素 */
.sidebar-menu .el-menu-item *,
.sidebar-menu .el-sub-menu__title * {
  color: #ffffff !important;
}

.sidebar-menu .el-menu-item:hover *,
.sidebar-menu .el-sub-menu__title:hover * {
  color: #ffffff !important;
}

/* 激活状态特殊处理 - 只对首页应用黑色，其他保持白色 */
.sidebar-menu .el-menu-item.is-active[data-index="/user/dashboard"] * {
  color: #2c3e50 !important;
}

.sidebar-menu .el-menu-item.is-active:not([data-index="/user/dashboard"]) * {
  color: #ffffff !important;
}

.header {
  background: white;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  margin-left: 250px;
  transition: margin-left 0.3s ease;
}

.header.collapsed {
  margin-left: 64px;
}

.header-left {
  flex: 1;
}

.breadcrumb-nav .el-breadcrumb__item {
  color: #606266;
  font-weight: 500;
}

.breadcrumb-nav .el-breadcrumb__item:hover {
  color: #409eff;
}

.breadcrumb-nav .el-breadcrumb__item:last-child {
  color: #303133;
  font-weight: 600;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.notification-badge {
  margin-right: 10px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 6px;
  transition: background 0.3s;
}

.user-info:hover {
  background: #f5f7fa;
}

.username {
  font-size: 14px;
  color: #303133;
}

.main-content {
  padding: 20px;
  background: #f5f5f5;
  min-height: calc(100vh - 60px);
  margin-left: 250px;
  transition: margin-left 0.3s ease;
}

.main-content.collapsed {
  margin-left: 64px;
}

.notification-content {
  padding: 20px;
  text-align: center;
  color: #909399;
}

@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    height: 100vh;
    z-index: 1000;
  }
  
  .main-content {
    padding: 10px;
    margin-left: 64px;
  }
  
  .header {
    padding: 0 10px;
  }
  
  .username {
    display: none;
  }
}
</style>
