
<template>
  <div class="admin-layout">
    <el-container>
      <!-- 侧边栏 -->
      <el-aside :width="isCollapse ? '64px' : '250px'" class="sidebar">
        <div class="sidebar-header">
          <div class="logo">
            <el-icon class="logo-icon"><Setting /></el-icon>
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
          class="sidebar-menu"
        >
          <!-- 首页 -->
          <el-menu-item index="/admin/dashboard" @click="handleMenuClick('/admin/dashboard')" style="color: #ffffff !important;">
            <el-icon style="color: #ffffff !important;"><House /></el-icon>
            <span style="color: #ffffff !important;">首页</span>
          </el-menu-item>
          
          <!-- 用户管理 -->
          <el-sub-menu index="user-management">
            <template #title>
              <el-icon style="color: #ffffff !important;"><User /></el-icon>
              <span style="color: #ffffff !important;">用户管理</span>
            </template>
            <el-menu-item index="/admin/students" @click="handleMenuClick('/admin/students')">
              <el-icon><UserFilled /></el-icon>
              <span>学生管理</span>
            </el-menu-item>
            <el-menu-item index="/admin/teachers" @click="handleMenuClick('/admin/teachers')">
              <el-icon><Avatar /></el-icon>
              <span>教师管理</span>
            </el-menu-item>
            <el-menu-item index="/admin/account-management" @click="handleMenuClick('/admin/account-management')">
              <el-icon><Key /></el-icon>
              <span>账号管理</span>
            </el-menu-item>
          </el-sub-menu>
          
          <!-- 教学管理 -->
          <el-sub-menu index="academic-management">
            <template #title>
              <el-icon><School /></el-icon>
              <span>教学管理</span>
            </template>
            <el-menu-item index="/admin/colleges" @click="handleMenuClick('/admin/colleges')">
              <el-icon><OfficeBuilding /></el-icon>
              <span>学院管理</span>
            </el-menu-item>
            <el-menu-item index="/admin/classes" @click="handleMenuClick('/admin/classes')">
              <el-icon><School /></el-icon>
              <span>班级管理</span>
            </el-menu-item>
            <el-menu-item index="/admin/grade-management" @click="handleMenuClick('/admin/grade-management')">
              <el-icon><Calendar /></el-icon>
              <span>年级管理</span>
            </el-menu-item>
            <el-menu-item index="/admin/major-management" @click="handleMenuClick('/admin/major-management')">
              <el-icon><Reading /></el-icon>
              <span>专业管理</span>
            </el-menu-item>
            <el-menu-item index="/admin/course-management" @click="handleMenuClick('/admin/course-management')">
              <el-icon><Management /></el-icon>
              <span>课程管理</span>
            </el-menu-item>
            <el-menu-item index="/admin/grades" @click="handleMenuClick('/admin/grades')">
              <el-icon><Document /></el-icon>
              <span>成绩管理</span>
            </el-menu-item>
          </el-sub-menu>
          
          <!-- 权限管理 -->
          <el-sub-menu index="permission-management">
            <template #title>
              <el-icon><Key /></el-icon>
              <span>权限管理</span>
            </template>
            <el-menu-item index="/admin/permissions/teacher" @click="handleMenuClick('/admin/permissions/teacher')">
              <el-icon><Avatar /></el-icon>
              <span>教师权限</span>
            </el-menu-item>
            <el-menu-item index="/admin/permissions/student" @click="handleMenuClick('/admin/permissions/student')">
              <el-icon><UserFilled /></el-icon>
              <span>学生权限</span>
            </el-menu-item>
            <el-menu-item index="/admin/permissions/points" @click="handleMenuClick('/admin/permissions/points')">
              <el-icon><Setting /></el-icon>
              <span>权限点</span>
            </el-menu-item>
          </el-sub-menu>
          
          <!-- 数据统计 -->
          <el-sub-menu index="data-statistics">
            <template #title>
              <el-icon><DataAnalysis /></el-icon>
              <span>数据统计</span>
            </template>
            <el-menu-item index="/admin/leave-data" @click="handleMenuClick('/admin/leave-data')">
              <el-icon><Calendar /></el-icon>
              <span>请假数据</span>
            </el-menu-item>
            <el-menu-item index="/admin/repair-data" @click="handleMenuClick('/admin/repair-data')">
              <el-icon><Tools /></el-icon>
              <span>报修数据</span>
            </el-menu-item>
          </el-sub-menu>
          
          <!-- 系统管理 -->
          <el-sub-menu index="system-management">
            <template #title>
              <el-icon><Setting /></el-icon>
              <span>系统管理</span>
            </template>
            <el-menu-item index="/admin/system-settings" @click="handleMenuClick('/admin/system-settings')">
              <el-icon><Setting /></el-icon>
              <span>系统设置</span>
            </el-menu-item>
            <el-menu-item index="/admin/system-logs" @click="handleMenuClick('/admin/system-logs')">
              <el-icon><Document /></el-icon>
              <span>操作日志</span>
            </el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-aside>
      
      <!-- 主内容区 -->
      <el-container>
        <!-- 顶部导航 -->
        <el-header class="header" :class="{ 'collapsed': isCollapse }">
          <div class="header-left">
            <!-- 面包屑导航 -->
            <el-breadcrumb separator="/" class="breadcrumb-nav">
              <el-breadcrumb-item v-for="item in breadcrumbs" :key="item.path" :to="item.path">
                <el-icon v-if="item.icon" class="breadcrumb-icon">
                  <component :is="item.icon" />
                </el-icon>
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
                    系统设置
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
  Setting, Fold, Expand, House, User, UserFilled, Avatar, Key,
  School, OfficeBuilding, Calendar, Reading, Management, Document,
  DataAnalysis, TrendCharts, Tools, Bell, ArrowDown, SwitchButton
} from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const isCollapse = ref(false)
const showNotifications = ref(false)
const notificationCount = ref(2)

const userInfo = computed(() => authStore.user || {
  name: '系统管理员',
  avatar: '',
  role: 'admin'
})

const activeMenu = computed(() => {
  const path = route.path
  
  // 确保路径正确匹配菜单项
  if (path === '/admin/dashboard' || path === '/admin' || path === '/admin/') {
    return '/admin/dashboard'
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

// 监听路由变化
watch(() => route.path, () => {
  forceUpdateMenu()
})

// 组件挂载时设置悬停颜色
onMounted(() => {
  setupHoverColors()
})

const breadcrumbs = computed(() => {
  const pathArray = route.path.split('/').filter(Boolean)
  
  const breadcrumbMap = {
    'admin': { name: '管理后台', icon: 'Setting' },
    'dashboard': { name: '首页', icon: 'House' },
    'user-management': { name: '用户管理', icon: 'User' },
    'students': { name: '学生管理', icon: 'UserFilled' },
    'teachers': { name: '教师管理', icon: 'Avatar' },
    'account-management': { name: '账号管理', icon: 'Key' },
    'academic-management': { name: '教学管理', icon: 'School' },
    'colleges': { name: '学院管理', icon: 'OfficeBuilding' },
    'classes': { name: '班级管理', icon: 'School' },
    'grade-management': { name: '年级管理', icon: 'Calendar' },
    'major-management': { name: '专业管理', icon: 'Reading' },
    'course-management': { name: '课程管理', icon: 'Document' },
    'grades': { name: '成绩管理', icon: 'TrendCharts' },
    'statistics': { name: '数据统计', icon: 'DataAnalysis' },
    'leave-data': { name: '请假数据', icon: 'Calendar' },
    'repair-data': { name: '报修数据', icon: 'Tools' },
    'system': { name: '系统管理', icon: 'Setting' },
    'settings': { name: '系统设置', icon: 'Setting' },
    'logs': { name: '操作日志', icon: 'Document' },
    'permissions': { name: '权限管理', icon: 'Key' },
    'teacher': { name: '教师权限', icon: 'Avatar' },
    'student': { name: '学生权限', icon: 'UserFilled' },
    'points': { name: '权限点', icon: 'Management' },
    'profile': { name: '个人中心', icon: 'User' }
  }
  
  // 定义页面到父级分组的映射
  const pageToParentMap = {
    'students': 'user-management',
    'teachers': 'user-management', 
    'account-management': 'user-management',
    'colleges': 'academic-management',
    'classes': 'academic-management',
    'grade-management': 'academic-management',
    'major-management': 'academic-management',
    'course-management': 'academic-management',
    'grades': 'academic-management',
    'leave-data': 'statistics',
    'repair-data': 'statistics',
    'teacher': 'permissions',
    'student': 'permissions',
    'points': 'permissions',
    'settings': 'system',
    'logs': 'system'
  }
  
  // 构建面包屑数组
  const breadcrumbItems = []
  
  // 如果是管理后台路径，总是添加"管理后台"
  if (pathArray[0] === 'admin') {
    breadcrumbItems.push({
      name: breadcrumbMap['admin'].name,
      path: '/admin',
      icon: breadcrumbMap['admin'].icon
    })
    
    // 添加其他路径段
    for (let i = 1; i < pathArray.length; i++) {
      const path = pathArray[i]
      
      // 检查是否需要插入父级分组
      const parentGroup = pageToParentMap[path]
      if (parentGroup && i === 1) {
        // 插入父级分组
        const parentInfo = breadcrumbMap[parentGroup]
        if (parentInfo) {
          breadcrumbItems.push({
            name: parentInfo.name,
            path: '/admin',
            icon: parentInfo.icon
          })
        }
      }
      
      const breadcrumbInfo = breadcrumbMap[path]
      if (breadcrumbInfo) {
        breadcrumbItems.push({
          name: breadcrumbInfo.name,
          path: '/' + pathArray.slice(0, i + 1).join('/'),
          icon: breadcrumbInfo.icon
        })
      } else {
        breadcrumbItems.push({
          name: path,
          path: '/' + pathArray.slice(0, i + 1).join('/')
        })
      }
    }
  } else {
    // 非管理后台路径的处理
    pathArray.forEach((path, index) => {
      const breadcrumbInfo = breadcrumbMap[path]
      if (breadcrumbInfo) {
        breadcrumbItems.push({
          name: breadcrumbInfo.name,
          path: '/' + pathArray.slice(0, index + 1).join('/'),
          icon: breadcrumbInfo.icon
        })
      } else {
        breadcrumbItems.push({
          name: path,
          path: '/' + pathArray.slice(0, index + 1).join('/')
        })
      }
    })
  }
  
  return breadcrumbItems
})

const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
}

const handleUserCommand = (command) => {
  switch (command) {
    case 'profile':
      router.push('/admin/profile')
      break
    case 'settings':
      router.push('/admin/system-settings')
      break
    case 'logout':
      handleLogout()
      break
  }
}

// 处理菜单点击
const handleMenuClick = (path) => {
  console.log('菜单点击:', path)
  router.push(path)
}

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
    router.push('/admin/login')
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
</script>

<style scoped>
.admin-layout {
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
  color: #3498db;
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
.admin-layout .sidebar-menu .el-menu-item:hover,
.admin-layout .sidebar-menu .el-sub-menu__title:hover {
  color: #2c3e50 !important;
}

.admin-layout .sidebar-menu .el-menu-item:hover span,
.admin-layout .sidebar-menu .el-sub-menu__title:hover span {
  color: #2c3e50 !important;
}

.admin-layout .sidebar-menu .el-menu-item:hover .el-icon,
.admin-layout .sidebar-menu .el-sub-menu__title:hover .el-icon {
  color: #2c3e50 !important;
}

.admin-layout .sidebar-menu .el-menu-item:hover *,
.admin-layout .sidebar-menu .el-sub-menu__title:hover * {
  color: #2c3e50 !important;
}

/* 首页激活状态 - 白色背景，黑色文字，无移动，无圆角 */
.sidebar-menu .el-menu-item.is-active[data-index="/admin/dashboard"] {
  background: #ffffff !important;
  color: #2c3e50 !important;
  transform: none !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1) !important;
  border: none !important;
  outline: none !important;
  border-radius: 0 !important;
}

/* 首页激活时文字和图标变黑色 */
.sidebar-menu .el-menu-item.is-active[data-index="/admin/dashboard"] span {
  color: #2c3e50 !important;
}

.sidebar-menu .el-menu-item.is-active[data-index="/admin/dashboard"] .el-icon {
  color: #2c3e50 !important;
}

/* 其他菜单项激活状态 - 保持原有样式，白色文字 */
.sidebar-menu .el-menu-item.is-active:not([data-index="/admin/dashboard"]) {
  background: #3498db !important;
  color: #ffffff !important;
  transform: translateX(4px) !important;
  box-shadow: 0 2px 8px rgba(52, 152, 219, 0.3) !important;
  border: none !important;
  outline: none !important;
}

.sidebar-menu .el-menu-item.is-active:not([data-index="/admin/dashboard"]) span {
  color: #ffffff !important;
}

.sidebar-menu .el-menu-item.is-active:not([data-index="/admin/dashboard"]) .el-icon {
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
.admin-layout .sidebar-menu .el-sub-menu .el-menu-item:hover,
.admin-layout .sidebar-menu .el-sub-menu .el-menu-item:hover span,
.admin-layout .sidebar-menu .el-sub-menu .el-menu-item:hover .el-icon,
.admin-layout .sidebar-menu .el-sub-menu .el-menu-item:hover * {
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
.admin-layout .sidebar-menu .el-sub-menu__title,
.admin-layout .sidebar-menu .el-sub-menu__title span,
.admin-layout .sidebar-menu .el-sub-menu__title * {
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
.sidebar-menu .el-menu-item.is-active[data-index="/admin/dashboard"] * {
  color: #2c3e50 !important;
}

.sidebar-menu .el-menu-item.is-active:not([data-index="/admin/dashboard"]) * {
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
  position: relative;
  z-index: 1001;
  margin-left: 250px;
  transition: margin-left 0.3s ease;
}

.header.collapsed {
  margin-left: 64px;
}

.header-left {
  flex: 1;
  display: flex;
  align-items: center;
  padding-left: 20px;
}

.breadcrumb-nav {
  font-size: 14px;
  font-weight: 500;
}

.breadcrumb-nav .el-breadcrumb__item {
  color: #606266;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: color 0.3s ease;
}

.breadcrumb-nav .el-breadcrumb__item:hover {
  color: #409eff;
}

.breadcrumb-nav .el-breadcrumb__item:last-child {
  color: #303133;
  font-weight: 600;
}

.breadcrumb-icon {
  font-size: 14px;
  margin-right: 2px;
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
