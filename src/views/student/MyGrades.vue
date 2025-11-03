<template>
  <div class="my-grades-page">
    <div class="page-header">
      <h2>成绩查询</h2>
      <div class="header-actions">
        <el-select v-model="selectedSemester" placeholder="选择学期" style="width: 150px; margin-right: 10px;" @change="handleSemesterChange">
          <el-option label="2024-1" value="2024-1" />
          <el-option label="2024-2" value="2024-2" />
          <el-option label="2023-1" value="2023-1" />
          <el-option label="2023-2" value="2023-2" />
        </el-select>
        <el-button type="primary" @click="exportGrades">
          <el-icon><Download /></el-icon>
          导出成绩单
        </el-button>
      </div>
    </div>

    <!-- 成绩统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon gpa">
              <el-icon><Trophy /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ overallGPA }}</h3>
              <p>平均绩点</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon credits">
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
            <div class="stat-icon rank">
              <el-icon><TrendCharts /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ classRank }}</h3>
              <p>班级排名</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon courses">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ completedCourses }}</h3>
              <p>已修课程</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 成绩筛选 -->
    <el-card class="filter-card" shadow="hover">
      <el-form :model="filterForm" inline>
        <el-form-item label="课程类型">
          <el-select v-model="filterForm.type" placeholder="全部" clearable>
            <el-option label="必修课" value="必修课" />
            <el-option label="选修课" value="选修课" />
            <el-option label="实践课" value="实践课" />
          </el-select>
        </el-form-item>
        <el-form-item label="成绩等级">
          <el-select v-model="filterForm.grade" placeholder="全部" clearable>
            <el-option label="A" value="A" />
            <el-option label="B+" value="B+" />
            <el-option label="B" value="B" />
            <el-option label="C+" value="C+" />
            <el-option label="C" value="C" />
            <el-option label="D" value="D" />
            <el-option label="F" value="F" />
          </el-select>
        </el-form-item>
        <el-form-item label="课程名称">
          <el-input v-model="filterForm.name" placeholder="请输入课程名称" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 成绩列表 -->
    <el-card class="grades-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>成绩列表</span>
          <el-button type="text" @click="refreshGrades">刷新</el-button>
        </div>
      </template>
      
      <el-table :data="filteredGrades" v-loading="loading" stripe>
        <el-table-column prop="course_code" label="课程代码" width="120" />
        <el-table-column prop="course_name" label="课程名称" min-width="150" />
        <el-table-column prop="teacher" label="任课教师" width="120" />
        <el-table-column prop="credits" label="学分" width="80" align="center" />
        <el-table-column prop="semester" label="学期" width="100" align="center" />
        <el-table-column prop="score" label="成绩" width="80" align="center">
          <template #default="{ row }">
            <span v-if="row && row.score !== null && row.score !== undefined" :class="getScoreClass(row.score)">
              {{ row.score }}
            </span>
            <span v-else class="pending">进行中</span>
          </template>
        </el-table-column>
        <el-table-column prop="grade" label="等级" width="80" align="center">
          <template #default="{ row }">
            <el-tag v-if="row && row.grade" :type="getGradeTagType(row.grade)" size="small">
              {{ row.grade }}
            </el-tag>
            <span v-else class="pending">进行中</span>
          </template>
        </el-table-column>
        <el-table-column prop="gpa" label="绩点" width="80" align="center">
          <template #default="{ row }">
            <span v-if="row && row.gpa !== null && row.gpa !== undefined">{{ row.gpa }}</span>
            <span v-else class="pending">进行中</span>
          </template>
        </el-table-column>
        <el-table-column prop="exam_date" label="考试日期" width="120" align="center">
          <template #default="{ row }">
            <span v-if="row.exam_date">{{ formatDate(row.exam_date) }}</span>
            <span v-else class="pending">未安排</span>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag v-if="row" :type="getStatusTagType(row.status)" size="small">
              {{ getStatusText(row.status) }}
            </el-tag>
            <span v-else class="pending">未知</span>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 成绩分析 -->
    <el-card class="analysis-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>成绩分析</span>
        </div>
      </template>
      
      <el-row :gutter="20">
        <el-col :span="12">
          <div class="analysis-section">
            <h4>学期成绩趋势</h4>
            <div class="trend-chart">
              <div v-for="(semester, index) in semesterTrend" :key="index" class="trend-item">
                <div class="semester-name">{{ semester.name }}</div>
                <div class="gpa-bar">
                  <div class="gpa-fill" :style="{ width: semester.gpa * 20 + '%' }"></div>
                  <span class="gpa-value">{{ semester.gpa }}</span>
                </div>
              </div>
            </div>
          </div>
        </el-col>
        <el-col :span="12">
          <div class="analysis-section">
            <h4>课程类型分布</h4>
            <div class="type-distribution">
              <div v-for="(type, index) in typeDistribution" :key="index" class="type-item">
                <div class="type-info">
                  <span class="type-name">{{ type.name }}</span>
                  <span class="type-count">{{ type.count }}门</span>
                </div>
                <div class="type-bar">
                  <div class="type-fill" :style="{ width: type.percentage + '%' }"></div>
                </div>
                <span class="type-percentage">{{ type.percentage }}%</span>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Download, Trophy, Medal, TrendCharts, Document } from '@element-plus/icons-vue'
import realDatabaseService from '@/api/realDatabase'

const loading = ref(false)
const selectedSemester = ref('2025-1')
const grades = ref([])

const filterForm = reactive({
  type: '',
  grade: '',
  name: ''
})

// 加载成绩数据
const loadGrades = async () => {
  try {
    loading.value = true
    const studentId = 1 // 张明的学生ID
    const [gradesData, teachers, courses] = await Promise.all([
      realDatabaseService.getStudentGrades(studentId),
      realDatabaseService.getTeachers(),
      realDatabaseService.getAllCourses()
    ])
    const teacherMap = new Map((teachers || []).map(t => [t.id, t.name]))
    const courseMap = new Map((courses || []).map(c => [c.id, c]))
    // 统一字段和教师名
    grades.value = (gradesData || []).map(g => {
      const course = courseMap.get(g.course_id) || {}
      return {
        ...g,
        course_code: g.course_code || course.course_code || course.code || '',
        course_name: g.course_name || course.course_name || course.name || '',
        teacher: teacherMap.get(g.teacher_id) || '',
        credits: g.credits !== undefined ? g.credits : course.credits || '',
        semester: g.semester || course.semester || '',
      }
    })
    console.log('真实成绩数据(已映射):', grades.value)
  } catch (error) {
    console.error('加载成绩数据失败:', error)
    ElMessage.error('加载成绩数据失败')
  } finally {
    loading.value = false
  }
}

// 学期切换处理
const handleSemesterChange = () => {
  loadGrades()
}

// 搜索处理
const handleSearch = () => {
  // 搜索逻辑在computed中处理
}

// 重置筛选
const handleReset = () => {
  filterForm.type = ''
  filterForm.grade = ''
  filterForm.name = ''
}

// 刷新成绩
const refreshGrades = () => {
  loadGrades()
}

// 导出成绩单
const exportGrades = () => {
  ElMessage.success('成绩单导出功能待实现')
}

// 计算属性
const filteredGrades = computed(() => {
  let result = grades.value || []

  if (filterForm.type) {
    result = result.filter(grade => grade && grade.course_name && grade.course_name.includes(filterForm.type))
  }
  if (filterForm.grade) {
    result = result.filter(grade => grade && grade.grade === filterForm.grade)
  }
  if (filterForm.name) {
    result = result.filter(grade => 
      grade && grade.course_name && grade.course_code &&
      (grade.course_name.includes(filterForm.name) || 
       grade.course_code.includes(filterForm.name))
    )
  }

  return result
})

const overallGPA = computed(() => {
  const validGrades = (grades.value || []).filter(g => g && g.gpa !== null && g.gpa !== undefined)
  if (validGrades.length === 0) return '0.00'
  const totalGPA = validGrades.reduce((sum, grade) => sum + (grade.gpa || 0), 0)
  return (totalGPA / validGrades.length).toFixed(2)
})

const totalCredits = computed(() => {
  return (grades.value || []).reduce((sum, grade) => sum + (grade?.credits || 0), 0)
})

const completedCourses = computed(() => {
  return (grades.value || []).filter(g => g && g.status === 'final').length
})

const classRank = computed(() => {
  // 模拟班级排名计算
  const studentGPA = parseFloat(overallGPA.value)
  if (studentGPA >= 3.7) return '3/4'
  if (studentGPA >= 3.3) return '2/4'
  if (studentGPA >= 3.0) return '1/4'
  return '4/4'
})

const semesterTrend = computed(() => {
  const gradesList = grades.value || []
  let semesters = [...new Set(gradesList.map(g => g?.semester).filter(Boolean))].sort()
  if (semesters.length === 0) semesters = ['暂无数据']
  return semesters.map(semester => {
    const semesterGrades = gradesList.filter(g => g && g.semester === semester && g.gpa !== null && g.gpa !== undefined)
    const avgGPA = semesterGrades.length > 0 ? 
      semesterGrades.reduce((sum, g) => sum + (g.gpa || 0), 0) / semesterGrades.length : 0
    return {
      name: semester,
      gpa: avgGPA.toFixed(2)
    }
  })
})

const typeDistribution = computed(() => {
  const gradesList = grades.value || []
  // 优先用 course_type 字段
  const typeMap = { required: '必修课', elective: '选修课', practical: '实践课' }
  const typeCounter = {}
  gradesList.forEach(g => {
    let t = g.course_type || g.type
    let displayType = typeMap[t] || '其他'
    typeCounter[displayType] = (typeCounter[displayType] || 0) + 1
  })
  const total = gradesList.length
  if (total <= 0) {
    return [{ name: '暂无数据', count: 0, percentage: 100 }]
  }
  return Object.entries(typeCounter).map(([name, count]) => ({
    name, count, percentage: ((count / total) * 100).toFixed(1)
  }))
})

// 辅助方法
const getScoreClass = (score) => {
  if (!score || score === null || score === undefined) return 'score-pending'
  if (score >= 90) return 'score-excellent'
  if (score >= 80) return 'score-good'
  if (score >= 70) return 'score-average'
  if (score >= 60) return 'score-pass'
  return 'score-fail'
}

const getGradeTagType = (grade) => {
  if (!grade) return 'info'
  const typeMap = {
    'A': 'success',
    'B+': 'primary',
    'B': 'primary',
    'C+': 'warning',
    'C': 'warning',
    'D': 'danger',
    'F': 'danger'
  }
  return typeMap[grade] || 'info'
}

const getStatusTagType = (status) => {
  if (!status) return 'info'
  if (status === 'final' || status === 'completed') return 'success'
  if (status === 'in_progress') return 'warning'
  if (status === 'pending') return 'info'
  return 'info'
}

const getStatusText = (status) => {
  if (!status) return '未知'
  if (status === 'final' || status === 'completed') return '已确定'
  if (status === 'in_progress') return '进行中'
  if (status === 'pending') return '待定'
  return status
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN')
}

onMounted(() => {
  loadGrades()
})
</script>

<style scoped>
.my-grades-page {
  padding: 20px;
  background-color: #f5f5f5;
  min-height: 100vh;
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

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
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
  margin-right: 15px;
  font-size: 24px;
  color: #fff;
}

.stat-icon.gpa { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
.stat-icon.credits { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); }
.stat-icon.rank { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); }
.stat-icon.courses { background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); }

.stat-info h3 {
  margin: 0 0 5px 0;
  font-size: 24px;
  font-weight: bold;
  color: #303133;
}

.stat-info p {
  margin: 0;
  font-size: 14px;
  color: #606266;
}

.filter-card, .grades-card, .analysis-card {
  margin-bottom: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  font-weight: bold;
  color: #303133;
}

.score-excellent { color: #67C23A; font-weight: bold; }
.score-good { color: #409EFF; font-weight: bold; }
.score-average { color: #E6A23C; font-weight: bold; }
.score-pass { color: #909399; font-weight: bold; }
.score-fail { color: #F56C6C; font-weight: bold; }

.pending {
  color: #909399;
  font-style: italic;
}

.analysis-section h4 {
  margin: 0 0 15px 0;
  color: #303133;
}

.trend-chart {
  padding: 10px 0;
}

.trend-item {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.semester-name {
  width: 80px;
  font-size: 14px;
  color: #606266;
}

.gpa-bar {
  flex: 1;
  height: 20px;
  background-color: #f0f0f0;
  border-radius: 10px;
  position: relative;
  margin: 0 10px;
}

.gpa-fill {
  height: 100%;
  background: linear-gradient(90deg, #409EFF, #67C23A);
  border-radius: 10px;
  transition: width 0.3s ease;
}

.gpa-value {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 12px;
  color: #303133;
}

.type-distribution {
  padding: 10px 0;
}

.type-item {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.type-info {
  width: 100px;
  display: flex;
  flex-direction: column;
}

.type-name {
  font-size: 14px;
  color: #303133;
}

.type-count {
  font-size: 12px;
  color: #909399;
}

.type-bar {
  flex: 1;
  height: 16px;
  background-color: #f0f0f0;
  border-radius: 8px;
  margin: 0 10px;
  position: relative;
}

.type-fill {
  height: 100%;
  background: linear-gradient(90deg, #E6A23C, #F56C6C);
  border-radius: 8px;
  transition: width 0.3s ease;
}

.type-percentage {
  width: 50px;
  text-align: right;
  font-size: 12px;
  color: #606266;
}
</style>