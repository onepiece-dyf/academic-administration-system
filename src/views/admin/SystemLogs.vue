<template>
  <div class="system-logs">
    <div class="page-header">
      <h1>操作日志</h1>
      <p>系统操作记录与审计日志</p>
    </div>

    <!-- 筛选区域 -->
    <el-card class="filter-card">
      <el-form :model="filterForm" inline>
        <el-form-item label="操作类型">
          <el-select v-model="filterForm.type" placeholder="选择操作类型" clearable>
            <el-option label="登录" value="login" />
            <el-option label="添加" value="add" />
            <el-option label="修改" value="update" />
            <el-option label="删除" value="delete" />
            <el-option label="查询" value="query" />
          </el-select>
        </el-form-item>
        <el-form-item label="操作人">
          <el-input v-model="filterForm.operator" placeholder="输入操作人" clearable />
        </el-form-item>
        <el-form-item label="模块">
          <el-select v-model="filterForm.module" placeholder="选择模块" clearable>
            <el-option label="认证" value="认证" />
            <el-option label="学生管理" value="学生管理" />
            <el-option label="教师管理" value="教师管理" />
            <el-option label="课程管理" value="课程管理" />
            <el-option label="成绩管理" value="成绩管理" />
            <el-option label="请假管理" value="请假管理" />
            <el-option label="报修管理" value="报修管理" />
            <el-option label="系统" value="系统" />
          </el-select>
        </el-form-item>
        <el-form-item label="时间范围">
          <el-date-picker
            v-model="filterForm.dateRange"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="searchLogs">
            <el-icon><Search /></el-icon>
            搜索
          </el-button>
          <el-button @click="resetFilter">
            <el-icon><Refresh /></el-icon>
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 日志列表 -->
    <el-card class="logs-card">
      <template #header>
        <div class="card-header">
          <span>操作日志列表</span>
          <el-button type="danger" size="small" @click="clearLogs">
            <el-icon><Delete /></el-icon>
            清空日志
          </el-button>
        </div>
      </template>
      
      <el-table :data="filteredLogs" v-loading="loading" stripe>
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="operator" label="操作人" width="120" />
        <el-table-column prop="action" label="操作类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getActionType(row.action)">{{ getActionText(row.action) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="module" label="模块" width="120" />
        <el-table-column prop="description" label="操作描述" min-width="200" />
        <el-table-column prop="ip" label="IP地址" width="130" />
        <el-table-column prop="timestamp" label="操作时间" width="180" />
        <el-table-column prop="result" label="结果" width="80">
          <template #default="{ row }">
            <el-tag :type="row.result === 'success' ? 'success' : row.result === 'error' ? 'danger' : 'warning'">
              {{ row.result === 'success' ? '成功' : row.result === 'error' ? '失败' : '警告' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="100">
          <template #default="{ row }">
            <el-button type="text" size="small" @click="viewDetail(row)">详情</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[10, 20, 50, 100]"
          :total="totalLogs"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 详情对话框 -->
    <el-dialog v-model="detailVisible" title="日志详情" width="600px">
      <div v-if="selectedLog" class="log-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="操作ID">{{ selectedLog.id }}</el-descriptions-item>
          <el-descriptions-item label="操作人">{{ selectedLog.operator }}</el-descriptions-item>
          <el-descriptions-item label="操作类型">{{ getActionText(selectedLog.action) }}</el-descriptions-item>
          <el-descriptions-item label="模块">{{ selectedLog.module }}</el-descriptions-item>
          <el-descriptions-item label="IP地址">{{ selectedLog.ip }}</el-descriptions-item>
          <el-descriptions-item label="操作结果">
            <el-tag :type="selectedLog.result === 'success' ? 'success' : selectedLog.result === 'error' ? 'danger' : 'warning'">
              {{ selectedLog.result === 'success' ? '成功' : selectedLog.result === 'error' ? '失败' : '警告' }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="操作时间" :span="2">{{ selectedLog.timestamp }}</el-descriptions-item>
          <el-descriptions-item label="操作描述" :span="2">{{ selectedLog.description }}</el-descriptions-item>
          <el-descriptions-item label="详细信息" :span="2">
            <pre>{{ selectedLog.details }}</pre>
          </el-descriptions-item>
          <el-descriptions-item label="用户代理" :span="2">
            <pre>{{ selectedLog.userAgent }}</pre>
          </el-descriptions-item>
          <el-descriptions-item v-if="selectedLog.data" label="相关数据" :span="2">
            <pre>{{ JSON.stringify(selectedLog.data, null, 2) }}</pre>
          </el-descriptions-item>
          <el-descriptions-item v-if="selectedLog.errorMessage" label="错误信息" :span="2">
            <pre style="color: #f56c6c;">{{ selectedLog.errorMessage }}</pre>
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Refresh, Delete } from '@element-plus/icons-vue'
import { logger } from '@/api/logService'

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(20)
const detailVisible = ref(false)
const selectedLog = ref(null)

const filterForm = ref({
  type: '',
  operator: '',
  module: '',
  dateRange: []
})

// 日志数据
const logs = ref([])
const totalLogs = ref(0)

const filteredLogs = computed(() => {
  let result = logs.value

  if (filterForm.value.type) {
    result = result.filter(log => log.action === filterForm.value.type)
  }

  if (filterForm.value.operator) {
    result = result.filter(log => 
      log.operator.toLowerCase().includes(filterForm.value.operator.toLowerCase())
    )
  }

  if (filterForm.value.module) {
    result = result.filter(log => log.module === filterForm.value.module)
  }

  if (filterForm.value.dateRange && filterForm.value.dateRange.length === 2) {
    const [start, end] = filterForm.value.dateRange
    result = result.filter(log => {
      const logTime = new Date(log.timestamp)
      return logTime >= new Date(start) && logTime <= new Date(end)
    })
  }

  return result
})

const getActionType = (action) => {
  const typeMap = {
    '用户登录': 'success',
    '用户登出': 'info',
    '添加新学生': 'primary',
    '更新课程信息': 'warning',
    '查看学生成绩': 'info',
    '学生选课': 'success',
    '录入学生成绩': 'warning',
    '执行数据备份': 'success',
    '删除': 'danger',
    '导出': 'success',
    '错误': 'danger'
  }
  return typeMap[action] || 'info'
}

const getActionText = (action) => {
  return action // 直接返回操作描述，因为现在action就是中文描述
}

const searchLogs = async () => {
  try {
    loading.value = true
    currentPage.value = 1
    
    const result = await logger.getAllLogs({
      action: filterForm.value.type,
      operator: filterForm.value.operator,
      module: filterForm.value.module,
      dateRange: filterForm.value.dateRange,
      page: currentPage.value,
      pageSize: pageSize.value
    })
    
    if (result.success) {
      logs.value = result.data.logs
      totalLogs.value = result.data.total
      ElMessage.success('搜索完成')
    } else {
      ElMessage.error('搜索失败')
    }
  } catch (error) {
    console.error('搜索日志失败:', error)
    ElMessage.error('搜索失败')
  } finally {
    loading.value = false
  }
}

const resetFilter = () => {
  filterForm.value = {
    type: '',
    operator: '',
    module: '',
    dateRange: []
  }
  currentPage.value = 1
  loadLogs()
}

const viewDetail = (log) => {
  selectedLog.value = log
  detailVisible.value = true
}

const clearLogs = () => {
  ElMessageBox.confirm('确定要清空所有日志吗？此操作不可恢复！', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    logs.value = []
    ElMessage.success('日志已清空')
  }).catch(() => {
    ElMessage.info('已取消清空操作')
  })
}

onMounted(() => {
  loadLogs()
})

// 加载日志数据
const loadLogs = async () => {
  try {
    loading.value = true
    
    const result = await logger.getAllLogs({
      page: currentPage.value,
      pageSize: pageSize.value
    })
    
    if (result.success) {
      logs.value = result.data.logs
      totalLogs.value = result.data.total
    } else {
      ElMessage.error('加载日志失败')
    }
  } catch (error) {
    console.error('加载日志失败:', error)
    ElMessage.error('加载日志失败')
  } finally {
    loading.value = false
  }
}

// 分页处理函数
const handleCurrentChange = (page) => {
  currentPage.value = page
  loadLogs()
}

const handleSizeChange = (size) => {
  pageSize.value = size
  currentPage.value = 1
  loadLogs()
}
</script>

<style scoped>
.system-logs {
  padding: 20px;
  background: #f5f7fa;
  min-height: 100vh;
}

.page-header {
  margin-bottom: 20px;
}

.page-header h1 {
  font-size: 28px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
}

.page-header p {
  font-size: 16px;
  color: #6b7280;
  margin: 0;
}

.filter-card, .logs-card {
  border: none;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  color: #1f2937;
}


.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}

.log-detail pre {
  background: #f5f7fa;
  padding: 10px;
  border-radius: 4px;
  font-size: 12px;
  color: #666;
  white-space: pre-wrap;
  word-break: break-all;
}
</style>

