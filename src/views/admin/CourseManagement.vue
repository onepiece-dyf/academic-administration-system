<template>
  <div class="course-management-page">
    <div class="page-header">
      <h2>课程管理</h2>
      <div class="header-actions">
        <el-button type="primary" @click="showAddDialog = true">
          <el-icon><Plus /></el-icon>
          添加课程
        </el-button>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <el-card class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="课程名称">
          <el-input v-model="searchForm.name" placeholder="请输入课程名称" clearable />
        </el-form-item>
        <el-form-item label="课程类型">
          <el-select v-model="searchForm.type" placeholder="请选择课程类型" clearable>
            <el-option label="线上课" value="online" />
            <el-option label="线下课" value="offline" />
          </el-select>
        </el-form-item>
        <el-form-item label="学期">
          <el-select v-model="searchForm.semester" placeholder="请选择学期" clearable>
            <el-option label="2024-1" value="2024-1" />
            <el-option label="2024-2" value="2024-2" />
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
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalCourses }}</h3>
              <p>总课程数</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon online">
              <el-icon><VideoPlay /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ onlineCourses }}</h3>
              <p>线上课程</p>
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
              <h3>{{ activeCourses }}</h3>
              <p>启用课程</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon inactive">
              <el-icon><Close /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ inactiveCourses }}</h3>
              <p>禁用课程</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 课程列表 -->
    <el-card class="table-card">
      <el-table :data="filteredCourses" v-loading="loading" stripe>
        <el-table-column prop="code" label="课程代码" width="120" />
        <el-table-column prop="name" label="课程名称" width="200" />
        <el-table-column prop="type" label="课程类型" width="100">
          <template #default="{ row }">
            <el-tag :type="row.type === 'online' ? 'success' : 'primary'">
              {{ row.type === 'online' ? '线上课' : '线下课' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="credits" label="学分" width="80" />
        <el-table-column prop="semester" label="学期" width="100" />
        <el-table-column prop="department" label="学院" width="120" />
        <el-table-column prop="teacher" label="授课教师" width="120" />
        <el-table-column prop="maxStudents" label="容量" width="80" />
        <el-table-column prop="currentStudents" label="已选" width="80" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button type="primary" size="small" @click="editCourse(row)">
                <el-icon><Edit /></el-icon>
                编辑
              </el-button>
              <el-button 
                :type="row.status === 'active' ? 'warning' : 'success'" 
                size="small" 
                @click="toggleCourseStatus(row)"
              >
                <el-icon><Switch /></el-icon>
                {{ row.status === 'active' ? '禁用' : '启用' }}
              </el-button>
              <el-button type="danger" size="small" @click="deleteCourse(row)">
                <el-icon><Delete /></el-icon>
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="filteredCoursesData.length"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 添加/编辑课程对话框 -->
    <el-dialog 
      v-model="showAddDialog" 
      :title="editingCourse ? '编辑课程' : '添加课程'"
      width="600px"
    >
      <el-form :model="courseForm" :rules="courseRules" ref="courseFormRef" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="课程代码" prop="code">
              <el-input v-model="courseForm.code" placeholder="请输入课程代码" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="课程名称" prop="name">
              <el-input v-model="courseForm.name" placeholder="请输入课程名称" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="课程类型" prop="type">
              <el-select v-model="courseForm.type" placeholder="请选择课程类型">
                <el-option label="线上课" value="online" />
                <el-option label="线下课" value="offline" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="学分" prop="credits">
              <el-input-number v-model="courseForm.credits" :min="1" :max="10" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学期" prop="semester">
              <el-select v-model="courseForm.semester" placeholder="请选择学期">
                <el-option label="2024-1" value="2024-1" />
                <el-option label="2024-2" value="2024-2" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="学院" prop="department">
              <el-input v-model="courseForm.department" placeholder="请输入学院" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="授课教师" prop="teacher">
              <el-input v-model="courseForm.teacher" placeholder="请输入授课教师" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="容量" prop="maxStudents">
              <el-input-number v-model="courseForm.maxStudents" :min="1" :max="200" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="上课时间" prop="weekDay">
              <el-select v-model="courseForm.weekDay" placeholder="请选择星期">
                <el-option label="星期一" value="Monday" />
                <el-option label="星期二" value="Tuesday" />
                <el-option label="星期三" value="Wednesday" />
                <el-option label="星期四" value="Thursday" />
                <el-option label="星期五" value="Friday" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="上课地点" prop="classroom">
              <el-input v-model="courseForm.classroom" placeholder="请输入上课地点" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="开始时间" prop="startTime">
              <el-time-picker v-model="courseForm.startTime" format="HH:mm" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结束时间" prop="endTime">
              <el-time-picker v-model="courseForm.endTime" format="HH:mm" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="课程描述" prop="description">
          <el-input 
            v-model="courseForm.description" 
            type="textarea" 
            :rows="3" 
            placeholder="请输入课程描述"
          />
        </el-form-item>
        <el-form-item label="先修课程" prop="prerequisites">
          <el-select v-model="courseForm.prerequisites" multiple placeholder="请选择先修课程">
            <el-option 
              v-for="course in courses" 
              :key="course.id" 
              :label="course.name" 
              :value="course.id"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Document, VideoPlay, School, Check, Edit, Switch, Delete, Close } from '@element-plus/icons-vue'
import courseService from '@/api/courseService.js'
import { mockCourses, mockApiResponse, mockDelay } from '@/api/mockCourseData.js'
import { useAuthStore } from '@/stores/auth'
import { logger } from '@/api/logService'

const authStore = useAuthStore()
const loading = ref(false)
const showAddDialog = ref(false)
const editingCourse = ref(null)
const courseFormRef = ref()
const currentPage = ref(1)
const pageSize = ref(10)

// 数据
const courses = ref([])

// 搜索表单
const searchForm = reactive({
  name: '',
  type: '',
  semester: ''
})

// 课程表单
const courseForm = reactive({
  code: '',
  name: '',
  type: '',
  credits: 1,
  semester: '',
  department: '',
  teacher: '',
  maxStudents: 50,
  weekDay: '',
  classroom: '',
  startTime: '',
  endTime: '',
  description: '',
  prerequisites: []
})

// 表单验证规则
const courseRules = {
  code: [{ required: true, message: '请输入课程代码', trigger: 'blur' }],
  name: [{ required: true, message: '请输入课程名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择课程类型', trigger: 'change' }],
  credits: [{ required: true, message: '请输入学分', trigger: 'blur' }],
  semester: [{ required: true, message: '请选择学期', trigger: 'change' }],
  department: [{ required: true, message: '请输入学院', trigger: 'blur' }],
  teacher: [{ required: true, message: '请输入授课教师', trigger: 'blur' }],
  maxStudents: [{ required: true, message: '请输入容量', trigger: 'blur' }],
  weekDay: [{ required: true, message: '请选择上课时间', trigger: 'change' }],
  classroom: [{ required: true, message: '请输入上课地点', trigger: 'blur' }],
  startTime: [{ required: true, message: '请选择开始时间', trigger: 'change' }],
  endTime: [{ required: true, message: '请选择结束时间', trigger: 'change' }]
}

// 课程数据

// 分页相关
const total = ref(0)

// 计算属性：过滤后的课程（不分页）
const filteredCoursesData = computed(() => {
  let result = courses.value
  
  if (searchForm.name) {
    result = result.filter(course => 
      course.name.toLowerCase().includes(searchForm.name.toLowerCase())
    )
  }
  
  if (searchForm.type) {
    result = result.filter(course => course.type === searchForm.type)
  }
  
  if (searchForm.semester) {
    result = result.filter(course => course.semester === searchForm.semester)
  }
  
  return result
})

// 计算属性：分页后的课程
const filteredCourses = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredCoursesData.value.slice(start, end)
})

// 统计信息
const totalCourses = computed(() => courses.value.length)
const onlineCourses = computed(() => courses.value.filter(c => c.type === 'online').length)
const offlineCourses = computed(() => courses.value.filter(c => c.type === 'offline').length)
const activeCourses = computed(() => courses.value.filter(c => c.status === 'active').length)
const inactiveCourses = computed(() => courses.value.filter(c => c.status === 'inactive').length)

// 获取状态类型
const getStatusType = (status) => {
  const typeMap = {
    active: 'success',
    inactive: 'danger',
    full: 'warning'
  }
  return typeMap[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const textMap = {
    active: '启用',
    inactive: '禁用',
    full: '已满'
  }
  return textMap[status] || '未知'
}

// 加载课程数据
const loadCourses = async () => {
  try {
    loading.value = true
    // 从真实数据库获取课程数据
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    await dbService.connect()
    
    // 获取基础数据
    const courseData = dbService.data.courses
    const collegeData = dbService.data.colleges
    const teacherData = dbService.data.teachers
    
    // 转换数据格式
    courses.value = courseData.map(course => {
      const college = collegeData.find(c => c.id === course.college_id)
      const teacher = teacherData.find(t => t.college_id === course.college_id)
      
      return {
        id: course.id,
        code: course.course_code,
        name: course.name,
        type: Math.random() > 0.5 ? 'online' : 'offline', // 随机分配课程类型
        credits: course.credits,
        semester: '2024-1', // 默认学期
        department: college?.name || '未知学院',
        teacher: teacher?.name || '待分配',
        maxStudents: Math.floor(Math.random() * 50) + 30, // 30-80人
        currentStudents: Math.floor(Math.random() * 20), // 0-20人已选
        weekDay: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'][Math.floor(Math.random() * 5)],
        classroom: `${college?.code || 'CS'}${Math.floor(Math.random() * 10) + 1}01`,
        startTime: `${8 + Math.floor(Math.random() * 8)}:00`,
        endTime: `${9 + Math.floor(Math.random() * 8)}:50`,
        description: `${course.name}是${college?.name || '学院'}的核心课程，主要学习相关理论和实践技能。`,
        prerequisites: [],
        status: Math.random() > 0.8 ? 'inactive' : 'active'
      }
    })
    
    console.log('课程数据加载完成:', courses.value.length)
  } catch (error) {
    console.error('加载课程数据失败:', error)
    ElMessage.error('加载课程数据失败')
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = async () => {
  try {
    // 重置到第一页
    currentPage.value = 1
    
    // 记录查询日志
    await logger.query(authStore.user, '课程管理', '查询课程列表', {
      name: searchForm.name || '',
      type: searchForm.type || '',
      semester: searchForm.semester || '',
      resultCount: filteredCoursesData.value.length
    })
    
    // 过滤逻辑在计算属性中处理
  } catch (error) {
    console.error('查询失败:', error)
    await logger.error(authStore.user, '课程管理', '查询课程列表失败', error)
  }
}

// 重置搜索
const handleReset = () => {
  searchForm.name = ''
  searchForm.type = ''
  searchForm.semester = ''
  // 重置到第一页
  currentPage.value = 1
}

// 分页处理
const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
}

const handleCurrentChange = (val) => {
  currentPage.value = val
}

// 编辑课程
const editCourse = (course) => {
  editingCourse.value = course
  Object.assign(courseForm, {
    ...course,
    startTime: course.startTime ? new Date(`2000-01-01 ${course.startTime}`) : '',
    endTime: course.endTime ? new Date(`2000-01-01 ${course.endTime}`) : ''
  })
  showAddDialog.value = true
}

// 删除课程
// 切换课程状态
const toggleCourseStatus = async (course) => {
  try {
    const newStatus = course.status === 'active' ? 'inactive' : 'active'
    const action = newStatus === 'active' ? '启用' : '禁用'
    
    await ElMessageBox.confirm(
      `确定要${action}课程"${course.name}"吗？`,
      `确认${action}`,
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    await mockDelay(500)
    
    const index = courses.value.findIndex(c => c.id === course.id)
    if (index > -1) {
      courses.value[index].status = newStatus
      ElMessage.success(`${action}成功`)
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(`${course.status === 'active' ? '禁用' : '启用'}失败`)
      console.error('切换课程状态失败:', error)
    }
  }
}

const deleteCourse = async (course) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除课程"${course.name}"吗？`,
      '确认删除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    await mockDelay(500)
    
    const index = courses.value.findIndex(c => c.id === course.id)
    if (index > -1) {
      courses.value.splice(index, 1)
      
      // 记录删除日志
      await logger.delete(authStore.user, '课程管理', `删除课程：${course.name}`, {
        courseCode: course.code,
        courseName: course.name,
        credits: course.credits,
        type: course.type,
        teacher: course.teacher
      })
      
      ElMessage.success('删除成功')
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
      console.error('删除课程失败:', error)
      
      // 记录错误日志
      await logger.error(authStore.user, '课程管理', `删除课程失败：${course.name}`, error)
    }
  }
}

// 提交表单
const handleSubmit = async () => {
  try {
    await courseFormRef.value.validate()
    
    const formData = {
      ...courseForm,
      startTime: courseForm.startTime ? courseForm.startTime.toTimeString().slice(0, 5) : '',
      endTime: courseForm.endTime ? courseForm.endTime.toTimeString().slice(0, 5) : ''
    }
    
    await mockDelay(500)
    
    if (editingCourse.value) {
      // 编辑课程
      const index = courses.value.findIndex(c => c.id === editingCourse.value.id)
      if (index > -1) {
        // 记录修改前的数据
        const oldData = {
          courseCode: editingCourse.value.code,
          courseName: editingCourse.value.name,
          credits: editingCourse.value.credits,
          type: editingCourse.value.type,
          teacher: editingCourse.value.teacher,
          classroom: editingCourse.value.classroom
        }
        
        courses.value[index] = { ...courses.value[index], ...formData }
        
        // 记录修改日志
        await logger.update(authStore.user, '课程管理', `修改课程信息：${formData.name}`, oldData, {
          courseCode: formData.code,
          courseName: formData.name,
          credits: formData.credits,
          type: formData.type,
          teacher: formData.teacher,
          classroom: formData.classroom,
          maxStudents: formData.maxStudents
        })
        
        ElMessage.success('更新成功')
      }
    } else {
      // 添加课程
      const newCourse = {
        id: Date.now(),
        ...formData,
        currentStudents: 0,
        status: 'active'
      }
      courses.value.push(newCourse)
      
      // 记录添加日志
      await logger.add(authStore.user, '课程管理', `添加新课程：${formData.name}`, {
        courseCode: formData.code,
        courseName: formData.name,
        credits: formData.credits,
        type: formData.type,
        teacher: formData.teacher,
        classroom: formData.classroom,
        maxStudents: formData.maxStudents,
        semester: formData.semester,
        department: formData.department
      })
      
      ElMessage.success('添加成功')
    }
    
    showAddDialog.value = false
    resetForm()
  } catch (error) {
    console.error('提交失败:', error)
  }
}

// 重置表单
const resetForm = () => {
  Object.assign(courseForm, {
    code: '',
    name: '',
    type: '',
    credits: 1,
    semester: '',
    department: '',
    teacher: '',
    maxStudents: 50,
    weekDay: '',
    classroom: '',
    startTime: '',
    endTime: '',
    description: '',
    prerequisites: []
  })
  editingCourse.value = null
}

onMounted(() => {
  loadCourses()
})
</script>

<style scoped>
.course-management-page {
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

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  border-radius: 8px;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.stat-content {
  display: flex;
  align-items: center;
  padding: 10px 0;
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

.stat-icon.online {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-icon.offline {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.stat-icon.active {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}

.stat-icon.inactive {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%);
}

.stat-info h3 {
  margin: 0;
  font-size: 28px;
  font-weight: bold;
  color: #303133;
}

.stat-info p {
  margin: 5px 0 0 0;
  font-size: 14px;
  color: #909399;
}

.table-card {
  margin-top: 20px;
}

/* 操作按钮样式 */
.action-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}

.action-buttons .el-button {
  margin: 0;
  flex-shrink: 0;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
  padding: 20px 0;
}
</style>
