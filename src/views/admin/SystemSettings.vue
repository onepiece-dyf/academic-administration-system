<template>
  <div class="system-settings">
    <div class="page-header">
      <h1>系统设置</h1>
      <p>系统配置与参数管理</p>
    </div>

    <el-card class="settings-card">
      <template #header>
        <div class="card-header">
          <span>基本设置</span>
        </div>
      </template>
      
      <el-form :model="settingsForm" label-width="120px">
        <el-form-item label="系统名称">
          <el-input v-model="settingsForm.systemName" placeholder="请输入系统名称" />
        </el-form-item>
        
        <el-form-item label="系统版本">
          <el-input v-model="settingsForm.version" disabled />
        </el-form-item>
        
        <el-form-item label="管理员邮箱">
          <el-input v-model="settingsForm.adminEmail" placeholder="请输入管理员邮箱" />
        </el-form-item>
        
        <el-form-item label="系统描述">
          <el-input 
            v-model="settingsForm.description" 
            type="textarea" 
            :rows="3"
            placeholder="请输入系统描述"
          />
        </el-form-item>
        
        <el-form-item>
          <el-button type="primary" @click="saveSettings">保存设置</el-button>
          <el-button @click="resetSettings">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

const settingsForm = ref({
  systemName: 'EduVision Elite 教务管理系统',
  version: 'v1.0.0',
  adminEmail: 'admin@eduvision.edu',
  description: '现代化的教务管理系统，提供学生、教师、课程等全方位管理功能。'
})

const saveSettings = () => {
  ElMessage.success('设置保存成功')
}

const resetSettings = () => {
  settingsForm.value = {
    systemName: 'EduVision Elite 教务管理系统',
    version: 'v1.0.0',
    adminEmail: 'admin@eduvision.edu',
    description: '现代化的教务管理系统，提供学生、教师、课程等全方位管理功能。'
  }
  ElMessage.info('设置已重置')
}

onMounted(() => {
  // 加载设置
})
</script>

<style scoped>
.system-settings {
  padding: 20px;
  background: #f5f7fa;
  min-height: 100vh;
}

.page-header {
  margin-bottom: 20px;
}

.page-header h1 {
  font-size: 28px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
}

.page-header p {
  font-size: 16px;
  color: #6b7280;
  margin: 0;
}

.settings-card {
  border: none;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border-radius: 12px;
}

.card-header {
  font-weight: 600;
  color: #1f2937;
}
</style>

