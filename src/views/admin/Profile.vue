<template>
  <div class="profile-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1>个人中心</h1>
      <p>管理员个人信息管理与查看</p>
    </div>

    <!-- 用户基本信息卡片 -->
    <el-card class="profile-header-card">
      <div class="profile-header">
        <div class="avatar-container">
          <div class="avatar-wrapper">
            <el-avatar :size="120" :src="userInfo.avatar" class="user-avatar">
              <el-icon><User /></el-icon>
            </el-avatar>
          </div>
          <div class="user-info">
            <h1 class="user-name">{{ userInfo.name }}</h1>
            <div class="user-role-badge">
              <el-icon><Setting /></el-icon>
              <span>管理员</span>
            </div>
            <p class="user-id">{{ userInfo.id }}</p>
            <div class="status-indicator">
              <div class="status-dot active"></div>
              <span>在线</span>
            </div>
          </div>
        </div>
        
        <div class="action-buttons">
          <el-button type="primary" @click="showEditDialog = true">
            <el-icon><Edit /></el-icon>
            <span>编辑资料</span>
          </el-button>
        </div>
      </div>
    </el-card>

    <!-- 信息卡片区域 -->
    <el-row :gutter="20" class="info-cards">
      <!-- 基本信息卡片 -->
      <el-col :span="12">
        <el-card class="info-card">
          <template #header>
            <div class="card-header">
              <el-icon class="header-icon"><UserFilled /></el-icon>
              <span>基本信息</span>
            </div>
          </template>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="姓名">{{ userInfo.name }}</el-descriptions-item>
            <el-descriptions-item label="工号">{{ userInfo.id }}</el-descriptions-item>
            <el-descriptions-item label="性别">{{ userInfo.gender }}</el-descriptions-item>
            <el-descriptions-item label="出生日期">{{ userInfo.birthday }}</el-descriptions-item>
            <el-descriptions-item label="联系电话">{{ userInfo.phone }}</el-descriptions-item>
            <el-descriptions-item label="邮箱">{{ userInfo.email }}</el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>

      <!-- 工作信息卡片 -->
      <el-col :span="12">
        <el-card class="info-card">
          <template #header>
            <div class="card-header">
              <el-icon class="header-icon"><OfficeBuilding /></el-icon>
              <span>工作信息</span>
            </div>
          </template>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="部门">{{ userInfo.department }}</el-descriptions-item>
            <el-descriptions-item label="职位">{{ userInfo.position }}</el-descriptions-item>
            <el-descriptions-item label="入职时间">{{ userInfo.hireDate }}</el-descriptions-item>
            <el-descriptions-item label="工作年限">{{ userInfo.workYears }}</el-descriptions-item>
            <el-descriptions-item label="权限级别">{{ userInfo.permissionLevel }}</el-descriptions-item>
            <el-descriptions-item label="最后登录">{{ userInfo.lastLogin }}</el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>
    </el-row>

    <!-- 统计信息卡片 -->
    <el-row :gutter="20" class="stats-cards">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">
              <el-icon><UserFilled /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ adminStats.totalUsers }}</div>
              <div class="stat-label">总用户数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">
              <el-icon><School /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ adminStats.totalCourses }}</div>
              <div class="stat-label">总课程数</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ adminStats.totalApplications }}</div>
              <div class="stat-label">待处理申请</div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon">
              <el-icon><Calendar /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ adminStats.systemUptime }}</div>
              <div class="stat-label">系统运行天数</div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 编辑资料对话框 -->
    <el-dialog
      v-model="showEditDialog"
      title="编辑个人资料"
      width="600px"
      :before-close="handleClose"
    >
      <el-form
        ref="editFormRef"
        :model="editForm"
        :rules="editRules"
        label-width="100px"
      >
        <el-form-item label="姓名" prop="name">
          <el-input v-model="editForm.name" />
        </el-form-item>
        <el-form-item label="性别" prop="gender">
          <el-select v-model="editForm.gender" placeholder="请选择性别">
            <el-option label="男" value="男" />
            <el-option label="女" value="女" />
          </el-select>
        </el-form-item>
        <el-form-item label="出生日期" prop="birthday">
          <el-date-picker
            v-model="editForm.birthday"
            type="date"
            placeholder="选择日期"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
          />
        </el-form-item>
        <el-form-item label="联系电话" prop="phone">
          <el-input v-model="editForm.phone" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="editForm.email" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="showEditDialog = false">取消</el-button>
          <el-button type="primary" @click="saveProfile">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { User, UserFilled, OfficeBuilding, School, Document, Calendar, Setting, Edit } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

// 用户信息
const userInfo = computed(() => {
  const user = authStore.user
  return {
    id: user?.id || 'A001',
    name: user?.name || '管理员',
    avatar: user?.avatar || '',
    gender: '男',
    birthday: '1985-03-20',
    phone: '13800138000',
    email: 'admin@example.com',
    department: '教务处',
    position: '系统管理员',
    hireDate: '2020-09-01',
    workYears: '4年',
    permissionLevel: '超级管理员',
    lastLogin: '2025-01-27 10:30:00'
  }
})

// 管理员统计
const adminStats = reactive({
  totalUsers: 1250,
  totalCourses: 156,
  totalApplications: 23,
  systemUptime: 365
})

// 编辑相关
const showEditDialog = ref(false)
const editFormRef = ref()
const editForm = reactive({
  name: '',
  gender: '',
  birthday: '',
  phone: '',
  email: ''
})

const editRules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  gender: [
    { required: true, message: '请选择性别', trigger: 'change' }
  ],
  phone: [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
  ],
  email: [
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ]
}

// 初始化编辑表单
const initEditForm = () => {
  editForm.name = userInfo.value.name
  editForm.gender = userInfo.value.gender
  editForm.birthday = userInfo.value.birthday
  editForm.phone = userInfo.value.phone
  editForm.email = userInfo.value.email
}

// 保存个人资料
const saveProfile = async () => {
  try {
    await editFormRef.value.validate()
    
    // 这里应该调用API保存数据
    ElMessage.success('个人资料保存成功！')
    showEditDialog.value = false
    
    // 更新用户信息
    // authStore.updateUser(editForm)
  } catch (error) {
    console.error('保存失败:', error)
  }
}

// 关闭对话框
const handleClose = (done) => {
  done()
}

// 组件挂载时初始化
onMounted(() => {
  initEditForm()
})
</script>

<style scoped>
.profile-page {
  padding: 20px;
  background: #f5f5f5;
  min-height: 100vh;
}

.page-header {
  margin-bottom: 20px;
}

.page-header h1 {
  margin: 0;
  color: #333;
  font-size: 24px;
}

.page-header p {
  margin: 5px 0 0 0;
  color: #666;
  font-size: 14px;
}

.profile-header-card {
  margin-bottom: 20px;
}

.profile-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.avatar-container {
  display: flex;
  align-items: center;
}

.avatar-wrapper {
  margin-right: 20px;
}

.user-avatar {
  border: 3px solid #409eff;
}

.user-info h1 {
  margin: 0 0 10px 0;
  color: #333;
  font-size: 24px;
}

.user-role-badge {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  color: #409eff;
  font-weight: 500;
}

.user-role-badge .el-icon {
  margin-right: 5px;
}

.user-id {
  margin: 0 0 8px 0;
  color: #666;
  font-size: 14px;
}

.status-indicator {
  display: flex;
  align-items: center;
  color: #67c23a;
  font-size: 14px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 5px;
}

.status-dot.active {
  background-color: #67c23a;
}

.action-buttons {
  display: flex;
  gap: 10px;
}

.info-cards {
  margin-bottom: 20px;
}

.info-card {
  height: 100%;
}

.card-header {
  display: flex;
  align-items: center;
  font-weight: 500;
}

.header-icon {
  margin-right: 8px;
  color: #409eff;
}

.stats-cards {
  margin-bottom: 20px;
}

.stat-card {
  height: 100%;
}

.stat-content {
  display: flex;
  align-items: center;
  padding: 10px 0;
}

.stat-icon {
  margin-right: 15px;
  font-size: 24px;
  color: #409eff;
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>

