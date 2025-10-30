<template>
  <div class="teacher-permissions">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1>教师权限管理</h1>
      <p>管理教师的系统访问权限和功能权限</p>
    </div>

    <!-- 统计卡片 -->
    <div class="statistics-cards">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon teacher-icon">
                <el-icon><Avatar /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ statistics.totalTeachers }}</div>
                <div class="stat-label">总教师数</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon active-icon">
                <el-icon><Check /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ statistics.activeTeachers }}</div>
                <div class="stat-label">活跃教师</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon professor-icon">
                <el-icon><Star /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ statistics.professors }}</div>
                <div class="stat-label">教授</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon college-icon">
                <el-icon><OfficeBuilding /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ statistics.colleges }}</div>
                <div class="stat-label">涉及学院</div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 搜索和操作区域 -->
    <el-card class="search-card">
      <div class="search-bar">
        <el-input
          v-model="searchQuery"
          placeholder="搜索教师姓名或工号"
          style="width: 300px"
          clearable
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-button type="primary" @click="handleSearch">
          <el-icon><Search /></el-icon>
          搜索
        </el-button>
        <el-button @click="handleReset">
          <el-icon><Refresh /></el-icon>
          重置
        </el-button>
      </div>
    </el-card>

    <!-- 教师权限列表 -->
    <el-card class="permissions-card">
      <template #header>
        <div class="card-header">
          <span>教师权限列表</span>
          <el-button type="primary" @click="showAddDialog = true">
            <el-icon><Plus /></el-icon>
            添加权限
          </el-button>
        </div>
      </template>

      <el-table :data="paginatedTeachers" style="width: 100%" v-loading="loading">
        <el-table-column prop="teacher_no" label="工号" width="120" />
        <el-table-column prop="name" label="姓名" width="120" />
        <el-table-column prop="title" label="职称" width="120" />
        <el-table-column prop="college_name" label="学院" width="150" />
        <el-table-column label="权限状态" width="120">
          <template #default="scope">
            <el-tag :type="scope.row.permission_status === 'active' ? 'success' : 'warning'">
              {{ scope.row.permission_status === 'active' ? '已授权' : '未授权' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="功能权限" min-width="200">
          <template #default="scope">
            <el-tag
              v-for="permission in scope.row.permissions"
              :key="permission"
              size="small"
              class="permission-tag"
            >
              {{ getPermissionName(permission) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <div class="action-buttons">
              <el-button size="small" @click="handleEdit(scope.row)">
                <el-icon><Edit /></el-icon>
                编辑权限
              </el-button>
              <el-button size="small" type="danger" @click="handleDelete(scope.row)">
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
          :total="totalTeachers"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :background="true"
          :small="false"
        />
      </div>
    </el-card>

    <!-- 添加/编辑权限对话框 -->
    <el-dialog
      v-model="showAddDialog"
      :title="editingTeacher ? '编辑教师权限' : '添加教师权限'"
      width="600px"
    >
      <el-form :model="permissionForm" :rules="permissionRules" ref="permissionFormRef" label-width="100px">
        <el-form-item label="选择教师" prop="teacher_id">
          <el-select v-model="permissionForm.teacher_id" placeholder="请选择教师" style="width: 100%">
            <el-option
              v-for="teacher in availableTeachers"
              :key="teacher.id"
              :label="`${teacher.name} (${teacher.teacher_no})`"
              :value="teacher.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="权限状态" prop="permission_status">
          <el-radio-group v-model="permissionForm.permission_status">
            <el-radio label="active">已授权</el-radio>
            <el-radio label="inactive">未授权</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="功能权限" prop="permissions">
          <el-checkbox-group v-model="permissionForm.permissions">
            <el-checkbox
              v-for="permission in availablePermissions"
              :key="permission.value"
              :label="permission.value"
            >
              {{ permission.label }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Refresh, Plus, Edit, Delete, Avatar, Check, Star, OfficeBuilding } from '@element-plus/icons-vue'

const loading = ref(false)
const searchQuery = ref('')
const showAddDialog = ref(false)
const editingTeacher = ref(null)
const permissionFormRef = ref()

// 分页
const currentPage = ref(1)
const pageSize = ref(20)

// 教师数据
const teachers = ref([])
const availableTeachers = ref([])

// 统计数据
const statistics = ref({
  totalTeachers: 0,
  activeTeachers: 0,
  professors: 0,
  associateProfessors: 0,
  lecturers: 0,
  colleges: 0
})

// 权限表单
const permissionForm = reactive({
  teacher_id: '',
  permission_status: 'active',
  permissions: []
})

// 表单验证规则
const permissionRules = {
  teacher_id: [{ required: true, message: '请选择教师', trigger: 'change' }],
  permission_status: [{ required: true, message: '请选择权限状态', trigger: 'change' }]
}

// 可用权限列表
const availablePermissions = ref([
  { value: 'student_management', label: '学生管理' },
  { value: 'course_management', label: '课程管理' },
  { value: 'grade_management', label: '成绩管理' },
  { value: 'schedule_management', label: '课表管理' },
  { value: 'leave_approval', label: '请假审批' },
  { value: 'data_view', label: '数据查看' }
])

// 计算属性
const filteredTeachers = computed(() => {
  let filtered = teachers.value
  
  if (searchQuery.value) {
    filtered = filtered.filter(teacher => 
      teacher.name.includes(searchQuery.value) || 
      teacher.teacher_no.includes(searchQuery.value)
    )
  }
  
  return filtered
})

const totalTeachers = computed(() => filteredTeachers.value.length)

// 分页数据
const paginatedTeachers = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredTeachers.value.slice(start, end)
})

// 获取权限名称
const getPermissionName = (permission) => {
  const perm = availablePermissions.value.find(p => p.value === permission)
  return perm ? perm.label : permission
}

// 加载数据
const loadData = async () => {
  loading.value = true
  try {
    // 从真实数据库获取教师权限数据
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    await dbService.connect()
    
    // 直接使用权限管理专用方法
    teachers.value = await dbService.getTeacherPermissions()
    
    // 计算统计数据
    statistics.value = {
      totalTeachers: teachers.value.length,
      activeTeachers: teachers.value.filter(t => t.permission_status === 'active').length,
      professors: teachers.value.filter(t => t.title === '教授').length,
      associateProfessors: teachers.value.filter(t => t.title === '副教授').length,
      lecturers: teachers.value.filter(t => t.title === '讲师').length,
      colleges: new Set(teachers.value.map(t => t.college_name)).size
    }
    
    availableTeachers.value = teachers.value.map(teacher => ({
      id: teacher.id,
      name: teacher.name,
      teacher_no: teacher.teacher_no
    }))
  } catch (error) {
    console.error('加载数据失败:', error)
    ElMessage.error('加载数据失败')
  } finally {
    loading.value = false
  }
}

// 搜索
const handleSearch = () => {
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

// 重置
const handleReset = () => {
  searchQuery.value = ''
  currentPage.value = 1
}

// 编辑权限
const handleEdit = (teacher) => {
  editingTeacher.value = teacher
  permissionForm.teacher_id = teacher.id
  permissionForm.permission_status = teacher.permission_status
  permissionForm.permissions = [...teacher.permissions]
  showAddDialog.value = true
}

// 删除权限
const handleDelete = async (teacher) => {
  try {
    await ElMessageBox.confirm('确定要删除该教师的权限吗？', '确认删除', {
      type: 'warning'
    })
    
    const index = teachers.value.findIndex(t => t.id === teacher.id)
    if (index > -1) {
      teachers.value.splice(index, 1)
      ElMessage.success('删除成功')
    }
  } catch (error) {
    // 用户取消删除
  }
}

// 保存权限
const handleSave = async () => {
  try {
    await permissionFormRef.value.validate()
    
    if (editingTeacher.value) {
      // 编辑模式
      const teacher = teachers.value.find(t => t.id === editingTeacher.value.id)
      if (teacher) {
        teacher.permission_status = permissionForm.permission_status
        teacher.permissions = [...permissionForm.permissions]
      }
      ElMessage.success('权限更新成功')
    } else {
      // 添加模式
      const teacher = availableTeachers.value.find(t => t.id === permissionForm.teacher_id)
      if (teacher) {
        const newPermission = {
          id: Date.now(),
          teacher_no: teacher.teacher_no,
          name: teacher.name,
          title: '讲师',
          college_name: '未知学院',
          permission_status: permissionForm.permission_status,
          permissions: [...permissionForm.permissions]
        }
        teachers.value.push(newPermission)
        ElMessage.success('权限添加成功')
      }
    }
    
    showAddDialog.value = false
    resetForm()
  } catch (error) {
    ElMessage.error('保存失败')
  }
}

// 重置表单
const resetForm = () => {
  permissionForm.teacher_id = ''
  permissionForm.permission_status = 'active'
  permissionForm.permissions = []
  editingTeacher.value = null
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.teacher-permissions {
  padding: 20px;
  background: #f5f7fa;
  min-height: calc(100vh - 60px);
}

.page-header {
  margin-bottom: 20px;
}

.page-header h1 {
  margin: 0 0 8px 0;
  font-size: 28px;
  font-weight: 600;
  color: #1f2937;
}

.page-header p {
  margin: 0;
  color: #6b7280;
  font-size: 14px;
}

/* 统计卡片样式 */
.statistics-cards {
  margin-bottom: 20px;
}

.stat-card {
  border: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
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

.teacher-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.active-icon {
  background: linear-gradient(135deg, #00ffff 0%, #0099ff 100%);
}

.professor-icon {
  background: linear-gradient(135deg, #ff6b6b 0%, #ffa500 100%);
}

.college-icon {
  background: linear-gradient(135deg, #00ff88 0%, #00ccff 100%);
}

.stat-info {
  flex: 1;
}

.stat-number {
  font-size: 28px;
  font-weight: bold;
  color: #2c3e50;
  line-height: 1;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 14px;
  color: #7f8c8d;
  font-weight: 500;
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

/* 分页样式 */
.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
  padding: 20px 0;
}

.search-card {
  margin-bottom: 20px;
}

.search-bar {
  display: flex;
  gap: 12px;
  align-items: center;
}

.permissions-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  color: #1f2937;
}

.permission-tag {
  margin-right: 8px;
  margin-bottom: 4px;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}
</style>
