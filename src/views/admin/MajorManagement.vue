<template>
  <div class="major-management">
    <!-- 页面标题和操作按钮 -->
    <div class="page-header">
      <h1>专业管理</h1>
      <div class="header-actions">
        <el-button type="primary" @click="showAddDialog">
          <el-icon><Plus /></el-icon>
          添加专业
        </el-button>
        <el-button type="success" @click="exportData">
          <el-icon><Download /></el-icon>
          导出数据
        </el-button>
      </div>
    </div>

    <!-- 搜索和筛选区域 -->
    <el-card class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="专业名称">
          <el-input
            v-model="searchForm.name"
            placeholder="请输入专业名称"
            clearable
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="所属学院">
          <el-select
            v-model="searchForm.collegeId"
            placeholder="请选择学院"
            clearable
          >
            <el-option
              v-for="college in colleges"
              :key="college.id"
              :label="college.name"
              :value="college.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="专业类型">
          <el-select
            v-model="searchForm.type"
            placeholder="请选择专业类型"
            clearable
          >
            <el-option label="本科" value="本科" />
            <el-option label="硕士" value="硕士" />
            <el-option label="博士" value="博士" />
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

    <!-- 统计卡片 -->
    <div class="stats-cards">
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-icon total">
            <el-icon><Reading /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-number">{{ totalMajors }}</div>
            <div class="stat-label">总专业数</div>
          </div>
        </div>
      </el-card>
      <el-card class="stat-card">
        <div class="stat-content">
          <div class="stat-icon active">
            <el-icon><CircleCheck /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-number">{{ activeMajors }}</div>
            <div class="stat-label">开设专业</div>
          </div>
        </div>
      </el-card>
    </div>

    <!-- 数据表格 -->
    <el-card class="table-card">
      <el-table
        :data="filteredData"
        v-loading="loading"
        stripe
        border
        style="width: 100%"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="专业名称" min-width="150" />
        <el-table-column prop="code" label="专业代码" width="120" />
        <el-table-column prop="college_name" label="所属学院" min-width="120" />
        <el-table-column prop="type" label="专业类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getTypeTagType(row.type)">{{ row.type }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="degree" label="学位类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getDegreeTagType(row.degree)">{{ row.degree }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="duration" label="学制" width="80" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'info'">
              {{ row.status === 'active' ? '开设中' : '已停办' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="专业描述" min-width="200" show-overflow-tooltip />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button type="primary" size="small" @click="viewDetails(row)">
                <el-icon><View /></el-icon>
                详情
              </el-button>
              <el-button type="warning" size="small" @click="editMajor(row)">
                <el-icon><Edit /></el-icon>
                编辑
              </el-button>
              <el-button 
                type="danger" 
                size="small" 
                @click="deleteMajor(row)"
              >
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
          :total="filteredDataData.length"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 添加/编辑专业对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="isEdit ? '编辑专业' : '添加专业'"
      width="600px"
      @close="resetForm"
    >
      <el-form
        ref="formRef"
        :model="majorForm"
        :rules="majorRules"
        label-width="100px"
      >
        <el-form-item label="专业名称" prop="name">
          <el-input v-model="majorForm.name" placeholder="请输入专业名称" />
        </el-form-item>
        <el-form-item label="专业代码" prop="code">
          <el-input v-model="majorForm.code" placeholder="请输入专业代码" />
        </el-form-item>
        <el-form-item label="所属学院" prop="college_id">
          <el-select v-model="majorForm.college_id" placeholder="请选择学院" style="width: 100%">
            <el-option
              v-for="college in colleges"
              :key="college.id"
              :label="college.name"
              :value="college.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="专业类型" prop="type">
          <el-select v-model="majorForm.type" placeholder="请选择专业类型" style="width: 100%">
            <el-option label="本科" value="本科" />
            <el-option label="硕士" value="硕士" />
            <el-option label="博士" value="博士" />
          </el-select>
        </el-form-item>
        <el-form-item label="学位类型" prop="degree">
          <el-select v-model="majorForm.degree" placeholder="请选择学位类型" style="width: 100%">
            <el-option label="学士" value="学士" />
            <el-option label="硕士" value="硕士" />
            <el-option label="博士" value="博士" />
          </el-select>
        </el-form-item>
        <el-form-item label="学制" prop="duration">
          <el-input-number v-model="majorForm.duration" :min="1" :max="8" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio-group v-model="majorForm.status">
            <el-radio value="active">开设中</el-radio>
            <el-radio value="inactive">已停办</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="专业描述" prop="description">
          <el-input
            v-model="majorForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入专业描述"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit" :loading="submitting">
          {{ isEdit ? '更新' : '添加' }}
        </el-button>
      </template>
    </el-dialog>

    <!-- 专业详情对话框 -->
    <el-dialog
      v-model="detailDialogVisible"
      title="专业详情"
      width="800px"
    >
      <div v-if="selectedMajor" class="major-details">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="专业名称">{{ selectedMajor.name }}</el-descriptions-item>
          <el-descriptions-item label="专业代码">{{ selectedMajor.code }}</el-descriptions-item>
          <el-descriptions-item label="所属学院">{{ selectedMajor.college_name }}</el-descriptions-item>
          <el-descriptions-item label="专业类型">{{ selectedMajor.type }}</el-descriptions-item>
          <el-descriptions-item label="学位类型">{{ selectedMajor.degree }}</el-descriptions-item>
          <el-descriptions-item label="学制">{{ selectedMajor.duration }}年</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="selectedMajor.status === 'active' ? 'success' : 'info'">
              {{ selectedMajor.status === 'active' ? '开设中' : '已停办' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="专业描述" :span="2">{{ selectedMajor.description }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  Plus, Download, Search, Refresh, Reading, CircleCheck, User, Document,
  View, Edit, Delete
} from '@element-plus/icons-vue'
import realDatabaseService from '@/api/realDatabase.js'

// 响应式数据
const loading = ref(false)
const submitting = ref(false)
const dialogVisible = ref(false)
const detailDialogVisible = ref(false)
const isEdit = ref(false)
const currentPage = ref(1)
const pageSize = ref(20)

// 搜索表单
const searchForm = ref({
  name: '',
  collegeId: '',
  type: ''
})

// 专业表单
const majorForm = ref({
  name: '',
  code: '',
  college_id: '',
  type: '',
  degree: '',
  duration: 4,
  status: 'active',
  description: ''
})

// 表单验证规则
const majorRules = {
  name: [{ required: true, message: '请输入专业名称', trigger: 'blur' }],
  code: [{ required: true, message: '请输入专业代码', trigger: 'blur' }],
  college_id: [{ required: true, message: '请选择所属学院', trigger: 'change' }],
  type: [{ required: true, message: '请选择专业类型', trigger: 'change' }],
  degree: [{ required: true, message: '请选择学位类型', trigger: 'change' }],
  duration: [{ required: true, message: '请输入学制', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 数据
const majors = ref([])
const colleges = ref([])
const selectedMajor = ref(null)

// 计算属性
const filteredDataData = computed(() => {
  let result = majors.value

  if (searchForm.value.name) {
    result = result.filter(major => 
      major.name.toLowerCase().includes(searchForm.value.name.toLowerCase())
    )
  }

  if (searchForm.value.collegeId) {
    result = result.filter(major => major.college_id === searchForm.value.collegeId)
  }

  if (searchForm.value.type) {
    result = result.filter(major => major.type === searchForm.value.type)
  }

  return result
})

const filteredData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredDataData.value.slice(start, end)
})

const totalMajors = computed(() => majors.value.length)
const activeMajors = computed(() => majors.value.filter(m => m.status === 'active').length)

// 方法
const loadMajors = async () => {
  try {
    loading.value = true
    const data = await realDatabaseService.getMajors()
    majors.value = data.map(major => ({
      ...major,
      college_name: colleges.value.find(c => c.id === major.college_id)?.name || '未知学院'
    }))
  } catch (error) {
    console.error('加载专业数据失败:', error)
    ElMessage.error('加载专业数据失败')
  } finally {
    loading.value = false
  }
}

const loadColleges = async () => {
  try {
    const data = await realDatabaseService.getColleges()
    colleges.value = data
  } catch (error) {
    console.error('加载学院数据失败:', error)
  }
}

const handleSearch = () => {
  currentPage.value = 1
}

const handleReset = () => {
  searchForm.value = {
    name: '',
    collegeId: '',
    type: ''
  }
  currentPage.value = 1
}

const showAddDialog = () => {
  isEdit.value = false
  dialogVisible.value = true
  resetForm()
}

const editMajor = (row) => {
  isEdit.value = true
  majorForm.value = { ...row }
  dialogVisible.value = true
}

const viewDetails = (row) => {
  selectedMajor.value = row
  detailDialogVisible.value = true
}

const deleteMajor = async (row) => {

  try {
    await ElMessageBox.confirm(
      `确定要删除专业"${row.name}"吗？`,
      '确认删除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )

    await realDatabaseService.deleteMajor(row.id)
    ElMessage.success('删除成功')
    await loadMajors()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除专业失败:', error)
      ElMessage.error('删除失败')
    }
  }
}

const handleSubmit = async () => {
  try {
    submitting.value = true
    
    if (isEdit.value) {
      await realDatabaseService.updateMajor(majorForm.value.id, majorForm.value)
      ElMessage.success('更新成功')
    } else {
      await realDatabaseService.addMajor(majorForm.value)
      ElMessage.success('添加成功')
    }
    
    dialogVisible.value = false
    await loadMajors()
  } catch (error) {
    console.error('提交失败:', error)
    ElMessage.error('提交失败')
  } finally {
    submitting.value = false
  }
}

const resetForm = () => {
  majorForm.value = {
    name: '',
    code: '',
    college_id: '',
    type: '',
    degree: '',
    duration: 4,
    status: 'active',
    description: ''
  }
}

const exportData = () => {
  ElMessage.info('导出功能开发中...')
}

const getTypeTagType = (type) => {
  const typeMap = {
    '本科': 'primary',
    '硕士': 'success',
    '博士': 'warning'
  }
  return typeMap[type] || 'info'
}

const getDegreeTagType = (degree) => {
  const degreeMap = {
    '学士': 'primary',
    '硕士': 'success',
    '博士': 'warning'
  }
  return degreeMap[degree] || 'info'
}

const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
}

const handleCurrentChange = (val) => {
  currentPage.value = val
}

// 初始化
onMounted(async () => {
  await loadColleges()
  await loadMajors()
})
</script>

<style scoped>
.major-management {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-header h1 {
  margin: 0;
  color: #333;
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

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  border-radius: 12px;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.stat-content {
  display: flex;
  align-items: center;
  gap: 15px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
}

.stat-icon.total {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.stat-icon.active {
  background: linear-gradient(135deg, #4CAF50, #45a049);
}

.stat-icon.students {
  background: linear-gradient(135deg, #2196F3, #1976D2);
}

.stat-icon.courses {
  background: linear-gradient(135deg, #FF9800, #F57C00);
}

.stat-info {
  flex: 1;
}

.stat-number {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.table-card {
  border-radius: 12px;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.action-buttons {
  display: flex;
  gap: 6px;
  align-items: center;
  justify-content: center;
  flex-wrap: nowrap;
  flex-direction: row;
}

.action-buttons .el-button {
  margin: 0;
  padding: 4px 8px;
  font-size: 11px;
  min-width: auto;
  border-radius: 4px;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.action-buttons .el-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.major-details {
  padding: 20px 0;
}

/* 表格样式优化 */
:deep(.el-table) {
  border-radius: 8px;
  overflow: hidden;
}

:deep(.el-table th) {
  background-color: #f8f9fa;
  color: #333;
  font-weight: 600;
  text-align: center;
}

:deep(.el-table td) {
  text-align: center;
}

/* 操作列特殊样式 */
:deep(.el-table td:last-child) {
  padding: 8px 4px;
}

:deep(.el-table td:last-child .cell) {
  display: flex;
  justify-content: center;
  align-items: center;
}

:deep(.el-tag) {
  border-radius: 4px;
  font-weight: 500;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }
  
  .stats-cards {
    grid-template-columns: 1fr;
  }
  
  .action-buttons {
    flex-direction: row;
    gap: 3px;
    flex-wrap: nowrap;
    justify-content: center;
  }
  
  .action-buttons .el-button {
    padding: 3px 6px;
    font-size: 10px;
    min-width: auto;
  }
}
</style>
