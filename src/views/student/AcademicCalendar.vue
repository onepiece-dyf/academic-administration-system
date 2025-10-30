<template>
    <div class="academic-calendar-page">
      <div class="page-header">
        <h2>学术日历</h2>
        <p>查看学期重要日期和学术活动</p>
      </div>
  
      <!-- 学期选择 -->
      <el-card class="semester-card" shadow="never">
        <template #header>
          <div class="card-header">
            <span>学期选择</span>
          </div>
        </template>
        
        <el-form :model="semesterForm" inline>
          <el-form-item label="选择学期">
            <el-select v-model="semesterForm.semester" @change="changeSemester">
              <el-option label="2025年秋季学期" value="2025-2" />
              <el-option label="2025年春季学期" value="2025-1" />
              <el-option label="2024年秋季学期" value="2024-2" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="exportCalendar">
              <el-icon><Download /></el-icon>
              导出日历
            </el-button>
          </el-form-item>
        </el-form>
      </el-card>
  
      <!-- 重要日期统计 -->
      <el-row :gutter="20" class="stats-row">
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon exam-icon">
                <el-icon><Document /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.examCount }}</h3>
                <p>考试安排</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon holiday-icon">
                <el-icon><Calendar /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.holidayCount }}</h3>
                <p>节假日</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon event-icon">
                <el-icon><Star /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.eventCount }}</h3>
                <p>学术活动</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon deadline-icon">
                <el-icon><Clock /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.deadlineCount }}</h3>
                <p>重要截止日期</p>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
  
      <!-- 日历视图 -->
      <el-card class="calendar-card" shadow="never">
        <template #header>
          <div class="card-header">
            <span>{{ currentSemesterName }} 学术日历</span>
            <div class="header-actions">
              <el-button-group>
                <el-button :type="viewMode === 'month' ? 'primary' : ''" @click="viewMode = 'month'">
                  月视图
                </el-button>
                <el-button :type="viewMode === 'week' ? 'primary' : ''" @click="viewMode = 'week'">
                  周视图
                </el-button>
                <el-button :type="viewMode === 'list' ? 'primary' : ''" @click="viewMode = 'list'">
                  列表视图
                </el-button>
              </el-button-group>
            </div>
          </div>
        </template>
        
        <!-- 月视图 -->
        <div v-if="viewMode === 'month'" class="month-view">
          <el-calendar v-model="currentDate">
            <template #date-cell="{ date, data }">
              <div class="calendar-cell">
                <div class="date-number">{{ data.day.split('-').slice(2).join('-') }}</div>
                <div class="events-list">
                  <div
                    v-for="event in getEventsForDate(date)"
                    :key="event.id"
                    :class="['event-item', `event-${event.type}`]"
                    @click="viewEventDetail(event)"
                  >
                    {{ event.title }}
                  </div>
                </div>
              </div>
            </template>
          </el-calendar>
        </div>
        
        <!-- 周视图 -->
        <div v-if="viewMode === 'week'" class="week-view">
          <div class="week-header">
            <el-button @click="previousWeek">
              <el-icon><ArrowLeft /></el-icon>
              上一周
            </el-button>
            <span class="week-title">{{ currentWeekRange }}</span>
            <el-button @click="nextWeek">
              下一周
              <el-icon><ArrowRight /></el-icon>
            </el-button>
          </div>
          
          <div class="week-grid">
            <div
              v-for="day in weekDays"
              :key="day.date"
              class="week-day"
            >
              <div class="day-header">
                <div class="day-name">{{ day.name }}</div>
                <div class="day-date">{{ day.date }}</div>
              </div>
              <div class="day-events">
                <div
                  v-for="event in getEventsForDate(day.date)"
                  :key="event.id"
                  :class="['event-item', `event-${event.type}`]"
                  @click="viewEventDetail(event)"
                >
                  <div class="event-time">{{ event.time }}</div>
                  <div class="event-title">{{ event.title }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 列表视图 -->
        <div v-if="viewMode === 'list'" class="list-view">
          <el-table :data="sortedEvents" stripe>
            <el-table-column prop="date" label="日期" width="120" />
            <el-table-column prop="time" label="时间" width="100" />
            <el-table-column prop="title" label="事件标题" width="200" />
            <el-table-column prop="type" label="类型" width="120">
              <template #default="{ row }">
                <el-tag :type="getEventTypeTag(row.type)">
                  {{ getEventTypeText(row.type) }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="location" label="地点" width="150" />
            <el-table-column prop="description" label="描述" />
            <el-table-column label="操作" width="100">
              <template #default="{ row }">
                <el-button type="primary" size="small" @click="viewEventDetail(row)">
                  详情
                </el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-card>
  
      <!-- 事件详情对话框 -->
      <el-dialog v-model="showEventDialog" title="事件详情" width="600px">
        <div v-if="selectedEvent" class="event-detail">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="事件标题">{{ selectedEvent.title }}</el-descriptions-item>
            <el-descriptions-item label="事件类型">{{ getEventTypeText(selectedEvent.type) }}</el-descriptions-item>
            <el-descriptions-item label="日期">{{ selectedEvent.date }}</el-descriptions-item>
            <el-descriptions-item label="时间">{{ selectedEvent.time }}</el-descriptions-item>
            <el-descriptions-item label="地点">{{ selectedEvent.location }}</el-descriptions-item>
            <el-descriptions-item label="重要程度">{{ getPriorityText(selectedEvent.priority) }}</el-descriptions-item>
          </el-descriptions>
          
          <div class="event-content">
            <h4>事件描述</h4>
            <p>{{ selectedEvent.description }}</p>
            
            <h4 v-if="selectedEvent.notes">注意事项</h4>
            <p v-if="selectedEvent.notes">{{ selectedEvent.notes }}</p>
          </div>
        </div>
      </el-dialog>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { ElMessage } from 'element-plus'
  import { Download, Document, Calendar, Star, Clock, ArrowLeft, ArrowRight } from '@element-plus/icons-vue'
  
  // 响应式数据
  const currentDate = ref(new Date())
  const viewMode = ref('month')
  const showEventDialog = ref(false)
  const selectedEvent = ref(null)
  
  // 学期表单
  const semesterForm = reactive({
    semester: '2025-2'
  })
  
  // 学术事件数据
  const academicEvents = ref([
    // 2025年秋季学期
    {
      id: 1,
      semester: '2025-2',
      date: '2025-09-02',
      time: '全天',
      title: '秋季学期开学',
      type: 'academic',
      priority: 'high',
      location: '全校',
      description: '2025年秋季学期正式开学，学生返校报到',
      notes: '请提前做好开学准备，按时返校'
    },
    {
      id: 2,
      semester: '2025-2',
      date: '2025-09-15',
      time: '09:00-11:00',
      title: '数据结构期中考试',
      type: 'exam',
      priority: 'high',
      location: 'A101',
      description: '数据结构课程期中考试',
      notes: '请携带学生证和身份证，提前15分钟到达考场'
    },
    {
      id: 3,
      semester: '2025-2',
      date: '2025-10-01',
      time: '全天',
      title: '国庆节假期',
      type: 'holiday',
      priority: 'medium',
      location: '全校',
      description: '国庆节法定节假日，全校放假',
      notes: '假期期间注意安全'
    },
    {
      id: 4,
      semester: '2025-2',
      date: '2025-10-20',
      time: '14:00-16:00',
      title: '软件工程课程设计答辩',
      type: 'academic',
      priority: 'high',
      location: 'A102',
      description: '软件工程课程设计项目答辩',
      notes: '请提前准备好项目演示和答辩材料'
    },
    {
      id: 5,
      semester: '2025-2',
      date: '2025-11-15',
      time: '09:00-11:00',
      title: '选课系统开放',
      type: 'deadline',
      priority: 'high',
      location: '在线',
      description: '下学期选课系统开放，学生可进行选课',
      notes: '请及时登录选课系统进行选课'
    },
    {
      id: 6,
      semester: '2025-2',
      date: '2025-12-20',
      time: '09:00-11:00',
      title: '期末考试开始',
      type: 'exam',
      priority: 'high',
      location: '各考场',
      description: '2025年秋季学期期末考试开始',
      notes: '请查看具体考试安排，按时参加考试'
    },
    {
      id: 7,
      semester: '2025-2',
      date: '2026-01-15',
      time: '全天',
      title: '秋季学期结束',
      type: 'academic',
      priority: 'high',
      location: '全校',
      description: '2025年秋季学期正式结束',
      notes: '学期结束，学生可离校'
    },
    {
      id: 8,
      semester: '2025-2',
      date: '2025-12-25',
      time: '全天',
      title: '圣诞节',
      type: 'holiday',
      priority: 'low',
      location: '全校',
      description: '圣诞节，部分活动安排',
      notes: '节日快乐'
    }
  ])
  
  // 当前学期名称
  const currentSemesterName = computed(() => {
    const semesterMap = {
      '2025-2': '2025年秋季学期',
      '2025-1': '2025年春季学期',
      '2024-2': '2024年秋季学期'
    }
    return semesterMap[semesterForm.semester] || '当前学期'
  })
  
  // 统计信息
  const stats = computed(() => {
    const currentEvents = academicEvents.value.filter(event => event.semester === semesterForm.semester)
    
    return {
      examCount: currentEvents.filter(event => event.type === 'exam').length,
      holidayCount: currentEvents.filter(event => event.type === 'holiday').length,
      eventCount: currentEvents.filter(event => event.type === 'academic').length,
      deadlineCount: currentEvents.filter(event => event.type === 'deadline').length
    }
  })
  
  // 排序后的事件列表
  const sortedEvents = computed(() => {
    return academicEvents.value
      .filter(event => event.semester === semesterForm.semester)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
  })
  
  // 周视图相关
  const weekDays = computed(() => {
    const startOfWeek = new Date(currentDate.value)
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay())
    
    const days = []
    const dayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek)
      date.setDate(startOfWeek.getDate() + i)
      
      days.push({
        name: dayNames[i],
        date: date.toISOString().split('T')[0]
      })
    }
    
    return days
  })
  
  const currentWeekRange = computed(() => {
    const start = weekDays.value[0].date
    const end = weekDays.value[6].date
    return `${start} 至 ${end}`
  })
  
  // 获取指定日期的事件
  const getEventsForDate = (date) => {
    if (!date) return []
    
    let dateStr
    if (typeof date === 'string') {
      dateStr = date
    } else if (date instanceof Date) {
      dateStr = date.toISOString().split('T')[0]
    } else if (date && typeof date === 'object' && date.day) {
      // Element Plus calendar 传递的日期对象
      dateStr = date.day
    } else {
      return []
    }
    
    return academicEvents.value.filter(event => 
      event.semester === semesterForm.semester && event.date === dateStr
    )
  }
  
  // 获取事件类型标签
  const getEventTypeTag = (type) => {
    const tagMap = {
      'exam': 'danger',
      'holiday': 'success',
      'academic': 'primary',
      'deadline': 'warning'
    }
    return tagMap[type] || 'info'
  }
  
  // 获取事件类型文本
  const getEventTypeText = (type) => {
    const textMap = {
      'exam': '考试',
      'holiday': '节假日',
      'academic': '学术活动',
      'deadline': '截止日期'
    }
    return textMap[type] || type
  }
  
  // 获取优先级文本
  const getPriorityText = (priority) => {
    const textMap = {
      'high': '高',
      'medium': '中',
      'low': '低'
    }
    return textMap[priority] || priority
  }
  
  // 切换学期
  const changeSemester = () => {
    ElMessage.success(`已切换到${currentSemesterName.value}`)
  }
  
  // 导出日历
  const exportCalendar = () => {
    ElMessage.success('日历导出功能开发中...')
  }
  
  // 上一周
  const previousWeek = () => {
    const newDate = new Date(currentDate.value)
    newDate.setDate(newDate.getDate() - 7)
    currentDate.value = newDate
  }
  
  // 下一周
  const nextWeek = () => {
    const newDate = new Date(currentDate.value)
    newDate.setDate(newDate.getDate() + 7)
    currentDate.value = newDate
  }
  
  // 查看事件详情
  const viewEventDetail = (event) => {
    selectedEvent.value = event
    showEventDialog.value = true
  }
  
  onMounted(() => {
    console.log('学术日历页面加载完成')
  })
  </script>
  
  <style scoped>
  .academic-calendar-page {
    padding: 20px;
  }
  
  .page-header {
    margin-bottom: 20px;
  }
  
  .page-header h2 {
    margin: 0;
    color: #303133;
    font-size: 24px;
    font-weight: 600;
  }
  
  .page-header p {
    margin: 8px 0 0 0;
    color: #606266;
    font-size: 14px;
  }
  
  .semester-card,
  .calendar-card {
    margin-bottom: 20px;
    border-radius: 8px;
  }
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: 600;
    color: #303133;
  }
  
  .stats-row {
    margin-bottom: 20px;
  }
  
  .stat-card {
    border-radius: 8px;
    transition: all 0.3s ease;
  }
  
  .stat-card:hover {
    transform: translateY(-2px);
  }
  
  .stat-content {
    display: flex;
    align-items: center;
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
  
  .exam-icon {
    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
  }
  
  .holiday-icon {
    background: linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%);
  }
  
  .event-icon {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }
  
  .deadline-icon {
    background: linear-gradient(135deg, #feca57 0%, #ff9ff3 100%);
  }
  
  .stat-info h3 {
    margin: 0;
    font-size: 24px;
    font-weight: 600;
    color: #303133;
  }
  
  .stat-info p {
    margin: 4px 0 0 0;
    color: #606266;
    font-size: 14px;
  }
  
  /* 月视图样式 */
  .calendar-cell {
    height: 100px;
    padding: 5px;
    position: relative;
  }
  
  .date-number {
    font-weight: 600;
    margin-bottom: 5px;
  }
  
  .events-list {
    max-height: 70px;
    overflow-y: auto;
  }
  
  .event-item {
    font-size: 12px;
    padding: 2px 4px;
    margin: 1px 0;
    border-radius: 3px;
    cursor: pointer;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .event-exam {
    background: #fef0f0;
    color: #f56c6c;
    border-left: 3px solid #f56c6c;
  }
  
  .event-holiday {
    background: #f0f9ff;
    color: #409eff;
    border-left: 3px solid #409eff;
  }
  
  .event-academic {
    background: #f4f4f5;
    color: #606266;
    border-left: 3px solid #909399;
  }
  
  .event-deadline {
    background: #fdf6ec;
    color: #e6a23c;
    border-left: 3px solid #e6a23c;
  }
  
  /* 周视图样式 */
  .week-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    padding: 10px 0;
  }
  
  .week-title {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
  }
  
  .week-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 1px;
    background: #e4e7ed;
    border-radius: 6px;
    overflow: hidden;
  }
  
  .week-day {
    background: white;
    min-height: 200px;
  }
  
  .day-header {
    background: #f5f7fa;
    padding: 10px;
    text-align: center;
    border-bottom: 1px solid #e4e7ed;
  }
  
  .day-name {
    font-weight: 600;
    color: #303133;
  }
  
  .day-date {
    font-size: 12px;
    color: #606266;
    margin-top: 2px;
  }
  
  .day-events {
    padding: 10px;
    height: calc(100% - 60px);
    overflow-y: auto;
  }
  
  .event-time {
    font-size: 11px;
    color: #909399;
    margin-bottom: 2px;
  }
  
  .event-title {
    font-size: 12px;
    font-weight: 500;
  }
  
  /* 列表视图样式 */
  .list-view {
    margin-top: 20px;
  }
  
  /* 事件详情样式 */
  .event-detail {
    padding: 20px 0;
  }
  
  .event-content {
    margin-top: 20px;
  }
  
  .event-content h4 {
    margin: 20px 0 10px 0;
    color: #303133;
    font-size: 16px;
  }
  
  .event-content p {
    margin: 0 0 15px 0;
    color: #606266;
    line-height: 1.6;
  }
  </style>
  