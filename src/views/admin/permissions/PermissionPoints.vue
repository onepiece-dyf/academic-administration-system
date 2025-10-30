<template>
  <div class="permission-points">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1>权限点管理</h1>
      <p>管理系统中的所有权限点，包括功能权限和操作权限</p>
    </div>

    <!-- 统计卡片 -->
    <div class="statistics-cards">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon total-icon">
                <el-icon><Setting /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ statistics.totalPoints }}</div>
                <div class="stat-label">总权限点</div>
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
                <div class="stat-number">{{ statistics.activePoints }}</div>
                <div class="stat-label">活跃权限点</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon teacher-icon">
                <el-icon><Avatar /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ statistics.teacherPoints }}</div>
                <div class="stat-label">教师权限</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-icon student-icon">
                <el-icon><UserFilled /></el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ statistics.studentPoints }}</div>
                <div class="stat-label">学生权限</div>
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
          placeholder="搜索权限点名称或代码"
          style="width: 300px"
          clearable
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-select v-model="categoryFilter" placeholder="选择分类" style="width: 150px" clearable>
          <el-option label="学生权限" value="student" />
          <el-option label="教师权限" value="teacher" />
          <el-option label="管理员权限" value="admin" />
          <el-option label="系统权限" value="system" />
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

    <!-- 权限点列表 -->
    <el-card class="points-card">
      <template #header>
        <div class="card-header">
          <span>权限点列表</span>
          <el-button type="primary" @click="showAddDialog = true">
            <el-icon><Plus /></el-icon>
            添加权限点
          </el-button>
        </div>
      </template>

      <el-table :data="paginatedPoints" style="width: 100%" v-loading="loading">
        <el-table-column prop="code" label="权限代码" width="150" />
        <el-table-column prop="name" label="权限名称" width="200" />
        <el-table-column prop="description" label="描述" min-width="250" />
        <el-table-column label="分类" width="120">
          <template #default="scope">
            <el-tag :type="getCategoryType(scope.row.category)">
              {{ getCategoryName(scope.row.category) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === 'active' ? 'success' : 'danger'">
              {{ scope.row.status === 'active' ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="created_at" label="创建时间" width="150" />
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="scope">
            <div class="action-buttons">
              <el-button size="small" @click="handleEdit(scope.row)">
                <el-icon><Edit /></el-icon>
                编辑
              </el-button>
              <el-button 
                size="small" 
                :type="scope.row.status === 'active' ? 'warning' : 'success'"
                @click="handleToggleStatus(scope.row)"
              >
                <el-icon><Switch /></el-icon>
                {{ scope.row.status === 'active' ? '禁用' : '启用' }}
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
          :total="totalPoints"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :background="true"
          :small="false"
        />
      </div>
    </el-card>

    <!-- 添加/编辑权限点对话框 -->
    <el-dialog
      v-model="showAddDialog"
      :title="editingPoint ? '编辑权限点' : '添加权限点'"
      width="600px"
    >
      <el-form :model="pointForm" :rules="pointRules" ref="pointFormRef" label-width="100px">
        <el-form-item label="权限代码" prop="code">
          <el-input v-model="pointForm.code" placeholder="请输入权限代码" />
        </el-form-item>
        <el-form-item label="权限名称" prop="name">
          <el-input v-model="pointForm.name" placeholder="请输入权限名称" />
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input 
            v-model="pointForm.description" 
            type="textarea" 
            :rows="3"
            placeholder="请输入权限描述"
          />
        </el-form-item>
        <el-form-item label="分类" prop="category">
          <el-select v-model="pointForm.category" placeholder="请选择分类" style="width: 100%">
            <el-option label="学生权限" value="student" />
            <el-option label="教师权限" value="teacher" />
            <el-option label="管理员权限" value="admin" />
            <el-option label="系统权限" value="system" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="pointForm.status">
            <el-radio label="active">启用</el-radio>
            <el-radio label="inactive">禁用</el-radio>
          </el-radio-group>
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
import { Search, Refresh, Plus, Edit, Delete, Switch, Setting, Check, Avatar, UserFilled } from '@element-plus/icons-vue'

const loading = ref(false)
const searchQuery = ref('')
const categoryFilter = ref('')
const showAddDialog = ref(false)
const editingPoint = ref(null)
const pointFormRef = ref()

// 分页
const currentPage = ref(1)
const pageSize = ref(20)

// 权限点数据
const permissionPoints = ref([])

// 统计数据
const statistics = ref({
  totalPoints: 0,
  activePoints: 0,
  teacherPoints: 0,
  studentPoints: 0,
  adminPoints: 0,
  systemPoints: 0
})

// 权限点表单
const pointForm = reactive({
  code: '',
  name: '',
  description: '',
  category: '',
  status: 'active'
})

// 表单验证规则
const pointRules = {
  code: [
    { required: true, message: '请输入权限代码', trigger: 'blur' },
    { 
      validator: async (rule, value, callback) => {
        if (!value) {
          callback()
          return
        }
        
        // 检查权限代码是否已存在
        const realDatabaseService = await import('@/api/realDatabase.js')
        const dbService = realDatabaseService.default
        await dbService.connect()
        
        const permissionPoints = await dbService.getPermissionPoints()
        const existingPoint = permissionPoints.find(p => 
          p.code === value && (!editingPoint.value || p.id !== editingPoint.value.id)
        )
        
        if (existingPoint) {
          callback(new Error('权限代码已存在'))
        } else {
          callback()
        }
      }, 
      trigger: 'blur' 
    }
  ],
  name: [{ required: true, message: '请输入权限名称', trigger: 'blur' }],
  description: [{ required: true, message: '请输入权限描述', trigger: 'blur' }],
  category: [{ required: true, message: '请选择分类', trigger: 'change' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 计算属性
const filteredPoints = computed(() => {
  let filtered = permissionPoints.value
  
  if (searchQuery.value) {
    filtered = filtered.filter(point => 
      point.name.includes(searchQuery.value) || 
      point.code.includes(searchQuery.value)
    )
  }
  
  if (categoryFilter.value) {
    filtered = filtered.filter(point => point.category === categoryFilter.value)
  }
  
  return filtered
})

const totalPoints = computed(() => filteredPoints.value.length)

// 分页数据
const paginatedPoints = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredPoints.value.slice(start, end)
})

// 获取分类名称
const getCategoryName = (category) => {
  const categoryMap = {
    student: '学生权限',
    teacher: '教师权限',
    admin: '管理员权限',
    system: '系统权限'
  }
  return categoryMap[category] || category
}

// 获取分类标签类型
const getCategoryType = (category) => {
  const typeMap = {
    student: 'success',
    teacher: 'primary',
    admin: 'warning',
    system: 'danger'
  }
  return typeMap[category] || 'info'
}

// 加载数据
const loadData = async () => {
  loading.value = true
  try {
    // 从真实数据库获取权限点数据
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    await dbService.connect()
    
    // 直接使用权限管理专用方法
    permissionPoints.value = await dbService.getPermissionPoints()
    
    // 计算统计数据
    statistics.value = {
      totalPoints: permissionPoints.value.length,
      activePoints: permissionPoints.value.filter(p => p.status === 'active').length,
      teacherPoints: permissionPoints.value.filter(p => p.category === 'teacher').length,
      studentPoints: permissionPoints.value.filter(p => p.category === 'student').length,
      adminPoints: permissionPoints.value.filter(p => p.category === 'admin').length,
      systemPoints: permissionPoints.value.filter(p => p.category === 'system').length
    }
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
  categoryFilter.value = ''
  currentPage.value = 1
}

// 编辑权限点
const handleEdit = (point) => {
  editingPoint.value = point
  pointForm.code = point.code
  pointForm.name = point.name
  pointForm.description = point.description
  pointForm.category = point.category
  pointForm.status = point.status
  showAddDialog.value = true
}

// 切换状态
const handleToggleStatus = async (point) => {
  try {
    const newStatus = point.status === 'active' ? 'inactive' : 'active'
    const action = newStatus === 'active' ? '启用' : '禁用'
    
    await ElMessageBox.confirm(`确定要${action}该权限点吗？`, '确认操作', {
      type: 'warning'
    })
    
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    await dbService.connect()
    
    const result = await dbService.togglePermissionPointStatus(point.id)
    
    if (result.success) {
      ElMessage.success(`${action}成功`)
      loadData()
    } else {
      ElMessage.error(result.message || `${action}失败`)
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('操作失败')
    }
  }
}

// 删除权限点
const handleDelete = async (point) => {
  try {
    await ElMessageBox.confirm('确定要删除该权限点吗？', '确认删除', {
      type: 'warning'
    })
    
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    await dbService.connect()
    
    const result = await dbService.deletePermissionPoint(point.id)
    
    if (result.success) {
      ElMessage.success('删除成功')
      loadData()
    } else {
      ElMessage.error(result.message || '删除失败')
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

// 保存权限点
const handleSave = async () => {
  try {
    await pointFormRef.value.validate()
    
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    await dbService.connect()
    
    if (editingPoint.value) {
      // 编辑模式
      const result = await dbService.updatePermissionPoint(editingPoint.value.id, {
        code: pointForm.code,
        name: pointForm.name,
        description: pointForm.description,
        category: pointForm.category,
        status: pointForm.status
      })
      
      if (result.success) {
        ElMessage.success('权限点更新成功')
        showAddDialog.value = false
        resetForm()
        loadData()
      } else {
        ElMessage.error(result.message || '更新失败')
      }
    } else {
      // 添加模式
      const result = await dbService.addPermissionPoint({
        code: pointForm.code,
        name: pointForm.name,
        description: pointForm.description,
        category: pointForm.category,
        status: pointForm.status
      })
      
      if (result.success) {
        ElMessage.success('权限点添加成功')
        showAddDialog.value = false
        resetForm()
        loadData()
      } else {
        ElMessage.error(result.message || '添加失败')
      }
    }
  } catch (error) {
    ElMessage.error('保存失败')
  }
}

// 重置表单
const resetForm = () => {
  pointForm.code = ''
  pointForm.name = ''
  pointForm.description = ''
  pointForm.category = ''
  pointForm.status = 'active'
  editingPoint.value = null
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.permission-points {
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

.total-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.active-icon {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.teacher-icon {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}

.student-icon {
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

.points-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  color: #1f2937;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}
</style>
