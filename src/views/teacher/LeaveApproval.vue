<template>
  <div class="leave-approval-page">
    <div class="page-header">
      <h2>请假审批</h2>
      <div class="header-actions">
        <el-button type="primary" @click="refreshData">
          <el-icon><Refresh /></el-icon>
          刷新
        </el-button>
      </div>
    </div>

    <!-- 审批统计 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon pending">
              <el-icon><Clock /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ pendingCount }}</h3>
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
              <h3>{{ approvedCount }}</h3>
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
              <h3>{{ rejectedCount }}</h3>
              <p>已拒绝</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon total">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalCount }}</h3>
              <p>总申请</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 筛选条件 -->
    <el-card class="filter-card">
      <el-form :model="filterForm" inline>
        <el-form-item label="请假类型">
          <el-select v-model="filterForm.type" placeholder="请选择类型" clearable>
            <el-option label="病假" value="sick" />
            <el-option label="事假" value="personal" />
            <el-option label="公假" value="official" />
            <el-option label="其他" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="审批状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable>
            <el-option label="待审批" value="pending" />
            <el-option label="已批准" value="approved" />
            <el-option label="已拒绝" value="rejected" />
          </el-select>
        </el-form-item>
        <el-form-item label="学生姓名">
          <el-input
            v-model="filterForm.studentName"
            placeholder="请输入学生姓名"
            clearable
          />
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

    <!-- 请假申请列表 -->
    <el-card>
      <template #header>
        <div class="card-header">
          <span>请假申请列表</span>
          <el-button type="text" @click="refreshData">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
      </template>

      <el-table
        :data="filteredLeaves"
        v-loading="loading"
        style="width: 100%"
      >
        <el-table-column prop="id" label="申请编号" width="120" />
        <el-table-column prop="studentName" label="学生姓名" width="100" />
        <el-table-column prop="studentId" label="学号" width="120" />
        <el-table-column prop="type" label="请假类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getTypeTagType(row.type)" size="small">
              {{ getTypeLabel(row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="startDate" label="开始时间" width="120" />
        <el-table-column prop="endDate" label="结束时间" width="120" />
        <el-table-column prop="duration" label="请假天数" width="100" />
        <el-table-column prop="reason" label="请假原因" min-width="200" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)" size="small">
              {{ getStatusLabel(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="applyTime" label="申请时间" width="160" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button
              type="primary"
              size="small"
              @click="viewLeaveDetail(row)"
            >
              详情
            </el-button>
            <el-button
              v-if="row.status === 'pending'"
              type="success"
              size="small"
              @click="approveLeave(row)"
            >
              批准
            </el-button>
            <el-button
              v-if="row.status === 'pending'"
              type="danger"
              size="small"
              @click="rejectLeave(row)"
            >
              拒绝
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 请假详情对话框 -->
    <el-dialog
      v-model="showDetailDialog"
      title="请假详情"
      width="700px"
    >
      <div v-if="selectedLeave" class="leave-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="申请编号">{{ selectedLeave.id }}</el-descriptions-item>
          <el-descriptions-item label="学生姓名">{{ selectedLeave.studentName }}</el-descriptions-item>
          <el-descriptions-item label="学号">{{ selectedLeave.studentId }}</el-descriptions-item>
          <el-descriptions-item label="班级">{{ selectedLeave.className }}</el-descriptions-item>
          <el-descriptions-item label="请假类型">
            <el-tag :type="getTypeTagType(selectedLeave.type)" size="small">
              {{ getTypeLabel(selectedLeave.type) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="开始时间">{{ selectedLeave.startDate }}</el-descriptions-item>
          <el-descriptions-item label="结束时间">{{ selectedLeave.endDate }}</el-descriptions-item>
          <el-descriptions-item label="请假天数">{{ selectedLeave.duration }}天</el-descriptions-item>
          <el-descriptions-item label="申请状态">
            <el-tag :type="getStatusTagType(selectedLeave.status)" size="small">
              {{ getStatusLabel(selectedLeave.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="申请时间">{{ selectedLeave.applyTime }}</el-descriptions-item>
          <el-descriptions-item label="紧急联系方式">{{ selectedLeave.contact }}</el-descriptions-item>
        </el-descriptions>
        
        <div class="leave-reason">
          <h4>请假原因</h4>
          <p>{{ selectedLeave.reason }}</p>
        </div>

        <div v-if="selectedLeave.attachments && selectedLeave.attachments.length > 0" class="leave-attachments">
          <h4>附件</h4>
          <div class="attachment-list">
            <div v-for="(file, index) in selectedLeave.attachments" :key="index" class="attachment-item">
              <el-icon><Document /></el-icon>
              <span>{{ file.name }}</span>
              <el-button type="text" size="small" @click="downloadAttachment(file)">下载</el-button>
            </div>
          </div>
        </div>

        <div v-if="selectedLeave.approveComment" class="approve-comment">
          <h4>审批意见</h4>
          <p>{{ selectedLeave.approveComment }}</p>
        </div>
      </div>
    </el-dialog>

    <!-- 审批对话框 -->
    <el-dialog
      v-model="showApprovalDialog"
      :title="approvalAction === 'approve' ? '批准请假申请' : '拒绝请假申请'"
      width="500px"
    >
      <el-form :model="approvalForm" label-width="100px">
        <el-form-item label="审批意见" prop="comment">
          <el-input
            v-model="approvalForm.comment"
            type="textarea"
            :rows="4"
            :placeholder="approvalAction === 'approve' ? '请输入批准意见（可选）' : '请输入拒绝原因'"
            maxlength="200"
            show-word-limit
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="showApprovalDialog = false">取消</el-button>
        <el-button 
          :type="approvalAction === 'approve' ? 'success' : 'danger'"
          @click="submitApproval"
          :loading="submitting"
        >
          {{ approvalAction === 'approve' ? '批准' : '拒绝' }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import leaveService from '@/api/leaveService.js'

const loading = ref(false)
const submitting = ref(false)
const showDetailDialog = ref(false)
const showApprovalDialog = ref(false)
const selectedLeave = ref(null)
const approvalAction = ref('')
const currentApprovalLeave = ref(null)

const filterForm = reactive({
  type: '',
  status: '',
  studentName: ''
})

const approvalForm = reactive({
  comment: ''
})

// 模拟请假数据
const leaves = ref([
  {
    id: 'L2024001',
    studentName: '李同学',
    studentId: 'S2021001',
    className: '计算机科学与技术2021-1班',
    type: 'sick',
    startDate: '2024-01-15',
    endDate: '2024-01-17',
    duration: 3,
    reason: '因感冒发烧，需要在家休息治疗，医生建议休息3天。',
    contact: '13800138001',
    status: 'pending',
    applyTime: '2024-01-14 10:30:00',
    approver: '',
    approveTime: '',
    approveComment: '',
    attachments: [
      { name: '医院证明.pdf', url: '#' }
    ]
  },
  {
    id: 'L2024002',
    studentName: '王同学',
    studentId: 'S2021002',
    className: '软件工程2021-1班',
    type: 'personal',
    startDate: '2024-01-20',
    endDate: '2024-01-20',
    duration: 1,
    reason: '家中有急事需要处理，需要请假一天。',
    contact: '13800138002',
    status: 'pending',
    applyTime: '2024-01-19 16:45:00',
    approver: '',
    approveTime: '',
    approveComment: '',
    attachments: []
  },
  {
    id: 'L2024003',
    studentName: '张同学',
    studentId: 'S2021003',
    className: '计算机科学与技术2021-1班',
    type: 'official',
    startDate: '2024-01-25',
    endDate: '2024-01-26',
    duration: 2,
    reason: '参加学校组织的学术会议，需要请假两天。',
    contact: '13800138003',
    status: 'approved',
    applyTime: '2024-01-24 09:15:00',
    approver: '李老师',
    approveTime: '2024-01-24 11:30:00',
    approveComment: '同意请假，注意安全。',
    attachments: []
  }
])

// 计算属性
const filteredLeaves = computed(() => {
  let result = leaves.value

  if (filterForm.type) {
    result = result.filter(leave => leave.type === filterForm.type)
  }
  if (filterForm.status) {
    result = result.filter(leave => leave.status === filterForm.status)
  }
  if (filterForm.studentName) {
    result = result.filter(leave => 
      leave.studentName.includes(filterForm.studentName) ||
      leave.studentId.includes(filterForm.studentName)
    )
  }

  return result
})

const pendingCount = computed(() => {
  return leaves.value.filter(leave => leave.status === 'pending').length
})

const approvedCount = computed(() => {
  return leaves.value.filter(leave => leave.status === 'approved').length
})

const rejectedCount = computed(() => {
  return leaves.value.filter(leave => leave.status === 'rejected').length
})

const totalCount = computed(() => {
  return leaves.value.length
})

// 工具函数
const getTypeLabel = (type) => {
  const typeMap = {
    'sick': '病假',
    'personal': '事假',
    'official': '公假',
    'other': '其他'
  }
  return typeMap[type] || type
}

const getStatusLabel = (status) => {
  const statusMap = {
    'pending': '待审批',
    'approved': '已批准',
    'rejected': '已拒绝'
  }
  return statusMap[status] || status
}

const getTypeTagType = (type) => {
  const typeMap = {
    'sick': 'danger',
    'personal': 'warning',
    'official': 'success',
    'other': 'info'
  }
  return typeMap[type] || 'info'
}

const getStatusTagType = (status) => {
  const statusMap = {
    'pending': 'warning',
    'approved': 'success',
    'rejected': 'danger'
  }
  return statusMap[status] || 'info'
}

// 事件处理
const handleSearch = () => {
  // 搜索逻辑已在computed中实现
}

const handleReset = () => {
  filterForm.type = ''
  filterForm.status = ''
  filterForm.studentName = ''
}

const refreshData = async () => {
  try {
    loading.value = true
    // 这里应该调用API获取数据
    // const response = await leaveService.getPendingLeaves()
    // leaves.value = response.data
    ElMessage.success('数据已刷新')
  } catch (error) {
    ElMessage.error('刷新数据失败')
  } finally {
    loading.value = false
  }
}

const viewLeaveDetail = (leave) => {
  selectedLeave.value = leave
  showDetailDialog.value = true
}

const approveLeave = (leave) => {
  approvalAction.value = 'approve'
  currentApprovalLeave.value = leave
  approvalForm.comment = ''
  showApprovalDialog.value = true
}

const rejectLeave = (leave) => {
  approvalAction.value = 'reject'
  currentApprovalLeave.value = leave
  approvalForm.comment = ''
  showApprovalDialog.value = true
}

const submitApproval = async () => {
  if (approvalAction.value === 'reject' && !approvalForm.comment.trim()) {
    ElMessage.warning('拒绝请假申请时必须填写拒绝原因')
    return
  }

  try {
    submitting.value = true
    
    // 模拟API调用
    setTimeout(() => {
      const index = leaves.value.findIndex(l => l.id === currentApprovalLeave.value.id)
      if (index !== -1) {
        leaves.value[index].status = approvalAction.value === 'approve' ? 'approved' : 'rejected'
        leaves.value[index].approver = '当前老师'
        leaves.value[index].approveTime = new Date().toLocaleString()
        leaves.value[index].approveComment = approvalForm.comment
        
        // 发送通知给学生
        sendNotificationToStudent(leaves.value[index])
        
        ElMessage.success(`请假申请已${approvalAction.value === 'approve' ? '批准' : '拒绝'}`)
      }
      
      submitting.value = false
      showApprovalDialog.value = false
      approvalForm.comment = ''
    }, 1000)
  } catch (error) {
    ElMessage.error('操作失败，请稍后重试')
    submitting.value = false
  }
}

const sendNotificationToStudent = (leave) => {
  // 模拟发送通知
  const notification = {
    id: Date.now(),
    type: 'leave_result',
    title: `您的请假申请${leave.status === 'approved' ? '已批准' : '被拒绝'}`,
    content: `申请编号：${leave.id}，${leave.approveComment ? `审批意见：${leave.approveComment}` : ''}`,
    studentId: leave.studentId,
    leaveId: leave.id,
    status: leave.status,
    createTime: new Date().toLocaleString()
  }
  
  // 这里应该调用API发送通知
  console.log('发送通知给学生:', notification)
}

const downloadAttachment = (file) => {
  ElMessage.info(`下载附件：${file.name}`)
}

// 组件挂载时加载数据
onMounted(() => {
  refreshData()
})
</script>

<style scoped>
.leave-approval-page {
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
  color: #333;
}

.header-actions {
  display: flex;
  align-items: center;
}

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  height: 100px;
}

.stat-content {
  display: flex;
  align-items: center;
  height: 100%;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
  font-size: 24px;
  color: white;
}

.stat-icon.pending {
  background: linear-gradient(135deg, #ffa726, #ff9800);
}

.stat-icon.approved {
  background: linear-gradient(135deg, #66bb6a, #4caf50);
}

.stat-icon.rejected {
  background: linear-gradient(135deg, #ef5350, #f44336);
}

.stat-icon.total {
  background: linear-gradient(135deg, #42a5f5, #2196f3);
}

.stat-info h3 {
  font-size: 24px;
  margin: 0 0 5px 0;
  color: #333;
}

.stat-info p {
  margin: 0;
  color: #666;
  font-size: 14px;
}

.filter-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.leave-detail {
  padding: 10px 0;
}

.leave-reason {
  margin-top: 20px;
}

.leave-reason h4 {
  margin-bottom: 10px;
  color: #333;
}

.leave-reason p {
  color: #666;
  line-height: 1.6;
}

.leave-attachments {
  margin-top: 20px;
}

.leave-attachments h4 {
  margin-bottom: 10px;
  color: #333;
}

.attachment-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.attachment-item {
  display: flex;
  align-items: center;
  padding: 10px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  background: #fafafa;
}

.attachment-item .el-icon {
  margin-right: 8px;
  color: #409eff;
}

.attachment-item span {
  flex: 1;
  color: #333;
}

.approve-comment {
  margin-top: 20px;
}

.approve-comment h4 {
  margin-bottom: 10px;
  color: #333;
}

.approve-comment p {
  color: #666;
  line-height: 1.6;
  background: #f5f7fa;
  padding: 10px;
  border-radius: 4px;
}
</style>





