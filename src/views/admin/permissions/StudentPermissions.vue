<template>
  <div class="student-permissions">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1>学生权限管理</h1>
      <p>管理学生的系统访问权限和功能权限</p>
    </div>

    <!-- 统计卡片 -->
    <div class="statistics-cards">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon student-icon">
                <el-icon><UserFilled /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ statistics.totalStudents }}</div>
                <div class="stat-label">总学生数</div>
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
                <div class="stat-number">{{ statistics.activeStudents }}</div>
                <div class="stat-label">活跃学生</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon grade-icon">
                <el-icon><Calendar /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ statistics.grades }}</div>
                <div class="stat-label">涉及年级</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon major-icon">
                <el-icon><Reading /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ statistics.majors }}</div>
                <div class="stat-label">涉及专业</div>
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
          placeholder="搜索学生姓名或学号"
          style="width: 300px"
          clearable
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-select v-model="gradeFilter" placeholder="选择年级" style="width: 150px" clearable>
          <el-option label="2021级" value="2021" />
          <el-option label="2022级" value="2022" />
          <el-option label="2023级" value="2023" />
          <el-option label="2024级" value="2024" />
          <el-option label="2025级" value="2025" />
        </el-select>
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

    <!-- 学生权限列表 -->
    <el-card class="permissions-card">
      <template #header>
        <div class="card-header">
          <span>学生权限列表</span>
          <el-button type="primary" @click="showAddDialog = true">
            <el-icon><Plus /></el-icon>
            添加权限
          </el-button>
        </div>
      </template>

      <el-table :data="paginatedStudents" style="width: 100%" v-loading="loading">
        <el-table-column prop="student_no" label="学号" width="120" />
        <el-table-column prop="name" label="姓名" width="120" />
        <el-table-column prop="grade" label="年级" width="80" />
        <el-table-column prop="major" label="专业" width="150" />
        <el-table-column prop="class_name" label="班级" width="120" />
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
          :total="totalStudents"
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
      :title="editingStudent ? '编辑学生权限' : '添加学生权限'"
      width="600px"
    >
      <el-form :model="permissionForm" :rules="permissionRules" ref="permissionFormRef" label-width="100px">
        <el-form-item label="选择学生" prop="student_id">
          <el-select v-model="permissionForm.student_id" placeholder="请选择学生" style="width: 100%">
            <el-option
              v-for="student in availableStudents"
              :key="student.id"
              :label="`${student.name} (${student.student_no})`"
              :value="student.id"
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
import { Search, Refresh, Plus, Edit, Delete, UserFilled, Check, Calendar, Reading } from '@element-plus/icons-vue'

const loading = ref(false)
const searchQuery = ref('')
const gradeFilter = ref('')
const showAddDialog = ref(false)
const editingStudent = ref(null)
const permissionFormRef = ref()

// 分页
const currentPage = ref(1)
const pageSize = ref(20)

// 学生数据
const students = ref([])
const availableStudents = ref([])

// 统计数据
const statistics = ref({
  totalStudents: 0,
  activeStudents: 0,
  grades: 0,
  majors: 0
})

// 权限表单
const permissionForm = reactive({
  student_id: '',
  permission_status: 'active',
  permissions: []
})

// 表单验证规则
const permissionRules = {
  student_id: [{ required: true, message: '请选择学生', trigger: 'change' }],
  permission_status: [{ required: true, message: '请选择权限状态', trigger: 'change' }]
}

// 可用权限列表
const availablePermissions = ref([
  { value: 'course_selection', label: '选课功能' },
  { value: 'grade_view', label: '成绩查看' },
  { value: 'schedule_view', label: '课表查看' },
  { value: 'leave_apply', label: '请假申请' },
  { value: 'profile_edit', label: '个人信息编辑' },
  { value: 'notification_view', label: '通知查看' }
])

// 计算属性
const filteredStudents = computed(() => {
  let filtered = students.value
  
  if (searchQuery.value) {
    filtered = filtered.filter(student => 
      student.name.includes(searchQuery.value) || 
      student.student_no.includes(searchQuery.value)
    )
  }
  
  if (gradeFilter.value) {
    filtered = filtered.filter(student => student.grade === gradeFilter.value)
  }
  
  return filtered
})

const totalStudents = computed(() => filteredStudents.value.length)

// 分页数据
const paginatedStudents = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredStudents.value.slice(start, end)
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
    // 从真实数据库获取学生权限数据
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    await dbService.connect()
    
    // 直接使用权限管理专用方法
    students.value = await dbService.getStudentPermissions()
    
    // 计算统计数据
    statistics.value = {
      totalStudents: students.value.length,
      activeStudents: students.value.filter(s => s.permission_status === 'active').length,
      grades: new Set(students.value.map(s => s.grade)).size,
      majors: new Set(students.value.map(s => s.major)).size
    }
    
    availableStudents.value = students.value.map(student => ({
      id: student.id,
      name: student.name,
      student_no: student.student_no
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
  gradeFilter.value = ''
  currentPage.value = 1
}

// 编辑权限
const handleEdit = (student) => {
  editingStudent.value = student
  permissionForm.student_id = student.id
  permissionForm.permission_status = student.permission_status
  permissionForm.permissions = [...student.permissions]
  showAddDialog.value = true
}

// 删除权限
const handleDelete = async (student) => {
  try {
    await ElMessageBox.confirm('确定要删除该学生的权限吗？', '确认删除', {
      type: 'warning'
    })
    
    const index = students.value.findIndex(s => s.id === student.id)
    if (index > -1) {
      students.value.splice(index, 1)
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
    
    if (editingStudent.value) {
      // 编辑模式
      const student = students.value.find(s => s.id === editingStudent.value.id)
      if (student) {
        student.permission_status = permissionForm.permission_status
        student.permissions = [...permissionForm.permissions]
      }
      ElMessage.success('权限更新成功')
    } else {
      // 添加模式
      const student = availableStudents.value.find(s => s.id === permissionForm.student_id)
      if (student) {
        const newPermission = {
          id: Date.now(),
          student_no: student.student_no,
          name: student.name,
          grade: '2023',
          major: '未知专业',
          class_name: '未知班级',
          permission_status: permissionForm.permission_status,
          permissions: [...permissionForm.permissions]
        }
        students.value.push(newPermission)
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
  permissionForm.student_id = ''
  permissionForm.permission_status = 'active'
  permissionForm.permissions = []
  editingStudent.value = null
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.student-permissions {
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

.student-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.active-icon {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.grade-icon {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}

.major-icon {
  background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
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
