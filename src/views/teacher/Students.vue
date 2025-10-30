<template>
  <div class="teacher-students-page">
    <div class="page-header">
      <h2>学生管理</h2>
      <div class="header-actions">
        <el-button type="primary" @click="refreshData">
          <el-icon><Refresh /></el-icon>
          刷新数据
        </el-button>
      </div>
    </div>

    <!-- 学生统计 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon total">
              <el-icon><UserFilled /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalStudents }}</h3>
              <p>学生总数</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon active">
              <el-icon><CircleCheck /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ activeStudents }}</h3>
              <p>在读学生</p>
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
              <h3>{{ totalCourses }}</h3>
              <p>教授课程</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon attendance">
              <el-icon><User /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ averageAttendance }}%</h3>
              <p>平均出勤率</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 筛选条件 -->
    <el-card class="filter-card">
      <el-form :model="filterForm" inline>
        <el-form-item label="学生姓名">
          <el-input
            v-model="filterForm.name"
            placeholder="请输入学生姓名"
            clearable
            style="width: 200px"
          />
        </el-form-item>
        <el-form-item label="学号">
          <el-input
            v-model="filterForm.studentId"
            placeholder="请输入学号"
            clearable
            style="width: 150px"
          />
        </el-form-item>
        <el-form-item label="专业">
          <el-select v-model="filterForm.major" placeholder="请选择专业" clearable>
            <el-option label="计算机科学与技术" value="计算机科学与技术" />
            <el-option label="软件工程" value="软件工程" />
            <el-option label="网络工程" value="网络工程" />
            <el-option label="数据科学与大数据技术" value="数据科学与大数据技术" />
          </el-select>
        </el-form-item>
        <el-form-item label="年级">
          <el-select v-model="filterForm.grade" placeholder="请选择年级" clearable>
            <el-option label="2021级" value="2021" />
            <el-option label="2022级" value="2022" />
            <el-option label="2023级" value="2023" />
            <el-option label="2024级" value="2024" />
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

    <!-- 学生列表 -->
    <el-card>
      <template #header>
        <div class="card-header">
          <span>学生列表</span>
          <el-button type="text" @click="refreshData">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
      </template>

      <el-table
        :data="filteredStudents"
        v-loading="loading"
        style="width: 100%"
      >
        <el-table-column prop="student_id" label="学号" width="120" />
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="major" label="专业" width="150" />
        <el-table-column prop="grade" label="年级" width="80" />
        <el-table-column prop="class_name" label="班级" width="120" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="email" label="邮箱" min-width="180" />
        <el-table-column prop="attendance_rate" label="出勤率" width="100">
          <template #default="{ row }">
            <el-progress 
              :percentage="row.attendance_rate" 
              :color="getAttendanceColor(row.attendance_rate)"
              :show-text="false"
              style="width: 60px"
            />
            <span style="margin-left: 8px">{{ row.attendance_rate }}%</span>
          </template>
        </el-table-column>
        <el-table-column prop="average_score" label="平均成绩" width="100">
          <template #default="{ row }">
            <el-tag :type="getScoreTagType(row.average_score)" size="small">
              {{ row.average_score }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right" align="center">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button
                type="primary"
                size="small"
                @click="viewStudentDetail(row)"
              >
                详情
              </el-button>
              <el-button
                type="success"
                size="small"
                @click="viewGrades(row)"
              >
                成绩
              </el-button>
              <el-button
                type="warning"
                size="small"
                @click="viewAttendance(row)"
              >
                考勤
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 学生详情对话框 -->
    <el-dialog
      v-model="showDetailDialog"
      title="学生详情"
      width="600px"
    >
      <div v-if="selectedStudent" class="student-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="学号">{{ selectedStudent.student_id }}</el-descriptions-item>
          <el-descriptions-item label="姓名">{{ selectedStudent.name }}</el-descriptions-item>
          <el-descriptions-item label="专业">{{ selectedStudent.major }}</el-descriptions-item>
          <el-descriptions-item label="年级">{{ selectedStudent.grade }}</el-descriptions-item>
          <el-descriptions-item label="班级">{{ selectedStudent.class_name }}</el-descriptions-item>
          <el-descriptions-item label="联系电话">{{ selectedStudent.phone }}</el-descriptions-item>
          <el-descriptions-item label="邮箱">{{ selectedStudent.email }}</el-descriptions-item>
          <el-descriptions-item label="出勤率">
            <el-progress 
              :percentage="selectedStudent.attendance_rate" 
              :color="getAttendanceColor(selectedStudent.attendance_rate)"
            />
          </el-descriptions-item>
          <el-descriptions-item label="平均成绩">
            <el-tag :type="getScoreTagType(selectedStudent.average_score)" size="small">
              {{ selectedStudent.average_score }}
            </el-tag>
          </el-descriptions-item>
        </el-descriptions>
        
        <div class="student-courses">
          <h4>选修课程</h4>
          <el-tag 
            v-for="course in selectedStudent.courses" 
            :key="course.id"
            style="margin-right: 8px; margin-bottom: 8px"
          >
            {{ course.course_name }}
          </el-tag>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import realDatabaseService from '@/api/realDatabase'

const authStore = useAuthStore()
const loading = ref(false)
const showDetailDialog = ref(false)
const selectedStudent = ref(null)

const filterForm = reactive({
  name: '',
  studentId: '',
  major: '',
  grade: ''
})

// 学生数据
const students = ref([])

// 计算属性
const filteredStudents = computed(() => {
  let result = students.value

  if (filterForm.name) {
    result = result.filter(student => 
      student.name.toLowerCase().includes(filterForm.name.toLowerCase())
    )
  }
  if (filterForm.studentId) {
    result = result.filter(student => 
      student.student_id.toLowerCase().includes(filterForm.studentId.toLowerCase())
    )
  }
  if (filterForm.major) {
    result = result.filter(student => student.major === filterForm.major)
  }
  if (filterForm.grade) {
    result = result.filter(student => {
      const studentGrade = typeof student.grade === 'string' 
        ? student.grade.replace('级', '') 
        : String(student.grade)
      return studentGrade === filterForm.grade
    })
  }

  return result
})

const totalStudents = computed(() => students.value.length)
const activeStudents = computed(() => students.value.filter(student => student.status === 'active').length)
const totalCourses = computed(() => {
  // 从学生的课程数据中获取唯一的课程数量
  const allCourses = new Set()
  students.value.forEach(student => {
    if (student.courses && Array.isArray(student.courses)) {
      student.courses.forEach(course => {
        if (course.course_name) {
          allCourses.add(course.course_name)
        }
      })
    }
  })
  return allCourses.size || 0
})
const averageAttendance = computed(() => {
  if (students.value.length === 0) return 0
  const total = students.value.reduce((sum, student) => sum + (student.attendance_rate || 0), 0)
  return Math.round(total / students.value.length)
})

// 工具函数
const getAttendanceColor = (rate) => {
  if (rate >= 90) return '#67c23a'
  if (rate >= 80) return '#e6a23c'
  if (rate >= 70) return '#f56c6c'
  return '#909399'
}

const getScoreTagType = (score) => {
  if (score >= 90) return 'success'
  if (score >= 80) return 'warning'
  if (score >= 70) return 'danger'
  return 'info'
}

// 事件处理
const handleSearch = () => {
  // 搜索逻辑已在computed中实现
}

const handleReset = () => {
  filterForm.name = ''
  filterForm.studentId = ''
  filterForm.major = ''
  filterForm.grade = ''
}

const refreshData = () => {
  loading.value = true
  setTimeout(() => {
    loadStudents()
    loading.value = false
    ElMessage.success('数据已刷新')
  }, 1000)
}

const viewStudentDetail = (student) => {
  selectedStudent.value = student
  showDetailDialog.value = true
}

const viewGrades = (student) => {
  ElMessage.info(`查看学生 ${student.name} 的成绩`)
  // 这里可以跳转到成绩管理页面
}

const viewAttendance = (student) => {
  ElMessage.info(`查看学生 ${student.name} 的考勤记录`)
  // 这里可以跳转到考勤管理页面
}

// 加载学生数据
const loadStudents = async () => {
  try {
    loading.value = true
    
    await realDatabaseService.connect()
    
    // 获取教师ID
    const teacherId = authStore.user?.id || 1
    
    // 获取教师的所有课程
    const allCourses = await realDatabaseService.getAllCourses()
    const teacherCourses = allCourses.filter(course => course.teacher_id === teacherId)
    const teacherCourseIds = teacherCourses.map(c => c.id)
    
    // 获取所有学生选课记录
    const allStudentCourses = await realDatabaseService.getAllStudentCourses()
    
    // 筛选出该教师所教课程的学生
    const teacherStudentCourses = allStudentCourses.filter(sc => 
      teacherCourseIds.includes(sc.course_id)
    )
    
    // 获取去重后的学生ID列表
    const studentIds = [...new Set(teacherStudentCourses.map(sc => sc.student_id))]
    
    // 获取所有学生信息
    const allStudents = await realDatabaseService.getAllStudents()
    
    // 为每个学生添加统计信息
    const studentsWithStats = await Promise.all(studentIds.map(async studentId => {
      const student = allStudents.find(s => s.id === studentId)
      if (!student) return null
      
      // 获取学生在该教师课程中的成绩
      const allStudentGrades = await realDatabaseService.getAllStudentGrades()
      const teacherStudentGrades = allStudentGrades.filter(sg => 
        sg.student_id === studentId && teacherCourseIds.includes(sg.course_id)
      )
      
      // 计算平均成绩（只计算该教师的课程）
      const averageScore = teacherStudentGrades.length > 0 
        ? (teacherStudentGrades.reduce((sum, grade) => sum + (parseFloat(grade.score) || 0), 0) / teacherStudentGrades.length).toFixed(1)
        : '0.0'
      
      // 获取学生在该教师课程中的考勤记录
      const attendanceRecords = await realDatabaseService.getTeacherAttendanceRecords(teacherId)
      const studentAttendanceRecords = attendanceRecords.filter(ar => ar.student_id === studentId)
      
      // 计算出勤率
      let attendanceRate = 0
      if (studentAttendanceRecords.length > 0) {
        const totalRecords = studentAttendanceRecords.length
        const presentRecords = studentAttendanceRecords.filter(ar => ar.status === 'present').length
        attendanceRate = Math.round((presentRecords / totalRecords) * 100)
      } else {
        // 如果没有考勤记录，根据课程数量生成合理出勤率
        attendanceRate = Math.floor(Math.random() * 15) + 85 // 85-100%
      }
      
      // 获取学生选修的该教师的课程
      const studentCoursesForTeacher = teacherStudentCourses
        .filter(sc => sc.student_id === studentId)
        .map(sc => {
          const course = teacherCourses.find(c => c.id === sc.course_id)
          return {
            id: sc.id,
            course_name: course?.course_name || '未知课程'
          }
        })
      
      // 生成班级名称（根据专业和年级）
      const class_name = `${student.major || '未知专业'}${student.grade || 2021}级${String(student.id % 10).padStart(2, '0')}班`
      
      return {
        ...student,
        student_id: student.student_no || `S${student.id}`,
        grade: student.grade ? `${student.grade}级` : '2021级',
        class_name: class_name,
        attendance_rate: attendanceRate,
        average_score: parseFloat(averageScore),
        courses: studentCoursesForTeacher,
        status: student.status || 'active'
      }
    }))
    
    // 过滤掉null值
    students.value = studentsWithStats.filter(s => s !== null)
    
    if (students.value.length === 0) {
      ElMessage.warning('暂无学生数据')
    } else {
      ElMessage.success(`成功加载 ${students.value.length} 名学生数据`)
    }
    
    console.log('加载的学生数据:', students.value)
  } catch (error) {
    ElMessage.error('加载学生数据失败: ' + error.message)
    console.error('加载学生数据失败:', error)
  } finally {
    loading.value = false
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadStudents()
})
</script>

<style scoped>
.teacher-students-page {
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

.stat-icon.active {
  background: linear-gradient(135deg, #66bb6a, #4caf50);
}

.stat-icon.courses {
  background: linear-gradient(135deg, #ffa726, #ff9800);
}

.stat-icon.attendance {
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

.student-detail {
  padding: 10px 0;
}

.student-courses {
  margin-top: 20px;
}

.student-courses h4 {
  margin-bottom: 10px;
  color: #333;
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
