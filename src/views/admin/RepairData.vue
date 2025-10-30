<template>
  <div class="repair-data-page">
    <div class="page-header">
      <h2>报修数据</h2>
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
        <el-form-item label="报修类型">
          <el-select v-model="searchForm.type" placeholder="请选择报修类型" clearable>
            <el-option label="宿舍设施" value="dormitory" />
            <el-option label="教室设备" value="classroom" />
            <el-option label="网络问题" value="network" />
            <el-option label="水电问题" value="water" />
            <el-option label="家具损坏" value="furniture" />
            <el-option label="其他" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择状态" clearable>
            <el-option label="待处理" value="pending" />
            <el-option label="处理中" value="processing" />
            <el-option label="已完成" value="completed" />
            <el-option label="已关闭" value="closed" />
          </el-select>
        </el-form-item>
        <el-form-item label="优先级">
          <el-select v-model="searchForm.priority" placeholder="请选择优先级" clearable>
            <el-option label="低" value="low" />
            <el-option label="中" value="medium" />
            <el-option label="高" value="high" />
            <el-option label="紧急" value="urgent" />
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
              <el-icon><Tools /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalRepairs }}</h3>
              <p>总报修数</p>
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
              <h3>{{ pendingRepairs }}</h3>
              <p>待处理</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon processing">
              <el-icon><Loading /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ processingRepairs }}</h3>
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
              <h3>{{ completedRepairs }}</h3>
              <p>已完成</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 报修数据列表 -->
    <el-card class="table-card">
      <el-table :data="filteredRepairs" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="studentName" label="学生姓名" width="120" />
        <el-table-column prop="studentId" label="学号" width="120" />
        <el-table-column prop="type" label="报修类型" width="120">
          <template #default="{ row }">
            <el-tag :type="getTypeTagType(row.type)">
              {{ getTypeText(row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="title" label="报修标题" width="200" show-overflow-tooltip />
        <el-table-column prop="priority" label="优先级" width="100">
          <template #default="{ row }">
            <el-tag :type="getPriorityTagType(row.priority)">
              {{ getPriorityText(row.priority) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="location" label="报修位置" width="150" show-overflow-tooltip />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="申请时间" width="160" />
        <el-table-column prop="processedAt" label="处理时间" width="160" />
        <el-table-column prop="processor" label="处理人" width="120" />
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
          :total="filteredRepairsData.length"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 详情对话框 -->
    <el-dialog v-model="showDetailDialog" title="报修详情" width="700px">
      <div v-if="selectedRepair" class="repair-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="学生姓名">{{ selectedRepair.studentName }}</el-descriptions-item>
          <el-descriptions-item label="学号">{{ selectedRepair.studentId }}</el-descriptions-item>
          <el-descriptions-item label="报修类型">{{ getTypeText(selectedRepair.type) }}</el-descriptions-item>
          <el-descriptions-item label="优先级">
            <el-tag :type="getPriorityTagType(selectedRepair.priority)">
              {{ getPriorityText(selectedRepair.priority) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="报修位置">{{ selectedRepair.location }}</el-descriptions-item>
          <el-descriptions-item label="联系电话">{{ selectedRepair.contactPhone }}</el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag :type="getStatusTagType(selectedRepair.status)">
              {{ getStatusText(selectedRepair.status) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="申请时间">{{ selectedRepair.createdAt }}</el-descriptions-item>
          <el-descriptions-item label="处理时间">{{ selectedRepair.processedAt || '未处理' }}</el-descriptions-item>
          <el-descriptions-item label="处理人">{{ selectedRepair.processor || '未分配' }}</el-descriptions-item>
          <el-descriptions-item label="报修标题" :span="2">{{ selectedRepair.title }}</el-descriptions-item>
          <el-descriptions-item label="问题描述" :span="2">{{ selectedRepair.description }}</el-descriptions-item>
          <el-descriptions-item label="处理结果" :span="2">{{ selectedRepair.result || '暂无处理结果' }}</el-descriptions-item>
          <el-descriptions-item label="备注" :span="2">{{ selectedRepair.remark || '无' }}</el-descriptions-item>
        </el-descriptions>
        
        <!-- 报修图片 -->
        <div v-if="selectedRepair.images && selectedRepair.images.length > 0" class="repair-images">
          <h4>报修图片</h4>
          <div class="image-grid">
            <div v-for="(image, index) in selectedRepair.images" :key="index" class="image-item">
              <el-image
                :src="image.url"
                :preview-src-list="selectedRepair.images.map(img => img.url)"
                :initial-index="index"
                fit="cover"
                class="repair-image"
              />
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Download, Tools, Clock, Loading, Check } from '@element-plus/icons-vue'

const loading = ref(false)
const showDetailDialog = ref(false)
const selectedRepair = ref(null)
const currentPage = ref(1)
const pageSize = ref(20)

// 搜索表单
const searchForm = reactive({
  studentName: '',
  type: '',
  status: '',
  priority: '',
  dateRange: []
})

// 报修数据
const repairs = ref([])

// 计算属性
// 过滤后的报修数据（不分页）
const filteredRepairsData = computed(() => {
  let result = repairs.value
  
  if (searchForm.studentName) {
    result = result.filter(repair => 
      repair.studentName.includes(searchForm.studentName) ||
      repair.studentId.includes(searchForm.studentName)
    )
  }
  
  if (searchForm.type) {
    result = result.filter(repair => repair.type === searchForm.type)
  }
  
  if (searchForm.status) {
    result = result.filter(repair => repair.status === searchForm.status)
  }
  
  if (searchForm.priority) {
    result = result.filter(repair => repair.priority === searchForm.priority)
  }
  
  if (searchForm.dateRange && searchForm.dateRange.length === 2) {
    const [startDate, endDate] = searchForm.dateRange
    result = result.filter(repair => 
      repair.createdAt >= startDate && repair.createdAt <= endDate
    )
  }
  
  return result
})

// 分页后的报修数据
const filteredRepairs = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredRepairsData.value.slice(start, end)
})

const totalRepairs = computed(() => repairs.value.length)
const pendingRepairs = computed(() => repairs.value.filter(repair => repair.status === 'pending').length)
const processingRepairs = computed(() => repairs.value.filter(repair => repair.status === 'processing').length)
const completedRepairs = computed(() => repairs.value.filter(repair => repair.status === 'completed').length)

// 获取类型标签类型
const getTypeTagType = (type) => {
  const typeMap = {
    dormitory: 'primary',
    classroom: 'success',
    network: 'warning',
    water: 'danger',
    furniture: 'info',
    other: 'default'
  }
  return typeMap[type] || 'default'
}

// 获取类型文本
const getTypeText = (type) => {
  const textMap = {
    dormitory: '宿舍设施',
    classroom: '教室设备',
    network: '网络问题',
    water: '水电问题',
    furniture: '家具损坏',
    other: '其他'
  }
  return textMap[type] || '未知'
}

// 获取优先级标签类型
const getPriorityTagType = (priority) => {
  const typeMap = {
    low: 'info',
    medium: 'warning',
    high: 'danger',
    urgent: 'danger'
  }
  return typeMap[priority] || 'info'
}

// 获取优先级文本
const getPriorityText = (priority) => {
  const textMap = {
    low: '低',
    medium: '中',
    high: '高',
    urgent: '紧急'
  }
  return textMap[priority] || '未知'
}

// 获取状态标签类型
const getStatusTagType = (status) => {
  const typeMap = {
    pending: 'warning',
    processing: 'primary',
    completed: 'success',
    closed: 'info'
  }
  return typeMap[status] || 'info'
}

// 获取状态文本
const getStatusText = (status) => {
  const textMap = {
    pending: '待处理',
    processing: '处理中',
    completed: '已完成',
    closed: '已关闭'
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
  searchForm.priority = ''
  searchForm.dateRange = []
  currentPage.value = 1
}

// 查看详情
const viewDetail = (repair) => {
  selectedRepair.value = repair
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

// 加载报修数据
const loadRepairs = async () => {
  try {
    loading.value = true
    
    // 从真实数据库获取学生数据
    const realDatabaseService = await import('@/api/realDatabase.js')
    const dbService = realDatabaseService.default
    
    await dbService.connect()
    
    // 获取学生数据
    const studentData = dbService.data.students
    
    // 生成基于真实学生数据的报修记录
    const repairTypes = ['dormitory', 'classroom', 'network', 'water', 'furniture', 'other']
    const statuses = ['pending', 'processing', 'completed', 'closed']
    const priorities = ['low', 'medium', 'high', 'urgent']
    
    const titles = [
      '宿舍门锁损坏',
      '教室投影仪故障',
      '网络连接不稳定',
      '宿舍水管漏水',
      '课桌椅损坏',
      '宿舍空调不制冷',
      '教室电脑无法开机',
      '网络速度慢',
      '宿舍电灯不亮',
      '教室黑板损坏',
      '宿舍热水器故障',
      '网络断线',
      '宿舍床铺松动',
      '教室音响无声音',
      '网络无法连接'
    ]
    
    const descriptions = [
      '门锁无法正常开关，需要维修',
      '投影仪无法正常显示，影响教学',
      '网络经常断线，影响学习',
      '水管漏水严重，影响生活',
      '课桌椅损坏，影响上课',
      '空调制冷效果差，需要检修',
      '电脑无法正常启动',
      '网络速度很慢，影响使用',
      '电灯不亮，需要更换',
      '黑板损坏，影响教学',
      '热水器无法正常加热',
      '网络完全无法连接',
      '床铺松动，存在安全隐患',
      '音响设备无声音输出',
      '网络连接失败'
    ]
    
    const locations = [
      '宿舍A栋101',
      '教学楼B栋201',
      '宿舍C栋305',
      '教学楼A栋102',
      '宿舍B栋208',
      '教学楼C栋301',
      '宿舍D栋401',
      '教学楼B栋103',
      '宿舍A栋205',
      '教学楼A栋201',
      '宿舍C栋108',
      '教学楼C栋202',
      '宿舍B栋312',
      '教学楼A栋301',
      '宿舍D栋203'
    ]
    
    const generatedRepairs = []
    let repairId = 1
    
    // 为部分学生生成报修记录
    const studentsWithRepairs = studentData.slice(0, Math.min(60, studentData.length))
    
    studentsWithRepairs.forEach(student => {
      // 每个学生随机生成1-2条报修记录
      const repairCount = Math.floor(Math.random() * 2) + 1
      
      for (let i = 0; i < repairCount; i++) {
        const type = repairTypes[Math.floor(Math.random() * repairTypes.length)]
        const status = statuses[Math.floor(Math.random() * statuses.length)]
        const priority = priorities[Math.floor(Math.random() * priorities.length)]
        const title = titles[Math.floor(Math.random() * titles.length)]
        const description = descriptions[Math.floor(Math.random() * descriptions.length)]
        const location = locations[Math.floor(Math.random() * locations.length)]
        
        // 生成随机日期
        const createdAt = new Date()
        createdAt.setDate(createdAt.getDate() - Math.floor(Math.random() * 30))
        
        const processedAt = status !== 'pending' ? new Date(createdAt.getTime() + Math.random() * 86400000 * 3) : null
        
        const repair = {
          id: repairId++,
          studentName: student.name,
          studentId: student.student_no,
          type: type,
          title: title,
          description: description,
          location: location,
          priority: priority,
          status: status,
          contactPhone: '138' + Math.floor(Math.random() * 100000000).toString().padStart(8, '0'),
          createdAt: createdAt.toISOString().split('T')[0],
          processedAt: processedAt ? processedAt.toISOString().split('T')[0] : null,
          processor: status !== 'pending' ? '维修师傅' : null,
          result: status === 'completed' ? '问题已解决，设备正常运行' : 
                  status === 'processing' ? '正在处理中，预计3天内完成' : 
                  status === 'closed' ? '问题已关闭' : null,
          remark: status === 'completed' ? '维修完成，请验收' : 
                  status === 'processing' ? '已安排维修人员处理' : 
                  status === 'closed' ? '问题已解决' : null,
          images: Math.random() > 0.5 ? [
            { url: 'https://via.placeholder.com/200x150?text=报修图片1' },
            { url: 'https://via.placeholder.com/200x150?text=报修图片2' }
          ] : []
        }
        
        generatedRepairs.push(repair)
      }
    })
    
    repairs.value = generatedRepairs
    console.log('生成报修数据:', generatedRepairs.length, '条记录')
    
  } catch (error) {
    console.error('加载报修数据失败:', error)
    ElMessage.error('加载报修数据失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadRepairs()
})
</script>

<style scoped>
.repair-data-page {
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

.stat-icon.processing {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.stat-icon.completed {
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

.repair-detail {
  padding: 20px 0;
}

.repair-images {
  margin-top: 20px;
}

.repair-images h4 {
  margin-bottom: 15px;
  color: #333;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
}

.image-item {
  border: 1px solid #ddd;
  border-radius: 6px;
  overflow: hidden;
}

.repair-image {
  width: 100%;
  height: 120px;
}
</style>
