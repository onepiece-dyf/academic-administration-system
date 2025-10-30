<template>
  <div class="grade-management-page">
    <div class="page-header">
      <h2>年级管理</h2>
      <div class="header-actions">
        <el-button type="primary" @click="showAddDialog = true">
          <el-icon><Plus /></el-icon>
          添加年级
        </el-button>
        <el-button type="success" @click="exportData">
          <el-icon><Download /></el-icon>
          导出数据
        </el-button>
      </div>
    </div>

    <!-- 搜索筛选区域 -->
    <el-card class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="年级名称">
          <el-input 
            v-model="searchForm.name" 
            placeholder="请输入年级名称"
            clearable
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="入学年份">
          <el-input 
            v-model="searchForm.year" 
            placeholder="请输入入学年份"
            clearable
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable>
            <el-option label="在校" value="active" />
            <el-option label="已毕业" value="graduated" />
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
      <div class="stat-card">
        <div class="stat-icon total">
          <el-icon><Calendar /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-number">{{ totalStats.totalGrades }}</div>
          <div class="stat-label">总年级数</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon active">
          <el-icon><CircleCheck /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-number">{{ totalStats.activeGrades }}</div>
          <div class="stat-label">在校年级</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon graduated">
          <el-icon><Medal /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-number">{{ totalStats.graduatedGrades }}</div>
          <div class="stat-label">已毕业</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon students">
          <el-icon><User /></el-icon>
        </div>
        <div class="stat-content">
          <div class="stat-number">{{ totalStats.totalStudents }}</div>
          <div class="stat-label">总学生数</div>
        </div>
      </div>
    </div>

    <!-- 年级列表 -->
    <el-card class="table-card">
      <el-table 
        :data="filteredData" 
        v-loading="loading"
        stripe
        style="width: 100%"
        :cell-style="{ textAlign: 'center' }"
        :header-cell-style="{ textAlign: 'center', background: '#f5f7fa', color: '#606266' }"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="年级名称" width="120" />
        <el-table-column prop="year" label="入学年份" width="120" />
        <el-table-column prop="graduation_year" label="毕业年份" width="120" />
        <el-table-column prop="total_students" label="学生数量" width="120">
          <template #default="{ row }">
            <el-tag type="info" size="small">{{ row.total_students }}人</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="total_classes" label="班级数量" width="120">
          <template #default="{ row }">
            <el-tag type="success" size="small">{{ row.total_classes }}个</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'active' ? 'success' : 'info'" size="small">
              {{ row.status === 'active' ? '在校' : '已毕业' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="description" label="描述" min-width="200" />
        <el-table-column label="操作" width="280" fixed="right">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button type="primary" size="small" @click="viewDetails(row)">
                <el-icon><View /></el-icon>
                详情
              </el-button>
              <el-button type="warning" size="small" @click="editGrade(row)">
                <el-icon><Edit /></el-icon>
                编辑
              </el-button>
              <el-button 
                :type="row.status === 'active' ? 'success' : 'warning'" 
                size="small" 
                @click="toggleGradeStatus(row)"
              >
                <el-icon><Switch /></el-icon>
                {{ row.status === 'active' ? '设为毕业' : '设为在校' }}
              </el-button>
              <el-button 
                type="danger" 
                size="small" 
                @click="deleteGrade(row)"
                :disabled="row.total_students > 0 || row.total_classes > 0"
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

    <!-- 添加/编辑年级对话框 -->
    <el-dialog 
      v-model="showAddDialog" 
      :title="editingGrade ? '编辑年级' : '添加年级'"
      width="500px"
    >
      <el-form 
        :model="gradeForm" 
        :rules="gradeRules" 
        ref="gradeFormRef" 
        label-width="100px"
      >
        <el-form-item label="入学年份" prop="year">
          <el-input-number 
            v-model="gradeForm.year" 
            :min="2000" 
            :max="2030"
            placeholder="请输入入学年份"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select v-model="gradeForm.status" placeholder="请选择状态" style="width: 100%">
            <el-option label="在校" value="active" />
            <el-option label="已毕业" value="graduated" />
          </el-select>
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input 
            v-model="gradeForm.description" 
            type="textarea" 
            :rows="3"
            placeholder="请输入年级描述"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 年级详情对话框 -->
    <el-dialog 
      v-model="showDetailsDialog" 
      title="年级详情"
      width="800px"
    >
      <div v-if="gradeDetails" class="grade-details">
        <div class="details-header">
          <h3>{{ gradeDetails.grade.name }}</h3>
          <el-tag :type="gradeDetails.grade.status === 'active' ? 'success' : 'info'">
            {{ gradeDetails.grade.status === 'active' ? '在校' : '已毕业' }}
          </el-tag>
        </div>
        
        <div class="details-stats">
          <div class="stat-item">
            <span class="label">入学年份：</span>
            <span class="value">{{ gradeDetails.grade.enrollment_year }}</span>
          </div>
          <div class="stat-item">
            <span class="label">毕业年份：</span>
            <span class="value">{{ gradeDetails.grade.graduation_year }}</span>
          </div>
          <div class="stat-item">
            <span class="label">学生总数：</span>
            <span class="value">{{ gradeDetails.totalStudents }}人</span>
          </div>
          <div class="stat-item">
            <span class="label">班级总数：</span>
            <span class="value">{{ gradeDetails.totalClasses }}个</span>
          </div>
        </div>

        <div class="classes-section">
          <h4>班级列表</h4>
          <el-table :data="gradeDetails.classes" size="small">
            <el-table-column prop="name" label="班级名称" />
            <el-table-column prop="major" label="专业" />
            <el-table-column prop="college_id" label="学院ID" />
            <el-table-column label="学生数量">
              <template #default="{ row }">
                {{ row.students.length }}人
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { 
  Plus, Download, Search, Refresh, Calendar, CircleCheck, 
  Medal, User, View, Edit, Delete, Switch 
} from '@element-plus/icons-vue'

// 响应式数据
const loading = ref(false)
const showAddDialog = ref(false)
const showDetailsDialog = ref(false)
const editingGrade = ref(null)
const gradeDetails = ref(null)
const gradeFormRef = ref()

// 分页数据
const currentPage = ref(1)
const pageSize = ref(20)

// 搜索表单
const searchForm = reactive({
  name: '',
  year: '',
  status: ''
})

// 年级表单
const gradeForm = reactive({
  year: null,
  status: 'active',
  description: ''
})

// 表单验证规则
const gradeRules = {
  year: [
    { required: true, message: '请输入入学年份', trigger: 'blur' }
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'change' }
  ]
}

// 年级数据
const grades = ref([])

// 计算属性
const filteredDataData = computed(() => {
  let result = grades.value

  if (searchForm.name) {
    result = result.filter(grade => 
      grade.name.toLowerCase().includes(searchForm.name.toLowerCase())
    )
  }

  if (searchForm.year) {
    result = result.filter(grade => 
      grade.year.toString().includes(searchForm.year)
    )
  }

  if (searchForm.status) {
    result = result.filter(grade => grade.status === searchForm.status)
  }

  return result
})

const filteredData = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredDataData.value.slice(start, end)
})

const totalStats = computed(() => {
  const totalGrades = grades.value.length
  const activeGrades = grades.value.filter(g => g.status === 'active').length
  const graduatedGrades = grades.value.filter(g => g.status === 'graduated').length
  const totalStudents = grades.value.reduce((sum, g) => sum + g.total_students, 0)

  return {
    totalGrades,
    activeGrades,
    graduatedGrades,
    totalStudents
  }
})

// 方法
const loadGrades = async () => {
  try {
    loading.value = true
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    await dbService.connect()
    
    grades.value = await dbService.getGrades()
  } catch (error) {
    console.error('加载年级数据失败:', error)
    ElMessage.error('加载年级数据失败')
  } finally {
    loading.value = false
  }
}

const handleSearch = () => {
  currentPage.value = 1
}

const handleReset = () => {
  searchForm.name = ''
  searchForm.year = ''
  searchForm.status = ''
  currentPage.value = 1
}

const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
}

const handleCurrentChange = (val) => {
  currentPage.value = val
}

const resetForm = () => {
  gradeForm.year = null
  gradeForm.status = 'active'
  gradeForm.description = ''
  editingGrade.value = null
}

const handleSubmit = async () => {
  try {
    await gradeFormRef.value.validate()
    
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    await dbService.connect()

    if (editingGrade.value) {
      await dbService.updateGrade(editingGrade.value.id, gradeForm)
      ElMessage.success('更新成功')
    } else {
      await dbService.addGrade(gradeForm)
      ElMessage.success('添加成功')
    }

    showAddDialog.value = false
    resetForm()
    await loadGrades()
  } catch (error) {
    console.error('提交失败:', error)
    ElMessage.error(error.message || '提交失败')
  }
}

const editGrade = (grade) => {
  editingGrade.value = grade
  gradeForm.year = grade.year
  gradeForm.status = grade.status
  gradeForm.description = grade.description
  showAddDialog.value = true
}

// 切换年级状态
const toggleGradeStatus = async (grade) => {
  try {
    const newStatus = grade.status === 'active' ? 'graduated' : 'active'
    const action = newStatus === 'graduated' ? '设为毕业' : '设为在校'
    
    await ElMessageBox.confirm(
      `确定要将年级"${grade.name}"${action}吗？\n\n注意：此操作将同时更新该年级下所有班级和学生的状态。`,
      `确认${action}`,
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )

    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    await dbService.connect()

    // 更新年级状态
    await dbService.updateGrade(grade.id, { status: newStatus })
    
    // 状态映射：年级状态 -> 学生/班级状态
    const statusMap = {
      'active': '在读',
      'graduated': '已毕业'
    }
    const mappedStatus = statusMap[newStatus]
    
    // 同步更新该年级下的所有班级状态
    const classes = await dbService.getClasses()
    const gradeClasses = classes.filter(c => c.grade === grade.year)
    
    for (const classItem of gradeClasses) {
      await dbService.updateClass(classItem.id, { status: mappedStatus })
    }
    
    // 同步更新该年级下的所有学生状态
    const students = await dbService.getStudents()
    const gradeStudents = students.filter(s => s.grade === grade.year)
    
    for (const student of gradeStudents) {
      await dbService.updateStudent(student.id, { status: mappedStatus })
    }

    ElMessage.success(`${action}成功，已同步更新 ${gradeClasses.length} 个班级和 ${gradeStudents.length} 个学生的状态`)
    await loadGrades()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error(`${grade.status === 'active' ? '设为毕业' : '设为在校'}失败`)
      console.error('切换年级状态失败:', error)
    }
  }
}

const deleteGrade = async (grade) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除年级"${grade.name}"吗？`,
      '确认删除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )

    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    await dbService.connect()

    await dbService.deleteGrade(grade.id)
    ElMessage.success('删除成功')
    await loadGrades()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败:', error)
      ElMessage.error(error.message || '删除失败')
    }
  }
}

const viewDetails = async (grade) => {
  try {
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    await dbService.connect()

    gradeDetails.value = await dbService.getGradeDetails(grade.id)
    showDetailsDialog.value = true
  } catch (error) {
    console.error('获取年级详情失败:', error)
    ElMessage.error('获取年级详情失败')
  }
}

const exportData = () => {
  ElMessage.info('导出功能开发中...')
}

// 生命周期
onMounted(() => {
  loadGrades()
})
</script>

<style scoped>
.grade-management-page {
  padding: 20px;
  background: #f5f7fa;
  min-height: 100vh;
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
  gap: 12px;
}

.search-card {
  margin-bottom: 20px;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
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
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-icon.active {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-icon.graduated {
  background: linear-gradient(135deg, #a8e6cf 0%, #7fcdcd 100%);
}

.stat-icon.students {
  background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
}

.stat-content {
  flex: 1;
}

.stat-number {
  font-size: 28px;
  font-weight: 700;
  color: #303133;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}

.table-card {
  margin-bottom: 20px;
}

.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.action-buttons {
  display: flex;
  gap: 6px;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: nowrap;
  min-height: 32px;
}

.action-buttons .el-button {
  margin: 0;
  padding: 4px 8px;
  font-size: 12px;
  min-width: auto;
  border-radius: 4px;
  transition: all 0.3s ease;
  white-space: nowrap;
  flex-shrink: 0;
}

.action-buttons .el-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.action-buttons .el-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}

.action-buttons .el-button:disabled:hover {
  transform: none !important;
  box-shadow: none !important;
}

/* 表格样式优化 */
:deep(.el-table) {
  border-radius: 8px;
  overflow: hidden;
}

:deep(.el-table th) {
  font-weight: 600;
  background: #f8f9fa !important;
}

:deep(.el-table td) {
  padding: 12px 0;
}

:deep(.el-table--striped .el-table__body tr.el-table__row--striped td) {
  background: #fafbfc;
}

/* 标签样式优化 */
:deep(.el-tag) {
  border-radius: 6px;
  font-weight: 500;
}

.grade-details {
  padding: 20px 0;
}

.details-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #ebeef5;
}

.details-header h3 {
  margin: 0;
  color: #303133;
  font-size: 20px;
}

.details-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.stat-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: #f8f9fa;
  border-radius: 8px;
}

.stat-item .label {
  font-weight: 600;
  color: #606266;
  margin-right: 8px;
}

.stat-item .value {
  color: #303133;
  font-weight: 500;
}

.classes-section h4 {
  margin: 0 0 16px 0;
  color: #303133;
  font-size: 16px;
  font-weight: 600;
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    gap: 16px;
    align-items: stretch;
  }
  
  .header-actions {
    justify-content: center;
  }
  
  .stats-cards {
    grid-template-columns: 1fr;
  }
  
  .details-stats {
    grid-template-columns: 1fr;
  }
}
</style>
