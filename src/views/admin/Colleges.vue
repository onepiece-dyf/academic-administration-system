<template>
  <div class="colleges-page">
    <div class="page-header">
      <h2>学院管理</h2>
      <div class="header-actions">
        <el-button type="primary" @click="showAddDialog = true">
          <el-icon><Plus /></el-icon>
          添加学院
        </el-button>
        <el-button type="success" @click="exportColleges">
          <el-icon><Download /></el-icon>
          导出数据
        </el-button>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <el-card class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="学院名称">
          <el-input v-model="searchForm.name" placeholder="请输入学院名称" clearable />
        </el-form-item>
        <el-form-item label="学院代码">
          <el-input v-model="searchForm.code" placeholder="请输入学院代码" clearable />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable>
            <el-option label="正常" value="active" />
            <el-option label="停用" value="inactive" />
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
              <h3>{{ totalColleges }}</h3>
              <p>总学院数</p>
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
              <h3>{{ activeColleges }}</h3>
              <p>正常学院</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon inactive">
              <el-icon><Warning /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ inactiveColleges }}</h3>
              <p>停用学院</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon departments">
              <el-icon><OfficeBuilding /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalMajors }}</h3>
              <p>专业数量</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 学院列表 -->
    <el-card class="table-card">
      <el-table :data="filteredColleges" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="code" label="学院代码" width="120" />
        <el-table-column prop="name" label="学院名称" width="200" />
        <el-table-column prop="dean" label="院长" width="120" />
        <el-table-column prop="phone" label="联系电话" width="130" />
        <el-table-column prop="email" label="邮箱" width="180" show-overflow-tooltip />
        <el-table-column prop="address" label="地址" width="200" show-overflow-tooltip />
        <el-table-column prop="departmentCount" label="系部数" width="100" />
        <el-table-column prop="studentCount" label="学生数" width="100" />
        <el-table-column prop="teacherCount" label="教师数" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)" size="small">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="editCollege(row)">
              编辑
            </el-button>
            <el-button type="info" size="small" @click="viewCollege(row)">
              详情
            </el-button>
            <el-button type="danger" size="small" @click="deleteCollege(row)">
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
          :total="filteredCollegesData.length"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 添加/编辑学院对话框 -->
    <el-dialog 
      v-model="showAddDialog" 
      :title="editingCollege ? '编辑学院' : '添加学院'"
      width="600px"
    >
      <el-form :model="collegeForm" :rules="collegeRules" ref="collegeFormRef" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学院代码" prop="code">
              <el-input v-model="collegeForm.code" placeholder="请输入学院代码" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="学院名称" prop="name">
              <el-input v-model="collegeForm.name" placeholder="请输入学院名称" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="院长" prop="dean">
              <el-input v-model="collegeForm.dean" placeholder="请输入院长姓名" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="联系电话" prop="phone">
              <el-input v-model="collegeForm.phone" placeholder="请输入联系电话" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="collegeForm.email" placeholder="请输入邮箱" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select v-model="collegeForm.status" placeholder="请选择状态">
                <el-option label="正常" value="active" />
                <el-option label="停用" value="inactive" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="地址" prop="address">
          <el-input v-model="collegeForm.address" placeholder="请输入地址" />
        </el-form-item>
        <el-form-item label="简介" prop="description">
          <el-input 
            v-model="collegeForm.description" 
            type="textarea" 
            :rows="3" 
            placeholder="请输入学院简介"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 学院详情对话框 -->
    <el-dialog v-model="showDetailDialog" title="学院详情" width="600px">
      <div v-if="selectedCollege" class="college-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="学院代码">{{ selectedCollege.code }}</el-descriptions-item>
          <el-descriptions-item label="学院名称">{{ selectedCollege.name }}</el-descriptions-item>
          <el-descriptions-item label="院长">{{ selectedCollege.dean }}</el-descriptions-item>
          <el-descriptions-item label="联系电话">{{ selectedCollege.phone }}</el-descriptions-item>
          <el-descriptions-item label="邮箱">{{ selectedCollege.email }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusTagType(selectedCollege.status)">
              {{ getStatusText(selectedCollege.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="系部数">{{ selectedCollege.departmentCount }}</el-descriptions-item>
          <el-descriptions-item label="学生数">{{ selectedCollege.studentCount }}</el-descriptions-item>
          <el-descriptions-item label="教师数">{{ selectedCollege.teacherCount }}</el-descriptions-item>
          <el-descriptions-item label="地址" :span="2">{{ selectedCollege.address }}</el-descriptions-item>
          <el-descriptions-item label="简介" :span="2">{{ selectedCollege.description }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Download, School, Check, Warning, OfficeBuilding } from '@element-plus/icons-vue'

const loading = ref(false)
const showAddDialog = ref(false)
const showDetailDialog = ref(false)
const editingCollege = ref(null)
const selectedCollege = ref(null)
const collegeFormRef = ref()
const currentPage = ref(1)
const pageSize = ref(20)

// 搜索表单
const searchForm = reactive({
  name: '',
  code: '',
  status: ''
})

// 学院表单
const collegeForm = reactive({
  code: '',
  name: '',
  dean: '',
  phone: '',
  email: '',
  address: '',
  status: 'active',
  description: ''
})

// 表单验证规则
const collegeRules = {
  code: [{ required: true, message: '请输入学院代码', trigger: 'blur' }],
  name: [{ required: true, message: '请输入学院名称', trigger: 'blur' }],
  dean: [{ required: true, message: '请输入院长姓名', trigger: 'blur' }],
  phone: [{ required: true, message: '请输入联系电话', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ],
  address: [{ required: true, message: '请输入地址', trigger: 'blur' }],
  status: [{ required: true, message: '请选择状态', trigger: 'change' }]
}

// 学院数据 - 从真实数据库获取
const colleges = ref([])
// 专业数据 - 从真实数据库获取
const majors = ref([])

// 计算属性
// 过滤后的学院数据（不分页）
const filteredCollegesData = computed(() => {
  let result = colleges.value
  
  if (searchForm.name) {
    result = result.filter(college => college.name.includes(searchForm.name))
  }
  
  if (searchForm.code) {
    result = result.filter(college => college.code.includes(searchForm.code))
  }
  
  if (searchForm.status) {
    result = result.filter(college => college.status === searchForm.status)
  }
  
  return result
})

// 分页后的学院数据
const filteredColleges = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredCollegesData.value.slice(start, end)
})

const totalColleges = computed(() => colleges.value.length)
const activeColleges = computed(() => colleges.value.filter(c => c.status === 'active').length)
const inactiveColleges = computed(() => colleges.value.filter(c => c.status === 'inactive').length)
const totalMajors = computed(() => majors.value.length)

// 获取状态标签类型
const getStatusTagType = (status) => {
  const typeMap = {
    active: 'success',
    inactive: 'danger'
  }
  return typeMap[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const textMap = {
    active: '正常',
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
  searchForm.code = ''
  searchForm.status = ''
  currentPage.value = 1
}

// 编辑学院
const editCollege = (college) => {
  editingCollege.value = college
  Object.assign(collegeForm, college)
  showAddDialog.value = true
}

// 查看学院详情
const viewCollege = (college) => {
  selectedCollege.value = college
  showDetailDialog.value = true
}

// 删除学院
const deleteCollege = async (college) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除学院"${college.name}"吗？删除后该学院下的所有学生、教师和课程也将被删除！`,
      '确认删除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    await dbService.deleteCollege(college.id)
    ElMessage.success('删除成功')
    
    // 重新加载数据
    await loadColleges()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败:', error)
      ElMessage.error(error.message || '删除失败')
    }
  }
}

// 提交表单
const handleSubmit = async () => {
  try {
    await collegeFormRef.value.validate()
    
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    if (editingCollege.value) {
      // 编辑学院
      const collegeData = {
        name: collegeForm.name,
        code: collegeForm.code,
        dean_name: collegeForm.dean
      }
      
      await dbService.updateCollege(editingCollege.value.id, collegeData)
      ElMessage.success('更新成功')
    } else {
      // 添加学院
      const collegeData = {
        name: collegeForm.name,
        code: collegeForm.code,
        dean_name: collegeForm.dean
      }
      
      await dbService.addCollege(collegeData)
      ElMessage.success('添加成功')
    }
    
    showAddDialog.value = false
    resetForm()
    // 重新加载数据
    await loadColleges()
  } catch (error) {
    console.error('提交失败:', error)
    ElMessage.error(error.message || '操作失败')
  }
}

// 重置表单
const resetForm = () => {
  Object.assign(collegeForm, {
    code: '',
    name: '',
    dean: '',
    phone: '',
    email: '',
    address: '',
    status: 'active',
    description: ''
  })
  editingCollege.value = null
}

// 导出学院数据
const exportColleges = () => {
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

// 加载学院数据
const loadColleges = async () => {
  try {
    loading.value = true
    // 从真实数据库获取学院数据
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    await dbService.connect()
    const stats = await dbService.getStatistics()
    
    // 获取学院数据
    const collegeData = dbService.data.colleges
    const studentData = dbService.data.students
    const teacherData = dbService.data.teachers
    
    // 获取专业数据
    const majorData = await dbService.getMajors()
    majors.value = majorData
    
    // 转换数据格式
    colleges.value = collegeData.map(college => {
      // 计算该学院的学生数量
      const studentCount = studentData.filter(student => student.college_id === college.id).length
      
      // 计算该学院的教师数量
      const teacherCount = teacherData.filter(teacher => teacher.college_id === college.id).length
      
      return {
        id: college.id,
        code: college.code,
        name: college.name,
        dean: college.dean_name,
        phone: `010-${String(college.id).padStart(8, '0')}`, // 生成模拟电话
        email: `${college.code.toLowerCase()}@university.edu.cn`, // 生成模拟邮箱
        address: `北京市朝阳区学院路${college.id}号`, // 生成模拟地址
        status: 'active',
        description: `${college.name}是学校重点学院，致力于培养高素质人才。`,
        studentCount: studentCount,
        teacherCount: teacherCount
      }
    })
    
    console.log('学院数据加载完成:', colleges.value.length)
  } catch (error) {
    console.error('加载学院数据失败:', error)
    ElMessage.error('加载学院数据失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadColleges()
})
</script>

<style scoped>
.colleges-page {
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

.stat-icon.inactive {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
}

.stat-icon.departments {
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

.college-detail {
  padding: 20px 0;
}
</style>