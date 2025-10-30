<template>
  <div class="calculator-page">
    <div class="page-header">
      <h2>GPA计算器</h2>
      <div class="header-actions">
        <el-button type="success" @click="addCourse">
          <el-icon><Plus /></el-icon>
          添加课程
        </el-button>
        <el-button type="warning" @click="clearAll">
          <el-icon><Delete /></el-icon>
          清空所有
        </el-button>
        <el-button type="primary" @click="exportResult">
          <el-icon><Download /></el-icon>
          导出结果
        </el-button>
      </div>
    </div>

    <!-- GPA结果显示 -->
    <el-card class="result-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>GPA计算结果</span>
        </div>
      </template>
      
      <div class="result-content">
        <div class="gpa-display">
          <div class="gpa-value">{{ calculatedGPA }}</div>
          <div class="gpa-label">平均绩点 (GPA)</div>
        </div>
        <div class="stats-info">
          <div class="stat-item">
            <span class="stat-label">总学分:</span>
            <span class="stat-value">{{ totalCredits }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">课程数量:</span>
            <span class="stat-value">{{ courses.length }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">总绩点:</span>
            <span class="stat-value">{{ totalGradePoints }}</span>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 快速模板 -->
    <el-card class="template-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>快速模板</span>
        </div>
      </template>
      
      <div class="template-buttons">
        <el-button @click="loadTemplate('my-grades')" type="primary" plain>
          我的成绩
        </el-button>
        <el-button @click="loadTemplate('computer-science')" type="success" plain>
          计算机科学
        </el-button>
        <el-button @click="loadTemplate('business')" type="warning" plain>
          工商管理
        </el-button>
        <el-button @click="loadTemplate('english')" type="info" plain>
          英语
        </el-button>
      </div>
    </el-card>

    <!-- 课程列表 -->
    <el-card class="courses-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>课程列表</span>
          <el-button type="text" @click="refreshCourses">刷新</el-button>
        </div>
      </template>
      
      <el-table :data="courses" stripe>
        <el-table-column prop="courseName" label="课程名称" min-width="150">
          <template #default="{ row, $index }">
            <el-input 
              v-model="row.courseName" 
              placeholder="请输入课程名称"
              @blur="updateCourse($index)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="credits" label="学分" width="120">
          <template #default="{ row, $index }">
            <el-input-number 
              v-model="row.credits" 
              :min="0.5" 
              :max="10" 
              :step="0.5"
              @change="updateCourse($index)"
            />
          </template>
        </el-table-column>
        <el-table-column prop="grade" label="成绩等级" width="150">
          <template #default="{ row, $index }">
            <el-select 
              v-model="row.grade" 
              placeholder="选择等级"
              @change="updateCourse($index)"
            >
              <el-option label="A (4.0)" value="A" />
              <el-option label="A- (3.7)" value="A-" />
              <el-option label="B+ (3.3)" value="B+" />
              <el-option label="B (3.0)" value="B" />
              <el-option label="B- (2.7)" value="B-" />
              <el-option label="C+ (2.3)" value="C+" />
              <el-option label="C (2.0)" value="C" />
              <el-option label="C- (1.7)" value="C-" />
              <el-option label="D+ (1.3)" value="D+" />
              <el-option label="D (1.0)" value="D" />
              <el-option label="F (0.0)" value="F" />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column prop="gpa" label="绩点" width="100" align="center">
          <template #default="{ row }">
            <span :class="getGPAClass(row.gpa)">{{ row.gpa }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="gradePoints" label="绩点分" width="100" align="center">
          <template #default="{ row }">
            <span class="grade-points">{{ row.gradePoints }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100" align="center">
          <template #default="{ $index }">
            <el-button 
              type="danger" 
              size="small" 
              @click="removeCourse($index)"
              :disabled="courses.length <= 1"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- GPA等级说明 -->
    <el-card class="grade-info-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>GPA等级说明</span>
        </div>
      </template>
      
      <div class="grade-info">
        <div class="grade-levels">
          <div class="grade-level excellent">
            <span class="grade-range">3.7 - 4.0</span>
            <span class="grade-description">优秀 (A/A-)</span>
          </div>
          <div class="grade-level good">
            <span class="grade-range">3.0 - 3.6</span>
            <span class="grade-description">良好 (B+/B/B-)</span>
          </div>
          <div class="grade-level average">
            <span class="grade-range">2.0 - 2.9</span>
            <span class="grade-description">一般 (C+/C/C-)</span>
          </div>
          <div class="grade-level poor">
            <span class="grade-range">1.0 - 1.9</span>
            <span class="grade-description">较差 (D+/D)</span>
          </div>
          <div class="grade-level fail">
            <span class="grade-range">0.0 - 0.9</span>
            <span class="grade-description">不及格 (F)</span>
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus, Delete, Download } from '@element-plus/icons-vue'
import realDatabaseService from '@/api/realDatabase'
import { useAuthStore } from '@/stores/auth'

const courses = ref([])
const authStore = useAuthStore()

// 成绩等级到GPA的映射
const gradeToGPA = {
  'A': 4.0,
  'A-': 3.7,
  'B+': 3.3,
  'B': 3.0,
  'B-': 2.7,
  'C+': 2.3,
  'C': 2.0,
  'C-': 1.7,
  'D+': 1.3,
  'D': 1.0,
  'F': 0.0
}

// 计算属性
const calculatedGPA = computed(() => {
  if (courses.value.length === 0) return '0.00'
  
  const totalGradePoints = courses.value.reduce((sum, course) => {
    return sum + (course.gradePoints || 0)
  }, 0)
  
  const totalCredits = courses.value.reduce((sum, course) => {
    return sum + (course.credits || 0)
  }, 0)
  
  if (totalCredits === 0) return '0.00'
  
  return (totalGradePoints / totalCredits).toFixed(2)
})

const totalCredits = computed(() => {
  return courses.value.reduce((sum, course) => sum + (course.credits || 0), 0)
})

const totalGradePoints = computed(() => {
  return courses.value.reduce((sum, course) => sum + (course.gradePoints || 0), 0)
})

// 添加课程
const addCourse = () => {
  courses.value.push({
    courseName: '',
    credits: 3,
    grade: 'B',
    gpa: 3.0,
    gradePoints: 9.0
  })
  persist()
}

// 删除课程
const removeCourse = (index) => {
  if (courses.value.length > 1) {
    courses.value.splice(index, 1)
  }
  persist()
}

// 更新课程
const updateCourse = (index) => {
  const course = courses.value[index]
  if (course.grade && course.credits) {
    course.gpa = gradeToGPA[course.grade] || 0
    course.gradePoints = course.gpa * course.credits
  }
  persist()
}

// 清空所有课程
const clearAll = () => {
  courses.value = []
  addCourse() // 添加一个默认课程
}

// 加载模板
const loadTemplate = async (template) => {
  const templates = {
    'my-grades': [
      { courseName: '高等数学', credits: 4, grade: 'A', gpa: 4.0, gradePoints: 16.0 },
      { courseName: '英语写作', credits: 2, grade: 'B+', gpa: 3.3, gradePoints: 6.6 },
      { courseName: '大学物理', credits: 3, grade: 'B', gpa: 3.0, gradePoints: 9.0 },
      { courseName: '软件工程', credits: 3, grade: 'A-', gpa: 3.7, gradePoints: 11.1 },
      { courseName: '数据库原理', credits: 3, grade: 'B+', gpa: 3.3, gradePoints: 9.9 }
    ],
    'computer-science': [
      { courseName: '数据结构', credits: 4, grade: 'A', gpa: 4.0, gradePoints: 16.0 },
      { courseName: '算法设计', credits: 3, grade: 'A-', gpa: 3.7, gradePoints: 11.1 },
      { courseName: '操作系统', credits: 4, grade: 'B+', gpa: 3.3, gradePoints: 13.2 },
      { courseName: '计算机网络', credits: 3, grade: 'B', gpa: 3.0, gradePoints: 9.0 },
      { courseName: '软件工程', credits: 3, grade: 'A-', gpa: 3.7, gradePoints: 11.1 }
    ],
    'business': [
      { courseName: '微观经济学', credits: 3, grade: 'A', gpa: 4.0, gradePoints: 12.0 },
      { courseName: '宏观经济学', credits: 3, grade: 'B+', gpa: 3.3, gradePoints: 9.9 },
      { courseName: '管理学原理', credits: 3, grade: 'A-', gpa: 3.7, gradePoints: 11.1 },
      { courseName: '会计学原理', credits: 3, grade: 'B', gpa: 3.0, gradePoints: 9.0 },
      { courseName: '市场营销学', credits: 3, grade: 'B+', gpa: 3.3, gradePoints: 9.9 }
    ],
    'english': [
      { courseName: '英语精读', credits: 4, grade: 'A', gpa: 4.0, gradePoints: 16.0 },
      { courseName: '英语写作', credits: 2, grade: 'A-', gpa: 3.7, gradePoints: 7.4 },
      { courseName: '英语听力', credits: 2, grade: 'B+', gpa: 3.3, gradePoints: 6.6 },
      { courseName: '英语口语', credits: 2, grade: 'B', gpa: 3.0, gradePoints: 6.0 },
      { courseName: '英语翻译', credits: 2, grade: 'A-', gpa: 3.7, gradePoints: 7.4 }
    ]
  }
  
  const templateNames = {
    'my-grades': '我的成绩',
    'computer-science': '计算机科学',
    'business': '工商管理',
    'english': '英语'
  }
  
  if (template === 'my-grades') {
    await loadMyGradesFromDB()
    return
  }
  courses.value = templates[template] || []
  persist()
  ElMessage.success(`${templateNames[template]}模板已加载`)
}

// 刷新课程
const refreshCourses = () => {
  // 重新计算所有课程
  courses.value.forEach((course, index) => {
    updateCourse(index)
  })
  persist()
}

// 导出结果
const exportResult = () => {
  ElMessage.success('GPA结果导出功能待实现')
}

// 获取GPA样式类
const getGPAClass = (gpa) => {
  if (gpa >= 3.7) return 'gpa-excellent'
  if (gpa >= 3.0) return 'gpa-good'
  if (gpa >= 2.0) return 'gpa-average'
  if (gpa >= 1.0) return 'gpa-poor'
  return 'gpa-fail'
}

// 从数据库加载“我的成绩”模板
const loadMyGradesFromDB = async () => {
  try {
    await realDatabaseService.connect()
    const studentId = authStore.user?.id || authStore.user?.student_id || 1
    const grades = await realDatabaseService.getStudentGrades(studentId)
    const mapped = grades.map(g => {
      const score = parseFloat(g.score)
      // 根据分数映射等级
      const grade = score >= 90 ? 'A' : score >= 85 ? 'A-' : score >= 80 ? 'B+' : score >= 75 ? 'B' : score >= 70 ? 'B-' : score >= 65 ? 'C+' : score >= 60 ? 'C' : score >= 55 ? 'C-' : score >= 50 ? 'D+' : score >= 45 ? 'D' : 'F'
      const gpa = gradeToGPA[grade] || 0
      const credits = parseFloat(g.course_credits || g.credits || 3)
      return {
        courseName: g.course_name || g.course || '未知课程',
        credits,
        grade,
        gpa,
        gradePoints: Number((gpa * credits).toFixed(2))
      }
    })
    courses.value = mapped.length > 0 ? mapped : [{ courseName: '', credits: 3, grade: 'B', gpa: 3.0, gradePoints: 9.0 }]
    persist()
    ElMessage.success('已从数据库加载我的成绩')
  } catch (e) {
    ElMessage.error('加载数据库成绩失败，已使用默认模板')
    clearAll()
  }
}

// 本地持久化
const persist = () => {
  try {
    localStorage.setItem('gpa_courses', JSON.stringify(courses.value))
  } catch {}
}

const restore = () => {
  try {
    const raw = localStorage.getItem('gpa_courses')
    if (raw) {
      courses.value = JSON.parse(raw)
    }
  } catch {}
  if (courses.value.length === 0) addCourse()
}

onMounted(() => {
  restore()
})
</script>

<style scoped>
.calculator-page {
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

.result-card, .template-card, .courses-card, .grade-info-card {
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

.result-content {
  display: flex;
  align-items: center;
  padding: 20px 0;
}

.gpa-display {
  text-align: center;
  margin-right: 40px;
}

.gpa-value {
  font-size: 48px;
  font-weight: bold;
  color: #409EFF;
  margin-bottom: 10px;
}

.gpa-label {
  font-size: 16px;
  color: #606266;
}

.stats-info {
  flex: 1;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}

.stat-label {
  color: #606266;
}

.stat-value {
  font-weight: bold;
  color: #303133;
}

.template-buttons {
  display: flex;
  gap: 10px;
  padding: 10px 0;
}

.gpa-excellent { color: #67C23A; font-weight: bold; }
.gpa-good { color: #409EFF; font-weight: bold; }
.gpa-average { color: #E6A23C; font-weight: bold; }
.gpa-poor { color: #909399; font-weight: bold; }
.gpa-fail { color: #F56C6C; font-weight: bold; }

.grade-points {
  font-weight: bold;
  color: #303133;
}

.grade-info {
  padding: 10px 0;
}

.grade-levels {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.grade-level {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;
  border-radius: 6px;
  border-left: 4px solid;
}

.grade-level.excellent {
  background-color: #f0f9ff;
  border-left-color: #67C23A;
}

.grade-level.good {
  background-color: #ecf5ff;
  border-left-color: #409EFF;
}

.grade-level.average {
  background-color: #fdf6ec;
  border-left-color: #E6A23C;
}

.grade-level.poor {
  background-color: #f4f4f5;
  border-left-color: #909399;
}

.grade-level.fail {
  background-color: #fef0f0;
  border-left-color: #F56C6C;
}

.grade-range {
  font-weight: bold;
  color: #303133;
}

.grade-description {
  color: #606266;
}
</style>