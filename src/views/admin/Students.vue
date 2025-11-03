<template>
  <div class="students-page">
    <div class="page-header">
      <h2>学生管理</h2>
      <div class="header-actions">
        <el-button type="primary" @click="showAddDialog = true">
          <el-icon><Plus /></el-icon>
          添加学生
        </el-button>
        <el-button type="success" @click="exportStudents">
          <el-icon><Download /></el-icon>
          导出数据
        </el-button>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <el-card class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="学生姓名">
          <el-input v-model="searchForm.name" placeholder="请输入学生姓名" clearable />
        </el-form-item>
        <el-form-item label="学号">
          <el-input v-model="searchForm.studentId" placeholder="请输入学号" clearable />
        </el-form-item>
        <el-form-item label="班级">
          <el-select v-model="searchForm.classId" placeholder="请选择班级" clearable>
            <el-option 
              v-for="classItem in classes" 
              :key="classItem.id" 
              :label="classItem.name" 
              :value="classItem.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="学院">
          <el-select v-model="searchForm.collegeId" placeholder="请选择学院" clearable>
            <el-option 
              v-for="college in colleges" 
              :key="college.id" 
              :label="college.name" 
              :value="college.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable>
            <el-option label="在读" value="在读" />
            <el-option label="已毕业" value="已毕业" />
            <el-option label="休学" value="休学" />
            <el-option label="退学" value="退学" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 统计信息 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon total">
              <el-icon><User /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalStudents }}</h3>
              <p>总学生数</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon active">
              <el-icon><Check /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ activeStudents }}</h3>
              <p>在校学生</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon graduated">
              <el-icon><Medal /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ graduatedStudents }}</h3>
              <p>已毕业</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon suspended">
              <el-icon><Warning /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ suspendedStudents }}</h3>
              <p>休学学生</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 学生列表 -->
    <el-card class="table-card" style="overflow-x:auto;">
      <el-table :data="filteredStudents" v-loading="loading" stripe style="min-width:1000px">
        <el-table-column prop="studentId" label="学号" width="130" />
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="email" label="邮箱" width="180" show-overflow-tooltip />
        <el-table-column prop="className" label="班级" width="150" />
        <el-table-column prop="collegeName" label="学院" width="120" />
        <el-table-column prop="enrollmentYear" label="入学年份" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)" size="small">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="editStudent(row)">编辑</el-button>
            <el-button type="info" size="small" @click="viewStudent(row)">详情</el-button>
            <el-button type="danger" size="small" @click="deleteStudent(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="filteredStudentsData.length"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 添加/编辑学生对话框 -->
    <el-dialog 
      v-model="showAddDialog" 
      :title="editingStudent ? '编辑学生' : '添加学生'"
      width="600px"
    >
      <el-form :model="studentForm" :rules="studentRules" ref="studentFormRef" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学号" prop="studentId">
              <el-input v-model="studentForm.studentId" placeholder="请输入学号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="姓名" prop="name">
              <el-input v-model="studentForm.name" placeholder="请输入姓名" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="性别" prop="gender">
              <el-select v-model="studentForm.gender" placeholder="请选择性别">
                <el-option label="男" value="男" />
                <el-option label="女" value="女" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系电话" prop="phone">
              <el-input v-model="studentForm.phone" placeholder="请输入联系电话" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="studentForm.email" placeholder="请输入邮箱" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="入学年份" prop="enrollmentYear">
              <el-date-picker
                v-model="studentForm.enrollmentYear"
                type="year"
                placeholder="请选择入学年份"
                format="YYYY"
                value-format="YYYY"
              />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学院" prop="collegeId">
              <el-select v-model="studentForm.collegeId" placeholder="请选择学院" @change="onCollegeChange">
                <el-option 
                  v-for="college in colleges" 
                  :key="college.id" 
                  :label="college.name" 
                  :value="college.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="班级" prop="classId">
              <el-select v-model="studentForm.classId" placeholder="请选择班级" :disabled="!studentForm.collegeId">
                <el-option 
                  v-for="classItem in filteredClasses" 
                  :key="classItem.id" 
                  :label="classItem.name" 
                  :value="classItem.id"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select v-model="studentForm.status" placeholder="请选择状态">
                <el-option label="在校" value="active" />
                <el-option label="休学" value="suspended" />
                <el-option label="毕业" value="graduated" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="家庭住址" prop="address">
          <el-input v-model="studentForm.address" placeholder="请输入家庭住址" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 学生详情对话框 -->
    <el-dialog v-model="showDetailDialog" title="学生详情" width="600px">
      <div v-if="selectedStudent" class="student-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="学号">{{ selectedStudent.studentId }}</el-descriptions-item>
          <el-descriptions-item label="姓名">{{ selectedStudent.name }}</el-descriptions-item>
          <el-descriptions-item label="性别">{{ selectedStudent.gender }}</el-descriptions-item>
          <el-descriptions-item label="联系电话">{{ selectedStudent.phone }}</el-descriptions-item>
          <el-descriptions-item label="邮箱">{{ selectedStudent.email }}</el-descriptions-item>
          <el-descriptions-item label="入学年份">{{ selectedStudent.enrollmentYear }}</el-descriptions-item>
          <el-descriptions-item label="班级">{{ selectedStudent.className }}</el-descriptions-item>
          <el-descriptions-item label="学院">{{ selectedStudent.collegeName }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusTagType(selectedStudent.status)">
              {{ getStatusText(selectedStudent.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="家庭住址" :span="2">{{ selectedStudent.address }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Download, User, Check, Medal, Warning } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import { logger } from '@/api/logService'
import NotificationGenerator from '@/api/notificationGenerator.js'

const authStore = useAuthStore()
const loading = ref(false)
const showAddDialog = ref(false)
const showDetailDialog = ref(false)
const editingStudent = ref(null)
const selectedStudent = ref(null)
const studentFormRef = ref()
const currentPage = ref(1)
const pageSize = ref(20)

// 数据
const students = ref([])
const classes = ref([])

// 搜索表单
const searchForm = reactive({
  name: '',
  studentId: '',
  classId: '',
  collegeId: '',
  status: ''
})

// 学生表单
const studentForm = reactive({
  studentId: '',
  name: '',
  gender: '',
  phone: '',
  email: '',
  enrollmentYear: '',
  collegeId: '',
  classId: '',
  status: 'active',
  address: ''
})

// 表单验证规则
const studentRules = {
  studentId: [{ required: true, message: '请输入学号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  phone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  enrollmentYear: [{ required: true, message: '请选择入学年份', trigger: 'change' }],
  collegeId: [{ required: true, message: '请选择学院', trigger: 'change' }],
  classId: [{ required: true, message: '请选择班级', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 学生数据 - 从真实数据库获取

// 学院数据（临时数据，实际应从数据库获取）
const colleges = ref([
  { id: 1, name: '计算机学院' },
  { id: 2, name: '数学学院' },
  { id: 3, name: '物理学院' }
])

// 计算属性
// 过滤后的学生数据（不分页）
const filteredStudentsData = computed(() => {
  let result = students.value
  
  if (searchForm.name) {
    result = result.filter(student => student.name.includes(searchForm.name))
  }
  
  if (searchForm.studentId) {
    result = result.filter(student => student.studentId.includes(searchForm.studentId))
  }
  
  if (searchForm.classId) {
    result = result.filter(student => student.className.includes(classes.value.find(c => c.id === searchForm.classId)?.name || ''))
  }
  
  if (searchForm.collegeId) {
    result = result.filter(student => student.collegeName.includes(colleges.value.find(c => c.id === searchForm.collegeId)?.name || ''))
  }
  
  if (searchForm.status) {
    result = result.filter(student => student.status === searchForm.status)
  }
  
  return result
})

// 分页后的学生数据
const filteredStudents = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredStudentsData.value.slice(start, end)
})

const totalStudents = computed(() => students.value.length)
const activeStudents = computed(() => students.value.filter(s => s.status === 'active').length)
const graduatedStudents = computed(() => students.value.filter(s => s.status === 'graduated').length)
const suspendedStudents = computed(() => students.value.filter(s => s.status === 'suspended').length)

// 根据选择的学院过滤班级
const filteredClasses = computed(() => {
  if (!studentForm.collegeId) {
    return []
  }
  return classes.value.filter(c => c.college_id === studentForm.collegeId)
})

// 获取状态标签类型
const getStatusTagType = (status) => {
  const typeMap = {
    active: 'success',
    suspended: 'warning',
    graduated: 'info'
  }
  return typeMap[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const textMap = {
    active: '在校',
    suspended: '休学',
    graduated: '毕业'
  }
  return textMap[status] || '未知'
}

// 导出学生数据
const exportStudents = async () => {
  try {
    // 记录导出日志
    await logger.export(authStore.user, '学生管理', '导出学生数据', {
      totalCount: students.value.length,
      filteredCount: filteredStudentsData.value.length,
      exportTime: new Date().toLocaleString()
    })
    
    ElMessage.success('导出功能开发中...')
  } catch (error) {
    console.error('导出失败:', error)
    ElMessage.error('导出失败')
    
    // 记录错误日志
    await logger.error(authStore.user, '学生管理', '导出学生数据失败', error)
  }
}

// 搜索
const handleSearch = async () => {
  try {
    currentPage.value = 1
    
    // 记录查询日志
    await logger.query(authStore.user, '学生管理', '查询学生列表', {
      name: searchForm.name || '',
      studentId: searchForm.studentId || '',
      classId: searchForm.classId || '',
      collegeId: searchForm.collegeId || '',
      status: searchForm.status || '',
      resultCount: filteredStudentsData.value.length
    })
  } catch (error) {
    console.error('查询失败:', error)
    await logger.error(authStore.user, '学生管理', '查询学生列表失败', error)
  }
}

// 重置搜索
const handleReset = () => {
  searchForm.name = ''
  searchForm.studentId = ''
  searchForm.classId = ''
  searchForm.collegeId = ''
  searchForm.status = ''
  currentPage.value = 1
}

// 学院变更处理
const onCollegeChange = () => {
  // 清空班级选择
  studentForm.classId = ''
}

// 编辑学生
const editStudent = (student) => {
  editingStudent.value = student
  Object.assign(studentForm, student)
  showAddDialog.value = true
}

// 查看学生详情
const viewStudent = (student) => {
  selectedStudent.value = student
  showDetailDialog.value = true
}

// 删除学生
const deleteStudent = async (student) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除学生"${student.name}"吗？`,
      '确认删除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    await dbService.deleteStudent(student.id)
    
    // 记录删除日志
    await logger.delete(authStore.user, '学生管理', `删除学生：${student.name}`, {
      studentId: student.studentId,
      name: student.name,
      className: student.className,
      collegeName: student.collegeName
    })
    
    // 生成通知
    NotificationGenerator.generateStudentNotifications('delete', {
      name: student.name,
      studentId: student.studentId,
      className: student.className
    })
    
    ElMessage.success('删除成功')
    
    // 更新班级学生数量
    await dbService.updateClassStudentCounts()
    
    // 重新加载数据
    await loadStudents()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败:', error)
      ElMessage.error(error.message || '删除失败')
      
      // 记录错误日志
      await logger.error(authStore.user, '学生管理', `删除学生失败：${student.name}`, error)
    }
  }
}

// 提交表单
const handleSubmit = async () => {
  try {
    await studentFormRef.value.validate()
    
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    if (editingStudent.value) {
      // 编辑学生
      const selectedClass = classes.value.find(c => c.id === studentForm.classId)
      const studentData = {
        student_no: studentForm.studentId,
        name: studentForm.name,
        gender: studentForm.gender,
        college_id: studentForm.collegeId,
        class_id: studentForm.classId,
        major: selectedClass?.major || '计算机科学与技术',
        grade: parseInt(studentForm.enrollmentYear),
        status: studentForm.status === 'active' ? '在读' : studentForm.status === 'graduated' ? '毕业' : '休学'
      }
      
      // 记录修改前的数据
      const oldData = {
        studentId: editingStudent.value.studentId,
        name: editingStudent.value.name,
        gender: editingStudent.value.gender,
        className: editingStudent.value.className,
        collegeName: editingStudent.value.collegeName,
        status: editingStudent.value.status
      }
      
      await dbService.updateStudent(editingStudent.value.id, studentData)
      
      // 记录修改日志
      await logger.update(authStore.user, '学生管理', `修改学生信息：${studentForm.name}`, oldData, {
        studentId: studentForm.studentId,
        name: studentForm.name,
        gender: studentForm.gender,
        className: selectedClass?.name || '',
        collegeName: colleges.value.find(c => c.id === studentForm.collegeId)?.name || '',
        status: studentForm.status === 'active' ? '在读' : studentForm.status === 'graduated' ? '毕业' : '休学'
      })
      
      // 生成通知
      NotificationGenerator.generateStudentNotifications('update', {
        name: studentForm.name,
        studentId: studentForm.studentId,
        className: selectedClass?.name || ''
      })
      
      ElMessage.success('更新成功')
    } else {
      // 添加学生
      const selectedClass = classes.value.find(c => c.id === studentForm.classId)
      const studentData = {
        student_no: studentForm.studentId,
        name: studentForm.name,
        gender: studentForm.gender,
        college_id: studentForm.collegeId,
        class_id: studentForm.classId,
        major: selectedClass?.major || '计算机科学与技术',
        grade: parseInt(studentForm.enrollmentYear),
        status: studentForm.status === 'active' ? '在读' : studentForm.status === 'graduated' ? '毕业' : '休学'
      }
      
      await dbService.addStudent(studentData)
      
      // 记录添加日志
      await logger.add(authStore.user, '学生管理', `添加新学生：${studentForm.name}`, {
        studentId: studentForm.studentId,
        name: studentForm.name,
        gender: studentForm.gender,
        className: selectedClass?.name || '',
        collegeName: colleges.value.find(c => c.id === studentForm.collegeId)?.name || '',
        major: selectedClass?.major || '计算机科学与技术',
        enrollmentYear: studentForm.enrollmentYear,
        status: studentForm.status === 'active' ? '在读' : studentForm.status === 'graduated' ? '毕业' : '休学'
      })
      
      // 生成通知
      NotificationGenerator.generateStudentNotifications('add', {
        name: studentForm.name,
        studentId: studentForm.studentId,
        className: selectedClass?.name || ''
      })
      
      ElMessage.success('添加成功')
    }
    
    // 更新班级学生数量
    await dbService.updateClassStudentCounts()
    
    showAddDialog.value = false
    resetForm()
    // 重新加载数据
    await loadStudents()
  } catch (error) {
    console.error('提交失败:', error)
    ElMessage.error(error.message || '操作失败')
  }
}

// 重置表单
const resetForm = () => {
  Object.assign(studentForm, {
    studentId: '',
    name: '',
    gender: '',
    phone: '',
    email: '',
    enrollmentYear: '',
    collegeId: '',
    classId: '',
    status: 'active',
    address: ''
  })
  editingStudent.value = null
}

// 分页处理
const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
}

const handleCurrentChange = (val) => {
  currentPage.value = val
}

// 加载学生数据
const loadStudents = async () => {
  try {
    loading.value = true
    // 从真实数据库获取学生数据
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    await dbService.connect()
    const stats = await dbService.getStatistics()
    
    // 获取学生数据
    const studentData = dbService.data.students
    const collegeData = dbService.data.colleges
    const classData = dbService.data.classes
    
    // 转换数据格式
    students.value = studentData.map(student => {
      const college = collegeData.find(c => c.id === student.college_id)
      const classInfo = classData.find(c => c.id === student.class_id)
      const pyname = simplePinyin(student.name)
      return {
        id: student.id,
        studentId: student.student_no,
        name: student.name,
        gender: student.gender,
        phone: student.phone, // 确保包含手机号
        email: student.email, // 确保包含邮箱
        className: classInfo?.name || `${student.major}${student.grade}-1班`,
        collegeName: college?.name || '未知学院',
        enrollmentYear: String(student.grade),
        status: student.status === '在读' ? 'active' : 'graduated',
        address: '北京市朝阳区'
      }
    })
    console.log('students after mapping', students.value)
    
    // 更新学院数据
    colleges.value = collegeData.map(college => ({
      id: college.id,
      name: college.name
    }))
    
    // 更新班级数据
    classes.value = classData.map(classItem => ({
      id: classItem.id,
      name: classItem.name,
      college_id: classItem.college_id,
      grade: classItem.grade,
      major: classItem.major,
      class_teacher: classItem.class_teacher,
      student_count: classItem.student_count
    }))
    
    console.log('学生数据加载完成:', students.value.length)
  } catch (error) {
    console.error('加载学生数据失败:', error)
    ElMessage.error('加载学生数据失败')
  } finally {
    loading.value = false
  }
}

// 工具函数：将中文名转换为拼音（首字母或全拼，简单实现）
function simplePinyin(str) {
  // 这里只做简单首字母+英文名处理，实用环境建议用第三方库如 pinyin-pro
  const map = {'张':'zhang','明':'ming','李':'li','华':'hua','王':'wang','芳':'fang','刘':'liu','强':'qiang','陈':'chen','静':'jing','赵':'zhao','军':'jun','吴':'wu','敏':'min','周':'zhou','磊':'lei','徐':'xu','浩':'hao','孙':'sun','丽':'li','朱':'zhu','勇':'yong','马':'ma','红':'hong','黄':'huang','涛':'tao','林':'lin','雪':'xue','许':'xu','亮':'liang','何':'he','文':'wen','郑':'zheng','梅':'mei','杨':'yang','波':'bo','罗':'luo','佳':'jia','高':'gao','鹏':'peng'};
  return (str || '').split('').map(s => map[s] || s).join('').toLowerCase();
}

onMounted(() => {
  loadStudents()
})
</script>

<style scoped>
.students-page {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header-actions {
  display: flex;
  gap: 10px;
}

.search-card {
  margin-bottom: 20px;
}

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  text-align: center;
}

.stat-content {
  display: flex;
  align-items: center;
  justify-content: center;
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

.stat-icon.active {
  background: linear-gradient(135deg, #00ffff 0%, #0099ff 100%);
}

.stat-icon.graduated {
  background: linear-gradient(135deg, #00ff88 0%, #00ccff 100%);
}

.stat-icon.suspended {
  background: linear-gradient(135deg, #ff6b6b 0%, #ffa500 100%);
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

.table-card {
  margin-top: 20px;
}

.pagination-container {
  margin-top: 20px;
  text-align: right;
}

.student-detail {
  padding: 20px 0;
}
</style>