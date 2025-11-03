<template>
  <div class="teacher-grades-page">
    <div class="page-header">
      <h2>成绩管理</h2>
      <div class="header-actions">
        <el-button type="primary" @click="showGradeInputDialog = true">
          <el-icon><Plus /></el-icon>
          录入成绩
        </el-button>
        <el-button @click="refreshData">
          <el-icon><Refresh /></el-icon>
          刷新数据
        </el-button>
      </div>
    </div>

    <!-- 成绩统计 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon total">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalGrades }}</h3>
              <p>成绩记录</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon excellent">
              <el-icon><CircleCheck /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ excellentCount }}</h3>
              <p>优秀(90+)</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon average">
              <el-icon><TrendCharts /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ averageScore }}</h3>
              <p>平均分</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon pass">
              <el-icon><Check /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ passRate }}%</h3>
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
        <el-form-item label="学生姓名">
          <el-input
            v-model="filterForm.studentName"
            placeholder="请输入学生姓名"
            clearable
            style="width: 150px"
          />
        </el-form-item>
        <el-form-item label="学期">
          <el-select v-model="filterForm.semester" placeholder="请选择学期" clearable>
            <el-option label="2025-1" value="2025-1" />
            <el-option label="2025-2" value="2025-2" />
          </el-select>
        </el-form-item>
        <el-form-item label="成绩范围">
          <el-input-number v-model="filterForm.minScore" placeholder="最低分" :min="0" :max="100" />
          <span style="margin: 0 8px">-</span>
          <el-input-number v-model="filterForm.maxScore" placeholder="最高分" :min="0" :max="100" />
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

    <!-- 成绩列表 -->
    <el-card>
      <template #header>
        <div class="card-header">
          <span>成绩列表</span>
          <el-button type="text" @click="refreshData">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
      </template>

      <el-table
        :data="filteredGrades"
        v-loading="loading"
        style="width: 100%"
      >
        <el-table-column prop="student_id" label="学号" width="120" />
        <el-table-column prop="student_name" label="学生姓名" width="100" />
        <el-table-column prop="course_name" label="课程名称" min-width="150" />
        <el-table-column prop="course_code" label="课程代码" width="120" />
        <el-table-column prop="semester" label="学期" width="100" />
        <el-table-column prop="score" label="成绩" width="100">
          <template #default="{ row }">
            <el-tag :type="getScoreTagType(row.score)" size="small">
              {{ row.score }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="gpa" label="绩点" width="80" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)" size="small">
              {{ getStatusLabel(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="input_time" label="录入时间" width="160" />
        <el-table-column label="操作" width="150" fixed="right" align="center">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button
                type="primary"
                size="small"
                @click="editGrade(row)"
              >
                编辑
              </el-button>
              <el-button
                type="danger"
                size="small"
                @click="deleteGrade(row)"
              >
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 成绩录入对话框 -->
    <el-dialog
      v-model="showGradeInputDialog"
      :title="isEdit ? '编辑成绩' : '录入成绩'"
      width="600px"
      @close="resetGradeForm"
    >
      <el-form
        ref="gradeFormRef"
        :model="gradeForm"
        :rules="gradeRules"
        label-width="100px"
      >
        <el-form-item label="学生" prop="studentId">
          <el-select v-model="gradeForm.studentId" placeholder="请选择学生" style="width: 100%">
            <el-option 
              v-for="student in students" 
              :key="student.id" 
              :label="`${student.student_id} - ${student.name}`" 
              :value="student.id" 
            />
          </el-select>
        </el-form-item>
        
        <el-form-item label="课程" prop="courseId">
          <el-select v-model="gradeForm.courseId" placeholder="请选择课程" style="width: 100%">
            <el-option 
              v-for="course in courses" 
              :key="course.id" 
              :label="course.course_name" 
              :value="course.id" 
            />
          </el-select>
        </el-form-item>

        <el-form-item label="成绩" prop="score">
          <el-input-number
            v-model="gradeForm.score"
            :min="0"
            :max="100"
            :precision="1"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item label="学期" prop="semester">
          <el-select v-model="gradeForm.semester" placeholder="请选择学期" style="width: 100%">
            <el-option label="2025-1" value="2025-1" />
            <el-option label="2025-2" value="2025-2" />
          </el-select>
        </el-form-item>

        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="gradeForm.remark"
            type="textarea"
            :rows="3"
            placeholder="请输入备注信息"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="showGradeInputDialog = false">取消</el-button>
        <el-button type="primary" @click="submitGrade" :loading="submitting">
          {{ isEdit ? '更新' : '提交' }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import realDatabaseService from '@/api/realDatabase'

const authStore = useAuthStore()
const loading = ref(false)
const submitting = ref(false)
const showGradeInputDialog = ref(false)
const isEdit = ref(false)
const selectedGrade = ref(null)

const filterForm = reactive({
  courseId: '',
  studentName: '',
  semester: '',
  minScore: null,
  maxScore: null
})

const gradeForm = reactive({
  studentId: '',
  courseId: '',
  score: null,
  semester: '2025-2',
  remark: ''
})

const gradeRules = {
  studentId: [
    { required: true, message: '请选择学生', trigger: 'change' }
  ],
  courseId: [
    { required: true, message: '请选择课程', trigger: 'change' }
  ],
  score: [
    { required: true, message: '请输入成绩', trigger: 'blur' },
    { type: 'number', min: 0, max: 100, message: '成绩必须在0-100之间', trigger: 'blur' }
  ],
  semester: [
    { required: true, message: '请选择学期', trigger: 'change' }
  ]
}

// 数据
const grades = ref([])
const students = ref([])
const courses = ref([])

// 计算属性
const filteredGrades = computed(() => {
  let result = grades.value

  if (filterForm.courseId) {
    result = result.filter(grade => grade.course_id === filterForm.courseId)
  }
  if (filterForm.studentName) {
    result = result.filter(grade => 
      grade.student_name.toLowerCase().includes(filterForm.studentName.toLowerCase())
    )
  }
  if (filterForm.semester) {
    result = result.filter(grade => grade.semester === filterForm.semester)
  }
  if (filterForm.minScore !== null) {
    result = result.filter(grade => grade.score >= filterForm.minScore)
  }
  if (filterForm.maxScore !== null) {
    result = result.filter(grade => grade.score <= filterForm.maxScore)
  }

  return result
})

const totalGrades = computed(() => grades.value.length)
const excellentCount = computed(() => grades.value.filter(grade => grade.score >= 90).length)
const averageScore = computed(() => {
  if (grades.value.length === 0) return 0
  const total = grades.value.reduce((sum, grade) => sum + (grade.score || 0), 0)
  return (total / grades.value.length).toFixed(1)
})
const passRate = computed(() => {
  if (grades.value.length === 0) return 0
  const passCount = grades.value.filter(grade => grade.score >= 60).length
  return Math.round((passCount / grades.value.length) * 100)
})

// 工具函数
const getScoreTagType = (score) => {
  if (score >= 90) return 'success'
  if (score >= 80) return 'warning'
  if (score >= 70) return 'danger'
  return 'info'
}

const getStatusLabel = (status) => {
  const statusMap = {
    'final': '已确定',
    'completed': '已确定',
    'midterm': '期中成绩',
    'quiz': '小测验',
    'in_progress': '进行中',
    'pending': '待定',
  }
  return statusMap[status] || status || '未知'
}

const getStatusTagType = (status) => {
  const statusMap = {
    'final': 'success',
    'completed': 'success',
    'midterm': 'warning',
    'quiz': 'info',
    'in_progress': 'warning',
    'pending': 'info'
  }
  return statusMap[status] || 'info'
}

const calculateGPA = (score) => {
  if (score >= 90) return 4.0
  if (score >= 85) return 3.7
  if (score >= 82) return 3.3
  if (score >= 78) return 3.0
  if (score >= 75) return 2.7
  if (score >= 72) return 2.3
  if (score >= 68) return 2.0
  if (score >= 64) return 1.5
  if (score >= 60) return 1.0
  return 0.0
}

// 事件处理
const handleSearch = () => {
  // 搜索逻辑已在computed中实现
}

const handleReset = () => {
  filterForm.courseId = ''
  filterForm.studentName = ''
  filterForm.semester = ''
  filterForm.minScore = null
  filterForm.maxScore = null
}

const refreshData = () => {
  loading.value = true
  setTimeout(() => {
    loadGrades()
    loading.value = false
    ElMessage.success('数据已刷新')
  }, 1000)
}

const editGrade = (grade) => {
  isEdit.value = true
  selectedGrade.value = grade
  gradeForm.studentId = grade.student_id
  gradeForm.courseId = grade.course_id
  gradeForm.score = grade.score
  gradeForm.semester = grade.semester
  gradeForm.remark = grade.remark || ''
  showGradeInputDialog.value = true
}

const deleteGrade = async (grade) => {
  try {
    await ElMessageBox.confirm('确定要删除这条成绩记录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    const index = grades.value.findIndex(g => g.id === grade.id)
    if (index !== -1) {
      grades.value.splice(index, 1)
      ElMessage.success('成绩记录已删除')
    }
  } catch {
    // 用户取消
  }
}

const submitGrade = async () => {
  try {
    submitting.value = true
    
    const student = students.value.find(s => s.id === gradeForm.studentId)
    const course = courses.value.find(c => c.id === gradeForm.courseId)
    
    const newGrade = {
      id: isEdit.value ? selectedGrade.value.id : Date.now(),
      student_id: student.student_id,
      student_name: student.name,
      course_id: gradeForm.courseId,
      course_name: course.course_name,
      course_code: course.course_code,
      score: gradeForm.score,
      gpa: calculateGPA(gradeForm.score),
      semester: gradeForm.semester,
      status: 'final',
      input_time: new Date().toLocaleString(),
      remark: gradeForm.remark
    }
    
    if (isEdit.value) {
      const index = grades.value.findIndex(g => g.id === selectedGrade.value.id)
      if (index !== -1) {
        grades.value[index] = newGrade
      }
      ElMessage.success('成绩已更新')
    } else {
      grades.value.unshift(newGrade)
      ElMessage.success('成绩已录入')
    }

    showGradeInputDialog.value = false
    resetGradeForm()
    submitting.value = false
  } catch (error) {
    ElMessage.error('操作失败，请稍后重试')
    console.error('提交成绩失败:', error)
    submitting.value = false
  }
}

const resetGradeForm = () => {
  gradeForm.studentId = ''
  gradeForm.courseId = ''
  gradeForm.score = null
  gradeForm.semester = '2025-2'
  gradeForm.remark = ''
  isEdit.value = false
  selectedGrade.value = null
}

// 加载数据
const loadGrades = async () => {
  try {
    loading.value = true
    
    // 加载成绩数据
    const allGrades = await realDatabaseService.getAllStudentGrades()
    grades.value = allGrades.map(grade => ({
      ...grade,
      input_time: grade.exam_date || new Date().toLocaleString(),
      remark: grade.approve_comment || '',
      student_name: grade.student_name || '未知学生',
      course_name: grade.course_name || '未知课程',
      course_code: grade.course_code || 'N/A'
    }))
    
    // 加载学生数据
    const allStudents = await realDatabaseService.getAllStudents()
    students.value = allStudents
    
    // 加载课程数据
    const allCourses = await realDatabaseService.getAllCourses()
    courses.value = allCourses
    
    console.log('加载的成绩数据:', grades.value)
  } catch (error) {
    ElMessage.error('加载数据失败')
    console.error('加载数据失败:', error)
  } finally {
    loading.value = false
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadGrades()
})
</script>

<style scoped>
.teacher-grades-page {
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
  color: #333;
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
  height: 100px;
}

.stat-content {
  display: flex;
  align-items: center;
  height: 100%;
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

.stat-icon.total {
  background: linear-gradient(135deg, #42a5f5, #2196f3);
}

.stat-icon.excellent {
  background: linear-gradient(135deg, #66bb6a, #4caf50);
}

.stat-icon.average {
  background: linear-gradient(135deg, #ffa726, #ff9800);
}

.stat-icon.pass {
  background: linear-gradient(135deg, #ab47bc, #9c27b0);
}

.stat-info h3 {
  font-size: 24px;
  margin: 0 0 5px 0;
  color: #333;
}

.stat-info p {
  margin: 0;
  color: #666;
  font-size: 14px;
}

.filter-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* 操作按钮样式 */
.action-buttons {
  display: flex;
  gap: 6px;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}

.action-buttons .el-button {
  margin: 0;
  min-width: 50px;
  font-size: 12px;
}

/* 确保按钮在移动端也能正确对齐 */
@media (max-width: 768px) {
  .action-buttons {
    flex-direction: column;
    gap: 4px;
  }
  
  .action-buttons .el-button {
    width: 100%;
    min-width: auto;
  }
}
</style>
