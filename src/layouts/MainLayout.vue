<template>
  <el-container class="layout-container">
    <!-- 侧边栏 -->
    <el-aside :width="isCollapse ? '64px' : '200px'" class="sidebar">
      <div class="logo">
        <h3 v-if="!isCollapse">教务系统</h3>
        <h3 v-else>教务</h3>
      </div>
      
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        :unique-opened="true"
        router
        class="sidebar-menu"
      >
        <!-- 首页 -->
        <el-menu-item index="/dashboard">
          <el-icon><House /></el-icon>
          <span>首页</span>
        </el-menu-item>

        <!-- 管理员功能 -->
        <template v-if="canAccess(['admin'])">
          <!-- 用户管理 -->
          <el-sub-menu index="user-management">
            <template #title>
              <el-icon><UserFilled /></el-icon>
              <span>用户管理</span>
            </template>
            <el-menu-item index="/dashboard/students">
              <el-icon><User /></el-icon>
              <span>学生管理</span>
            </el-menu-item>
            <el-menu-item index="/dashboard/teachers">
              <el-icon><Avatar /></el-icon>
              <span>教师管理</span>
            </el-menu-item>
          </el-sub-menu>

          <!-- 账号管理 -->
          <el-sub-menu index="account-management">
            <template #title>
              <el-icon><Key /></el-icon>
              <span>账号管理</span>
            </template>
            <el-menu-item index="/dashboard/account-management">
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
            <el-menu-item index="/dashboard/colleges">
              <el-icon><OfficeBuilding /></el-icon>
              <span>学院管理</span>
            </el-menu-item>
            <el-menu-item index="/dashboard/classes">
              <el-icon><School /></el-icon>
              <span>班级管理</span>
            </el-menu-item>
            <el-menu-item index="/dashboard/grade-management">
              <el-icon><Calendar /></el-icon>
              <span>年级管理</span>
            </el-menu-item>
            <el-menu-item index="/dashboard/major-management">
              <el-icon><Reading /></el-icon>
              <span>专业管理</span>
            </el-menu-item>
            <el-menu-item index="/dashboard/course-management">
              <el-icon><Management /></el-icon>
              <span>课程管理</span>
            </el-menu-item>
            <el-menu-item index="/dashboard/grades">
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
            <el-menu-item index="/dashboard/permissions/teacher">
              <el-icon><Avatar /></el-icon>
              <span>教师权限</span>
            </el-menu-item>
            <el-menu-item index="/dashboard/permissions/student">
              <el-icon><UserFilled /></el-icon>
              <span>学生权限</span>
            </el-menu-item>
            <el-menu-item index="/dashboard/permissions/points">
              <el-icon><Setting /></el-icon>
              <span>权限点</span>
            </el-menu-item>
          </el-sub-menu>
        </template>

        <!-- 教师功能 -->
        <template v-if="canAccess(['teacher'])">
          <el-menu-item index="/dashboard/classes">
            <el-icon><School /></el-icon>
            <span>班级管理</span>
          </el-menu-item>
          <el-menu-item index="/dashboard/grades">
            <el-icon><Document /></el-icon>
            <span>成绩管理</span>
          </el-menu-item>
        </template>

        <!-- 学生功能 -->
        <template v-if="canAccess(['student'])">
          <!-- 学习管理 -->
          <el-sub-menu index="study-management">
            <template #title>
              <el-icon><Reading /></el-icon>
              <span>学习管理</span>
            </template>
            <el-menu-item index="/dashboard/schedule">
              <el-icon><Calendar /></el-icon>
              <span>我的课表</span>
            </el-menu-item>
            <el-menu-item index="/dashboard/course-selection">
              <el-icon><Select /></el-icon>
              <span>选课</span>
            </el-menu-item>
            <el-menu-item index="/dashboard/my-grades">
              <el-icon><Document /></el-icon>
              <span>我的成绩</span>
            </el-menu-item>
            <el-menu-item index="/dashboard/credits">
              <el-icon><Medal /></el-icon>
              <span>学分查询</span>
            </el-menu-item>
          </el-sub-menu>

          <!-- 申请服务 -->
          <el-sub-menu index="application-services">
            <template #title>
              <el-icon><EditPen /></el-icon>
              <span>申请服务</span>
            </template>
            <el-menu-item index="/dashboard/leave-application">
              <el-icon><EditPen /></el-icon>
              <span>请假申请</span>
            </el-menu-item>
            <el-menu-item index="/dashboard/repair">
              <el-icon><Tools /></el-icon>
              <span>报修申请</span>
            </el-menu-item>
          </el-sub-menu>
        </template>

        <!-- 个人中心 -->
        <el-menu-item index="/dashboard/profile">
          <el-icon><Setting /></el-icon>
          <span>个人中心</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 主内容区 -->
    <el-container>
      <!-- 顶部导航 -->
      <el-header class="header">
        <div class="header-left">
          <el-button
            type="text"
            @click="toggleCollapse"
            class="collapse-btn"
          >
            <el-icon><Fold v-if="!isCollapse" /><Expand v-else /></el-icon>
          </el-button>
        </div>

        <div class="header-right">
          <!-- 通知中心 -->
          <NotificationCenter />
          
          <el-dropdown @command="handleCommand">
            <span class="user-info">
              <el-icon><Avatar /></el-icon>
              <span>{{ authStore.user?.name }}</span>
              <el-icon><ArrowDown /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 主要内容 -->
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import NotificationCenter from '@/components/NotificationCenter.vue'
import { 
  House, UserFilled, User, Avatar, School, OfficeBuilding, 
  Management, Document, DataAnalysis, Reading, Calendar, 
  Select, Medal, EditPen, Tools, Setting, Fold, Expand, 
  ArrowDown, Key
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const isCollapse = ref(false)

const activeMenu = computed(() => route.path)

const canAccess = (roles) => {
  return roles.includes(authStore.userRole)
}

const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
}

const handleCommand = async (command) => {
  if (command === 'profile') {
    router.push('/dashboard/profile')
  } else if (command === 'logout') {
    try {
      await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
      authStore.logout()
      router.push('/login')
      ElMessage.success('已退出登录')
    } catch {
      // 用户取消
    }
  }
}
</script>

<style scoped>
.layout-container {
  height: 100vh;
}

.sidebar {
  background-color: #304156;
  transition: width 0.3s;
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  border-bottom: 1px solid #434a50;
}

.sidebar-menu {
  border: none;
  background-color: #304156;
}

/* 菜单项基础样式 */
.sidebar-menu .el-menu-item {
  color: #bfcbd9;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

/* 悬停效果 */
.sidebar-menu .el-menu-item:hover {
  background: linear-gradient(135deg, #263445 0%, #2c3e50 100%);
  color: #ffffff;
  transform: translateX(4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* 激活状态 */
.sidebar-menu .el-menu-item.is-active {
  background: linear-gradient(135deg, #409eff 0%, #5dade2 100%);
  color: #ffffff;
  box-shadow: 0 4px 16px rgba(64, 158, 255, 0.3);
  transform: translateX(4px);
}

.sidebar-menu .el-menu-item.is-active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(180deg, #67c23a 0%, #85ce61 100%);
  box-shadow: 0 0 8px rgba(103, 194, 58, 0.6);
}

/* 子菜单样式 */
.sidebar-menu .el-sub-menu .el-sub-menu__title {
  color: #bfcbd9;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
}

.sidebar-menu .el-sub-menu .el-sub-menu__title:hover {
  background: linear-gradient(135deg, #263445 0%, #2c3e50 100%);
  color: #ffffff;
  transform: translateX(4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* 子菜单展开状态 */
.sidebar-menu .el-sub-menu.is-opened .el-sub-menu__title {
  background: linear-gradient(135deg, #34495e 0%, #2c3e50 100%);
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* 子菜单项样式 */
.sidebar-menu .el-sub-menu .el-menu-item {
  padding-left: 50px !important;
  background-color: #2c3e50;
  border-left: 3px solid transparent;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.sidebar-menu .el-sub-menu .el-menu-item:hover {
  background: linear-gradient(135deg, #34495e 0%, #2c3e50 100%);
  color: #ffffff;
  border-left-color: #409eff;
  transform: translateX(8px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.sidebar-menu .el-sub-menu .el-menu-item.is-active {
  background: linear-gradient(135deg, #409eff 0%, #5dade2 100%);
  color: #ffffff;
  border-left-color: #67c23a;
  box-shadow: 0 4px 16px rgba(64, 158, 255, 0.3);
  transform: translateX(8px);
}

/* 图标动画 */
.sidebar-menu .el-menu-item .el-icon,
.sidebar-menu .el-sub-menu__title .el-icon {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.sidebar-menu .el-menu-item:hover .el-icon,
.sidebar-menu .el-sub-menu__title:hover .el-icon {
  transform: scale(1.1);
  color: #409eff;
}

.sidebar-menu .el-menu-item.is-active .el-icon {
  transform: scale(1.1);
  color: #ffffff;
}

/* 文字动画 */
.sidebar-menu .el-menu-item span,
.sidebar-menu .el-sub-menu__title span {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-weight: 500;
}

.sidebar-menu .el-menu-item:hover span,
.sidebar-menu .el-sub-menu__title:hover span {
  font-weight: 600;
}

/* 折叠状态下的样式 */
.sidebar-menu.el-menu--collapse .el-menu-item:hover,
.sidebar-menu.el-menu--collapse .el-sub-menu__title:hover {
  transform: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* 子菜单箭头动画 */
.sidebar-menu .el-sub-menu__icon-arrow {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.sidebar-menu .el-sub-menu.is-opened .el-sub-menu__icon-arrow {
  transform: rotate(180deg);
}

/* 点击波纹效果 */
.sidebar-menu .el-menu-item::after,
.sidebar-menu .el-sub-menu__title::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
  pointer-events: none;
}

.sidebar-menu .el-menu-item:active::after,
.sidebar-menu .el-sub-menu__title:active::after {
  width: 300px;
  height: 300px;
}

/* 加载动画 */
.sidebar-menu .el-menu-item,
.sidebar-menu .el-sub-menu__title {
  position: relative;
}

.sidebar-menu .el-menu-item::before,
.sidebar-menu .el-sub-menu__title::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  transition: left 0.5s;
}

.sidebar-menu .el-menu-item:hover::before,
.sidebar-menu .el-sub-menu__title:hover::before {
  left: 100%;
}

/* 响应式优化 */
@media (max-width: 768px) {
  .sidebar-menu .el-menu-item:hover,
  .sidebar-menu .el-sub-menu__title:hover {
    transform: none;
  }
  
  .sidebar-menu .el-sub-menu .el-menu-item:hover {
    transform: none;
  }
}

.header {
  background-color: white;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}

.header-left {
  display: flex;
  align-items: center;
}

.collapse-btn {
  font-size: 18px;
  color: #606266;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: #606266;
}

.user-info span {
  margin: 0 5px;
}

.main-content {
  background-color: #f5f5f5;
  padding: 20px;
}
</style>
