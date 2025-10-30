<template>
  <div class="sports-page">
    <div class="page-header">
      <h2>体育设施</h2>
      <div class="header-actions">
        <el-button type="primary" @click="refreshData">
          <el-icon><Refresh /></el-icon>
          刷新数据
        </el-button>
      </div>
    </div>

    <!-- 体育设施统计 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon basketball">
              <el-icon><CircleCheck /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ facilityStats.basketball }}</h3>
              <p>篮球场</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon football">
              <el-icon><CircleCheckFilled /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ facilityStats.football }}</h3>
              <p>足球场</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon tennis">
              <el-icon><Tennis /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ facilityStats.tennis }}</h3>
              <p>网球场</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon swimming">
              <el-icon><Swimming /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ facilityStats.swimming }}</h3>
              <p>游泳池</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 设施列表 -->
    <el-card class="facilities-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <span>体育设施列表</span>
          <el-button type="text" @click="refreshData">刷新</el-button>
        </div>
      </template>
      
      <el-table :data="filteredFacilities" v-loading="loading" stripe>
        <el-table-column prop="name" label="设施名称" min-width="150" />
        <el-table-column prop="type" label="设施类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getTypeTagType(row.type)" size="small">
              {{ row.type }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="location" label="位置" width="150" />
        <el-table-column prop="capacity" label="容量" width="100" align="center" />
        <el-table-column prop="status" label="状态" width="100" align="center">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)" size="small">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="openTime" label="开放时间" width="150" />
        <el-table-column prop="price" label="费用" width="100" align="center">
          <template #default="{ row }">
            <span v-if="row.price === 0">免费</span>
            <span v-else>{{ row.price }}元/小时</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" align="center">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button type="primary" size="small" @click="viewFacilityDetail(row)">
                详情
              </el-button>
              <el-button 
                v-if="row.status === 'available'" 
                type="success" 
                size="small" 
                @click="bookFacility(row)"
              >
                预约
              </el-button>
              <el-button 
                v-else-if="row.status === 'booked'" 
                type="warning" 
                size="small" 
                @click="cancelBooking(row)"
              >
                取消预约
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 设施详情对话框 -->
    <el-dialog
      v-model="showFacilityDetailDialog"
      title="设施详情"
      width="600px"
    >
      <div v-if="selectedFacility" class="facility-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="设施名称">{{ selectedFacility.name }}</el-descriptions-item>
          <el-descriptions-item label="设施类型">{{ selectedFacility.type }}</el-descriptions-item>
          <el-descriptions-item label="位置">{{ selectedFacility.location }}</el-descriptions-item>
          <el-descriptions-item label="容量">{{ selectedFacility.capacity }}人</el-descriptions-item>
          <el-descriptions-item label="开放时间">{{ selectedFacility.openTime }}</el-descriptions-item>
          <el-descriptions-item label="费用">
            <span v-if="selectedFacility.price === 0">免费</span>
            <span v-else>{{ selectedFacility.price }}元/小时</span>
          </el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusTagType(selectedFacility.status)" size="small">
              {{ getStatusText(selectedFacility.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="设施描述" :span="2">
            {{ selectedFacility.description }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>

    <!-- 预约对话框 -->
    <el-dialog
      v-model="showBookingDialog"
      title="预约设施"
      width="500px"
    >
      <el-form :model="bookingForm" label-width="100px">
        <el-form-item label="设施名称">
          <el-input v-model="bookingForm.facilityName" disabled />
        </el-form-item>
        <el-form-item label="预约日期">
          <el-date-picker
            v-model="bookingForm.date"
            type="date"
            placeholder="选择日期"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="预约时间">
          <el-time-picker
            v-model="bookingForm.time"
            placeholder="选择时间"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="使用时长">
          <el-select v-model="bookingForm.duration" placeholder="选择时长" style="width: 100%">
            <el-option label="1小时" value="1" />
            <el-option label="2小时" value="2" />
            <el-option label="3小时" value="3" />
          </el-select>
        </el-form-item>
        <el-form-item label="备注">
          <el-input
            v-model="bookingForm.remark"
            type="textarea"
            placeholder="请输入备注信息"
            :rows="3"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showBookingDialog = false">取消</el-button>
        <el-button type="primary" @click="confirmBooking">确认预约</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Refresh, CircleCheck, CircleCheckFilled, CircleCheckFilled as Tennis, CircleCheckFilled as Swimming } from '@element-plus/icons-vue'

const loading = ref(false)
const facilities = ref([])
const showFacilityDetailDialog = ref(false)
const showBookingDialog = ref(false)
const selectedFacility = ref(null)

const bookingForm = reactive({
  facilityName: '',
  date: '',
  time: '',
  duration: '',
  remark: ''
})

// 设施统计数据
const facilityStats = computed(() => {
  const stats = {
    basketball: 0,
    football: 0,
    tennis: 0,
    swimming: 0
  }
  
  facilities.value.forEach(facility => {
    if (facility.type === '篮球场') stats.basketball++
    else if (facility.type === '足球场') stats.football++
    else if (facility.type === '网球场') stats.tennis++
    else if (facility.type === '游泳池') stats.swimming++
  })
  
  return stats
})

// 筛选设施
const filteredFacilities = computed(() => {
  return facilities.value.filter(facility => facility.status !== 'maintenance')
})

// 加载设施数据
const loadFacilities = async () => {
  try {
    loading.value = true
    
    // 模拟体育设施数据
    const mockFacilities = [
      {
        id: 1,
        name: '篮球场A',
        type: '篮球场',
        location: '体育馆1楼',
        capacity: 20,
        status: 'available',
        openTime: '06:00-22:00',
        price: 0,
        description: '标准篮球场，配备专业篮球架和地板'
      },
      {
        id: 2,
        name: '篮球场B',
        type: '篮球场',
        location: '体育馆1楼',
        capacity: 20,
        status: 'booked',
        openTime: '06:00-22:00',
        price: 0,
        description: '标准篮球场，配备专业篮球架和地板'
      },
      {
        id: 3,
        name: '足球场',
        type: '足球场',
        location: '体育场',
        capacity: 44,
        status: 'available',
        openTime: '06:00-21:00',
        price: 50,
        description: '标准11人制足球场，天然草皮'
      },
      {
        id: 4,
        name: '网球场A',
        type: '网球场',
        location: '体育馆2楼',
        capacity: 8,
        status: 'available',
        openTime: '07:00-21:00',
        price: 30,
        description: '标准网球场，硬地表面'
      },
      {
        id: 5,
        name: '网球场B',
        type: '网球场',
        location: '体育馆2楼',
        capacity: 8,
        status: 'maintenance',
        openTime: '07:00-21:00',
        price: 30,
        description: '标准网球场，硬地表面'
      },
      {
        id: 6,
        name: '游泳池',
        type: '游泳池',
        location: '体育馆3楼',
        capacity: 50,
        status: 'available',
        openTime: '06:00-20:00',
        price: 20,
        description: '标准游泳池，25米长度，配备更衣室'
      },
      {
        id: 7,
        name: '羽毛球场A',
        type: '羽毛球场',
        location: '体育馆2楼',
        capacity: 8,
        status: 'available',
        openTime: '07:00-21:00',
        price: 25,
        description: '标准羽毛球场，木地板'
      },
      {
        id: 8,
        name: '羽毛球场B',
        type: '羽毛球场',
        location: '体育馆2楼',
        capacity: 8,
        status: 'booked',
        openTime: '07:00-21:00',
        price: 25,
        description: '标准羽毛球场，木地板'
      }
    ]
    
    facilities.value = mockFacilities
    console.log('加载体育设施数据:', facilities.value.length, '个设施')
  } catch (error) {
    console.error('加载设施数据失败:', error)
    ElMessage.error('加载设施数据失败')
  } finally {
    loading.value = false
  }
}

// 刷新数据
const refreshData = () => {
  loadFacilities()
}

// 查看设施详情
const viewFacilityDetail = (facility) => {
  selectedFacility.value = facility
  showFacilityDetailDialog.value = true
}

// 预约设施
const bookFacility = (facility) => {
  selectedFacility.value = facility
  bookingForm.facilityName = facility.name
  bookingForm.date = ''
  bookingForm.time = ''
  bookingForm.duration = ''
  bookingForm.remark = ''
  showBookingDialog.value = true
}

// 确认预约
const confirmBooking = async () => {
  if (!bookingForm.date || !bookingForm.time || !bookingForm.duration) {
    ElMessage.warning('请填写完整的预约信息')
    return
  }
  
  try {
    // 模拟预约成功
    ElMessage.success('预约成功！')
    showBookingDialog.value = false
    
    // 更新设施状态
    const facility = facilities.value.find(f => f.id === selectedFacility.value.id)
    if (facility) {
      facility.status = 'booked'
    }
  } catch (error) {
    console.error('预约失败:', error)
    ElMessage.error('预约失败')
  }
}

// 取消预约
const cancelBooking = async (facility) => {
  try {
    await ElMessageBox.confirm('确定要取消预约吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    // 模拟取消预约
    facility.status = 'available'
    ElMessage.success('取消预约成功！')
  } catch {
    // 用户取消
  }
}

// 辅助方法
const getTypeTagType = (type) => {
  const typeMap = {
    '篮球场': 'primary',
    '足球场': 'success',
    '网球场': 'warning',
    '游泳池': 'info',
    '羽毛球场': 'danger'
  }
  return typeMap[type] || 'info'
}

const getStatusTagType = (status) => {
  const typeMap = {
    'available': 'success',
    'booked': 'warning',
    'maintenance': 'danger'
  }
  return typeMap[status] || 'info'
}

const getStatusText = (status) => {
  const textMap = {
    'available': '可用',
    'booked': '已预约',
    'maintenance': '维护中'
  }
  return textMap[status] || status
}

onMounted(() => {
  loadFacilities()
})
</script>

<style scoped>
.sports-page {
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
}

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  border-radius: 8px;
  overflow: hidden;
}

.stat-content {
  display: flex;
  align-items: center;
  padding: 20px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20px;
  font-size: 24px;
  color: white;
}

.stat-icon.basketball {
  background: linear-gradient(135deg, #ff6b6b, #ee5a24);
}

.stat-icon.football {
  background: linear-gradient(135deg, #4ecdc4, #44a08d);
}

.stat-icon.tennis {
  background: linear-gradient(135deg, #45b7d1, #96c93d);
}

.stat-icon.swimming {
  background: linear-gradient(135deg, #f093fb, #f5576c);
}

.stat-info h3 {
  margin: 0 0 5px 0;
  font-size: 28px;
  font-weight: bold;
  color: #303133;
}

.stat-info p {
  margin: 0;
  color: #909399;
  font-size: 14px;
}

.facilities-card {
  border-radius: 8px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.facility-detail {
  padding: 20px 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .stats-row .el-col {
    margin-bottom: 10px;
  }
  
  .stat-content {
    padding: 15px;
  }
  
  .stat-icon {
    width: 50px;
    height: 50px;
    font-size: 20px;
    margin-right: 15px;
  }
  
  .stat-info h3 {
    font-size: 24px;
  }
}

/* 操作按钮样式 */
.action-buttons {
  display: flex;
  gap: 8px;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}

.action-buttons .el-button {
  margin: 0;
  min-width: 60px;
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