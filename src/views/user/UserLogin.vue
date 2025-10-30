<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-header">
        <h1>EduVision Elite</h1>
        <p>智慧教育管理系统</p>
      </div>
      
      <div class="login-form">
        <div class="form-tips">
          <p>请输入您的学号/工号和密码进行登录</p>
        </div>
        
        <el-form :model="loginForm" :rules="rules" ref="loginFormRef" @submit.prevent="handleLogin">
          <el-form-item prop="username">
            <el-input
              v-model="loginForm.username"
              placeholder="请输入学号/工号"
              prefix-icon="User"
              size="large"
            />
          </el-form-item>
          
          <el-form-item prop="password">
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="请输入密码"
              prefix-icon="Lock"
              size="large"
              show-password
            />
          </el-form-item>
          
          <el-form-item prop="userType">
            <el-select
              v-model="loginForm.userType"
              placeholder="请选择用户类型"
              size="large"
              style="width: 100%"
            >
              <el-option label="学生" value="student" />
              <el-option label="教师" value="teacher" />
            </el-select>
          </el-form-item>
          
          <el-form-item>
            <el-button
              type="primary"
              size="large"
              style="width: 100%"
              :loading="loading"
              @click="handleLogin"
            >
              {{ loading ? '登录中...' : '登录' }}
            </el-button>
          </el-form-item>
        </el-form>
        
        <div class="login-footer">
          <div class="admin-link">
            <el-button type="text" @click="goToAdminLogin">
              管理员登录
            </el-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const loginFormRef = ref()
const loading = ref(false)

const loginForm = reactive({
  username: '',
  password: '',
  userType: 'student'
})

const rules = {
  username: [
    { required: true, message: '请输入学号/工号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ],
  userType: [
    { required: true, message: '请选择用户类型', trigger: 'change' }
  ]
}

const handleLogin = async () => {
  if (!loginFormRef.value) return
  
  try {
    await loginFormRef.value.validate()
    loading.value = true
    
    // 使用认证状态管理进行登录
    const result = await authStore.login({
      username: loginForm.username,
      password: loginForm.password,
      userType: loginForm.userType
    })
    
    if (result.success) {
      ElMessage.success('登录成功！')
      
      // 根据用户类型跳转到不同页面
      if (loginForm.userType === 'teacher') {
        router.push('/teacher/dashboard')
      } else {
        router.push('/student/dashboard')
      }
    } else {
      ElMessage.error(result.error || '登录失败')
    }
  } catch (error) {
    console.error('登录失败:', error)
    ElMessage.error('登录失败，请重试')
  } finally {
    loading.value = false
  }
}

// 跳转到管理员登录
const goToAdminLogin = () => {
  router.push('/admin/login')
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.login-container {
  background: white;
  border-radius: 12px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  padding: 40px;
  width: 100%;
  max-width: 400px;
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-header h1 {
  margin: 0 0 10px 0;
  color: #303133;
  font-size: 28px;
  font-weight: 600;
}

.login-header p {
  margin: 0;
  color: #606266;
  font-size: 14px;
}

.login-form {
  margin-bottom: 20px;
}

.form-tips {
  text-align: center;
  margin-bottom: 20px;
  padding: 15px;
  background: #f0f9ff;
  border-radius: 8px;
  border-left: 4px solid #409eff;
}

.form-tips p {
  margin: 0;
  color: #606266;
  font-size: 14px;
  line-height: 1.5;
}

.login-footer {
  border-top: 1px solid #f0f0f0;
  padding-top: 20px;
  text-align: center;
}

.el-form-item {
  margin-bottom: 20px;
}

.el-button {
  height: 45px;
  font-size: 16px;
  font-weight: 500;
}

.el-input {
  height: 45px;
}

.el-input__inner {
  height: 45px;
  line-height: 45px;
}

.el-select {
  height: 45px;
}

.el-select .el-input__inner {
  height: 45px;
  line-height: 45px;
}
</style>