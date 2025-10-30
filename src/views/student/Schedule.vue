<template>
  <div class="schedule-page">
    <div class="page-header">
      <h2>我的课表</h2>
      <div class="header-actions">
        <el-select v-model="currentWeek" placeholder="选择周次" style="width: 120px; margin-right: 10px;">
          <el-option label="第1周" :value="1" />
          <el-option label="第2周" :value="2" />
          <el-option label="第3周" :value="3" />
          <el-option label="第4周" :value="4" />
          <el-option label="第5周" :value="5" />
          <el-option label="第6周" :value="6" />
          <el-option label="第7周" :value="7" />
          <el-option label="第8周" :value="8" />
          <el-option label="第9周" :value="9" />
          <el-option label="第10周" :value="10" />
          <el-option label="第11周" :value="11" />
          <el-option label="第12周" :value="12" />
          <el-option label="第13周" :value="13" />
          <el-option label="第14周" :value="14" />
          <el-option label="第15周" :value="15" />
          <el-option label="第16周" :value="16" />
        </el-select>
        <el-button type="primary" @click="exportSchedule">
          <el-icon><Download /></el-icon>
          导出课表
        </el-button>
        <el-button type="warning" @click="forceReinitializeDatabase">
          <el-icon><Refresh /></el-icon>
          重新初始化数据
        </el-button>
      </div>
    </div>

    <div class="schedule-container">
      <div class="schedule-table" v-loading="loading">
        <!-- 表头 -->
        <div class="schedule-header">
          <div class="time-column">时间</div>
          <div class="day-column">周一</div>
          <div class="day-column">周二</div>
          <div class="day-column">周三</div>
          <div class="day-column">周四</div>
          <div class="day-column">周五</div>
          <div class="day-column">周六</div>
          <div class="day-column">周日</div>
        </div>

        <!-- 时间表 -->
        <div class="schedule-body">
          <div v-for="(timeSlot, index) in timeSlots" :key="index" class="schedule-row">
            <div class="time-slot">{{ timeSlot }}</div>
            <div v-for="day in 7" :key="day" class="course-cell">
              <div 
                v-for="course in scheduleData.filter(c => getCourseDisplayForTimeSlot(c, index, day))" 
                :key="`${course.id}-${index}`"
                class="course-block"
                :class="getCourseClass(course)"
                :data-periods="course.periods || 1"
                :style="getCourseBlockStyle(course, index)"
                @click="showCourseDetail(course)"
              >
                <div class="course-name">{{ course.course_name || course.name }}</div>
                <div class="course-teacher">{{ course.teacher || '教师' }}</div>
                <div class="course-location">{{ course.classroom || course.location || '教室' }}</div>
                <div class="course-credits">{{ course.credits || 0 }}学分</div>
                <div class="course-periods">{{ course.periods || 1 }}节</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 课程详情弹窗 -->
      <el-dialog v-model="showCourseDetailDialog" title="课程详情" width="500px">
        <div v-if="selectedCourse" class="course-detail">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="课程名称">{{ selectedCourse.course_name || selectedCourse.name }}</el-descriptions-item>
            <el-descriptions-item label="课程代码">{{ selectedCourse.course_code || 'N/A' }}</el-descriptions-item>
            <el-descriptions-item label="任课教师">{{ selectedCourse.teacher || '教师' }}</el-descriptions-item>
            <el-descriptions-item label="学分">{{ selectedCourse.credits || 0 }}</el-descriptions-item>
            <el-descriptions-item label="上课时间">{{ selectedCourse.startTime || '08:00' }}-{{ selectedCourse.endTime || '09:40' }}</el-descriptions-item>
            <el-descriptions-item label="上课地点">{{ selectedCourse.classroom || selectedCourse.location || '教室' }}</el-descriptions-item>
            <el-descriptions-item label="课程类型">{{ selectedCourse.type }}</el-descriptions-item>
            <el-descriptions-item label="学期">{{ selectedCourse.semester }}</el-descriptions-item>
          </el-descriptions>
          <div class="course-description">
            <h4>课程描述</h4>
            <p>{{ selectedCourse.description || '暂无课程描述' }}</p>
          </div>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Download, Refresh } from '@element-plus/icons-vue'
import realDatabaseService from '@/api/realDatabase'

const loading = ref(false)
const currentWeek = ref(1)
const scheduleData = ref([])
const showCourseDetailDialog = ref(false)
const selectedCourse = ref(null)

// 时间表配置
const timeSlots = [
  '08:00-08:40',   // 第1节
  '08:50-09:30',   // 第2节
  '09:40-10:20',   // 第3节
  '10:30-11:10',   // 第4节
  '11:20-12:00',   // 第5节
  '14:00-14:40',   // 第6节
  '14:50-15:30',   // 第7节
  '15:40-16:20',   // 第8节
  '16:30-17:10',   // 第9节
  '17:20-18:00',   // 第10节
  '19:00-19:40',   // 第11节
  '19:50-20:30'    // 第12节
]

// 强制重新初始化数据库
const forceReinitializeDatabase = async () => {
  try {
    loading.value = true
    ElMessage.info('正在重新初始化数据...')
    
    // 清除本地存储
    localStorage.removeItem('academic_database')
    console.log('已清除本地存储数据')
    
    // 等待一下让数据库重新初始化
    await new Promise(resolve => setTimeout(resolve, 500))
    
    // 重新加载数据
    await loadScheduleData()
    
    ElMessage.success('数据重新初始化完成！')
  } catch (error) {
    console.error('重新初始化失败:', error)
    ElMessage.error('重新初始化失败')
  } finally {
    loading.value = false
  }
}

// 加载课表数据
const loadScheduleData = async () => {
  try {
    loading.value = true
    const courses = await realDatabaseService.getStudentCourses(1)
    scheduleData.value = courses
    console.log('加载课表数据:', courses)
  } catch (error) {
    console.error('加载课表数据失败:', error)
    ElMessage.error('加载课表数据失败')
  } finally {
    loading.value = false
  }
}

// 获取指定时间段和星期的课程
const getCoursesForTimeSlot = (timeIndex, day) => {
  const timeSlot = timeSlots[timeIndex]
  const startTime = timeSlot.split('-')[0]
  
  console.log(`查找课程 - 时间段: ${timeSlot}, 星期: ${day}, 开始时间: ${startTime}`)
  
  const filteredCourses = scheduleData.value.filter(course => {
    // 检查星期几
    const courseWeekDay = getCourseWeekDay(course)
    const dayMatch = courseWeekDay === day
    
    // 检查时间是否匹配（课程开始时间必须匹配）
    const courseStartTime = getCourseStartTime(course)
    const timeMatch = courseStartTime === startTime
    
    console.log(`课程 ${course.name}: 星期${courseWeekDay}(${dayMatch}), 时间${courseStartTime}(${timeMatch}), 节次${course.periods || 1}`)
    
    return dayMatch && timeMatch
  })
  
  console.log(`时间段 ${timeSlot} 星期${day} 找到 ${filteredCourses.length} 门课程`)
  return filteredCourses
}

// 检查课程是否应该在这个时间段显示（用于跨行显示）
const shouldShowCourseInTimeSlot = (course, timeIndex, day) => {
  const courseWeekDay = getCourseWeekDay(course)
  const courseStartTime = getCourseStartTime(course)
  const coursePeriods = course.periods || 1
  
  // 检查星期几是否匹配
  if (courseWeekDay !== day) return false
  
  // 检查是否是课程的开始时间
  const timeSlot = timeSlots[timeIndex]
  const startTime = timeSlot.split('-')[0]
  if (courseStartTime !== startTime) return false
  
  // 检查这个时间段是否在课程的持续时间内
  const courseStartIndex = timeSlots.findIndex(slot => slot.split('-')[0] === courseStartTime)
  if (courseStartIndex === -1) return false
  
  // 如果当前时间段在课程持续时间内，则显示
  return timeIndex >= courseStartIndex && timeIndex < courseStartIndex + coursePeriods
}

// 获取课程在指定时间段应该显示的内容
const getCourseDisplayForTimeSlot = (course, timeIndex, day) => {
  const courseWeekDay = getCourseWeekDay(course)
  const courseStartTime = getCourseStartTime(course)
  const coursePeriods = course.periods || 1
  
  // 检查星期几是否匹配
  if (courseWeekDay !== day) return null
  
  // 检查是否是课程的开始时间
  const timeSlot = timeSlots[timeIndex]
  const startTime = timeSlot.split('-')[0]
  if (courseStartTime !== startTime) return null
  
  // 检查这个时间段是否在课程的持续时间内
  const courseStartIndex = timeSlots.findIndex(slot => slot.split('-')[0] === courseStartTime)
  if (courseStartIndex === -1) return null
  
  // 如果当前时间段在课程持续时间内，则显示
  if (timeIndex >= courseStartIndex && timeIndex < courseStartIndex + coursePeriods) {
    return course
  }
  
  return null
}

// 获取课程的星期几
const getCourseWeekDay = (course) => {
  // 优先使用day字段
  if (course.day) {
    return course.day
  }
  
  // 如果没有day字段，尝试从schedule字段解析
  const schedule = course.schedule || ''
  if (schedule.includes('周一')) return 1
  if (schedule.includes('周二')) return 2
  if (schedule.includes('周三')) return 3
  if (schedule.includes('周四')) return 4
  if (schedule.includes('周五')) return 5
  if (schedule.includes('周六')) return 6
  if (schedule.includes('周日')) return 7
  return 1 // 默认周一
}

// 获取课程开始时间
const getCourseStartTime = (course) => {
  // 优先使用startTime字段
  if (course.startTime) {
    return course.startTime
  }
  
  // 如果没有startTime字段，尝试从schedule字段解析
  const schedule = course.schedule || ''
  const timeMatch = schedule.match(/(\d{2}:\d{2})/)
  return timeMatch ? timeMatch[1] : '08:00'
}

// 获取课程块样式
const getCourseBlockStyle = (course, timeIndex) => {
  const periods = course.periods || 1
  const cellHeight = 60 // 每个时间段单元格的高度（像素）
  const cellGap = 1 // 单元格之间的间隙
  const borderWidth = 1 // 边框宽度
  const padding = 4 // 课程块内边距
  
  // 计算总高度：单元格高度 * 节次数 + 间隙 * (节次数-1) - 边框 - 内边距
  const totalHeight = (cellHeight * periods) + (cellGap * (periods - 1)) - (borderWidth * 2) - (padding * 2)
  
  // 检查是否是课程的开始时间段
  const courseStartTime = getCourseStartTime(course)
  const timeSlot = timeSlots[timeIndex]
  const startTime = timeSlot.split('-')[0]
  const isStartTime = courseStartTime === startTime
  
  return {
    height: isStartTime ? `${totalHeight}px` : '0px', // 只在开始时间段显示高度
    position: 'absolute',
    zIndex: 1,
    display: isStartTime ? 'flex' : 'none', // 只在开始时间段显示
    top: '2px',
    left: '2px',
    right: '2px'
  }
}

// 获取课程样式类
const getCourseClass = (course) => {
  const classes = ['course-block']
  
  // 根据课程类型添加样式
  const courseName = course.course_name || course.name || ''
  if (courseName.includes('基础') || courseName.includes('原理')) {
    classes.push('required-course')
  } else {
    classes.push('elective-course')
  }
  
  // 根据教师添加不同颜色
  const teacherColors = {
    '张教授': 'teacher-1',
    '李老师': 'teacher-2', 
    '王老师': 'teacher-3',
    '刘老师': 'teacher-4',
    '陈老师': 'teacher-5',
    '赵老师': 'teacher-6',
    '孙老师': 'teacher-7',
    '周老师': 'teacher-8',
    '吴老师': 'teacher-9'
  }
  
  const teacherClass = teacherColors[course.teacher] || 'teacher-default'
  classes.push(teacherClass)
  
  return classes.join(' ')
}

// 显示课程详情
const showCourseDetail = (course) => {
  selectedCourse.value = course
  showCourseDetailDialog.value = true
}

// 导出课表
const exportSchedule = () => {
  ElMessage.success('课表导出功能待实现')
}

onMounted(() => {
  loadScheduleData()
})
</script>

<style scoped>
.schedule-page {
  padding: 20px;
  background-color: #f5f5f5;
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

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.schedule-container {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.schedule-table {
  width: 100%;
}

.schedule-header {
  display: grid;
  grid-template-columns: 100px repeat(7, 1fr);
  gap: 1px;
  margin-bottom: 1px;
}

.time-column, .day-column {
  background-color: #409EFF;
  color: white;
  padding: 12px 8px;
  text-align: center;
  font-weight: bold;
  font-size: 14px;
}

.time-column {
  background-color: #67C23A;
}

.schedule-body {
  display: grid;
  grid-template-columns: 100px repeat(7, 1fr);
  gap: 1px;
}

.schedule-row {
  display: contents;
}

.time-slot {
  background-color: #f0f9ff;
  padding: 8px;
  text-align: center;
  font-size: 12px;
  color: #606266;
  border: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 60px; /* 固定高度 */
}

.course-cell {
  height: 60px; /* 固定高度，与time-slot一致 */
  border: 1px solid #e4e7ed;
  background-color: #fafafa;
  position: relative;
}

.course-block {
  position: absolute;
  top: 2px;
  left: 2px;
  right: 2px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px;
  padding: 4px;
  cursor: pointer;
  transition: all 0.3s ease;
  color: white;
  font-size: 10px;
  line-height: 1.2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  box-sizing: border-box; /* 确保padding包含在高度内 */
}

.course-block:hover {
  transform: scale(1.02);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.course-name {
  font-weight: bold;
  margin-bottom: 2px;
  font-size: 11px;
}

.course-teacher {
  font-size: 9px;
  opacity: 0.9;
  margin-bottom: 1px;
}

.course-location {
  font-size: 9px;
  opacity: 0.8;
  margin-bottom: 1px;
}

.course-periods {
  font-size: 9px;
  opacity: 0.8;
  font-weight: bold;
}

.course-credits {
  font-size: 8px;
  opacity: 0.9;
  line-height: 1.2;
}

/* 课程类型样式 */
.required-course {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.elective-course {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

/* 教师颜色样式 */
.teacher-1 { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
.teacher-2 { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); }
.teacher-3 { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); }
.teacher-4 { background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); }
.teacher-5 { background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); }
.teacher-6 { background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%); }
.teacher-7 { background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%); }
.teacher-8 { background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%); }
.teacher-9 { background: linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%); }
.teacher-default { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }

.course-detail {
  padding: 10px 0;
}
</style>