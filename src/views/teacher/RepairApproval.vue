<template>
  <div class="teacher-repair-approval-page">
    <div class="page-header">
      <h2>报修审批</h2>
      <div class="header-actions">
        <el-button type="primary" @click="refreshData">
          <el-icon><Refresh /></el-icon>
          刷新数据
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
              <h3>{{ pendingRepairs }}</h3>
              <p>待审批</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon approved">
              <el-icon><CircleCheck /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ approvedRepairs }}</h3>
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
              <h3>{{ rejectedRepairs }}</h3>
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
              <h3>{{ totalRepairs }}</h3>
              <p>总申请</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 筛选条件 -->
    <el-card class="filter-card">
      <el-form :model="filterForm" inline>
        <el-form-item label="报修类型">
          <el-select v-model="filterForm.type" placeholder="请选择类型" clearable>
            <el-option label="宿舍设施" value="dormitory" />
            <el-option label="教学设备" value="teaching" />
            <el-option label="网络设备" value="network" />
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
        <el-form-item label="紧急程度">
          <el-select v-model="filterForm.priority" placeholder="请选择紧急程度" clearable>
            <el-option label="紧急" value="urgent" />
            <el-option label="一般" value="normal" />
            <el-option label="不急" value="low" />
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

    <!-- 报修申请列表 -->
    <el-card>
      <template #header>
        <div class="card-header">
          <span>报修申请列表</span>
          <el-button type="text" @click="refreshData">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
      </template>

      <el-table
        :data="filteredRepairs"
        v-loading="loading"
        style="width: 100%"
      >
        <el-table-column prop="id" label="申请编号" width="120" />
        <el-table-column prop="student_name" label="申请人" width="100" />
        <el-table-column prop="student_id" label="学号" width="120" />
        <el-table-column prop="type" label="报修类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getTypeTagType(row.type)" size="small">
              {{ getTypeLabel(row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="报修标题" min-width="150" />
        <el-table-column prop="location" label="报修地点" width="120" />
        <el-table-column prop="priority" label="紧急程度" width="100">
          <template #default="{ row }">
            <el-tag :type="getPriorityTagType(row.priority)" size="small">
              {{ getPriorityLabel(row.priority) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)" size="small">
              {{ getStatusLabel(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="apply_time" label="申请时间" width="160" />
        <el-table-column label="操作" width="200" fixed="right" align="center">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button
                type="primary"
                size="small"
                @click="viewRepairDetail(row)"
              >
                详情
              </el-button>
              <el-button
                v-if="row.status === 'pending'"
                type="success"
                size="small"
                @click="approveRepair(row)"
              >
                批准
              </el-button>
              <el-button
                v-if="row.status === 'pending'"
                type="danger"
                size="small"
                @click="rejectRepair(row)"
              >
                拒绝
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 报修详情对话框 -->
    <el-dialog
      v-model="showDetailDialog"
      title="报修详情"
      width="600px"
    >
      <div v-if="selectedRepair" class="repair-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="申请编号">{{ selectedRepair.id }}</el-descriptions-item>
          <el-descriptions-item label="申请人">{{ selectedRepair.student_name }}</el-descriptions-item>
          <el-descriptions-item label="学号">{{ selectedRepair.student_id }}</el-descriptions-item>
          <el-descriptions-item label="报修类型">
            <el-tag :type="getTypeTagType(selectedRepair.type)" size="small">
              {{ getTypeLabel(selectedRepair.type) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="报修地点">{{ selectedRepair.location }}</el-descriptions-item>
          <el-descriptions-item label="紧急程度">
            <el-tag :type="getPriorityTagType(selectedRepair.priority)" size="small">
              {{ getPriorityLabel(selectedRepair.priority) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="申请时间">{{ selectedRepair.apply_time }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusTagType(selectedRepair.status)" size="small">
              {{ getStatusLabel(selectedRepair.status) }}
            </el-tag>
          </el-descriptions-item>
        </el-descriptions>
        
        <div class="repair-content">
          <h4>报修标题</h4>
          <p>{{ selectedRepair.title }}</p>
          
          <h4>问题描述</h4>
          <p>{{ selectedRepair.description }}</p>
          
          <h4 v-if="selectedRepair.images && selectedRepair.images.length > 0">相关图片</h4>
          <div v-if="selectedRepair.images && selectedRepair.images.length > 0" class="repair-images">
            <img 
              v-for="(image, index) in selectedRepair.images" 
              :key="index"
              :src="image"
              alt="报修图片"
              class="repair-image"
            />
          </div>
          
          <div v-if="selectedRepair.approve_comment" class="approve-comment">
            <h4>审批意见</h4>
            <p>{{ selectedRepair.approve_comment }}</p>
          </div>
        </div>
      </div>
    </el-dialog>

    <!-- 审批对话框 -->
    <el-dialog
      v-model="showApprovalDialog"
      :title="approvalAction === 'approve' ? '批准报修申请' : '拒绝报修申请'"
      width="500px"
    >
      <el-form :model="approvalForm" label-width="100px">
        <el-form-item label="审批意见" prop="comment">
          <el-input
            v-model="approvalForm.comment"
            type="textarea"
            :rows="4"
            :placeholder="approvalAction === 'approve' ? '请输入批准意见' : '请输入拒绝原因'"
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
import { useAuthStore } from '@/stores/auth'
import realDatabaseService from '@/api/realDatabase'

const authStore = useAuthStore()
const loading = ref(false)
const submitting = ref(false)
const showDetailDialog = ref(false)
const showApprovalDialog = ref(false)
const selectedRepair = ref(null)
const approvalAction = ref('approve')

const filterForm = reactive({
  type: '',
  status: '',
  priority: '',
  dateRange: []
})

const approvalForm = reactive({
  comment: ''
})

// 报修申请数据
const repairs = ref([])

// 计算属性
const filteredRepairs = computed(() => {
  let result = repairs.value

  if (filterForm.type) {
    result = result.filter(repair => repair.type === filterForm.type)
  }
  if (filterForm.status) {
    result = result.filter(repair => repair.status === filterForm.status)
  }
  if (filterForm.priority) {
    result = result.filter(repair => repair.priority === filterForm.priority)
  }
  if (filterForm.dateRange && filterForm.dateRange.length === 2) {
    result = result.filter(repair => {
      const applyDate = new Date(repair.apply_time.split(' ')[0])
      const startDate = new Date(filterForm.dateRange[0])
      const endDate = new Date(filterForm.dateRange[1])
      return applyDate >= startDate && applyDate <= endDate
    })
  }

  return result
})

const pendingRepairs = computed(() => repairs.value.filter(repair => repair.status === 'pending').length)
const approvedRepairs = computed(() => repairs.value.filter(repair => repair.status === 'approved').length)
const rejectedRepairs = computed(() => repairs.value.filter(repair => repair.status === 'rejected').length)
const totalRepairs = computed(() => repairs.value.length)

// 工具函数
const getTypeLabel = (type) => {
  const typeMap = {
    'dormitory': '宿舍设施',
    'teaching': '教学设备',
    'network': '网络设备',
    'other': '其他'
  }
  return typeMap[type] || type
}

const getTypeTagType = (type) => {
  const typeMap = {
    'dormitory': 'warning',
    'teaching': 'success',
    'network': 'info',
    'other': 'danger'
  }
  return typeMap[type] || 'info'
}

const getPriorityLabel = (priority) => {
  const priorityMap = {
    'urgent': '紧急',
    'normal': '一般',
    'low': '不急'
  }
  return priorityMap[priority] || priority
}

const getPriorityTagType = (priority) => {
  const priorityMap = {
    'urgent': 'danger',
    'normal': 'warning',
    'low': 'success'
  }
  return priorityMap[priority] || 'info'
}

const getStatusLabel = (status) => {
  const statusMap = {
    'pending': '待审批',
    'approved': '已批准',
    'rejected': '已拒绝'
  }
  return statusMap[status] || status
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
  filterForm.priority = ''
  filterForm.dateRange = []
}

const refreshData = () => {
  loading.value = true
  setTimeout(() => {
    loadRepairs()
    loading.value = false
    ElMessage.success('数据已刷新')
  }, 1000)
}

const viewRepairDetail = (repair) => {
  selectedRepair.value = repair
  showDetailDialog.value = true
}

const approveRepair = (repair) => {
  selectedRepair.value = repair
  approvalAction.value = 'approve'
  approvalForm.comment = ''
  showApprovalDialog.value = true
}

const rejectRepair = (repair) => {
  selectedRepair.value = repair
  approvalAction.value = 'reject'
  approvalForm.comment = ''
  showApprovalDialog.value = true
}

const submitApproval = async () => {
  try {
    submitting.value = true
    
    const index = repairs.value.findIndex(r => r.id === selectedRepair.value.id)
    if (index !== -1) {
      repairs.value[index].status = approvalAction.value === 'approve' ? 'approved' : 'rejected'
      repairs.value[index].approve_comment = approvalForm.comment
      repairs.value[index].approve_time = new Date().toLocaleString()
      repairs.value[index].approver = authStore.user?.name || '教师'
    }
    
    ElMessage.success(approvalAction.value === 'approve' ? '报修申请已批准' : '报修申请已拒绝')
    showApprovalDialog.value = false
    approvalForm.comment = ''
    submitting.value = false
  } catch (error) {
    ElMessage.error('操作失败，请稍后重试')
    console.error('审批操作失败:', error)
    submitting.value = false
  }
}

// 加载报修申请数据
const loadRepairs = async () => {
  try {
    loading.value = true
    
    // 从数据库获取报修申请数据
    const allRepairs = await realDatabaseService.getAllRepairApplications()
    const mockRepairs = allRepairs.length > 0 ? allRepairs : [
      {
        id: 'R2025001',
        student_id: 'S20210001',
        student_name: '张明',
        type: 'dormitory',
        title: '宿舍空调不制冷',
        description: '宿舍空调已经使用3年，最近发现制冷效果很差，需要维修或更换。',
        location: 'A栋301',
        priority: 'urgent',
        status: 'pending',
        apply_time: '2025-02-15 10:30:00',
        images: []
      },
      {
        id: 'R2025002',
        student_id: 'S20210002',
        student_name: '李华',
        type: 'teaching',
        title: '教室投影仪故障',
        description: '教室投影仪无法正常显示，影响正常教学。',
        location: '教学楼A101',
        priority: 'normal',
        status: 'pending',
        apply_time: '2025-02-16 14:20:00',
        images: []
      },
      {
        id: 'R2025003',
        student_id: 'S20210003',
        student_name: '王强',
        type: 'network',
        title: '宿舍网络连接不稳定',
        description: '宿舍WiFi经常断线，影响学习和生活。',
        location: 'B栋205',
        priority: 'low',
        status: 'approved',
        apply_time: '2025-02-14 16:45:00',
        approve_time: '2025-02-15 09:30:00',
        approver: '李老师',
        approve_comment: '已联系网络中心处理',
        images: []
      }
    ]
    
    repairs.value = mockRepairs
    console.log('加载的报修申请:', mockRepairs)
  } catch (error) {
    ElMessage.error('加载报修申请失败')
    console.error('加载报修申请失败:', error)
  } finally {
    loading.value = false
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadRepairs()
})
</script>

<style scoped>
.teacher-repair-approval-page {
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

.repair-detail {
  padding: 10px 0;
}

.repair-content {
  margin-top: 20px;
}

.repair-content h4 {
  margin-bottom: 10px;
  color: #333;
}

.repair-content p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 15px;
}

.repair-images {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.repair-image {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid #e4e7ed;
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
