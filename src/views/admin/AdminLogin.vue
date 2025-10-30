<template>
  <div class="admin-login-page">
    <!-- 左侧品牌区域 -->
    <div class="brand-section">
      <div class="brand-content">
        <div class="logo-container">
          <el-icon class="logo-icon"><Setting /></el-icon>
        </div>
        <div class="brand-text">
          <h1>EduVision Elite</h1>
          <p>智慧管理后台</p>
        </div>
        <div class="admin-features">
          <h3>管理员功能</h3>
          <div class="features-grid">
            <div class="feature-item">
              <el-icon><Check /></el-icon>
              <span>系统管理配置</span>
            </div>
            <div class="feature-item">
              <el-icon><Check /></el-icon>
              <span>用户账号管理</span>
            </div>
            <div class="feature-item">
              <el-icon><Check /></el-icon>
              <span>教学数据管理</span>
            </div>
            <div class="feature-item">
              <el-icon><Check /></el-icon>
              <span>数据统计分析</span>
            </div>
            <div class="feature-item">
              <el-icon><Check /></el-icon>
              <span>系统监控维护</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 右侧登录表单区域 -->
    <div class="login-section">
      <div class="login-container">
        <div class="login-header">
          <h2>管理员登录</h2>
          <p>请输入管理员账号和密码</p>
        </div>
        
        <el-form :model="loginForm" :rules="rules" ref="loginFormRef" @submit.prevent="handleLogin" class="login-form">
          <el-form-item prop="username">
            <el-input
              v-model="loginForm.username"
              placeholder="请输入管理员账号"
              prefix-icon="User"
              size="large"
              class="login-input"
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
              class="login-input"
            />
          </el-form-item>
          
          <el-form-item>
            <el-button
              type="primary"
              size="large"
              class="login-button"
              :loading="loading"
              @click="handleLogin"
            >
              {{ loading ? '登录中...' : '登录' }}
            </el-button>
          </el-form-item>
        </el-form>
        
        <div class="login-footer">
          <el-button type="text" @click="goToUserLogin" class="back-button">
            <el-icon><ArrowLeft /></el-icon>
            返回首页
          </el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Setting, Check, ArrowLeft } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const loginFormRef = ref()
const loading = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const rules = {
  username: [
    { required: true, message: '请输入管理员账号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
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
      userType: 'admin'
    })
    
    if (result.success) {
      ElMessage.success('登录成功！')
      router.push('/admin/dashboard')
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

// 跳转到用户登录
const goToUserLogin = () => {
  router.push('/login')
}
</script>

<style scoped>
.admin-login-page {
  min-height: 100vh;
  display: flex;
  background: #f5f7fa;
}

/* 左侧品牌区域 */
.brand-section {
  flex: 0 0 40%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.brand-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
  opacity: 0.3;
}

.brand-content {
  position: relative;
  z-index: 1;
  text-align: center;
  color: white;
  padding: 40px;
}

.logo-container {
  margin-bottom: 30px;
}

.logo-icon {
  font-size: 64px;
  color: rgba(255, 255, 255, 0.9);
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
}

.brand-text h1 {
  margin: 0 0 10px 0;
  font-size: 32px;
  font-weight: 700;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.brand-text p {
  margin: 0 0 40px 0;
  font-size: 16px;
  opacity: 0.9;
  font-weight: 300;
}

.admin-features {
  text-align: left;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 30px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.admin-features h3 {
  margin: 0 0 20px 0;
  font-size: 20px;
  font-weight: 600;
  text-align: center;
}

.features-grid {
  display: grid;
  gap: 12px;
}

.feature-item {
  display: flex;
  align-items: center;
  font-size: 14px;
  opacity: 0.9;
}

.feature-item .el-icon {
  color: #67C23A;
  margin-right: 10px;
  font-size: 16px;
}

/* 右侧登录区域 */
.login-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

.login-container {
  width: 100%;
  max-width: 400px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  padding: 40px;
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
}

.login-header h2 {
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
  margin-bottom: 30px;
}

.login-input {
  margin-bottom: 20px;
}

.login-input :deep(.el-input__wrapper) {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e4e7ed;
  transition: all 0.3s ease;
}

.login-input :deep(.el-input__wrapper:hover) {
  border-color: #409eff;
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.15);
}

.login-input :deep(.el-input__wrapper.is-focus) {
  border-color: #409eff;
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.2);
}

.login-button {
  width: 100%;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 8px;
  background: linear-gradient(135deg, #409eff 0%, #667eea 100%);
  border: none;
  box-shadow: 0 4px 15px rgba(64, 158, 255, 0.3);
  transition: all 0.3s ease;
}

.login-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(64, 158, 255, 0.4);
}

.login-button:active {
  transform: translateY(0);
}

.login-footer {
  text-align: center;
}

.back-button {
  color: #909399;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 0 auto;
}

.back-button:hover {
  color: #409eff;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .admin-login-page {
    flex-direction: column;
  }
  
  .brand-section {
    flex: 0 0 auto;
    min-height: 300px;
  }
  
  .brand-content {
    padding: 20px;
  }
  
  .logo-icon {
    font-size: 48px;
  }
  
  .brand-text h1 {
    font-size: 24px;
  }
  
  .admin-features {
    padding: 20px;
  }
  
  .login-section {
    padding: 20px;
  }
  
  .login-container {
    padding: 30px 20px;
  }
}

@media (max-width: 480px) {
  .login-container {
    margin: 0 10px;
    padding: 20px 15px;
  }
  
  .login-header h2 {
    font-size: 24px;
  }
}
</style>