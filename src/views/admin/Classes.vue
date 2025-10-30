<template>
  <div class="classes-page">
    <div class="page-header">
      <h2>班级管理</h2>
      <div class="header-actions">
        <el-button type="primary" @click="showAddDialog = true">
          <el-icon><Plus /></el-icon>
          添加班级
        </el-button>
        <el-button type="success" @click="exportClasses">
          <el-icon><Download /></el-icon>
          导出数据
        </el-button>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <el-card class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="班级名称">
          <el-input v-model="searchForm.name" placeholder="请输入班级名称" clearable />
        </el-form-item>
        <el-form-item label="专业">
          <el-input v-model="searchForm.major" placeholder="请输入专业" clearable />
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
        <el-form-item label="年级">
          <el-select v-model="searchForm.grade" placeholder="请选择年级" clearable>
            <el-option label="2024级" value="2024" />
            <el-option label="2023级" value="2023" />
            <el-option label="2022级" value="2022" />
            <el-option label="2021级" value="2021" />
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
              <el-icon><School /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalClasses }}</h3>
              <p>总班级数</p>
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
              <h3>{{ activeClasses }}</h3>
              <p>在校班级</p>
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
              <h3>{{ graduatedClasses }}</h3>
              <p>已毕业</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon students">
              <el-icon><User /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalStudents }}</h3>
              <p>总学生数</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 班级列表 -->
    <el-card class="table-card">
      <el-table :data="filteredClasses" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="班级名称" width="200" />
        <el-table-column prop="major" label="专业" width="150" />
        <el-table-column prop="collegeName" label="学院" width="120" />
        <el-table-column prop="grade" label="年级" width="100" />
        <el-table-column prop="classTeacher" label="班主任" width="100" />
        <el-table-column prop="studentCount" label="学生数" width="100" />
        <el-table-column prop="maxStudents" label="容量" width="80" />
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
            <el-button type="primary" size="small" @click="editClass(row)">
              编辑
            </el-button>
            <el-button type="info" size="small" @click="viewClass(row)">
              详情
            </el-button>
            <el-button type="danger" size="small" @click="deleteClass(row)">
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
          :total="filteredClassesData.length"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 添加/编辑班级对话框 -->
    <el-dialog 
      v-model="showAddDialog" 
      :title="editingClass ? '编辑班级' : '添加班级'"
      width="600px"
    >
      <el-form :model="classForm" :rules="classRules" ref="classFormRef" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="班级名称" prop="name">
              <el-input v-model="classForm.name" placeholder="请输入班级名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="专业" prop="major">
              <el-input v-model="classForm.major" placeholder="请输入专业" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学院" prop="collegeId">
              <el-select v-model="classForm.collegeId" placeholder="请选择学院">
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
            <el-form-item label="年级" prop="grade">
              <el-select v-model="classForm.grade" placeholder="请选择年级">
                <el-option label="2024级" value="2024" />
                <el-option label="2023级" value="2023" />
                <el-option label="2022级" value="2022" />
                <el-option label="2021级" value="2021" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="班主任" prop="classTeacher">
              <el-input v-model="classForm.classTeacher" placeholder="请输入班主任姓名" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="容量" prop="maxStudents">
              <el-input-number v-model="classForm.maxStudents" :min="1" :max="100" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="入学年份" prop="enrollmentYear">
              <el-date-picker
                v-model="classForm.enrollmentYear"
                type="year"
                placeholder="请选择入学年份"
                format="YYYY"
                value-format="YYYY"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select v-model="classForm.status" placeholder="请选择状态">
                <el-option label="在校" value="active" />
                <el-option label="毕业" value="graduated" />
                <el-option label="停用" value="inactive" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="班级描述" prop="description">
          <el-input 
            v-model="classForm.description" 
            type="textarea" 
            :rows="3" 
            placeholder="请输入班级描述"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 班级详情对话框 -->
    <el-dialog v-model="showDetailDialog" title="班级详情" width="600px">
      <div v-if="selectedClass" class="class-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="班级名称">{{ selectedClass.name }}</el-descriptions-item>
          <el-descriptions-item label="专业">{{ selectedClass.major }}</el-descriptions-item>
          <el-descriptions-item label="学院">{{ selectedClass.collegeName }}</el-descriptions-item>
          <el-descriptions-item label="年级">{{ selectedClass.grade }}</el-descriptions-item>
          <el-descriptions-item label="班主任">{{ selectedClass.classTeacher }}</el-descriptions-item>
          <el-descriptions-item label="学生数">{{ selectedClass.studentCount }}</el-descriptions-item>
          <el-descriptions-item label="容量">{{ selectedClass.maxStudents }}</el-descriptions-item>
          <el-descriptions-item label="入学年份">{{ selectedClass.enrollmentYear }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusTagType(selectedClass.status)">
              {{ getStatusText(selectedClass.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="班级描述" :span="2">{{ selectedClass.description }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Download, School, Check, Medal, User } from '@element-plus/icons-vue'

const loading = ref(false)
const showAddDialog = ref(false)
const showDetailDialog = ref(false)
const editingClass = ref(null)
const selectedClass = ref(null)
const classFormRef = ref()
const currentPage = ref(1)
const pageSize = ref(20)

// 搜索表单
const searchForm = reactive({
  name: '',
  major: '',
  collegeId: '',
  grade: ''
})

// 班级表单
const classForm = reactive({
  name: '',
  major: '',
  collegeId: '',
  grade: '',
  classTeacher: '',
  maxStudents: 30,
  enrollmentYear: '',
  status: 'active',
  description: ''
})

// 表单验证规则
const classRules = {
  name: [{ required: true, message: '请输入班级名称', trigger: 'blur' }],
  major: [{ required: true, message: '请输入专业', trigger: 'blur' }],
  collegeId: [{ required: true, message: '请选择学院', trigger: 'change' }],
  grade: [{ required: true, message: '请选择年级', trigger: 'change' }],
  classTeacher: [{ required: true, message: '请输入班主任姓名', trigger: 'blur' }],
  maxStudents: [{ required: true, message: '请输入容量', trigger: 'blur' }],
  enrollmentYear: [{ required: true, message: '请选择入学年份', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 班级数据 - 从真实数据库获取
const classes = ref([])
const colleges = ref([])

// 计算属性
// 过滤后的班级数据（不分页）
const filteredClassesData = computed(() => {
  let result = classes.value
  
  if (searchForm.name) {
    result = result.filter(cls => cls.name.includes(searchForm.name))
  }
  
  if (searchForm.major) {
    result = result.filter(cls => cls.major.includes(searchForm.major))
  }
  
  if (searchForm.collegeId) {
    result = result.filter(cls => cls.collegeName.includes(colleges.value.find(c => c.id === searchForm.collegeId)?.name || ''))
  }
  
  if (searchForm.grade) {
    result = result.filter(cls => cls.grade === searchForm.grade)
  }
  
  return result
})

// 分页后的班级数据
const filteredClasses = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredClassesData.value.slice(start, end)
})

const totalClasses = computed(() => classes.value.length)
const activeClasses = computed(() => classes.value.filter(c => c.status === 'active' || c.status === '在读').length)
const graduatedClasses = computed(() => classes.value.filter(c => c.status === 'graduated' || c.status === '已毕业').length)
const totalStudents = computed(() => classes.value.reduce((sum, cls) => sum + cls.studentCount, 0))

// 获取状态标签类型
const getStatusTagType = (status) => {
  const typeMap = {
    '在读': 'success',
    '已毕业': 'info',
    '已停办': 'danger',
    active: 'success',
    graduated: 'info',
    inactive: 'danger'
  }
  return typeMap[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const textMap = {
    '在读': '在读',
    '已毕业': '已毕业',
    '已停办': '已停办',
    active: '在校',
    graduated: '毕业',
    inactive: '停用'
  }
  return textMap[status] || '未知'
}

// 搜索
const handleSearch = () => {
  currentPage.value = 1
}

// 重置搜索
const handleReset = () => {
  searchForm.name = ''
  searchForm.major = ''
  searchForm.collegeId = ''
  searchForm.grade = ''
  currentPage.value = 1
}

// 编辑班级
const editClass = (classItem) => {
  editingClass.value = classItem
  Object.assign(classForm, classItem)
  showAddDialog.value = true
}

// 查看班级详情
const viewClass = (classItem) => {
  selectedClass.value = classItem
  showDetailDialog.value = true
}

// 删除班级
const deleteClass = async (classItem) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除班级"${classItem.name}"吗？`,
      '确认删除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    // 从真实数据库获取服务
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    await dbService.deleteClass(classItem.id)
    ElMessage.success('删除成功')
    
    // 重新加载数据
    await loadData()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败:', error)
      ElMessage.error('删除失败: ' + error.message)
    }
  }
}

// 提交表单
const handleSubmit = async () => {
  try {
    await classFormRef.value.validate()
    
    // 从真实数据库获取服务
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    if (editingClass.value) {
      // 编辑班级
      const classData = {
        name: classForm.name,
        college_id: classForm.collegeId,
        grade: parseInt(classForm.grade),
        major: classForm.major,
        class_teacher: classForm.classTeacher
      }
      await dbService.updateClass(editingClass.value.id, classData)
      ElMessage.success('更新成功')
    } else {
      // 添加班级
      const classData = {
        name: classForm.name,
        college_id: classForm.collegeId,
        grade: parseInt(classForm.grade),
        major: classForm.major,
        class_teacher: classForm.classTeacher
      }
      await dbService.addClass(classData)
      ElMessage.success('添加成功')
    }
    
    // 重新加载数据
    await loadData()
    showAddDialog.value = false
    resetForm()
  } catch (error) {
    console.error('提交失败:', error)
    ElMessage.error('操作失败: ' + error.message)
  }
}

// 重置表单
const resetForm = () => {
  Object.assign(classForm, {
    name: '',
    major: '',
    collegeId: '',
    grade: '',
    classTeacher: '',
    maxStudents: 30,
    enrollmentYear: '',
    status: 'active',
    description: ''
  })
  editingClass.value = null
}

// 导出班级数据
const exportClasses = () => {
  ElMessage.success('导出功能开发中...')
}

// 分页处理
const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
}

const handleCurrentChange = (val) => {
  currentPage.value = val
}

// 加载班级数据
const loadClasses = async () => {
  try {
    loading.value = true
    // 从真实数据库获取数据
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    await dbService.connect()
    
    // 更新班级学生数量
    await dbService.updateClassStudentCounts()
    
    // 获取基础数据
    const collegeData = dbService.data.colleges
    const studentData = dbService.data.students
    const teacherData = dbService.data.teachers
    
    // 更新学院数据
    colleges.value = collegeData.map(college => ({
      id: college.id,
      name: college.name
    }))
    
    // 直接使用真实数据库中的班级数据
    const classData = dbService.data.classes
    
    // 转换数据格式以匹配前端显示需求
    classes.value = classData.map(classItem => {
      const college = collegeData.find(c => c.id === classItem.college_id)
      
      return {
        id: classItem.id,
        name: classItem.name,
        major: classItem.major,
        collegeName: college?.name || '未知学院',
        grade: `${classItem.grade}级`,
        classTeacher: classItem.class_teacher,
        studentCount: classItem.student_count,
        maxStudents: 30, // 默认最大容量
        enrollmentYear: String(classItem.grade),
        status: classItem.status || 'active', // 使用数据库中的状态，如果没有则默认为active
        description: `${classItem.name}，共${classItem.student_count}名学生，专业：${classItem.major}。`
      }
    })
    
    // 输出统计信息
    console.log('班级数据加载完成:', {
      总班级数: classes.value.length,
      总学生数: classes.value.reduce((sum, cls) => sum + cls.studentCount, 0),
      平均班级人数: Math.round(classes.value.reduce((sum, cls) => sum + cls.studentCount, 0) / classes.value.length),
      学院分布: collegeData.map(college => ({
        学院: college.name,
        班级数: classes.value.filter(cls => cls.collegeName === college.name).length
      }))
    })
  } catch (error) {
    console.error('加载班级数据失败:', error)
    ElMessage.error('加载班级数据失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadClasses()
})
</script>

<style scoped>
.classes-page {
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
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-icon.graduated {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
}

.stat-icon.students {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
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

.class-detail {
  padding: 20px 0;
}
</style>