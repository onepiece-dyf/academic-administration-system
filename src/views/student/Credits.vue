<template>
  <div class="credits-page">
    <div class="page-header">
      <h2>学分查询</h2>
      <div class="header-actions">
        <el-button type="primary" @click="exportCredits">
          <el-icon><Download /></el-icon>
          导出学分单
        </el-button>
      </div>
    </div>

    <!-- 学分统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon total">
              <el-icon><Medal /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalCredits }}</h3>
              <p>总学分</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon completed">
              <el-icon><Check /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ completedCredits }}</h3>
              <p>已修学分</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon required">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ requiredCredits }}</h3>
              <p>必修学分</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon elective">
              <el-icon><Star /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ electiveCredits }}</h3>
              <p>选修学分</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 学分完成进度 -->
    <el-card class="progress-card">
      <template #header>
        <div class="card-header">
          <span>学分完成进度</span>
          <el-button @click="refreshCredits" :loading="loading">刷新</el-button>
        </div>
      </template>
      
      <el-row :gutter="20">
        <el-col :span="8">
          <div class="progress-item">
            <div class="progress-label">
              <span>总学分进度</span>
              <span>{{ totalProgress }}%</span>
            </div>
            <el-progress :percentage="totalProgress" :color="progressColors" />
            <div class="progress-text">{{ completedCredits }}/{{ totalCredits }} 学分</div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="progress-item">
            <div class="progress-label">
              <span>必修学分进度</span>
              <span>{{ requiredProgress }}%</span>
            </div>
            <el-progress :percentage="requiredProgress" :color="progressColors" />
            <div class="progress-text">{{ completedRequiredCredits }}/{{ requiredCredits }} 学分</div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="progress-item">
            <div class="progress-label">
              <span>选修学分进度</span>
              <span>{{ electiveProgress }}%</span>
            </div>
            <el-progress :percentage="electiveProgress" :color="progressColors" />
            <div class="progress-text">{{ completedElectiveCredits }}/{{ electiveCredits }} 学分</div>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Download, Medal, Check, Document, Star } from '@element-plus/icons-vue'
import realDatabaseService from '@/api/realDatabase'

const loading = ref(false)

// 学分统计变量
const totalCredits = ref(0)
const completedCredits = ref(0)
const requiredCredits = ref(0)
const electiveCredits = ref(0)

// 加载学分数据
const loadCreditsData = async () => {
  try {
    loading.value = true
    const studentId = 1 // 张明的学生ID
    const creditsInfo = await realDatabaseService.getStudentCredits(studentId)
    
    // 更新学分统计
    totalCredits.value = creditsInfo.totalCredits
    completedCredits.value = creditsInfo.completedCredits
    requiredCredits.value = creditsInfo.requiredCredits
    electiveCredits.value = creditsInfo.electiveCredits
    
    console.log('从真实数据库加载学分数据:', creditsInfo)
  } catch (error) {
    console.error('加载学分数据失败:', error)
    ElMessage.error('加载学分数据失败')
  } finally {
    loading.value = false
  }
}

// 刷新学分数据
const refreshCredits = () => {
  loadCreditsData()
}

// 导出学分单
const exportCredits = () => {
  ElMessage.success('学分单导出功能待实现')
}

// 计算属性
const completedRequiredCredits = computed(() => requiredCredits.value)
const completedElectiveCredits = computed(() => electiveCredits.value)
const totalProgress = computed(() => totalCredits.value > 0 ? Math.round((completedCredits.value / totalCredits.value) * 100) : 0)
const requiredProgress = computed(() => requiredCredits.value > 0 ? Math.round((completedRequiredCredits.value / requiredCredits.value) * 100) : 0)
const electiveProgress = computed(() => electiveCredits.value > 0 ? Math.round((completedElectiveCredits.value / electiveCredits.value) * 100) : 0)

// 进度条颜色
const progressColors = [
  { color: '#f56c6c', percentage: 20 },
  { color: '#e6a23c', percentage: 40 },
  { color: '#5cb87a', percentage: 60 },
  { color: '#1989fa', percentage: 80 },
  { color: '#6f7ad3', percentage: 100 }
]

onMounted(() => {
  loadCreditsData()
})
</script>

<style scoped>
.credits-page {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-header h2 {
  margin: 0;
  color: #303133;
}

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.stat-content {
  display: flex;
  align-items: center;
  padding: 20px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
  font-size: 24px;
  color: white;
}

.stat-icon.total {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-icon.completed {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-icon.required {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.stat-icon.elective {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-info h3 {
  margin: 0 0 5px 0;
  font-size: 28px;
  font-weight: bold;
  color: #303133;
}

.stat-info p {
  margin: 0;
  color: #909399;
  font-size: 14px;
}

.progress-card {
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.progress-item {
  margin-bottom: 20px;
}

.progress-label {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 14px;
  color: #606266;
}

.progress-text {
  margin-top: 8px;
  font-size: 12px;
  color: #909399;
  text-align: center;
}
</style>