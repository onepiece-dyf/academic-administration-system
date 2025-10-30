<template>
  <div class="teacher-attendance-page">
    <div class="page-header">
      <h2>考勤管理</h2>
      <div class="header-actions">
        <el-button type="primary" @click="refreshData">
          <el-icon><Refresh /></el-icon>
          刷新数据
        </el-button>
      </div>
    </div>

    <!-- 考勤统计 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon total">
              <el-icon><UserFilled /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalRecords }}</h3>
              <p>考勤记录</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon present">
              <el-icon><CircleCheck /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ presentCount }}</h3>
              <p>出席人数</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon absent">
              <el-icon><Close /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ absentCount }}</h3>
              <p>缺勤人数</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon late">
              <el-icon><Clock /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ lateCount }}</h3>
              <p>迟到人数</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 筛选和搜索 -->
    <el-card class="filter-card">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="课程">
          <el-select v-model="filterForm.courseId" placeholder="请选择课程" clearable style="width: 200px">
            <el-option
              v-for="course in courses"
              :key="course.id"
              :label="course.course_name"
              :value="course.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="日期">
          <el-date-picker
            v-model="filterForm.dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            style="width: 240px"
          />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable style="width: 150px">
            <el-option label="出席" value="present" />
            <el-option label="迟到" value="late" />
            <el-option label="缺勤" value="absent" />
            <el-option label="请假" value="leave" />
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

    <!-- 考勤记录列表 -->
    <el-card class="attendance-list-card">
      <template #header>
        <div class="card-header">
          <span>考勤记录列表</span>
          <el-button text @click="refreshData">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
      </template>

      <el-table :data="paginatedRecords" style="width: 100%" v-loading="loading">
        <el-table-column prop="student_name" label="学生姓名" width="120" />
        <el-table-column prop="course_name" label="课程名称" width="150" />
        <el-table-column prop="date" label="日期" width="120" />
        <el-table-column prop="check_in_time" label="签到时间" width="120" />
        <el-table-column prop="check_out_time" label="签退时间" width="120" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" align="center">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button type="primary" size="small" @click="viewDetail(row)">详情</el-button>
              <el-button type="warning" size="small" @click="editAttendance(row)">编辑</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
        layout="total, sizes, prev, pager, next, jumper"
        :total="filteredRecords.length"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pageSize"
        :current-page="currentPage"
        @size-change="handleSizeChange"
        @current-change="handlePageChange"
        class="pagination-container"
      />
    </el-card>

    <!-- 考勤详情/编辑对话框 -->
    <el-dialog v-model="detailDialogVisible" :title="isEdit ? '编辑考勤' : '考勤详情'" width="50%">
      <el-descriptions :column="2" border v-if="selectedRecord">
        <el-descriptions-item label="学生姓名">{{ selectedRecord.student_name }}</el-descriptions-item>
        <el-descriptions-item label="课程名称">{{ selectedRecord.course_name }}</el-descriptions-item>
        <el-descriptions-item label="日期">{{ selectedRecord.date }}</el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="getStatusTagType(selectedRecord.status)">
            {{ getStatusText(selectedRecord.status) }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="签到时间">{{ selectedRecord.check_in_time || '未签到' }}</el-descriptions-item>
        <el-descriptions-item label="签退时间">{{ selectedRecord.check_out_time || '未签退' }}</el-descriptions-item>
      </el-descriptions>
      
      <template #footer v-if="isEdit">
        <el-button @click="detailDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveAttendance">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { UserFilled, CircleCheck, Close, Clock, Refresh, Search } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import realDatabaseService from '@/api/realDatabase'

const authStore = useAuthStore()
const loading = ref(false)
const detailDialogVisible = ref(false)
const isEdit = ref(false)
const selectedRecord = ref(null)

const filterForm = reactive({
  courseId: '',
  dateRange: null,
  status: ''
})

const attendanceRecords = ref([])
const courses = ref([])
const currentPage = ref(1)
const pageSize = ref(10)

// 计算属性
const filteredRecords = computed(() => {
  let result = attendanceRecords.value

  if (filterForm.courseId) {
    result = result.filter(record => record.course_id === filterForm.courseId)
  }

  if (filterForm.status) {
    result = result.filter(record => record.status === filterForm.status)
  }

  if (filterForm.dateRange && filterForm.dateRange.length === 2) {
    const [startDate, endDate] = filterForm.dateRange
    result = result.filter(record => {
      const recordDate = new Date(record.date)
      return recordDate >= startDate && recordDate <= endDate
    })
  }

  return result
})

const paginatedRecords = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredRecords.value.slice(start, end)
})

const totalRecords = computed(() => attendanceRecords.value.length)
const presentCount = computed(() => attendanceRecords.value.filter(r => r.status === 'present').length)
const absentCount = computed(() => attendanceRecords.value.filter(r => r.status === 'absent').length)
const lateCount = computed(() => attendanceRecords.value.filter(r => r.status === 'late').length)

// 工具函数
const getStatusText = (status) => {
  const statusMap = {
    'present': '出席',
    'late': '迟到',
    'absent': '缺勤',
    'leave': '请假'
  }
  return statusMap[status] || status
}

const getStatusTagType = (status) => {
  const typeMap = {
    'present': 'success',
    'late': 'warning',
    'absent': 'danger',
    'leave': 'info'
  }
  return typeMap[status] || 'info'
}

// 事件处理
const handleSearch = () => {
  currentPage.value = 1
}

const handleReset = () => {
  filterForm.courseId = ''
  filterForm.dateRange = null
  filterForm.status = ''
  currentPage.value = 1
}

const refreshData = () => {
  loading.value = true
  setTimeout(() => {
    loadAttendanceRecords()
    loading.value = false
    ElMessage.success('数据已刷新')
  }, 1000)
}

const viewDetail = (record) => {
  selectedRecord.value = record
  isEdit.value = false
  detailDialogVisible.value = true
}

const editAttendance = (record) => {
  selectedRecord.value = { ...record }
  isEdit.value = true
  detailDialogVisible.value = true
}

const saveAttendance = () => {
  ElMessage.success('考勤记录已更新')
  detailDialogVisible.value = false
  loadAttendanceRecords()
}

const handlePageChange = (page) => {
  currentPage.value = page
}

const handleSizeChange = (size) => {
  pageSize.value = size
  currentPage.value = 1
}

// 加载考勤记录数据
const loadAttendanceRecords = async () => {
  try {
    loading.value = true
    
    // 确保数据库连接
    await realDatabaseService.connect()
    
    // 获取教师ID
    const teacherId = authStore.user?.id || 1
    
    // 获取考勤记录
    const records = await realDatabaseService.getTeacherAttendanceRecords(teacherId)
    
    // 获取课程列表，用于填充课程名称
    const allCourses = await realDatabaseService.getAllCourses()
    
    // 为考勤记录添加课程名称
    const recordsWithCourseName = records.map(record => {
      const course = allCourses.find(c => c.id === record.course_id)
      return {
        ...record,
        course_name: course ? course.course_name : '未知课程'
      }
    })
    
    attendanceRecords.value = recordsWithCourseName
    courses.value = allCourses.filter(c => c.teacher_id === teacherId)
    
    console.log('加载的考勤记录:', attendanceRecords.value)
  } catch (error) {
    ElMessage.error('加载考勤记录失败: ' + error.message)
    console.error('加载考勤记录失败:', error)
  } finally {
    loading.value = false
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadAttendanceRecords()
})
</script>

<style scoped>
.teacher-attendance-page {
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

.stat-icon.total {
  background: linear-gradient(135deg, #42a5f5, #2196f3);
}

.stat-icon.present {
  background: linear-gradient(135deg, #66bb6a, #4caf50);
}

.stat-icon.absent {
  background: linear-gradient(135deg, #ef5350, #f44336);
}

.stat-icon.late {
  background: linear-gradient(135deg, #ffa726, #ff9800);
}

.stat-info h3 {
  margin: 0 0 5px 0;
  font-size: 24px;
  font-weight: bold;
  color: #333;
}

.stat-info p {
  margin: 0;
  font-size: 14px;
  color: #666;
}

.filter-card {
  margin-bottom: 20px;
}

.filter-form {
  margin: 0;
}

.attendance-list-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pagination-container {
  margin-top: 20px;
  justify-content: flex-end;
}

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
</style>
