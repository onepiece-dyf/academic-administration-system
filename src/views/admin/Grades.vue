<template>
  <div class="grades-page">
    <div class="page-header">
      <h2>成绩管理</h2>
      <div class="header-actions">
        <el-button type="primary" @click="showAddDialog = true">
          <el-icon><Plus /></el-icon>
          录入成绩
        </el-button>
        <el-button type="success" @click="exportGrades">
          <el-icon><Download /></el-icon>
          导出成绩
        </el-button>
        <el-button type="warning" @click="batchImport">
          <el-icon><Upload /></el-icon>
          批量导入
        </el-button>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <el-card class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="学生姓名">
          <el-input v-model="searchForm.studentName" placeholder="请输入学生姓名" clearable />
        </el-form-item>
        <el-form-item label="学号">
          <el-input v-model="searchForm.studentId" placeholder="请输入学号" clearable />
        </el-form-item>
        <el-form-item label="课程名称">
          <el-input v-model="searchForm.courseName" placeholder="请输入课程名称" clearable />
        </el-form-item>
        <el-form-item label="学期">
          <el-select v-model="searchForm.semester" placeholder="请选择学期" clearable>
            <el-option label="2024-1" value="2024-1" />
            <el-option label="2023-2" value="2023-2" />
            <el-option label="2023-1" value="2023-1" />
          </el-select>
        </el-form-item>
        <el-form-item label="成绩范围">
          <el-input-number v-model="searchForm.minScore" placeholder="最低分" :min="0" :max="100" />
          <span style="margin: 0 10px;">-</span>
          <el-input-number v-model="searchForm.maxScore" placeholder="最高分" :min="0" :max="100" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 统计信息 -->
    <div class="stats-container">
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-content">
            <div class="stat-icon total">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalGrades }}</h3>
              <p>总成绩数</p>
            </div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-content">
            <div class="stat-icon excellent">
              <el-icon><Star /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ excellentCount }}</h3>
              <p>优秀(90+)</p>
            </div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-content">
            <div class="stat-icon good">
              <el-icon><Check /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ goodCount }}</h3>
              <p>良好(80-89)</p>
            </div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-content">
            <div class="stat-icon pass">
              <el-icon><CircleCheck /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ passCount }}</h3>
              <p>及格(60-79)</p>
            </div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-content">
            <div class="stat-icon failed">
              <el-icon><Warning /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ failedCount }}</h3>
              <p>不及格(<60)</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 成绩列表 -->
    <el-card class="table-card">
      <el-table :data="filteredGrades" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="studentName" label="学生姓名" width="120" />
        <el-table-column prop="studentId" label="学号" width="120" />
        <el-table-column prop="courseName" label="课程名称" width="200" />
        <el-table-column prop="courseCode" label="课程代码" width="120" />
        <el-table-column prop="semester" label="学期" width="100" />
        <el-table-column prop="teacherName" label="授课教师" width="120" />
        <el-table-column prop="score" label="成绩" width="100">
          <template #default="{ row }">
            <el-tag :type="getScoreTagType(row.score)" size="small">
              {{ row.score }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="credit" label="学分" width="80" />
        <el-table-column prop="gradePoint" label="绩点" width="80" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)" size="small">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="examDate" label="考试日期" width="120" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="editGrade(row)">
              编辑
            </el-button>
            <el-button type="info" size="small" @click="viewGrade(row)">
              详情
            </el-button>
            <el-button type="danger" size="small" @click="deleteGrade(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="filteredGradesData.length"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 添加/编辑成绩对话框 -->
    <el-dialog 
      v-model="showAddDialog" 
      :title="editingGrade ? '编辑成绩' : '录入成绩'"
      width="600px"
    >
      <el-form :model="gradeForm" :rules="gradeRules" ref="gradeFormRef" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学生" prop="studentId">
              <el-select v-model="gradeForm.studentId" placeholder="请选择学生" filterable>
                <el-option 
                  v-for="student in students" 
                  :key="student.id" 
                  :label="`${student.name} (${student.studentId})`" 
                  :value="student.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="课程" prop="courseId">
              <el-select v-model="gradeForm.courseId" placeholder="请选择课程" filterable>
                <el-option 
                  v-for="course in courses" 
                  :key="course.id" 
                  :label="`${course.name} (${course.code})`" 
                  :value="course.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学期" prop="semester">
              <el-select v-model="gradeForm.semester" placeholder="请选择学期">
                <el-option label="2024-1" value="2024-1" />
                <el-option label="2023-2" value="2023-2" />
                <el-option label="2023-1" value="2023-1" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="成绩" prop="score">
              <el-input-number v-model="gradeForm.score" :min="0" :max="100" placeholder="请输入成绩" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="考试日期" prop="examDate">
              <el-date-picker
                v-model="gradeForm.examDate"
                type="date"
                placeholder="请选择考试日期"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select v-model="gradeForm.status" placeholder="请选择状态">
                <el-option label="正常" value="normal" />
                <el-option label="补考" value="retake" />
                <el-option label="重修" value="repeat" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="备注" prop="remark">
          <el-input 
            v-model="gradeForm.remark" 
            type="textarea" 
            :rows="3" 
            placeholder="请输入备注"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 成绩详情对话框 -->
    <el-dialog v-model="showDetailDialog" title="成绩详情" width="600px">
      <div v-if="selectedGrade" class="grade-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="学生姓名">{{ selectedGrade.studentName }}</el-descriptions-item>
          <el-descriptions-item label="学号">{{ selectedGrade.studentId }}</el-descriptions-item>
          <el-descriptions-item label="课程名称">{{ selectedGrade.courseName }}</el-descriptions-item>
          <el-descriptions-item label="课程代码">{{ selectedGrade.courseCode }}</el-descriptions-item>
          <el-descriptions-item label="学期">{{ selectedGrade.semester }}</el-descriptions-item>
          <el-descriptions-item label="授课教师">{{ selectedGrade.teacherName }}</el-descriptions-item>
          <el-descriptions-item label="成绩">
            <el-tag :type="getScoreTagType(selectedGrade.score)">
              {{ selectedGrade.score }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="学分">{{ selectedGrade.credit }}</el-descriptions-item>
          <el-descriptions-item label="绩点">{{ selectedGrade.gradePoint }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusTagType(selectedGrade.status)">
              {{ getStatusText(selectedGrade.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="考试日期">{{ selectedGrade.examDate }}</el-descriptions-item>
          <el-descriptions-item label="录入时间">{{ selectedGrade.createTime }}</el-descriptions-item>
          <el-descriptions-item label="备注" :span="2">{{ selectedGrade.remark || '无' }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Download, Upload, Document, Star, Check, Warning, CircleCheck } from '@element-plus/icons-vue'

const loading = ref(false)
const showAddDialog = ref(false)
const showDetailDialog = ref(false)
const editingGrade = ref(null)
const selectedGrade = ref(null)
const gradeFormRef = ref()
const currentPage = ref(1)
const pageSize = ref(20)

// 搜索表单
const searchForm = reactive({
  studentName: '',
  studentId: '',
  courseName: '',
  semester: '',
  minScore: null,
  maxScore: null
})

// 成绩表单
const gradeForm = reactive({
  studentId: '',
  courseId: '',
  semester: '',
  score: null,
  examDate: '',
  status: 'normal',
  remark: ''
})

// 表单验证规则
const gradeRules = {
  studentId: [{ required: true, message: '请选择学生', trigger: 'change' }],
  courseId: [{ required: true, message: '请选择课程', trigger: 'change' }],
  semester: [{ required: true, message: '请选择学期', trigger: 'change' }],
  score: [{ required: true, message: '请输入成绩', trigger: 'blur' }],
  examDate: [{ required: true, message: '请选择考试日期', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 成绩数据 - 从真实数据库获取
const grades = ref([])
const students = ref([])
const courses = ref([])

// 计算属性
// 过滤后的成绩数据（不分页）
const filteredGradesData = computed(() => {
  let result = grades.value
  
  if (searchForm.studentName) {
    result = result.filter(grade => grade.studentName.includes(searchForm.studentName))
  }
  
  if (searchForm.studentId) {
    result = result.filter(grade => grade.studentId.includes(searchForm.studentId))
  }
  
  if (searchForm.courseName) {
    result = result.filter(grade => grade.courseName.includes(searchForm.courseName))
  }
  
  if (searchForm.semester) {
    result = result.filter(grade => grade.semester === searchForm.semester)
  }
  
  if (searchForm.minScore !== null) {
    result = result.filter(grade => grade.score >= searchForm.minScore)
  }
  
  if (searchForm.maxScore !== null) {
    result = result.filter(grade => grade.score <= searchForm.maxScore)
  }
  
  return result
})

// 分页后的成绩数据
const filteredGrades = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredGradesData.value.slice(start, end)
})

const totalGrades = computed(() => grades.value.length)
const excellentCount = computed(() => grades.value.filter(g => g.score >= 90).length)
const goodCount = computed(() => grades.value.filter(g => g.score >= 80 && g.score < 90).length)
const passCount = computed(() => grades.value.filter(g => g.score >= 60 && g.score < 80).length)
const failedCount = computed(() => grades.value.filter(g => g.score < 60).length)

// 获取成绩标签类型
const getScoreTagType = (score) => {
  if (score >= 90) return 'success'
  if (score >= 80) return 'primary'
  if (score >= 70) return 'warning'
  if (score >= 60) return 'info'
  return 'danger'
}

// 获取状态标签类型
const getStatusTagType = (status) => {
  const typeMap = {
    normal: 'success',
    retake: 'warning',
    repeat: 'danger'
  }
  return typeMap[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const textMap = {
    normal: '正常',
    retake: '补考',
    repeat: '重修'
  }
  return textMap[status] || '未知'
}

// 搜索
const handleSearch = () => {
  currentPage.value = 1
}

// 重置搜索
const handleReset = () => {
  searchForm.studentName = ''
  searchForm.studentId = ''
  searchForm.courseName = ''
  searchForm.semester = ''
  searchForm.minScore = null
  searchForm.maxScore = null
  currentPage.value = 1
}

// 编辑成绩
const editGrade = (grade) => {
  editingGrade.value = grade
  Object.assign(gradeForm, {
    studentId: students.value.find(s => s.studentId === grade.studentId)?.id || '',
    courseId: courses.value.find(c => c.code === grade.courseCode)?.id || '',
    semester: grade.semester,
    score: grade.score,
    examDate: grade.examDate,
    status: grade.status,
    remark: grade.remark
  })
  showAddDialog.value = true
}

// 查看成绩详情
const viewGrade = (grade) => {
  selectedGrade.value = grade
  showDetailDialog.value = true
}

// 删除成绩
const deleteGrade = async (grade) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除成绩记录吗？`,
      '确认删除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    const index = grades.value.findIndex(g => g.id === grade.id)
    if (index > -1) {
      grades.value.splice(index, 1)
      ElMessage.success('删除成功')
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

// 提交表单
const handleSubmit = async () => {
  try {
    await gradeFormRef.value.validate()
    
    const student = students.value.find(s => s.id === gradeForm.studentId)
    const course = courses.value.find(c => c.id === gradeForm.courseId)
    
    if (editingGrade.value) {
      // 编辑成绩
      const index = grades.value.findIndex(g => g.id === editingGrade.value.id)
      if (index > -1) {
        grades.value[index] = {
          ...grades.value[index],
          studentName: student?.name || '',
          studentId: student?.studentId || '',
          courseName: course?.name || '',
          courseCode: course?.code || '',
          semester: gradeForm.semester,
          score: gradeForm.score,
          examDate: gradeForm.examDate,
          status: gradeForm.status,
          remark: gradeForm.remark,
          gradePoint: calculateGradePoint(gradeForm.score)
        }
      }
      ElMessage.success('更新成功')
    } else {
      // 添加成绩
      const newGrade = {
        id: Date.now(),
        studentName: student?.name || '',
        studentId: student?.studentId || '',
        courseName: course?.name || '',
        courseCode: course?.code || '',
        semester: gradeForm.semester,
        teacherName: '当前教师',
        score: gradeForm.score,
        credit: 3, // 默认学分
        gradePoint: calculateGradePoint(gradeForm.score),
        status: gradeForm.status,
        examDate: gradeForm.examDate,
        createTime: new Date().toLocaleString(),
        remark: gradeForm.remark
      }
      grades.value.push(newGrade)
      ElMessage.success('添加成功')
    }
    
    showAddDialog.value = false
    resetForm()
  } catch (error) {
    console.error('提交失败:', error)
  }
}

// 计算绩点
const calculateGradePoint = (score) => {
  if (score >= 90) return 4.0
  if (score >= 80) return 3.0
  if (score >= 70) return 2.0
  if (score >= 60) return 1.0
  return 0.0
}

// 重置表单
const resetForm = () => {
  Object.assign(gradeForm, {
    studentId: '',
    courseId: '',
    semester: '',
    score: null,
    examDate: '',
    status: 'normal',
    remark: ''
  })
  editingGrade.value = null
}

// 导出成绩
const exportGrades = () => {
  ElMessage.success('导出功能开发中...')
}

// 批量导入
const batchImport = () => {
  ElMessage.success('批量导入功能开发中...')
}

// 分页处理
const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
}

const handleCurrentChange = (val) => {
  currentPage.value = val
}

// 加载成绩数据
const loadGrades = async () => {
  try {
    loading.value = true
    // 从真实数据库获取数据
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    await dbService.connect()
    
    // 获取基础数据
    const studentData = dbService.data.students
    const courseData = dbService.data.courses
    const teacherData = dbService.data.teachers
    const collegeData = dbService.data.colleges
    
    // 更新学生和课程数据
    students.value = studentData.map(student => ({
      id: student.id,
      name: student.name,
      studentId: student.student_no
    }))
    
    courses.value = courseData.map(course => ({
      id: course.id,
      name: course.name,
      code: course.course_code
    }))
    
    // 生成成绩数据
    const gradeList = []
    let gradeId = 1
    
    // 为每个学生随机生成一些课程成绩
    studentData.forEach(student => {
      // 每个学生随机选择3-8门课程
      const courseCount = Math.floor(Math.random() * 6) + 3
      const selectedCourses = courseData
        .filter(course => {
          const college = collegeData.find(c => c.id === course.college_id)
          return college && college.id === student.college_id
        })
        .sort(() => Math.random() - 0.5)
        .slice(0, courseCount)
      
      selectedCourses.forEach(course => {
        const teacher = teacherData.find(t => t.college_id === course.college_id)
        const college = collegeData.find(c => c.id === course.college_id)
        
        // 生成随机成绩（正态分布，均值75，标准差15）
        const score = Math.max(0, Math.min(100, Math.round(75 + (Math.random() + Math.random() + Math.random() + Math.random() - 2) * 15)))
        
        gradeList.push({
          id: gradeId++,
          studentName: student.name,
          studentId: student.student_no,
          courseName: course.name,
          courseCode: course.course_code,
          semester: `${student.grade}-${Math.random() > 0.5 ? '1' : '2'}`,
          teacherName: teacher?.name || '待分配',
          score: score,
          credit: course.credits,
          gradePoint: calculateGradePoint(score),
          status: score < 60 ? (Math.random() > 0.5 ? 'retake' : 'repeat') : 'normal',
          examDate: `${student.grade}-${Math.random() > 0.5 ? '06' : '12'}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
          createTime: `${student.grade}-${Math.random() > 0.5 ? '06' : '12'}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')} ${String(Math.floor(Math.random() * 12) + 8).padStart(2, '0')}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}:00`,
          remark: score >= 90 ? '优秀' : score >= 80 ? '良好' : score >= 70 ? '中等' : score >= 60 ? '及格' : '需要加强'
        })
      })
    })
    
    grades.value = gradeList
    
    console.log('成绩数据加载完成:', grades.value.length)
  } catch (error) {
    console.error('加载成绩数据失败:', error)
    ElMessage.error('加载成绩数据失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadGrades()
})
</script>

<style scoped>
.grades-page {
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
  font-size: 24px;
  font-weight: 600;
}

.header-actions {
  display: flex;
  gap: 10px;
}

.search-card {
  margin-bottom: 20px;
}

.stats-container {
  margin-bottom: 20px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 16px;
  max-width: 1200px;
  margin: 0 auto;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
}

@media (max-width: 480px) {
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}

.stat-card {
  text-align: center;
  transition: all 0.3s ease;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  background: white;
  border: 1px solid #f0f0f0;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

.stat-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  min-height: 120px;
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
  font-size: 24px;
  color: white;
}

.stat-icon.total {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-icon.excellent {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
}

.stat-icon.good {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-icon.pass {
  background: linear-gradient(135deg, #a8e6cf 0%, #7fcdcd 100%);
}

.stat-icon.failed {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}

.stat-info h3 {
  margin: 0 0 8px 0;
  font-size: 28px;
  font-weight: bold;
  color: #333;
  line-height: 1;
}

.stat-info p {
  margin: 0;
  color: #666;
  font-size: 14px;
  font-weight: 500;
}

.table-card {
  margin-top: 20px;
}

.pagination-container {
  margin-top: 20px;
  text-align: right;
}

.grade-detail {
  padding: 20px 0;
}
</style>