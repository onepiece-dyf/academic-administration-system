<template>
  <div class="leave-application-page">
    <div class="page-header">
      <h2>请假申请</h2>
      <div class="header-actions">
        <el-button type="primary" @click="showApplicationForm = true">
          <el-icon><Plus /></el-icon>
          新建请假申请
        </el-button>
      </div>
    </div>

    <!-- 请假统计 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon pending">
              <el-icon><Clock /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ pendingLeaves.length }}</h3>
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
              <h3>{{ approvedLeaves.length }}</h3>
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
              <h3>{{ rejectedLeaves.length }}</h3>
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
              <h3>{{ totalLeaves }}</h3>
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
        <el-form-item label="申请状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable>
            <el-option label="待审批" value="pending" />
            <el-option label="已批准" value="approved" />
            <el-option label="已拒绝" value="rejected" />
          </el-select>
        </el-form-item>
        <el-form-item label="申请时间">
          <el-date-picker
            v-model="filterForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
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

    <!-- 请假记录列表 -->
    <el-card>
      <template #header>
        <div class="card-header">
          <span>请假记录</span>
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
        <el-table-column prop="approver" label="审批人" width="100" />
        <el-table-column prop="approveTime" label="审批时间" width="160" />
        <el-table-column label="操作" width="200" fixed="right" align="center">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button
                type="primary"
                size="small"
                @click="viewLeaveDetail(row)"
              >
                详情
              </el-button>
              <el-button
                v-if="row.status === 'pending'"
                type="warning"
                size="small"
                @click="editLeave(row)"
              >
                编辑
              </el-button>
              <el-button
                v-if="row.status === 'pending'"
                type="danger"
                size="small"
                @click="cancelLeave(row)"
              >
                撤销
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 请假申请表单对话框 -->
    <el-dialog
      v-model="showApplicationForm"
      :title="isEdit ? '编辑请假申请' : '新建请假申请'"
      width="600px"
      @close="resetForm"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="100px"
      >
        <el-form-item label="请假类型" prop="type">
          <el-select v-model="form.type" placeholder="请选择请假类型" style="width: 100%">
            <el-option label="病假" value="sick" />
            <el-option label="事假" value="personal" />
            <el-option label="公假" value="official" />
            <el-option label="其他" value="other" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="请假时间" prop="dateRange">
          <el-date-picker
            v-model="form.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item label="请假天数" prop="duration">
          <el-input-number
            v-model="form.duration"
            :min="0.5"
            :max="30"
            :step="0.5"
            :precision="1"
            style="width: 100%"
          />
        </el-form-item>

        <el-form-item label="请假原因" prop="reason">
          <el-input
            v-model="form.reason"
            type="textarea"
            :rows="4"
            placeholder="请详细说明请假原因"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>

        <el-form-item label="紧急联系方式" prop="contact">
          <el-input
            v-model="form.contact"
            placeholder="请输入紧急联系方式"
          />
        </el-form-item>

        <el-form-item label="附件" prop="attachments">
          <el-upload
            v-model:file-list="form.attachments"
            action="#"
            :auto-upload="false"
            :limit="3"
            :on-exceed="handleExceed"
            accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
          >
            <el-button type="primary">
              <el-icon><Upload /></el-icon>
              上传附件
            </el-button>
            <template #tip>
              <div class="el-upload__tip">
                支持上传图片、PDF、Word文档，最多3个文件
              </div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="showApplicationForm = false">取消</el-button>
        <el-button type="primary" @click="submitForm" :loading="submitting">
          {{ isEdit ? '更新' : '提交' }}
        </el-button>
      </template>
    </el-dialog>

    <!-- 请假详情对话框 -->
    <el-dialog
      v-model="showDetailDialog"
      title="请假详情"
      width="600px"
    >
      <div v-if="selectedLeave" class="leave-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="申请编号">{{ selectedLeave.id }}</el-descriptions-item>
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
          <el-descriptions-item label="审批人">{{ selectedLeave.approver || '未分配' }}</el-descriptions-item>
          <el-descriptions-item label="审批时间">{{ selectedLeave.approveTime || '未审批' }}</el-descriptions-item>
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
              <el-button type="text" size="small">下载</el-button>
            </div>
          </div>
        </div>

        <div v-if="selectedLeave.approveComment" class="approve-comment">
          <h4>审批意见</h4>
          <p>{{ selectedLeave.approveComment }}</p>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import realDatabaseService from '@/api/realDatabase'

const authStore = useAuthStore()
const loading = ref(false)
const submitting = ref(false)
const showApplicationForm = ref(false)
const showDetailDialog = ref(false)
const isEdit = ref(false)
const selectedLeave = ref(null)

const filterForm = reactive({
  type: '',
  status: '',
  dateRange: []
})

const form = reactive({
  type: '',
  dateRange: [],
  duration: 1,
  reason: '',
  contact: '',
  attachments: []
})

const rules = {
  type: [
    { required: true, message: '请选择请假类型', trigger: 'change' }
  ],
  dateRange: [
    { required: true, message: '请选择请假时间', trigger: 'change' }
  ],
  duration: [
    { required: true, message: '请输入请假天数', trigger: 'blur' }
  ],
  reason: [
    { required: true, message: '请输入请假原因', trigger: 'blur' },
    { min: 10, message: '请假原因至少10个字符', trigger: 'blur' }
  ],
  contact: [
    { required: true, message: '请输入紧急联系方式', trigger: 'blur' }
  ]
}

// 模拟请假数据
const leaves = ref([
  {
    id: 'L2024001',
    type: 'sick',
    startDate: '2024-01-15',
    endDate: '2024-01-17',
    duration: 3,
    reason: '因感冒发烧，需要在家休息治疗，医生建议休息3天。',
    contact: '13800138001',
    status: 'approved',
    applyTime: '2024-01-14 10:30:00',
    approver: '张老师',
    approveTime: '2024-01-14 14:20:00',
    approveComment: '同意请假，注意休息，早日康复。',
    attachments: [
      { name: '医院证明.pdf', url: '#' }
    ]
  },
  {
    id: 'L2024002',
    type: 'personal',
    startDate: '2024-01-20',
    endDate: '2024-01-20',
    duration: 1,
    reason: '家中有急事需要处理，需要请假一天。',
    contact: '13800138001',
    status: 'pending',
    applyTime: '2024-01-19 16:45:00',
    approver: '',
    approveTime: '',
    approveComment: '',
    attachments: []
  },
  {
    id: 'L2024003',
    type: 'official',
    startDate: '2024-01-25',
    endDate: '2024-01-26',
    duration: 2,
    reason: '参加学校组织的学术会议，需要请假两天。',
    contact: '13800138001',
    status: 'rejected',
    applyTime: '2024-01-24 09:15:00',
    approver: '李老师',
    approveTime: '2024-01-24 11:30:00',
    approveComment: '请提供会议邀请函等证明材料。',
    attachments: []
  }
])

const formRef = ref()

// 计算属性
const filteredLeaves = computed(() => {
  let result = leaves.value

  if (filterForm.type) {
    result = result.filter(leave => leave.type === filterForm.type)
  }
  if (filterForm.status) {
    result = result.filter(leave => leave.status === filterForm.status)
  }
  if (filterForm.dateRange && filterForm.dateRange.length === 2) {
    result = result.filter(leave => {
      const applyDate = new Date(leave.applyTime.split(' ')[0])
      const startDate = new Date(filterForm.dateRange[0])
      const endDate = new Date(filterForm.dateRange[1])
      return applyDate >= startDate && applyDate <= endDate
    })
  }

  return result
})

const pendingLeaves = computed(() => {
  return leaves.value.filter(leave => leave.status === 'pending')
})

const approvedLeaves = computed(() => {
  return leaves.value.filter(leave => leave.status === 'approved')
})

const rejectedLeaves = computed(() => {
  return leaves.value.filter(leave => leave.status === 'rejected')
})

const totalLeaves = computed(() => {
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
  filterForm.dateRange = []
}

const refreshData = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    ElMessage.success('数据已刷新')
  }, 1000)
}

const viewLeaveDetail = (leave) => {
  selectedLeave.value = leave
  showDetailDialog.value = true
}

const editLeave = (leave) => {
  isEdit.value = true
  form.type = leave.type
  form.dateRange = [leave.startDate, leave.endDate]
  form.duration = leave.duration
  form.reason = leave.reason
  form.contact = leave.contact
  form.attachments = leave.attachments || []
  showApplicationForm.value = true
}

const cancelLeave = async (leave) => {
  try {
    await ElMessageBox.confirm('确定要撤销这个请假申请吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    try {
      loading.value = true
      
      // 暂时使用模拟撤销，不调用API
      // const response = await leaveService.cancelLeaveApplication(leave.id)
      
      // 模拟撤销成功
      setTimeout(() => {
        const index = leaves.value.findIndex(l => l.id === leave.id)
        if (index !== -1) {
          leaves.value.splice(index, 1)
        }
        ElMessage.success('请假申请已撤销')
        loading.value = false
      }, 500)
    } catch (error) {
      ElMessage.error('撤销失败，请稍后重试')
      console.error('撤销请假申请失败:', error)
      loading.value = false
    }
  } catch {
    // 用户取消
  }
}

const submitForm = async () => {
  if (!formRef.value) return

  try {
    await formRef.value.validate()
    
    submitting.value = true
    
    try {
      const leaveData = {
        type: form.type,
        startDate: form.dateRange[0],
        endDate: form.dateRange[1],
        duration: form.duration,
        reason: form.reason,
        contact: form.contact,
        attachments: form.attachments
      }

      // 使用真实数据库提交请假申请
      const newLeave = {
        id: `L${Date.now()}`,
        studentId: 1, // 学生ID
        ...leaveData,
        status: 'pending',
        applyTime: new Date().toLocaleString(),
        approver: '',
        approveTime: '',
        approveComment: ''
      }
      
      await realDatabaseService.addLeaveApplication(newLeave)
      
      if (isEdit.value) {
        const index = leaves.value.findIndex(l => l.id === selectedLeave.value.id)
        if (index !== -1) {
          leaves.value[index] = { ...leaves.value[index], ...newLeave }
        }
        ElMessage.success('请假申请已更新')
      } else {
        leaves.value.unshift(newLeave)
        ElMessage.success('请假申请已提交，等待老师审核')
      }

      showApplicationForm.value = false
      resetForm()
      submitting.value = false
    } catch (error) {
      ElMessage.error('操作失败，请稍后重试')
      console.error('提交请假申请失败:', error)
      submitting.value = false
    }
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

const resetForm = () => {
  form.type = ''
  form.dateRange = []
  form.duration = 1
  form.reason = ''
  form.contact = ''
  form.attachments = []
  isEdit.value = false
  selectedLeave.value = null
}

const handleExceed = () => {
  ElMessage.warning('最多只能上传3个文件')
}

// 加载请假记录
const loadLeaves = async () => {
  try {
    loading.value = true
    // 使用真实数据库获取请假记录
    const studentLeaves = await realDatabaseService.getStudentLeaves(1) // 学生ID 1
    leaves.value = studentLeaves
    console.log('加载的请假记录:', studentLeaves)
  } catch (error) {
    ElMessage.error('加载请假记录失败')
    console.error('加载请假记录失败:', error)
  } finally {
    loading.value = false
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadLeaves()
})
</script>

<style scoped>
.leave-application-page {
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

/* 操作按钮样式 */
.action-buttons {
  display: flex;
  gap: 6px;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}

.action-buttons .el-button {
  margin: 0;
  min-width: 50px;
  font-size: 12px;
}

/* 确保按钮在移动端也能正确对齐 */
@media (max-width: 768px) {
  .action-buttons {
    flex-direction: column;
    gap: 4px;
  }
  
  .action-buttons .el-button {
    width: 100%;
    min-width: auto;
  }
}
</style>
