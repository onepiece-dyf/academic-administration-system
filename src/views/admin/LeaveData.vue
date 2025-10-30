<template>
  <div class="leave-data-page">
    <div class="page-header">
      <h2>请假数据</h2>
      <div class="header-actions">
        <el-button type="primary" @click="exportData">
          <el-icon><Download /></el-icon>
          导出数据
        </el-button>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <el-card class="search-card">
      <el-form :model="searchForm" inline>
        <el-form-item label="学生姓名">
          <el-input v-model="searchForm.studentName" placeholder="请输入学生姓名" clearable />
        </el-form-item>
        <el-form-item label="请假类型">
          <el-select v-model="searchForm.type" placeholder="请选择请假类型" clearable>
            <el-option label="病假" value="sick" />
            <el-option label="事假" value="personal" />
            <el-option label="其他" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable>
            <el-option label="待审批" value="pending" />
            <el-option label="已批准" value="approved" />
            <el-option label="已拒绝" value="rejected" />
          </el-select>
        </el-form-item>
        <el-form-item label="日期范围">
          <el-date-picker
            v-model="searchForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
          />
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
              <h3>{{ totalLeaves }}</h3>
              <p>总请假数</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon pending">
              <el-icon><Clock /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ pendingLeaves }}</h3>
              <p>待审批</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon approved">
              <el-icon><Check /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ approvedLeaves }}</h3>
              <p>已批准</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon rejected">
              <el-icon><Close /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ rejectedLeaves }}</h3>
              <p>已拒绝</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 请假数据列表 -->
    <el-card class="table-card">
      <el-table :data="filteredLeaves" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="studentName" label="学生姓名" width="120" />
        <el-table-column prop="studentId" label="学号" width="120" />
        <el-table-column prop="type" label="请假类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getTypeTagType(row.type)">
              {{ getTypeText(row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="startDate" label="开始日期" width="120" />
        <el-table-column prop="endDate" label="结束日期" width="120" />
        <el-table-column prop="duration" label="请假天数" width="100" />
        <el-table-column prop="reason" label="请假原因" width="200" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="申请时间" width="160" />
        <el-table-column prop="approvedAt" label="审批时间" width="160" />
        <el-table-column prop="approver" label="审批人" width="120" />
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="viewDetail(row)">
              查看详情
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
          :total="filteredLeavesData.length"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 详情对话框 -->
    <el-dialog v-model="showDetailDialog" title="请假详情" width="600px">
      <div v-if="selectedLeave" class="leave-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="学生姓名">{{ selectedLeave.studentName }}</el-descriptions-item>
          <el-descriptions-item label="学号">{{ selectedLeave.studentId }}</el-descriptions-item>
          <el-descriptions-item label="请假类型">{{ getTypeText(selectedLeave.type) }}</el-descriptions-item>
          <el-descriptions-item label="请假天数">{{ selectedLeave.duration }}天</el-descriptions-item>
          <el-descriptions-item label="开始日期">{{ selectedLeave.startDate }}</el-descriptions-item>
          <el-descriptions-item label="结束日期">{{ selectedLeave.endDate }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusTagType(selectedLeave.status)">
              {{ getStatusText(selectedLeave.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="申请时间">{{ selectedLeave.createdAt }}</el-descriptions-item>
          <el-descriptions-item label="审批时间">{{ selectedLeave.approvedAt || '未审批' }}</el-descriptions-item>
          <el-descriptions-item label="审批人">{{ selectedLeave.approver || '未审批' }}</el-descriptions-item>
          <el-descriptions-item label="请假原因" :span="2">{{ selectedLeave.reason }}</el-descriptions-item>
          <el-descriptions-item label="备注" :span="2">{{ selectedLeave.remark || '无' }}</el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Download, Document, Clock, Check, Close } from '@element-plus/icons-vue'

const loading = ref(false)
const showDetailDialog = ref(false)
const selectedLeave = ref(null)
const currentPage = ref(1)
const pageSize = ref(20)

// 搜索表单
const searchForm = reactive({
  studentName: '',
  type: '',
  status: '',
  dateRange: []
})

// 请假数据
const leaves = ref([])

// 计算属性
// 过滤后的请假数据（不分页）
const filteredLeavesData = computed(() => {
  let result = leaves.value
  
  if (searchForm.studentName) {
    result = result.filter(leave => 
      leave.studentName.includes(searchForm.studentName) ||
      leave.studentId.includes(searchForm.studentName)
    )
  }
  
  if (searchForm.type) {
    result = result.filter(leave => leave.type === searchForm.type)
  }
  
  if (searchForm.status) {
    result = result.filter(leave => leave.status === searchForm.status)
  }
  
  if (searchForm.dateRange && searchForm.dateRange.length === 2) {
    const [startDate, endDate] = searchForm.dateRange
    result = result.filter(leave => 
      leave.startDate >= startDate && leave.startDate <= endDate
    )
  }
  
  return result
})

// 分页后的请假数据
const filteredLeaves = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredLeavesData.value.slice(start, end)
})

const totalLeaves = computed(() => leaves.value.length)
const pendingLeaves = computed(() => leaves.value.filter(leave => leave.status === 'pending').length)
const approvedLeaves = computed(() => leaves.value.filter(leave => leave.status === 'approved').length)
const rejectedLeaves = computed(() => leaves.value.filter(leave => leave.status === 'rejected').length)

// 获取类型标签类型
const getTypeTagType = (type) => {
  const typeMap = {
    sick: 'danger',
    personal: 'warning',
    other: 'info'
  }
  return typeMap[type] || 'info'
}

// 获取类型文本
const getTypeText = (type) => {
  const textMap = {
    sick: '病假',
    personal: '事假',
    other: '其他'
  }
  return textMap[type] || '未知'
}

// 获取状态标签类型
const getStatusTagType = (status) => {
  const typeMap = {
    pending: 'warning',
    approved: 'success',
    rejected: 'danger'
  }
  return typeMap[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const textMap = {
    pending: '待审批',
    approved: '已批准',
    rejected: '已拒绝'
  }
  return textMap[status] || '未知'
}

// 搜索
const handleSearch = () => {
  currentPage.value = 1
}

// 重置搜索
const handleReset = () => {
  searchForm.studentName = ''
  searchForm.type = ''
  searchForm.status = ''
  searchForm.dateRange = []
  currentPage.value = 1
}

// 查看详情
const viewDetail = (leave) => {
  selectedLeave.value = leave
  showDetailDialog.value = true
}

// 导出数据
const exportData = () => {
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

// 加载请假数据
const loadLeaves = async () => {
  try {
    loading.value = true
    
    // 从真实数据库获取学生数据
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    await dbService.connect()
    
    // 获取学生数据
    const studentData = dbService.data.students
    
    // 生成基于真实学生数据的请假记录
    const leaveTypes = ['sick', 'personal', 'other']
    const statuses = ['pending', 'approved', 'rejected']
    const reasons = [
      '感冒发烧，需要休息',
      '家庭事务',
      '参加比赛',
      '身体不适',
      '个人原因',
      '参加培训',
      '家庭紧急情况',
      '参加考试',
      '身体检查',
      '其他个人事务'
    ]
    
    const generatedLeaves = []
    let leaveId = 1
    
    // 为部分学生生成请假记录
    const studentsWithLeaves = studentData.slice(0, Math.min(50, studentData.length))
    
    studentsWithLeaves.forEach(student => {
      // 每个学生随机生成1-3条请假记录
      const leaveCount = Math.floor(Math.random() * 3) + 1
      
      for (let i = 0; i < leaveCount; i++) {
        const type = leaveTypes[Math.floor(Math.random() * leaveTypes.length)]
        const status = statuses[Math.floor(Math.random() * statuses.length)]
        const reason = reasons[Math.floor(Math.random() * reasons.length)]
        
        // 生成随机日期
        const startDate = new Date()
        startDate.setDate(startDate.getDate() - Math.floor(Math.random() * 30))
        const duration = Math.floor(Math.random() * 5) + 1
        const endDate = new Date(startDate)
        endDate.setDate(endDate.getDate() + duration)
        
        const createdAt = new Date(startDate)
        createdAt.setDate(createdAt.getDate() - 1)
        
        const leave = {
          id: leaveId++,
          studentName: student.name,
          studentId: student.student_no,
          type: type,
          startDate: startDate.toISOString().split('T')[0],
          endDate: endDate.toISOString().split('T')[0],
          duration: duration,
          reason: reason,
          status: status,
          createdAt: createdAt.toISOString().replace('T', ' ').substring(0, 19),
          approvedAt: status !== 'pending' ? new Date(createdAt.getTime() + Math.random() * 86400000).toISOString().replace('T', ' ').substring(0, 19) : null,
          approver: status !== 'pending' ? '李老师' : null,
          remark: status === 'approved' ? '已批准，注意休息' : 
                  status === 'rejected' ? '请假时间与课程冲突，建议调整时间' : null
        }
        
        generatedLeaves.push(leave)
      }
    })
    
    leaves.value = generatedLeaves
    console.log('生成请假数据:', generatedLeaves.length, '条记录')
    
  } catch (error) {
    console.error('加载请假数据失败:', error)
    ElMessage.error('加载请假数据失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadLeaves()
})
</script>

<style scoped>
.leave-data-page {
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

.stat-icon.pending {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.stat-icon.approved {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-icon.rejected {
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

.leave-detail {
  padding: 20px 0;
}
</style>
