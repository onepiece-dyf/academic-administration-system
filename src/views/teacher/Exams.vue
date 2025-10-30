<template>
  <div class="teacher-exams-page">
    <div class="page-header">
      <div class="header-content">
        <div class="header-text">
          <h2>考试管理</h2>
          <p>管理学生的考试安排和成绩录入</p>
        </div>
        <el-button type="primary" @click="showAddDialog = true">
          <el-icon><Plus /></el-icon>
          安排考试
        </el-button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon total-icon">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ stats.totalExams }}</h3>
              <p>总考试数</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon upcoming-icon">
              <el-icon><Clock /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ stats.upcomingCount }}</h3>
              <p>即将开始</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon completed-icon">
              <el-icon><CircleCheck /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ stats.completedCount }}</h3>
              <p>已完成</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon average-icon">
              <el-icon><TrendCharts /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ stats.averageScore }}</h3>
              <p>平均分</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 筛选条件 -->
    <el-card class="filter-card">
      <el-form :model="filterForm" inline>
        <el-form-item label="课程">
          <el-select v-model="filterForm.courseId" placeholder="请选择课程" clearable>
            <el-option
              v-for="course in courses"
              :key="course.id"
              :label="course.course_name"
              :value="course.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable>
            <el-option label="未开始" value="upcoming" />
            <el-option label="进行中" value="ongoing" />
            <el-option label="已结束" value="completed" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><Search /></el-icon>
            搜索
          </el-button>
          <el-button @click="handleReset">
            <el-icon><Refresh /></el-icon>
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 考试列表 -->
    <el-card class="exams-card">
      <template #header>
        <div class="card-header">
          <span>考试列表</span>
          <el-button type="text" @click="refreshData">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
      </template>

      <el-table :data="filteredExams" stripe v-loading="loading">
        <el-table-column prop="title" label="考试名称" min-width="200" />
        <el-table-column prop="course_name" label="所属课程" width="150" />
        <el-table-column prop="exam_date" label="考试时间" width="150" />
        <el-table-column prop="duration" label="考试时长" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)" size="small">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="participant_count" label="参考人数" width="100" />
        <el-table-column prop="graded_count" label="已批改" width="100" />
        <el-table-column label="操作" width="250" align="center">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button type="primary" size="small" @click="viewScores(row)">
                <el-icon><View /></el-icon>
                查看成绩
              </el-button>
              <el-button type="success" size="small" @click="editExam(row)">
                <el-icon><Edit /></el-icon>
                编辑
              </el-button>
              <el-button type="danger" size="small" @click="deleteExam(row)">
                <el-icon><Delete /></el-icon>
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 添加考试对话框 -->
    <el-dialog v-model="showAddDialog" title="安排考试" width="600px">
      <el-form :model="addForm" :rules="addRules" ref="addFormRef" label-width="100px">
        <el-form-item label="考试名称" prop="title">
          <el-input v-model="addForm.title" placeholder="请输入考试名称" />
        </el-form-item>
        <el-form-item label="所属课程" prop="course_id">
          <el-select v-model="addForm.course_id" placeholder="请选择课程">
            <el-option
              v-for="course in courses"
              :key="course.id"
              :label="course.course_name"
              :value="course.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="考试时间" prop="exam_date">
          <el-date-picker
            v-model="addForm.exam_date"
            type="datetime"
            placeholder="选择考试时间"
            format="YYYY-MM-DD HH:mm"
            value-format="YYYY-MM-DD HH:mm"
          />
        </el-form-item>
        <el-form-item label="考试时长" prop="duration">
          <el-input-number
            v-model="addForm.duration"
            :min="30"
            :max="300"
            :step="30"
            placeholder="分钟"
          />
          <span style="margin-left: 10px; color: #606266;">分钟</span>
        </el-form-item>
        <el-form-item label="考试地点" prop="location">
          <el-input v-model="addForm.location" placeholder="请输入考试地点" />
        </el-form-item>
        <el-form-item label="考试说明" prop="description">
          <el-input
            v-model="addForm.description"
            type="textarea"
            :rows="4"
            placeholder="请输入考试说明和要求"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="submitAdd">确定</el-button>
      </template>
    </el-dialog>

    <!-- 成绩详情对话框 -->
    <el-dialog v-model="showScoresDialog" title="考试成绩详情" width="800px">
      <el-table :data="currentScores" stripe>
        <el-table-column prop="student_name" label="学生姓名" width="120" />
        <el-table-column prop="student_no" label="学号" width="120" />
        <el-table-column prop="score" label="得分" width="100">
          <template #default="{ row }">
            <el-tag :type="getScoreTagType(row.score)" size="small">
              {{ row.score || '未批改' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="grade" label="等级" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'graded' ? 'success' : 'warning'" size="small">
              {{ row.status === 'graded' ? '已批改' : '待批改' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" align="center">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="gradeScore(row)">
              <el-icon><Edit /></el-icon>
              录入成绩
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Document, Clock, CircleCheck, TrendCharts, Plus, Search, Refresh, View, Edit, Delete } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import realDatabaseService from '@/api/realDatabase'

const authStore = useAuthStore()
const loading = ref(false)
const showAddDialog = ref(false)
const showScoresDialog = ref(false)
const currentScores = ref([])

const courses = ref([])
const exams = ref([])

const filterForm = reactive({
  courseId: '',
  status: ''
})

const addForm = reactive({
  title: '',
  course_id: '',
  exam_date: '',
  duration: 120,
  location: '',
  description: ''
})

const addRules = {
  title: [{ required: true, message: '请输入考试名称', trigger: 'blur' }],
  course_id: [{ required: true, message: '请选择课程', trigger: 'change' }],
  exam_date: [{ required: true, message: '请选择考试时间', trigger: 'change' }],
  duration: [{ required: true, message: '请输入考试时长', trigger: 'blur' }],
  location: [{ required: true, message: '请输入考试地点', trigger: 'blur' }]
}

// 统计数据
const stats = computed(() => {
  const totalExams = exams.value.length
  const upcomingCount = exams.value.filter(e => e.status === 'upcoming').length
  const completedCount = exams.value.filter(e => e.status === 'completed').length
  
  // 计算平均分
  let totalScore = 0
  let scoreCount = 0
  exams.value.forEach(exam => {
    if (exam.average_score) {
      totalScore += parseFloat(exam.average_score)
      scoreCount++
    }
  })
  const averageScore = scoreCount > 0 ? (totalScore / scoreCount).toFixed(1) : '0.0'
  
  return {
    totalExams,
    upcomingCount,
    completedCount,
    averageScore
  }
})

// 过滤后的考试
const filteredExams = computed(() => {
  let filtered = exams.value

  if (filterForm.courseId) {
    filtered = filtered.filter(e => e.course_id === filterForm.courseId)
  }

  if (filterForm.status) {
    filtered = filtered.filter(e => e.status === filterForm.status)
  }

  return filtered
})

// 工具函数
const getStatusTagType = (status) => {
  const typeMap = {
    'upcoming': 'info',
    'ongoing': 'warning',
    'completed': 'success'
  }
  return typeMap[status] || 'info'
}

const getStatusText = (status) => {
  const textMap = {
    'upcoming': '未开始',
    'ongoing': '进行中',
    'completed': '已结束'
  }
  return textMap[status] || '未知'
}

const getScoreTagType = (score) => {
  if (!score) return 'info'
  const s = parseFloat(score)
  if (s >= 90) return 'success'
  if (s >= 80) return 'warning'
  if (s >= 60) return 'primary'
  return 'danger'
}

// 事件处理
const handleSearch = () => {
  // 过滤逻辑在computed中处理
}

const handleReset = () => {
  filterForm.courseId = ''
  filterForm.status = ''
}

const viewScores = async (exam) => {
  try {
    const scores = await realDatabaseService.getExamScores(exam.id)
    currentScores.value = scores
    showScoresDialog.value = true
  } catch (error) {
    ElMessage.error('获取成绩详情失败: ' + error.message)
  }
}

const editExam = (exam) => {
  ElMessage.info('编辑功能开发中...')
}

const deleteExam = async (exam) => {
  try {
    await ElMessageBox.confirm('确定要删除这个考试吗？', '确认删除', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    const res = await realDatabaseService.deleteTeacherExam(exam.id)
    if (res?.success) {
      exams.value = exams.value.filter(e => e.id !== exam.id)
      ElMessage.success('删除成功')
    } else {
      ElMessage.error('删除失败')
    }
  } catch {
    // 用户取消删除
  }
}

const gradeScore = async (scoreRow) => {
  try {
    const { value } = await ElMessageBox.prompt('请输入该学生分数（0-100）', '录入成绩', {
      inputPattern: /^(100|\d?\d)$/,
      inputErrorMessage: '请输入0-100的整数'
    })
    const score = parseInt(value, 10)
    const res = await realDatabaseService.upsertExamScore(scoreRow.exam_id || scoreRow.id, scoreRow.student_id, {
      score,
      grade: score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F',
      course_id: scoreRow.course_id,
      student_name: scoreRow.student_name
    })
    if (res?.success) {
      Object.assign(scoreRow, res.data)
      ElMessage.success('成绩已保存')
    }
  } catch {
    // 用户取消
  }
}

const submitAdd = async () => {
  const payload = {
    title: addForm.title,
    course_id: addForm.course_id,
    exam_date: addForm.exam_date,
    duration: addForm.duration,
    location: addForm.location,
    description: addForm.description,
    status: 'upcoming',
    participant_count: 0,
    graded_count: 0,
    average_score: null,
    teacher_id: authStore.user?.teacher_id || authStore.user?.id || 1,
    course_name: courses.value.find(c => c.id === addForm.course_id)?.course_name || '未知课程'
  }
  const res = await realDatabaseService.addTeacherExam(payload)
  if (res?.success) {
    exams.value.unshift(res.data)
  }
  showAddDialog.value = false
  
  // 重置表单
  addForm.title = ''
  addForm.course_id = ''
  addForm.exam_date = ''
  addForm.duration = 120
  addForm.location = ''
  addForm.description = ''
  
  ElMessage.success('考试安排成功')
}

const refreshData = () => {
  loadData()
}

// 加载数据
const loadData = async () => {
  try {
    loading.value = true
    await realDatabaseService.connect()

    const teacherId = authStore.user?.teacher_id || authStore.user?.id || 1

    // 获取教师课程
    const allCourses = await realDatabaseService.getAllCourses()
    courses.value = allCourses.filter(course => course.teacher_id === teacherId)

    // 获取考试数据
    exams.value = await realDatabaseService.getTeacherExams(teacherId)

    if (exams.value.length === 0) {
      ElMessage.warning('暂无考试数据')
    } else {
      ElMessage.success(`成功加载 ${exams.value.length} 条考试`)
    }

  } catch (error) {
    ElMessage.error('加载数据失败: ' + error.message)
    console.error('加载数据失败:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.teacher-exams-page {
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.header-text h2 {
  margin: 0 0 8px 0;
  color: #303133;
  font-size: 24px;
  font-weight: 600;
}

.header-text p {
  margin: 0;
  color: #606266;
  font-size: 14px;
}

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  border-radius: 8px;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
}

.stat-content {
  display: flex;
  align-items: center;
  height: 100px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  font-size: 24px;
  color: white;
}

.total-icon {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.upcoming-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.completed-icon {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.average-icon {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.stat-info h3 {
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  color: #303133;
}

.stat-info p {
  margin: 4px 0 0 0;
  color: #606266;
  font-size: 14px;
}

.filter-card {
  margin-bottom: 20px;
  border-radius: 8px;
}

.exams-card {
  border-radius: 8px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  color: #303133;
}

.action-buttons {
  display: flex;
  gap: 6px;
  justify-content: center;
  align-items: center;
  flex-wrap: nowrap; /* 保持同一行平行对齐 */
  margin: 0;
  min-width: 50px;
  font-size: 12px;
  white-space: nowrap; /* 防止换行 */
}

/* 表格单元格内的操作按钮统一等宽、水平对齐 */
:deep(.el-table .cell) {
  display: flex;
  align-items: center;
}

.action-buttons :deep(.el-button) {
  min-width: 60px;
  height: 28px;
  padding: 4px 8px;
  font-size: 12px;
}

@media (max-width: 768px) {
  .action-buttons {
    flex-direction: column;
    gap: 4px;
  }
  
  .action-buttons .el-button {
    width: 100%;
    margin: 0;
  }
}
</style>
