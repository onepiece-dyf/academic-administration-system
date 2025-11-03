<template>
  <div class="repair-page">
    <div class="page-header">
      <h2>报修申请</h2>
      <div class="header-actions">
        <el-button type="primary" @click="showRepairForm = true">
          <el-icon><Plus /></el-icon>
          新建报修申请
        </el-button>
      </div>
    </div>

    <!-- 报修统计 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon pending">
              <el-icon><Clock /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ pendingRepairs.length }}</h3>
              <p>待处理</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon processing">
              <el-icon><Tools /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ processingRepairs.length }}</h3>
              <p>处理中</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon completed">
              <el-icon><Check /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ completedRepairs.length }}</h3>
              <p>已完成</p>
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

    <!-- 报修记录列表 -->
    <el-card>
      <template #header>
        <div class="card-header">
          <span>报修记录</span>
          <el-button type="text" @click="refreshData">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
      </template>

      <el-table :data="repairs" style="width: 100%">
        <el-table-column prop="id" label="申请编号" width="120" />
        <el-table-column prop="type" label="报修类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getTypeTagType(row.type)" size="small">
              {{ row.type }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="location" label="报修地点" width="150" />
        <el-table-column prop="description" label="问题描述" min-width="200" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)" size="small">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="applyTime" label="申请时间" width="160" />
        <el-table-column prop="handler" label="处理人" width="100" />
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="viewRepairDetail(row)">
              详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 报修申请表单对话框 -->
    <el-dialog
      v-model="showRepairForm"
      title="新建报修申请"
      width="600px"
      @close="resetForm"
    >
      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="100px"
      >
        <el-form-item label="报修类型" prop="type">
          <el-select v-model="form.type" placeholder="请选择报修类型" style="width: 100%">
            <el-option label="宿舍设施" value="宿舍设施" />
            <el-option label="教室设备" value="教室设备" />
            <el-option label="网络问题" value="网络问题" />
            <el-option label="水电问题" value="水电问题" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="报修地点" prop="location">
          <el-input v-model="form.location" placeholder="请输入具体地点" />
        </el-form-item>

        <el-form-item label="问题描述" prop="description">
          <el-input
            v-model="form.description"
            type="textarea"
            :rows="4"
            placeholder="请详细描述问题"
            maxlength="500"
            show-word-limit
          />
        </el-form-item>

        <el-form-item label="紧急程度" prop="urgency">
          <el-radio-group v-model="form.urgency">
            <el-radio label="low">一般</el-radio>
            <el-radio label="medium">紧急</el-radio>
            <el-radio label="high">非常紧急</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="联系方式" prop="contact">
          <el-input v-model="form.contact" placeholder="请输入联系方式" />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="showRepairForm = false">取消</el-button>
        <el-button type="primary" @click="submitForm" :loading="submitting">
          提交
        </el-button>
      </template>
    </el-dialog>

    <!-- 报修详情对话框 -->
    <el-dialog
      v-model="showDetailDialog"
      title="报修详情"
      width="600px"
    >
      <div v-if="selectedRepair" class="repair-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="申请编号">{{ selectedRepair.id }}</el-descriptions-item>
          <el-descriptions-item label="报修类型">
            <el-tag :type="getTypeTagType(selectedRepair.type)" size="small">
              {{ selectedRepair.type }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="报修地点">{{ selectedRepair.location }}</el-descriptions-item>
          <el-descriptions-item label="申请状态">
            <el-tag :type="getStatusTagType(selectedRepair.status)" size="small">
              {{ selectedRepair.status }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="申请时间">{{ selectedRepair.applyTime }}</el-descriptions-item>
          <el-descriptions-item label="处理人">{{ selectedRepair.handler || '未分配' }}</el-descriptions-item>
          <el-descriptions-item label="紧急程度">
            <el-tag :type="getUrgencyTagType(selectedRepair.urgency)" size="small">
              {{ getUrgencyLabel(selectedRepair.urgency) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="联系方式">{{ selectedRepair.contact }}</el-descriptions-item>
        </el-descriptions>
        
        <div class="repair-description">
          <h4>问题描述</h4>
          <p>{{ selectedRepair.description }}</p>
        </div>

        <div v-if="selectedRepair.handlerComment" class="handler-comment">
          <h4>处理意见</h4>
          <p>{{ selectedRepair.handlerComment }}</p>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'

const loading = ref(false)
const submitting = ref(false)
const showRepairForm = ref(false)
const showDetailDialog = ref(false)
const selectedRepair = ref(null)

const form = reactive({
  type: '',
  location: '',
  description: '',
  urgency: 'medium',
  contact: ''
})

const rules = {
  type: [
    { required: true, message: '请选择报修类型', trigger: 'change' }
  ],
  location: [
    { required: true, message: '请输入报修地点', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请输入问题描述', trigger: 'blur' },
    { min: 10, message: '问题描述至少10个字符', trigger: 'blur' }
  ],
  contact: [
    { required: true, message: '请输入联系方式', trigger: 'blur' }
  ]
}

// 模拟报修数据
const repairs = ref([
  {
    id: 'R2024001',
    type: '宿舍设施',
    location: '宿舍楼A栋201',
    description: '宿舍门锁损坏，无法正常开关门，需要维修。',
    status: '已完成',
    applyTime: '2024-01-14 10:30:00',
    handler: '维修工',
    urgency: 'medium',
    contact: '13800138001',
    handlerComment: '门锁已更换，问题已解决。'
  },
  {
    id: 'R2024002',
    type: '网络问题',
    location: '教学楼B栋301',
    description: '教室网络连接不稳定，影响正常上课。',
    status: '处理中',
    applyTime: '2024-01-15 14:20:00',
    handler: '网络管理员',
    urgency: 'high',
    contact: '13800138001',
    handlerComment: '正在检查网络设备，预计明天完成。'
  }
])

const formRef = ref()

// 计算属性
const pendingRepairs = computed(() => {
  return repairs.value.filter(repair => repair.status === '待处理')
})

const processingRepairs = computed(() => {
  return repairs.value.filter(repair => repair.status === '处理中')
})

const completedRepairs = computed(() => {
  return repairs.value.filter(repair => repair.status === '已完成')
})

const totalRepairs = computed(() => {
  return repairs.value.length
})

// 工具函数
const getTypeTagType = (type) => {
  const typeMap = {
    '宿舍设施': 'primary',
    '教室设备': 'success',
    '网络问题': 'warning',
    '水电问题': 'danger',
    '其他': 'info'
  }
  return typeMap[type] || 'info'
}

const getStatusTagType = (status) => {
  const statusMap = {
    '待处理': 'warning',
    '处理中': 'primary',
    '已完成': 'success'
  }
  return statusMap[status] || 'info'
}

const getUrgencyTagType = (urgency) => {
  const urgencyMap = {
    'low': 'info',
    'medium': 'warning',
    'high': 'danger'
  }
  return urgencyMap[urgency] || 'info'
}

const getUrgencyLabel = (urgency) => {
  const urgencyMap = {
    'low': '一般',
    'medium': '紧急',
    'high': '非常紧急'
  }
  return urgencyMap[urgency] || urgency
}

// 事件处理
const refreshData = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    ElMessage.success('数据已刷新')
  }, 1000)
}

const viewRepairDetail = (repair) => {
  selectedRepair.value = repair
  showDetailDialog.value = true
}

const submitForm = async () => {
  if (!formRef.value) return

  try {
    await formRef.value.validate()
    
    submitting.value = true
    
    // 模拟提交
    setTimeout(() => {
      const newRepair = {
        id: `R${Date.now()}`,
        type: form.type,
        location: form.location,
        description: form.description,
        status: '待处理',
        applyTime: new Date().toLocaleString(),
        handler: '',
        urgency: form.urgency,
        contact: form.contact,
        handlerComment: ''
      }

      repairs.value.unshift(newRepair)
      ElMessage.success('报修申请已提交')
      
      submitting.value = false
      showRepairForm.value = false
      resetForm()
    }, 1000)
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

const resetForm = () => {
  form.type = ''
  form.location = ''
  form.description = ''
  form.urgency = 'medium'
  form.contact = ''
}
</script>

<style scoped>
.repair-page {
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

.stat-icon.processing {
  background: linear-gradient(135deg, #42a5f5, #2196f3);
}

.stat-icon.completed {
  background: linear-gradient(135deg, #66bb6a, #4caf50);
}

.stat-icon.total {
  background: linear-gradient(135deg, #ab47bc, #9c27b0);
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

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.repair-detail {
  padding: 10px 0;
}

.repair-description {
  margin-top: 20px;
}

.repair-description h4 {
  margin-bottom: 10px;
  color: #333;
}

.repair-description p {
  color: #666;
  line-height: 1.6;
}

.handler-comment {
  margin-top: 20px;
}

.handler-comment h4 {
  margin-bottom: 10px;
  color: #333;
}

.handler-comment p {
  color: #666;
  line-height: 1.6;
  background: #f5f7fa;
  padding: 10px;
  border-radius: 4px;
}
</style>





