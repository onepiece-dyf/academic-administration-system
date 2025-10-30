<template>
  <div class="profile-page">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1>个人中心</h1>
      <p>个人信息管理与查看</p>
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
              <el-icon><component :is="getRoleIcon(userInfo.role)" /></el-icon>
              <span>{{ getRoleText(userInfo.role) }}</span>
            </div>
            <p class="user-id">{{ userInfo.id }}</p>
            <div class="status-indicator">
              <div class="status-dot" :class="userInfo.status"></div>
              <span>{{ userInfo.status === 'active' ? '在线' : '离线' }}</span>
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
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">
                <el-icon><User /></el-icon>
                <span>姓名</span>
              </div>
              <div class="info-value">{{ userInfo.name }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><User /></el-icon>
                <span>性别</span>
              </div>
              <div class="info-value">{{ userInfo.gender }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><Phone /></el-icon>
                <span>联系电话</span>
              </div>
              <div class="info-value">{{ userInfo.phone || '未设置' }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><Message /></el-icon>
                <span>邮箱</span>
              </div>
              <div class="info-value">{{ userInfo.email || '未设置' }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><OfficeBuilding /></el-icon>
                <span>学院</span>
              </div>
              <div class="info-value">{{ userInfo.collegeName || '未设置' }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><CircleCheck /></el-icon>
                <span>状态</span>
              </div>
              <div class="info-value">
                <el-tag :type="userInfo.status === 'active' ? 'success' : 'warning'">
                  {{ userInfo.status === 'active' ? '在职' : '离职' }}
                </el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 教师信息卡片 -->
      <el-col :span="12" v-if="userInfo.role === 'teacher'">
        <el-card class="info-card">
          <template #header>
            <div class="card-header">
              <el-icon class="header-icon teacher"><Avatar /></el-icon>
              <span>教师信息</span>
            </div>
          </template>
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">
                <el-icon><Key /></el-icon>
                <span>工号</span>
              </div>
              <div class="info-value">{{ userInfo.teacherNo }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><Medal /></el-icon>
                <span>职称</span>
              </div>
              <div class="info-value">{{ userInfo.title }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><Calendar /></el-icon>
                <span>入职时间</span>
              </div>
              <div class="info-value">{{ userInfo.hireDate || '未设置' }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><Reading /></el-icon>
                <span>研究方向</span>
              </div>
              <div class="info-value">{{ userInfo.researchArea || '未设置' }}</div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 学生信息卡片 -->
      <el-col :span="12" v-if="userInfo.role === 'student'">
        <el-card class="info-card">
          <template #header>
            <div class="card-header">
              <el-icon class="header-icon student"><User /></el-icon>
              <span>学生信息</span>
            </div>
          </template>
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">
                <el-icon><Key /></el-icon>
                <span>学号</span>
              </div>
              <div class="info-value">{{ userInfo.studentNo }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><Reading /></el-icon>
                <span>专业</span>
              </div>
              <div class="info-value">{{ userInfo.major }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><Calendar /></el-icon>
                <span>年级</span>
              </div>
              <div class="info-value">{{ userInfo.grade }}级</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><School /></el-icon>
                <span>班级</span>
              </div>
              <div class="info-value">{{ userInfo.className || '未分配' }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><Clock /></el-icon>
                <span>入学时间</span>
              </div>
              <div class="info-value">{{ userInfo.enrollmentDate || '未设置' }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><CircleCheck /></el-icon>
                <span>学籍状态</span>
              </div>
              <div class="info-value">
                <el-tag :type="getStudentStatusType(userInfo.studentStatus)">
                  {{ getStudentStatusText(userInfo.studentStatus) }}
                </el-tag>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 管理员信息卡片 -->
      <el-col :span="12" v-if="userInfo.role === 'admin'">
        <el-card class="info-card">
          <template #header>
            <div class="card-header">
              <el-icon class="header-icon admin"><Setting /></el-icon>
              <span>管理员信息</span>
            </div>
          </template>
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">
                <el-icon><Key /></el-icon>
                <span>管理员ID</span>
              </div>
              <div class="info-value">{{ userInfo.adminId }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><Setting /></el-icon>
                <span>权限级别</span>
              </div>
              <div class="info-value">
                <el-tag type="danger">超级管理员</el-tag>
              </div>
            </div>
            <div class="info-item">
              <div class="info-label">
                <el-icon><Clock /></el-icon>
                <span>创建时间</span>
              </div>
              <div class="info-value">{{ userInfo.createTime || '未设置' }}</div>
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
      class="edit-dialog"
      :close-on-click-modal="false"
    >
      <div class="dialog-header">
        <div class="header-icon">
          <el-icon><Edit /></el-icon>
        </div>
        <h3>编辑个人资料</h3>
        <p>更新您的个人信息</p>
      </div>
      
      <el-form :model="editForm" :rules="editRules" ref="editFormRef" class="edit-form">
        <div class="form-section">
          <h4>基本信息</h4>
          <el-form-item label="姓名" prop="name">
            <el-input v-model="editForm.name" placeholder="请输入姓名" />
          </el-form-item>
          <el-form-item label="性别" prop="gender">
            <el-select v-model="editForm.gender" placeholder="请选择性别">
              <el-option label="男" value="男" />
              <el-option label="女" value="女" />
            </el-select>
          </el-form-item>
          <el-form-item label="联系电话" prop="phone">
            <el-input v-model="editForm.phone" placeholder="请输入联系电话" />
          </el-form-item>
          <el-form-item label="邮箱" prop="email">
            <el-input v-model="editForm.email" placeholder="请输入邮箱" />
          </el-form-item>
        </div>
        
        <div class="form-section" v-if="userInfo.role === 'teacher'">
          <h4>专业信息</h4>
          <el-form-item label="研究方向" prop="researchArea">
            <el-input 
              v-model="editForm.researchArea" 
              type="textarea" 
              :rows="3"
              placeholder="请输入研究方向"
            />
          </el-form-item>
        </div>
      </el-form>
      
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="showEditDialog = false" class="cancel-btn">取消</el-button>
          <el-button type="primary" @click="handleSave" class="save-btn">
            <el-icon><Check /></el-icon>
            保存更改
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { ElMessage } from 'element-plus'
import { 
  Edit, User, UserFilled, Phone, Message, OfficeBuilding, 
  CircleCheck, Avatar, Key, Medal, Calendar, Reading, 
  School, Clock, Setting, Star, Share, Check, Document
} from '@element-plus/icons-vue'

const authStore = useAuthStore()
const showEditDialog = ref(false)
const editFormRef = ref()

// 用户信息
const userInfo = ref({
  name: '',
  role: '',
  id: '',
  gender: '',
  phone: '',
  email: '',
  collegeName: '',
  status: 'active',
  avatar: '',
  // 教师信息
  teacherNo: '',
  title: '',
  hireDate: '',
  researchArea: '',
  // 学生信息
  studentNo: '',
  major: '',
  grade: '',
  className: '',
  enrollmentDate: '',
  studentStatus: 'active',
  // 管理员信息
  adminId: '',
  createTime: ''
})

// 编辑表单
const editForm = reactive({
  name: '',
  gender: '',
  phone: '',
  email: '',
  researchArea: ''
})

// 表单验证规则
const editRules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  email: [
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ]
}

// 获取角色文本
const getRoleText = (role) => {
  const roleMap = {
    admin: '系统管理员',
    teacher: '教师',
    student: '学生'
  }
  return roleMap[role] || '未知角色'
}

// 获取角色图标
const getRoleIcon = (role) => {
  const iconMap = {
    admin: 'Setting',
    teacher: 'Avatar',
    student: 'User'
  }
  return iconMap[role] || 'User'
}

// 获取学生状态类型
const getStudentStatusType = (status) => {
  const typeMap = {
    active: 'success',
    graduated: 'info',
    suspended: 'warning',
    expelled: 'danger'
  }
  return typeMap[status] || 'info'
}

// 获取学生状态文本
const getStudentStatusText = (status) => {
  const textMap = {
    active: '在读',
    graduated: '已毕业',
    suspended: '休学',
    expelled: '退学'
  }
  return textMap[status] || '未知'
}

// 加载用户信息
const loadUserInfo = async () => {
  try {
    const currentUser = authStore.user
    
    if (!currentUser) {
      ElMessage.error('用户信息获取失败')
      return
    }

    // 从真实数据库获取详细信息
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    await dbService.connect()

    let detailedInfo = null

    // 根据角色获取详细信息
    if (currentUser.role === 'teacher') {
      detailedInfo = dbService.data.teachers.find(t => t.teacher_no === currentUser.username)
      if (detailedInfo) {
        const college = dbService.data.colleges.find(c => c.id === detailedInfo.college_id)
        userInfo.value = {
          ...userInfo.value,
          name: detailedInfo.name,
          role: 'teacher',
          id: detailedInfo.teacher_no,
          gender: detailedInfo.gender,
          phone: `138${String(detailedInfo.id).padStart(8, '0')}`,
          email: `${detailedInfo.name.toLowerCase()}@university.edu.cn`,
          collegeName: college?.name || '未知学院',
          status: detailedInfo.status === '在职' ? 'active' : 'inactive',
          teacherNo: detailedInfo.teacher_no,
          title: detailedInfo.title,
          hireDate: '2020-09-01',
          researchArea: '计算机科学、人工智能'
        }
      }
    } else if (currentUser.role === 'student') {
      detailedInfo = dbService.data.students.find(s => s.student_no === currentUser.username)
      if (detailedInfo) {
        const college = dbService.data.colleges.find(c => c.id === detailedInfo.college_id)
        const classInfo = dbService.data.classes.find(c => c.id === detailedInfo.class_id)
        userInfo.value = {
          ...userInfo.value,
          name: detailedInfo.name,
          role: 'student',
          id: detailedInfo.student_no,
          gender: detailedInfo.gender,
          phone: `138${String(detailedInfo.id).padStart(8, '0')}`,
          email: `${detailedInfo.name.toLowerCase()}@student.university.edu.cn`,
          collegeName: college?.name || '未知学院',
          status: detailedInfo.status === '在读' ? 'active' : 'inactive',
          studentNo: detailedInfo.student_no,
          major: detailedInfo.major,
          grade: detailedInfo.grade,
          className: classInfo?.name || '未分配',
          enrollmentDate: `${detailedInfo.grade}-09-01`,
          studentStatus: detailedInfo.status === '在读' ? 'active' : 'graduated'
        }
      }
    } else if (currentUser.role === 'admin') {
      userInfo.value = {
        ...userInfo.value,
        name: '系统管理员',
        role: 'admin',
        id: 'ADMIN001',
        gender: '男',
        phone: '13800000000',
        email: 'admin@university.edu.cn',
        collegeName: '系统管理',
        status: 'active',
        adminId: 'ADMIN001',
        createTime: '2024-01-01'
      }
    }

    // 初始化编辑表单
    editForm.name = userInfo.value.name
    editForm.gender = userInfo.value.gender
    editForm.phone = userInfo.value.phone
    editForm.email = userInfo.value.email
    editForm.researchArea = userInfo.value.researchArea || ''

  } catch (error) {
    console.error('加载用户信息失败:', error)
    ElMessage.error('加载用户信息失败')
  }
}

// 保存编辑
const handleSave = async () => {
  try {
    await editFormRef.value.validate()
    
    // 更新用户信息
    userInfo.value.name = editForm.name
    userInfo.value.gender = editForm.gender
    userInfo.value.phone = editForm.phone
    userInfo.value.email = editForm.email
    userInfo.value.researchArea = editForm.researchArea

    ElMessage.success('保存成功')
    showEditDialog.value = false
  } catch (error) {
    console.error('保存失败:', error)
  }
}

onMounted(() => {
  loadUserInfo()
})
</script>

<style scoped>
/* 主容器 */
.profile-page {
  padding: 20px;
  background: #f5f7fa;
  min-height: calc(100vh - 60px);
}

/* 页面标题 */
.page-header {
  margin-bottom: 20px;
}

.page-header h1 {
  margin: 0 0 8px 0;
  font-size: 28px;
  font-weight: 600;
  color: #1f2937;
}

.page-header p {
  margin: 0;
  color: #6b7280;
  font-size: 14px;
}

/* 用户头像和基本信息区域 */
.profile-header-card {
  margin-bottom: 20px;
}

.profile-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
}

.avatar-container {
  display: flex;
  align-items: center;
  gap: 20px;
}

.avatar-wrapper {
  position: relative;
}

.user-avatar {
  border: 3px solid #e5e7eb;
  transition: all 0.3s ease;
}

.user-avatar:hover {
  transform: scale(1.05);
  border-color: #3b82f6;
}

.user-info {
  flex: 1;
}

.user-name {
  margin: 0 0 8px 0;
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
}

.user-role-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #3b82f6;
  color: white;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  margin-bottom: 8px;
}

.user-id {
  margin: 0 0 8px 0;
  color: #6b7280;
  font-size: 14px;
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #6b7280;
  font-size: 12px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
}

.status-dot.inactive {
  background: #ef4444;
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  gap: 12px;
}

/* 信息卡片区域 */
.info-cards {
  margin-bottom: 20px;
}

.info-card {
  height: 100%;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: #1f2937;
}

.header-icon {
  width: 20px;
  height: 20px;
  color: #3b82f6;
}

.header-icon.teacher {
  color: #10b981;
}

.header-icon.student {
  color: #f59e0b;
}

.header-icon.admin {
  color: #ef4444;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.info-label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 500;
  color: #6b7280;
  font-size: 13px;
}

.info-label .el-icon {
  color: #9ca3af;
  width: 14px;
  height: 14px;
}

.info-value {
  color: #1f2937;
  font-size: 14px;
  font-weight: 500;
  padding: 8px 12px;
  background: #f9fafb;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
  transition: all 0.2s ease;
}

.info-value:hover {
  background: #f3f4f6;
  border-color: #d1d5db;
}

/* 编辑对话框 */
.edit-dialog :deep(.el-dialog) {
  border-radius: 12px;
}

.dialog-header {
  text-align: center;
  padding: 20px 20px 10px 20px;
  background: #f8fafc;
  border-bottom: 1px solid #e5e7eb;
}

.dialog-header .header-icon {
  width: 40px;
  height: 40px;
  background: #3b82f6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 12px auto;
  font-size: 18px;
  color: white;
}

.dialog-header h3 {
  margin: 0 0 4px 0;
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
}

.dialog-header p {
  margin: 0;
  color: #6b7280;
  font-size: 13px;
}

.edit-form {
  padding: 20px;
}

.form-section {
  margin-bottom: 20px;
}

.form-section h4 {
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  padding-bottom: 8px;
  border-bottom: 1px solid #e5e7eb;
}

.edit-form :deep(.el-form-item__label) {
  font-weight: 500;
  color: #374151;
}

.edit-form :deep(.el-input__wrapper) {
  border-radius: 6px;
  border: 1px solid #d1d5db;
  transition: all 0.2s ease;
}

.edit-form :deep(.el-input__wrapper:hover) {
  border-color: #9ca3af;
}

.edit-form :deep(.el-input__wrapper.is-focus) {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 20px 20px 20px;
  background: #f8fafc;
  border-top: 1px solid #e5e7eb;
}

.cancel-btn {
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: 500;
}

.save-btn {
  padding: 8px 16px;
  border-radius: 6px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .profile-page {
    padding: 16px;
  }
  
  .profile-header {
    flex-direction: column;
    gap: 16px;
    text-align: center;
  }
  
  .avatar-container {
    flex-direction: column;
    gap: 16px;
  }
  
  .user-name {
    font-size: 20px;
  }
  
  .action-buttons {
    width: 100%;
  }
  
  .info-cards {
    margin-bottom: 16px;
  }
  
  .info-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}

@media (max-width: 480px) {
  .profile-page {
    padding: 12px;
  }
  
  .user-avatar {
    width: 80px !important;
    height: 80px !important;
  }
  
  .user-name {
    font-size: 18px;
  }
  
  .edit-form {
    padding: 16px;
  }
  
  .dialog-footer {
    padding: 12px 16px 16px 16px;
  }
}
</style>