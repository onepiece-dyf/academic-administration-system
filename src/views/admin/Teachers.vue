<template>
  <div class="teachers-page">
    <div class="page-header">
      <h2>教师管理</h2>
      <div class="header-actions">
        <el-button type="primary" @click="showAddDialog = true">
          <el-icon><Plus /></el-icon>
          添加教师
        </el-button>
        <el-button type="success" @click="exportTeachers">
          <el-icon><Download /></el-icon>
          导出数据
        </el-button>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <el-card class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="教师姓名">
          <el-input v-model="searchForm.name" placeholder="请输入教师姓名" clearable />
        </el-form-item>
        <el-form-item label="工号">
          <el-input v-model="searchForm.teacherId" placeholder="请输入工号" clearable />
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
        <el-form-item label="职称">
          <el-select v-model="searchForm.title" placeholder="请选择职称" clearable>
            <el-option label="教授" value="教授" />
            <el-option label="副教授" value="副教授" />
            <el-option label="讲师" value="讲师" />
            <el-option label="助教" value="助教" />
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
              <h3>{{ totalTeachers }}</h3>
              <p>总教师数</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon professor">
              <el-icon><Star /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ professorCount }}</h3>
              <p>教授</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon associate">
              <el-icon><Medal /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ associateProfessorCount }}</h3>
              <p>副教授</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon lecturer">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ lecturerCount }}</h3>
              <p>讲师</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 教师列表 -->
    <el-card class="table-card">
      <el-table :data="filteredTeachers" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="teacherId" label="工号" width="120" />
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="gender" label="性别" width="80">
          <template #default="{ row }">
            <el-tag :type="row.gender === '男' ? 'primary' : 'success'" size="small">
              {{ row.gender }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="职称" width="100">
          <template #default="{ row }">
            <el-tag :type="getTitleTagType(row.title)" size="small">
              {{ row.title }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="collegeName" label="学院" width="120" />
        <el-table-column prop="department" label="系部" width="120" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="email" label="邮箱" width="180" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)" size="small">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="editTeacher(row)">
              编辑
            </el-button>
            <el-button type="info" size="small" @click="viewTeacher(row)">
              详情
            </el-button>
            <el-button type="danger" size="small" @click="deleteTeacher(row)">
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
          :total="filteredTeachersData.length"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 添加/编辑教师对话框 -->
    <el-dialog 
      v-model="showAddDialog" 
      :title="editingTeacher ? '编辑教师' : '添加教师'"
      width="600px"
    >
      <el-form :model="teacherForm" :rules="teacherRules" ref="teacherFormRef" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="工号" prop="teacherId">
              <el-input v-model="teacherForm.teacherId" placeholder="请输入工号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="姓名" prop="name">
              <el-input v-model="teacherForm.name" placeholder="请输入姓名" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="性别" prop="gender">
              <el-select v-model="teacherForm.gender" placeholder="请选择性别">
                <el-option label="男" value="男" />
                <el-option label="女" value="女" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="职称" prop="title">
              <el-select v-model="teacherForm.title" placeholder="请选择职称">
                <el-option label="教授" value="教授" />
                <el-option label="副教授" value="副教授" />
                <el-option label="讲师" value="讲师" />
                <el-option label="助教" value="助教" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学院" prop="collegeId">
              <el-select v-model="teacherForm.collegeId" placeholder="请选择学院">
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
            <el-form-item label="系部" prop="department">
              <el-input v-model="teacherForm.department" placeholder="请输入系部" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="联系电话" prop="phone">
              <el-input v-model="teacherForm.phone" placeholder="请输入联系电话" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="teacherForm.email" placeholder="请输入邮箱" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="入职年份" prop="hireYear">
              <el-date-picker
                v-model="teacherForm.hireYear"
                type="year"
                placeholder="请选择入职年份"
                format="YYYY"
                value-format="YYYY"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select v-model="teacherForm.status" placeholder="请选择状态">
                <el-option label="在职" value="active" />
                <el-option label="离职" value="inactive" />
                <el-option label="退休" value="retired" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="研究方向" prop="researchArea">
          <el-input v-model="teacherForm.researchArea" placeholder="请输入研究方向" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 教师详情对话框 -->
    <el-dialog v-model="showDetailDialog" title="教师详情" width="600px">
      <div v-if="selectedTeacher" class="teacher-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="工号">{{ selectedTeacher.teacherId }}</el-descriptions-item>
          <el-descriptions-item label="姓名">{{ selectedTeacher.name }}</el-descriptions-item>
          <el-descriptions-item label="性别">{{ selectedTeacher.gender }}</el-descriptions-item>
          <el-descriptions-item label="职称">{{ selectedTeacher.title }}</el-descriptions-item>
          <el-descriptions-item label="学院">{{ selectedTeacher.collegeName }}</el-descriptions-item>
          <el-descriptions-item label="系部">{{ selectedTeacher.department }}</el-descriptions-item>
          <el-descriptions-item label="联系电话">{{ selectedTeacher.phone }}</el-descriptions-item>
          <el-descriptions-item label="邮箱">{{ selectedTeacher.email }}</el-descriptions-item>
          <el-descriptions-item label="入职年份">{{ selectedTeacher.hireYear }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusTagType(selectedTeacher.status)">
              {{ getStatusText(selectedTeacher.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="研究方向" :span="2">{{ selectedTeacher.researchArea }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Download, User, Star, Medal, Document } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import { logger } from '@/api/logService'

const authStore = useAuthStore()
const loading = ref(false)
const showAddDialog = ref(false)
const showDetailDialog = ref(false)
const editingTeacher = ref(null)
const selectedTeacher = ref(null)
const teacherFormRef = ref()
const currentPage = ref(1)
const pageSize = ref(20)

// 数据
const teachers = ref([])

// 搜索表单
const searchForm = reactive({
  name: '',
  teacherId: '',
  collegeId: '',
  title: ''
})

// 教师表单
const teacherForm = reactive({
  teacherId: '',
  name: '',
  gender: '',
  title: '',
  collegeId: '',
  department: '',
  phone: '',
  email: '',
  hireYear: '',
  status: 'active',
  researchArea: ''
})

// 表单验证规则
const teacherRules = {
  teacherId: [{ required: true, message: '请输入工号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  title: [{ required: true, message: '请选择职称', trigger: 'change' }],
  collegeId: [{ required: true, message: '请选择学院', trigger: 'change' }],
  department: [{ required: true, message: '请输入系部', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  hireYear: [{ required: true, message: '请选择入职年份', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 教师数据 - 从真实数据库获取

// 学院数据（临时数据，实际应从数据库获取）
const colleges = ref([
  { id: 1, name: '计算机学院' },
  { id: 2, name: '数学学院' },
  { id: 3, name: '物理学院' }
])

// 计算属性
// 过滤后的教师数据（不分页）
const filteredTeachersData = computed(() => {
  let result = teachers.value
  
  if (searchForm.name) {
    result = result.filter(teacher => teacher.name.includes(searchForm.name))
  }
  
  if (searchForm.teacherId) {
    result = result.filter(teacher => teacher.teacherId.includes(searchForm.teacherId))
  }
  
  if (searchForm.collegeId) {
    result = result.filter(teacher => teacher.collegeName.includes(colleges.value.find(c => c.id === searchForm.collegeId)?.name || ''))
  }
  
  if (searchForm.title) {
    result = result.filter(teacher => teacher.title === searchForm.title)
  }
  
  return result
})

// 分页后的教师数据
const filteredTeachers = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredTeachersData.value.slice(start, end)
})

const totalTeachers = computed(() => teachers.value.length)
const professorCount = computed(() => teachers.value.filter(t => t.title === '教授').length)
const associateProfessorCount = computed(() => teachers.value.filter(t => t.title === '副教授').length)
const lecturerCount = computed(() => teachers.value.filter(t => t.title === '讲师').length)

// 获取职称标签类型
const getTitleTagType = (title) => {
  const typeMap = {
    '教授': 'danger',
    '副教授': 'warning',
    '讲师': 'primary',
    '助教': 'success'
  }
  return typeMap[title] || 'info'
}

// 获取状态标签类型
const getStatusTagType = (status) => {
  const typeMap = {
    active: 'success',
    inactive: 'danger',
    retired: 'info'
  }
  return typeMap[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const textMap = {
    active: '在职',
    inactive: '离职',
    retired: '退休'
  }
  return textMap[status] || '未知'
}

// 搜索
const handleSearch = async () => {
  try {
    currentPage.value = 1
    
    // 记录查询日志
    await logger.query(authStore.user, '教师管理', '查询教师列表', {
      name: searchForm.name || '',
      teacherId: searchForm.teacherId || '',
      collegeId: searchForm.collegeId || '',
      title: searchForm.title || '',
      resultCount: filteredTeachersData.value.length
    })
  } catch (error) {
    console.error('查询失败:', error)
    await logger.error(authStore.user, '教师管理', '查询教师列表失败', error)
  }
}

// 重置搜索
const handleReset = () => {
  searchForm.name = ''
  searchForm.teacherId = ''
  searchForm.collegeId = ''
  searchForm.title = ''
  currentPage.value = 1
}

// 编辑教师
const editTeacher = (teacher) => {
  editingTeacher.value = teacher
  Object.assign(teacherForm, teacher)
  showAddDialog.value = true
}

// 查看教师详情
const viewTeacher = (teacher) => {
  selectedTeacher.value = teacher
  showDetailDialog.value = true
}

// 删除教师
const deleteTeacher = async (teacher) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除教师"${teacher.name}"吗？`,
      '确认删除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    const index = teachers.value.findIndex(t => t.id === teacher.id)
    if (index > -1) {
      teachers.value.splice(index, 1)
      
      // 记录删除日志
      await logger.delete(authStore.user, '教师管理', `删除教师：${teacher.name}`, {
        teacherId: teacher.teacherId,
        name: teacher.name,
        title: teacher.title,
        collegeName: teacher.collegeName
      })
      
      ElMessage.success('删除成功')
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
      
      // 记录错误日志
      await logger.error(authStore.user, '教师管理', `删除教师失败：${teacher.name}`, error)
    }
  }
}

// 提交表单
const handleSubmit = async () => {
  try {
    await teacherFormRef.value.validate()
    
    if (editingTeacher.value) {
      // 编辑教师
      const index = teachers.value.findIndex(t => t.id === editingTeacher.value.id)
      if (index > -1) {
        // 记录修改前的数据
        const oldData = {
          teacherId: editingTeacher.value.teacherId,
          name: editingTeacher.value.name,
          title: editingTeacher.value.title,
          collegeName: editingTeacher.value.collegeName,
          phone: editingTeacher.value.phone,
          email: editingTeacher.value.email
        }
        
        teachers.value[index] = { ...teachers.value[index], ...teacherForm }
        
        // 记录修改日志
        await logger.update(authStore.user, '教师管理', `修改教师信息：${teacherForm.name}`, oldData, {
          teacherId: teacherForm.teacherId,
          name: teacherForm.name,
          title: teacherForm.title,
          collegeName: colleges.value.find(c => c.id === teacherForm.collegeId)?.name || '',
          phone: teacherForm.phone,
          email: teacherForm.email
        })
        
        ElMessage.success('更新成功')
      }
    } else {
      // 添加教师
      const newTeacher = {
        id: Date.now(),
        ...teacherForm,
        collegeName: colleges.value.find(c => c.id === teacherForm.collegeId)?.name || ''
      }
      teachers.value.push(newTeacher)
      
      // 记录添加日志
      await logger.add(authStore.user, '教师管理', `添加新教师：${teacherForm.name}`, {
        teacherId: teacherForm.teacherId,
        name: teacherForm.name,
        title: teacherForm.title,
        collegeName: colleges.value.find(c => c.id === teacherForm.collegeId)?.name || '',
        phone: teacherForm.phone,
        email: teacherForm.email,
        department: teacherForm.department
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
  Object.assign(teacherForm, {
    teacherId: '',
    name: '',
    gender: '',
    title: '',
    collegeId: '',
    department: '',
    phone: '',
    email: '',
    hireYear: '',
    status: 'active',
    researchArea: ''
  })
  editingTeacher.value = null
}

// 导出教师数据
const exportTeachers = async () => {
  try {
    // 记录导出日志
    await logger.export(authStore.user, '教师管理', '导出教师数据', {
      totalCount: teachers.value.length,
      filteredCount: filteredTeachersData.value.length,
      exportTime: new Date().toLocaleString()
    })
    
    ElMessage.success('导出功能开发中...')
  } catch (error) {
    console.error('导出失败:', error)
    ElMessage.error('导出失败')
    
    // 记录错误日志
    await logger.error(authStore.user, '教师管理', '导出教师数据失败', error)
  }
}

// 分页处理
const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
}

const handleCurrentChange = (val) => {
  currentPage.value = val
}

// 加载教师数据
const loadTeachers = async () => {
  try {
    loading.value = true
    // 从真实数据库获取教师数据
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    await dbService.connect()
    const stats = await dbService.getStatistics()
    
    // 获取教师数据
    const teacherData = dbService.data.teachers
    const collegeData = dbService.data.colleges
    
    // 转换数据格式
    teachers.value = teacherData.map(teacher => ({
      id: teacher.id,
      teacherId: teacher.teacher_no,
      name: teacher.name,
      gender: teacher.gender,
      title: teacher.title,
      collegeName: collegeData.find(c => c.id === teacher.college_id)?.name || '未知学院',
      department: `${collegeData.find(c => c.id === teacher.college_id)?.name || '未知学院'}系`,
      phone: `138${String(teacher.id).padStart(8, '0')}`, // 生成模拟电话
      email: `${teacher.name.toLowerCase()}@university.edu.cn`, // 生成模拟邮箱
      hireYear: String(2010 + (teacher.id % 15)), // 模拟入职年份
      status: teacher.status === '在职' ? 'active' : 'inactive',
      researchArea: '计算机科学、人工智能' // 模拟研究方向
    }))
    
    // 更新学院数据
    colleges.value = collegeData.map(college => ({
      id: college.id,
      name: college.name
    }))
    
    console.log('教师数据加载完成:', teachers.value.length)
  } catch (error) {
    console.error('加载教师数据失败:', error)
    ElMessage.error('加载教师数据失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadTeachers()
})
</script>

<style scoped>
.teachers-page {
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

.stat-icon.professor {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
}

.stat-icon.associate {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-icon.lecturer {
  background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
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

.teacher-detail {
  padding: 20px 0;
}
</style>