<template>
  <div class="teacher-grade-analysis-page">
    <div class="page-header">
      <div class="header-content">
        <div class="header-text">
          <h2>成绩分析</h2>
          <p>分析所教课程的学生成绩分布和趋势</p>
        </div>
        <el-button type="primary" @click="refreshData" class="refresh-button">
          <el-icon><Refresh /></el-icon>
          刷新数据
        </el-button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon courses-icon">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ teacherStats.totalCourses }}</h3>
              <p>教授课程</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon students-icon">
              <el-icon><UserFilled /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ teacherStats.totalStudents }}</h3>
              <p>授课学生</p>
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
              <h3>{{ teacherStats.averageScore }}</h3>
              <p>平均成绩</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon pass-icon">
              <el-icon><CircleCheck /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ teacherStats.passRate }}%</h3>
              <p>及格率</p>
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
        <el-form-item label="学期">
          <el-select v-model="filterForm.semester" placeholder="请选择学期" clearable>
            <el-option label="2025-1" value="2025-1" />
            <el-option label="2025-2" value="2025-2" />
            <el-option label="2024-1" value="2024-1" />
            <el-option label="2024-2" value="2024-2" />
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

    <!-- 分析图表区域 -->
    <el-row :gutter="20" class="charts-row">
      <el-col :span="12">
        <el-card class="chart-card" shadow="never">
          <template #header>
            <div class="card-header">
              <span>成绩分布图</span>
            </div>
          </template>
          <div class="chart-container">
            <div class="grade-distribution">
              <div 
                v-for="(item, index) in gradeDistribution" 
                :key="index"
                class="grade-bar"
              >
                <div class="grade-label">{{ item.grade }}</div>
                <div class="grade-progress">
                  <div 
                    class="grade-fill" 
                    :style="{ width: item.percentage + '%', backgroundColor: getGradeColor(item.grade) }"
                  ></div>
                  <span class="grade-count">{{ item.count }}人</span>
                </div>
                <div class="grade-percentage">{{ item.percentage }}%</div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card class="chart-card" shadow="never">
          <template #header>
            <div class="card-header">
              <span>课程成绩对比</span>
            </div>
          </template>
          <div class="chart-container">
            <div class="course-comparison">
              <div 
                v-for="course in courseComparison" 
                :key="course.id"
                class="course-item"
              >
                <div class="course-name">{{ course.course_name }}</div>
                <div class="course-stats">
                  <span class="average-score">平均分: {{ course.average_score }}</span>
                  <span class="student-count">学生数: {{ course.student_count }}</span>
                </div>
                <div class="course-progress">
                  <el-progress 
                    :percentage="course.average_score" 
                    :color="getScoreColor(course.average_score)"
                    :show-text="false"
                  />
                </div>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 详细分析 -->
    <el-card class="analysis-card" shadow="never">
      <template #header>
        <div class="card-header">
          <span>详细分析</span>
        </div>
      </template>
      
      <el-tabs v-model="activeTab" type="card">
        <el-tab-pane label="课程分析" name="course">
          <el-table :data="courseAnalysis" stripe>
            <el-table-column prop="course_name" label="课程名称" width="200" />
            <el-table-column prop="student_count" label="学生数" width="100" />
            <el-table-column prop="average_score" label="平均分" width="100" />
            <el-table-column prop="highest_score" label="最高分" width="100" />
            <el-table-column prop="lowest_score" label="最低分" width="100" />
            <el-table-column prop="pass_rate" label="及格率" width="100">
              <template #default="{ row }">
                <el-tag :type="getPassRateTag(row.pass_rate)">
                  {{ row.pass_rate }}%
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="excellent_rate" label="优秀率" width="100">
              <template #default="{ row }">
                <el-tag :type="getExcellentRateTag(row.excellent_rate)">
                  {{ row.excellent_rate }}%
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        
        <el-tab-pane label="学生成绩排行" name="student">
          <el-table :data="studentRanking" stripe>
            <el-table-column prop="student_name" label="学生姓名" width="120" />
            <el-table-column prop="student_no" label="学号" width="120" />
            <el-table-column prop="course_name" label="课程名称" width="200" />
            <el-table-column prop="score" label="成绩" width="100">
              <template #default="{ row }">
                <el-tag :type="getScoreTagType(row.score)">
                  {{ row.score }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="grade" label="等级" width="100">
              <template #default="{ row }">
                <el-tag :type="getGradeTagType(row.grade)">
                  {{ row.grade }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="semester" label="学期" width="100" />
          </el-table>
        </el-tab-pane>
        
        <el-tab-pane label="学期对比" name="semester">
          <el-table :data="semesterComparison" stripe>
            <el-table-column prop="semester" label="学期" width="120" />
            <el-table-column prop="courses" label="课程数" width="100" />
            <el-table-column prop="students" label="学生数" width="100" />
            <el-table-column prop="average_score" label="平均分" width="100" />
            <el-table-column prop="pass_rate" label="及格率" width="100" />
            <el-table-column prop="excellent_rate" label="优秀率" width="100" />
            <el-table-column prop="trend" label="趋势" width="100">
              <template #default="{ row }">
                <el-tag :type="getTrendTag(row.trend)">
                  {{ getTrendText(row.trend) }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- 教学建议 -->
    <el-card class="suggestion-card" shadow="never">
      <template #header>
        <div class="card-header">
          <span>教学建议</span>
        </div>
      </template>
      
      <div class="suggestions">
        <el-alert
          v-for="(suggestion, index) in suggestions"
          :key="index"
          :title="suggestion.title"
          :description="suggestion.description"
          :type="suggestion.type"
          :closable="false"
          class="suggestion-item"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Document, UserFilled, TrendCharts, CircleCheck, Search, Refresh } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import realDatabaseService from '@/api/realDatabase'

const authStore = useAuthStore()
const loading = ref(false)
const activeTab = ref('course')

const filterForm = reactive({
  courseId: '',
  semester: ''
})

// 数据
const courses = ref([])
const allGrades = ref([])
const filteredGrades = ref([])

// 计算属性
const teacherStats = computed(() => {
  const grades = filteredGrades.value
  if (grades.length === 0) {
    return {
      totalCourses: 0,
      totalStudents: 0,
      averageScore: '0.0',
      passRate: 0
    }
  }

  const uniqueCourses = new Set(grades.map(g => g.course_id)).size
  const uniqueStudents = new Set(grades.map(g => g.student_id)).size
  const averageScore = (grades.reduce((sum, g) => sum + (parseFloat(g.score) || 0), 0) / grades.length).toFixed(1)
  const passCount = grades.filter(g => (parseFloat(g.score) || 0) >= 60).length
  const passRate = Math.round((passCount / grades.length) * 100)

  return {
    totalCourses: uniqueCourses,
    totalStudents: uniqueStudents,
    averageScore: averageScore,
    passRate: passRate
  }
})

const gradeDistribution = computed(() => {
  const grades = filteredGrades.value
  if (grades.length === 0) return []

  const distribution = {
    'A': 0, 'B': 0, 'C': 0, 'D': 0, 'F': 0
  }

  grades.forEach(grade => {
    const score = parseFloat(grade.score) || 0
    if (score >= 90) distribution['A']++
    else if (score >= 80) distribution['B']++
    else if (score >= 70) distribution['C']++
    else if (score >= 60) distribution['D']++
    else distribution['F']++
  })

  return Object.entries(distribution).map(([grade, count]) => ({
    grade,
    count,
    percentage: Math.round((count / grades.length) * 100)
  }))
})

const courseComparison = computed(() => {
  const grades = filteredGrades.value
  if (grades.length === 0) return []

  const courseMap = new Map()
  
  grades.forEach(grade => {
    const courseId = grade.course_id
    if (!courseMap.has(courseId)) {
      courseMap.set(courseId, {
        id: courseId,
        course_name: grade.course_name,
        scores: []
      })
    }
    courseMap.get(courseId).scores.push(parseFloat(grade.score) || 0)
  })

  return Array.from(courseMap.values()).map(course => ({
    ...course,
    average_score: (course.scores.reduce((sum, score) => sum + score, 0) / course.scores.length).toFixed(1),
    student_count: course.scores.length
  }))
})

const courseAnalysis = computed(() => {
  const grades = filteredGrades.value
  if (grades.length === 0) return []

  const courseMap = new Map()
  
  grades.forEach(grade => {
    const courseId = grade.course_id
    if (!courseMap.has(courseId)) {
      courseMap.set(courseId, {
        course_name: grade.course_name,
        scores: []
      })
    }
    courseMap.get(courseId).scores.push(parseFloat(grade.score) || 0)
  })

  return Array.from(courseMap.values()).map(course => {
    const scores = course.scores
    const average = (scores.reduce((sum, score) => sum + score, 0) / scores.length).toFixed(1)
    const highest = Math.max(...scores)
    const lowest = Math.min(...scores)
    const passCount = scores.filter(score => score >= 60).length
    const excellentCount = scores.filter(score => score >= 90).length
    
    return {
      course_name: course.course_name,
      student_count: scores.length,
      average_score: average,
      highest_score: highest,
      lowest_score: lowest,
      pass_rate: Math.round((passCount / scores.length) * 100),
      excellent_rate: Math.round((excellentCount / scores.length) * 100)
    }
  })
})

const studentRanking = computed(() => {
  return filteredGrades.value
    .sort((a, b) => (parseFloat(b.score) || 0) - (parseFloat(a.score) || 0))
    .slice(0, 50) // 显示前50名
    .map(grade => ({
      ...grade,
      grade: getGradeLevel(parseFloat(grade.score) || 0)
    }))
})

const semesterComparison = computed(() => {
  const grades = filteredGrades.value
  if (grades.length === 0) return []

  const semesterMap = new Map()
  
  grades.forEach(grade => {
    const semester = grade.semester || '2025-2'
    if (!semesterMap.has(semester)) {
      semesterMap.set(semester, {
        semester,
        courses: new Set(),
        students: new Set(),
        scores: []
      })
    }
    const data = semesterMap.get(semester)
    data.courses.add(grade.course_id)
    data.students.add(grade.student_id)
    data.scores.push(parseFloat(grade.score) || 0)
  })

  return Array.from(semesterMap.values()).map(data => {
    const scores = data.scores
    const average = (scores.reduce((sum, score) => sum + score, 0) / scores.length).toFixed(1)
    const passCount = scores.filter(score => score >= 60).length
    const excellentCount = scores.filter(score => score >= 90).length
    
    return {
      semester: data.semester,
      courses: data.courses.size,
      students: data.students.size,
      average_score: average,
      pass_rate: Math.round((passCount / scores.length) * 100),
      excellent_rate: Math.round((excellentCount / scores.length) * 100),
      trend: 'stable' // 可以基于历史数据计算趋势
    }
  })
})

const suggestions = computed(() => {
  const stats = teacherStats.value
  const suggestions = []

  if (stats.passRate < 70) {
    suggestions.push({
      title: '及格率偏低',
      description: `当前及格率为${stats.passRate}%，建议加强基础知识的讲解和练习，适当调整教学方法和考核方式。`,
      type: 'warning'
    })
  }

  if (stats.averageScore < 70) {
    suggestions.push({
      title: '平均成绩偏低',
      description: `当前平均成绩为${stats.averageScore}分，建议增加课堂互动，提供更多学习资源和辅导。`,
      type: 'warning'
    })
  }

  if (stats.passRate >= 85 && stats.averageScore >= 80) {
    suggestions.push({
      title: '教学效果良好',
      description: '学生成绩表现良好，继续保持当前的教学方法和节奏。',
      type: 'success'
    })
  }

  if (suggestions.length === 0) {
    suggestions.push({
      title: '持续改进',
      description: '建议定期收集学生反馈，持续优化教学内容和方法。',
      type: 'info'
    })
  }

  return suggestions
})

// 工具函数
const getGradeColor = (grade) => {
  const colors = {
    'A': '#67c23a',
    'B': '#409eff',
    'C': '#e6a23c',
    'D': '#f56c6c',
    'F': '#909399'
  }
  return colors[grade] || '#909399'
}

const getScoreColor = (score) => {
  if (score >= 90) return '#67c23a'
  if (score >= 80) return '#409eff'
  if (score >= 70) return '#e6a23c'
  if (score >= 60) return '#f56c6c'
  return '#909399'
}

const getPassRateTag = (rate) => {
  if (rate >= 90) return 'success'
  if (rate >= 80) return 'info'
  if (rate >= 70) return 'warning'
  return 'danger'
}

const getExcellentRateTag = (rate) => {
  if (rate >= 30) return 'success'
  if (rate >= 20) return 'info'
  if (rate >= 10) return 'warning'
  return 'danger'
}

const getScoreTagType = (score) => {
  if (score >= 90) return 'success'
  if (score >= 80) return 'info'
  if (score >= 70) return 'warning'
  if (score >= 60) return 'danger'
  return 'info'
}

const getGradeTagType = (grade) => {
  const types = {
    'A': 'success',
    'B': 'info',
    'C': 'warning',
    'D': 'danger',
    'F': 'info'
  }
  return types[grade] || 'info'
}

const getTrendTag = (trend) => {
  const tagMap = {
    'up': 'success',
    'down': 'danger',
    'stable': 'info'
  }
  return tagMap[trend] || 'info'
}

const getTrendText = (trend) => {
  const textMap = {
    'up': '上升',
    'down': '下降',
    'stable': '稳定'
  }
  return textMap[trend] || '稳定'
}

const getGradeLevel = (score) => {
  if (score >= 90) return 'A'
  if (score >= 80) return 'B'
  if (score >= 70) return 'C'
  if (score >= 60) return 'D'
  return 'F'
}

// 事件处理
const handleSearch = () => {
  applyFilters()
}

const handleReset = () => {
  filterForm.courseId = ''
  filterForm.semester = ''
  applyFilters()
}

const applyFilters = () => {
  let filtered = allGrades.value

  if (filterForm.courseId) {
    filtered = filtered.filter(grade => grade.course_id === filterForm.courseId)
  }

  if (filterForm.semester) {
    filtered = filtered.filter(grade => grade.semester === filterForm.semester)
  }

  filteredGrades.value = filtered
}

// 加载数据
const loadData = async () => {
  try {
    loading.value = true
    await realDatabaseService.connect()

    // 获取教师ID，优先使用teacher_id字段，如果没有则使用用户ID
    const teacherId = authStore.user?.teacher_id || authStore.user?.id || 1
    
    console.log('当前用户信息:', authStore.user)
    console.log('使用的教师ID:', teacherId)

    // 获取教师课程
    const allCourses = await realDatabaseService.getAllCourses()
    const teacherCourses = allCourses.filter(course => course.teacher_id === teacherId)
    courses.value = teacherCourses

    console.log('所有课程数量:', allCourses.length)
    console.log('教师课程数量:', teacherCourses.length)
    console.log('教师课程列表:', teacherCourses)

    // 获取所有成绩数据
    const allStudentGrades = await realDatabaseService.getAllStudentGrades()
    console.log('所有成绩数据数量:', allStudentGrades.length)
    console.log('所有成绩数据:', allStudentGrades)
    
    // 筛选该教师的课程成绩
    const teacherCourseIds = teacherCourses.map(c => c.id)
    console.log('教师课程ID列表:', teacherCourseIds)
    
    const teacherGrades = allStudentGrades.filter(grade => 
      teacherCourseIds.includes(grade.course_id)
    )
    
    console.log('筛选后的成绩数据数量:', teacherGrades.length)
    console.log('筛选后的成绩数据:', teacherGrades)

    allGrades.value = teacherGrades
    filteredGrades.value = teacherGrades

    if (teacherGrades.length === 0) {
      ElMessage.warning('暂无成绩数据')
    } else {
      ElMessage.success(`成功加载 ${teacherGrades.length} 条成绩记录`)
    }

    console.log('加载的成绩分析数据:', teacherGrades)
  } catch (error) {
    ElMessage.error('加载数据失败: ' + error.message)
    console.error('加载数据失败:', error)
  } finally {
    loading.value = false
  }
}

const refreshData = () => {
  localStorage.removeItem('academic_database')
  localStorage.removeItem('user')
  localStorage.removeItem('token')
  ElMessage.info('已清空缓存，请重新登录...')
  // 跳转到登录页面
  window.location.href = '/login'
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.teacher-grade-analysis-page {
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

.refresh-button {
  margin-left: 20px;
}

.page-header h2 {
  margin: 0;
  color: #303133;
  font-size: 24px;
  font-weight: 600;
}

.page-header p {
  margin: 8px 0 0 0;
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

.courses-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.students-icon {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.average-icon {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.pass-icon {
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

.charts-row {
  margin-bottom: 20px;
}

.chart-card {
  border-radius: 8px;
}

.card-header {
  font-weight: 600;
  color: #303133;
}

.chart-container {
  height: 300px;
  padding: 20px;
}

.grade-distribution {
  display: flex;
  flex-direction: column;
  gap: 15px;
  height: 100%;
}

.grade-bar {
  display: flex;
  align-items: center;
  gap: 10px;
}

.grade-label {
  width: 20px;
  font-weight: bold;
  color: #303133;
}

.grade-progress {
  flex: 1;
  height: 20px;
  background: #f5f7fa;
  border-radius: 10px;
  position: relative;
  overflow: hidden;
}

.grade-fill {
  height: 100%;
  border-radius: 10px;
  transition: width 0.3s ease;
}

.grade-count {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 12px;
  color: white;
  font-weight: bold;
}

.grade-percentage {
  width: 50px;
  text-align: right;
  font-size: 14px;
  color: #606266;
}

.course-comparison {
  display: flex;
  flex-direction: column;
  gap: 15px;
  height: 100%;
}

.course-item {
  padding: 10px;
  border: 1px solid #e4e7ed;
  border-radius: 6px;
  background: #fafafa;
}

.course-name {
  font-weight: bold;
  color: #303133;
  margin-bottom: 5px;
}

.course-stats {
  display: flex;
  gap: 15px;
  margin-bottom: 8px;
  font-size: 12px;
  color: #606266;
}

.course-progress {
  margin-top: 5px;
}

.analysis-card {
  margin-bottom: 20px;
  border-radius: 8px;
}

.suggestion-card {
  border-radius: 8px;
}

.suggestions {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.suggestion-item {
  border-radius: 6px;
}
</style>
