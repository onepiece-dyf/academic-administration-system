<template>
  <div class="account-management-page">
    <div class="page-header">
      <h2>账号管理</h2>
    </div>

    <!-- 统计信息 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="8">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon total">
              <el-icon><User /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalAccounts }}</h3>
              <p>总账号数</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon teacher">
              <el-icon><Avatar /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ teacherAccounts.length }}</h3>
              <p>教师账号</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon student">
              <el-icon><UserFilled /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ studentAccounts.length }}</h3>
              <p>学生账号</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 标签页 -->
    <el-tabs v-model="activeTab" class="account-tabs">
      <el-tab-pane label="教师账号" name="teacher">
        <div class="tab-content">
          <!-- 搜索和操作 -->
          <div class="search-section">
            <el-input
              v-model="teacherSearchText"
              placeholder="搜索教师账号..."
              style="width: 300px"
              clearable
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
            <el-button type="primary" @click="resetAllTeacherPasswords">
              <el-icon><Refresh /></el-icon>
              批量重置密码
            </el-button>
          </div>

          <!-- 教师账号列表 -->
          <el-table :data="filteredTeacherAccounts" stripe>
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="username" label="工号" width="120" />
            <el-table-column prop="name" label="姓名" width="120" />
            <el-table-column prop="role" label="角色" width="100">
              <template #default="{ row }">
                <el-tag type="primary">教师</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="password" label="密码" width="120">
              <template #default="{ row }">
                <span class="password-display">••••••</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200">
              <template #default="{ row }">
                <el-button type="warning" size="small" @click="resetPassword(row)">
                  重置密码
                </el-button>
                <el-button type="info" size="small" @click="viewAccount(row)">
                  查看详情
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <el-tab-pane label="学生账号" name="student">
        <div class="tab-content">
          <!-- 搜索和操作 -->
          <div class="search-section">
            <el-input
              v-model="studentSearchText"
              placeholder="搜索学生账号..."
              style="width: 300px"
              clearable
            >
              <template #prefix>
                <el-icon><Search /></el-icon>
              </template>
            </el-input>
            <el-button type="primary" @click="resetAllStudentPasswords">
              <el-icon><Refresh /></el-icon>
              批量重置密码
            </el-button>
          </div>

          <!-- 学生账号列表 -->
          <el-table :data="filteredStudentAccounts" stripe>
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="username" label="学号" width="120" />
            <el-table-column prop="name" label="姓名" width="120" />
            <el-table-column prop="role" label="角色" width="100">
              <template #default="{ row }">
                <el-tag type="success">学生</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="password" label="密码" width="120">
              <template #default="{ row }">
                <span class="password-display">••••••</span>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200">
              <template #default="{ row }">
                <el-button type="warning" size="small" @click="resetPassword(row)">
                  重置密码
                </el-button>
                <el-button type="info" size="small" @click="viewAccount(row)">
                  查看详情
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 账号详情对话框 -->
    <el-dialog v-model="showDetailDialog" title="账号详情" width="600px">
      <div v-if="selectedAccount" class="account-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="账号ID">{{ selectedAccount.id }}</el-descriptions-item>
          <el-descriptions-item label="用户名">{{ selectedAccount.username }}</el-descriptions-item>
          <el-descriptions-item label="姓名">{{ selectedAccount.name }}</el-descriptions-item>
          <el-descriptions-item label="角色">
            <el-tag :type="selectedAccount.role === 'teacher' ? 'primary' : 'success'">
              {{ selectedAccount.role === 'teacher' ? '教师' : '学生' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="密码">{{ selectedAccount.password }}</el-descriptions-item>
          <el-descriptions-item label="关联ID">
            {{ selectedAccount.teacher_id || selectedAccount.student_id }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { User, Avatar, UserFilled, Search, Refresh } from '@element-plus/icons-vue'

const activeTab = ref('teacher')
const teacherSearchText = ref('')
const studentSearchText = ref('')
const showDetailDialog = ref(false)
const selectedAccount = ref(null)

// 账号数据
const allAccounts = ref([])
const teacherAccounts = ref([])
const studentAccounts = ref([])

// 计算属性
const totalAccounts = computed(() => allAccounts.value.length)

const filteredTeacherAccounts = computed(() => {
  if (!teacherSearchText.value) return teacherAccounts.value
  return teacherAccounts.value.filter(account => 
    account.username.includes(teacherSearchText.value) ||
    account.name.includes(teacherSearchText.value)
  )
})

const filteredStudentAccounts = computed(() => {
  if (!studentSearchText.value) return studentAccounts.value
  return studentAccounts.value.filter(account => 
    account.username.includes(studentSearchText.value) ||
    account.name.includes(studentSearchText.value)
  )
})

// 加载账号数据
const loadAccounts = async () => {
  try {
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    await dbService.connect()

    allAccounts.value = await dbService.getAllUsers()
    teacherAccounts.value = await dbService.getTeacherAccounts()
    studentAccounts.value = await dbService.getStudentAccounts()

    console.log('账号数据加载完成:', {
      总账号数: allAccounts.value.length,
      教师账号数: teacherAccounts.value.length,
      学生账号数: studentAccounts.value.length
    })
  } catch (error) {
    console.error('加载账号数据失败:', error)
    ElMessage.error('加载账号数据失败')
  }
}

// 重置单个密码
const resetPassword = async (account) => {
  try {
    await ElMessageBox.confirm(
      `确定要重置账号"${account.username}"的密码吗？`,
      '确认重置',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )

    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    const result = await dbService.resetUserPassword(account.id)
    if (result.success) {
      ElMessage.success('密码重置成功')
    } else {
      ElMessage.error(result.message)
    }
  } catch (error) {
    if (error !== 'cancel') {
      console.error('重置密码失败:', error)
      ElMessage.error('重置密码失败')
    }
  }
}

// 批量重置教师密码
const resetAllTeacherPasswords = async () => {
  try {
    await ElMessageBox.confirm(
      `确定要重置所有${teacherAccounts.value.length}个教师账号的密码吗？`,
      '批量重置确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )

    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default

    let successCount = 0
    for (const account of teacherAccounts.value) {
      const result = await dbService.resetUserPassword(account.id)
      if (result.success) successCount++
    }

    ElMessage.success(`成功重置${successCount}个教师账号密码`)
  } catch (error) {
    if (error !== 'cancel') {
      console.error('批量重置失败:', error)
      ElMessage.error('批量重置失败')
    }
  }
}

// 批量重置学生密码
const resetAllStudentPasswords = async () => {
  try {
    await ElMessageBox.confirm(
      `确定要重置所有${studentAccounts.value.length}个学生账号的密码吗？`,
      '批量重置确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )

    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default

    let successCount = 0
    for (const account of studentAccounts.value) {
      const result = await dbService.resetUserPassword(account.id)
      if (result.success) successCount++
    }

    ElMessage.success(`成功重置${successCount}个学生账号密码`)
  } catch (error) {
    if (error !== 'cancel') {
      console.error('批量重置失败:', error)
      ElMessage.error('批量重置失败')
    }
  }
}

// 查看账号详情
const viewAccount = (account) => {
  selectedAccount.value = account
  showDetailDialog.value = true
}

onMounted(() => {
  loadAccounts()
})
</script>

<style scoped>
.account-management-page {
  padding: 20px;
  background: #f5f7fa;
  min-height: 100vh;
}

.page-header {
  margin-bottom: 20px;
}

.page-header h2 {
  margin: 0;
  color: #303133;
  font-size: 24px;
  font-weight: 600;
}

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  text-align: center;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.stat-content {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  font-size: 24px;
  color: white;
}

.stat-icon.total {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-icon.teacher {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-icon.student {
  background: linear-gradient(135deg, #a8e6cf 0%, #7fcdcd 100%);
}

.stat-info h3 {
  margin: 0;
  font-size: 24px;
  font-weight: bold;
  color: #333;
}

.stat-info p {
  margin: 5px 0 0 0;
  color: #666;
  font-size: 14px;
}

.account-tabs {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 20px;
}

.tab-content {
  margin-top: 20px;
}

.search-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 8px;
}

.password-display {
  font-family: monospace;
  color: #909399;
}

.account-detail {
  padding: 20px 0;
}

@media (max-width: 768px) {
  .search-section {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
  }
  
  .search-section .el-input {
    width: 100% !important;
  }
}
</style>





