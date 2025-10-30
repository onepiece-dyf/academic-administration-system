<template>
  <div class="teacher-schedule-page">
    <div class="page-header">
      <h2>课程安排</h2>
      <div class="header-actions">
        <el-button type="primary" @click="refreshData">
          <el-icon><Refresh /></el-icon>
          刷新数据
        </el-button>
      </div>
    </div>

    <!-- 课程统计 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon total">
              <el-icon><Calendar /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalClasses }}</h3>
              <p>本周课程</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon today">
              <el-icon><Clock /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ todayClasses }}</h3>
              <p>今日课程</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon hours">
              <el-icon><Timer /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalHours }}</h3>
              <p>本周课时</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon students">
              <el-icon><UserFilled /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalStudents }}</h3>
              <p>授课学生</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 筛选条件 -->
    <el-card class="filter-card">
      <el-form :model="filterForm" inline>
        <el-form-item label="课程">
          <el-select v-model="filterForm.courseId" placeholder="请选择课程" clearable>
            <el-option 
              v-for="course in courses" 
              :key="course.id" 
              :label="course.course_name" 
              :value="course.id" 
            />
          </el-select>
        </el-form-item>
        <el-form-item label="星期">
          <el-select v-model="filterForm.weekday" placeholder="请选择星期" clearable>
            <el-option label="星期一" value="1" />
            <el-option label="星期二" value="2" />
            <el-option label="星期三" value="3" />
            <el-option label="星期四" value="4" />
            <el-option label="星期五" value="5" />
            <el-option label="星期六" value="6" />
            <el-option label="星期日" value="0" />
          </el-select>
        </el-form-item>
        <el-form-item label="时间">
          <el-time-picker
            v-model="filterForm.time"
            placeholder="选择时间"
            format="HH:mm"
            value-format="HH:mm"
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

    <!-- 课程表 -->
    <el-card>
      <template #header>
        <div class="card-header">
          <span>课程表</span>
          <div class="header-right">
            <el-button-group>
              <el-button 
                :type="viewMode === 'week' ? 'primary' : ''" 
                @click="viewMode = 'week'"
              >
                周视图
              </el-button>
              <el-button 
                :type="viewMode === 'day' ? 'primary' : ''" 
                @click="viewMode = 'day'"
              >
                日视图
              </el-button>
            </el-button-group>
            <el-button type="text" @click="refreshData">
              <el-icon><Refresh /></el-icon>
              刷新
            </el-button>
          </div>
        </div>
      </template>

      <!-- 周视图 -->
      <div v-if="viewMode === 'week'" class="schedule-week-view">
        <div class="schedule-header">
          <div class="time-column">时间</div>
          <div 
            v-for="day in weekDays" 
            :key="day.value" 
            class="day-column"
            :class="{ 'today': day.value === todayWeekday }"
          >
            {{ day.label }}
          </div>
        </div>
        
        <div class="schedule-body">
          <div 
            v-for="timeSlot in timeSlots" 
            :key="timeSlot.start" 
            class="schedule-row"
          >
            <div class="time-slot">{{ timeSlot.start }}-{{ timeSlot.end }}</div>
            <div 
              v-for="day in weekDays" 
              :key="day.value" 
              class="schedule-cell"
              :class="{ 'today': day.value === todayWeekday }"
            >
              <div 
                v-for="course in getCoursesForTimeSlot(day.value, timeSlot.start)" 
                :key="course.id"
                class="course-block"
                :style="getCourseBlockStyle(course)"
                @click="viewCourseDetail(course)"
              >
                <div class="course-name">{{ course.course_name }}</div>
                <div class="course-info">{{ course.classroom }}</div>
                <div class="course-students">{{ course.student_count }}人</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 日视图 -->
      <div v-if="viewMode === 'day'" class="schedule-day-view">
        <div class="day-header">
          <el-date-picker
            v-model="selectedDate"
            type="date"
            placeholder="选择日期"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            @change="loadDaySchedule"
          />
        </div>
        
        <div class="day-schedule">
          <div 
            v-for="timeSlot in timeSlots" 
            :key="timeSlot.start" 
            class="day-slot"
          >
            <div class="slot-time">{{ timeSlot.start }}-{{ timeSlot.end }}</div>
            <div class="slot-content">
              <div 
                v-for="course in getDayCourses(timeSlot.start)" 
                :key="course.id"
                class="day-course"
                @click="viewCourseDetail(course)"
              >
                <div class="course-name">{{ course.course_name }}</div>
                <div class="course-details">
                  <span>{{ course.classroom }}</span>
                  <span>{{ course.student_count }}人</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </el-card>

    <!-- 课程详情对话框 -->
    <el-dialog
      v-model="showDetailDialog"
      title="课程详情"
      width="600px"
    >
      <div v-if="selectedCourse" class="course-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="课程名称">{{ selectedCourse.course_name }}</el-descriptions-item>
          <el-descriptions-item label="课程代码">{{ selectedCourse.course_code }}</el-descriptions-item>
          <el-descriptions-item label="上课时间">{{ selectedCourse.day }} {{ selectedCourse.startTime }}-{{ selectedCourse.endTime }}</el-descriptions-item>
          <el-descriptions-item label="教室">{{ selectedCourse.classroom }}</el-descriptions-item>
          <el-descriptions-item label="学生人数">{{ selectedCourse.student_count }}</el-descriptions-item>
          <el-descriptions-item label="学分">{{ selectedCourse.credits }}</el-descriptions-item>
          <el-descriptions-item label="授课方式">{{ selectedCourse.delivery_mode }}</el-descriptions-item>
          <el-descriptions-item label="学期">{{ selectedCourse.semester }}</el-descriptions-item>
        </el-descriptions>
        
        <div class="course-students">
          <h4>学生名单</h4>
          <el-tag 
            v-for="student in selectedCourse.students" 
            :key="student.id"
            style="margin-right: 8px; margin-bottom: 8px"
          >
            {{ student.name }}
          </el-tag>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import realDatabaseService from '@/api/realDatabase'

const authStore = useAuthStore()
const loading = ref(false)
const showDetailDialog = ref(false)
const selectedCourse = ref(null)
const viewMode = ref('week')
const selectedDate = ref(new Date().toISOString().split('T')[0])

const filterForm = reactive({
  courseId: '',
  weekday: '',
  time: ''
})

// 数据
const courses = ref([])
const schedule = ref([])

// 时间配置
const timeSlots = [
  { start: '08:00', end: '08:40' },
  { start: '08:50', end: '09:30' },
  { start: '09:40', end: '10:20' },
  { start: '10:30', end: '11:10' },
  { start: '11:20', end: '12:00' },
  { start: '14:00', end: '14:40' },
  { start: '14:50', end: '15:30' },
  { start: '15:40', end: '16:20' },
  { start: '16:30', end: '17:10' },
  { start: '19:00', end: '19:40' },
  { start: '19:50', end: '20:30' }
]

const weekDays = [
  { label: '星期一', value: 1 },
  { label: '星期二', value: 2 },
  { label: '星期三', value: 3 },
  { label: '星期四', value: 4 },
  { label: '星期五', value: 5 },
  { label: '星期六', value: 6 },
  { label: '星期日', value: 7 }
]

// 计算属性
const todayWeekday = computed(() => {
  const today = new Date().getDay()
  return today === 0 ? 7 : today // 将周日从0转换为7
})

const totalClasses = computed(() => {
  return schedule.value.length
})

const todayClasses = computed(() => {
  // getDay()返回0-6，0是周日，我们需要转换为1-7的格式（1是周一）
  const today = new Date().getDay()
  const todayDay = today === 0 ? 7 : today // 将周日从0转换为7
  return schedule.value.filter(course => course.day === todayDay).length
})

const totalHours = computed(() => {
  return schedule.value.reduce((sum, course) => {
    if (!course.startTime || !course.endTime) return sum
    try {
      const start = course.startTime.split(':')
      const end = course.endTime.split(':')
      const startMinutes = parseInt(start[0]) * 60 + parseInt(start[1])
      const endMinutes = parseInt(end[0]) * 60 + parseInt(end[1])
      return sum + (endMinutes - startMinutes) / 60
    } catch (error) {
      return sum
    }
  }, 0).toFixed(1)
})

const totalStudents = computed(() => {
  return schedule.value.reduce((sum, course) => sum + (course.student_count || 0), 0)
})

// 工具函数
const getCoursesForTimeSlot = (weekday, time) => {
  // weekday可能是字符串，需要转换为数字进行比较
  const weekdayNum = parseInt(weekday)
  
  return schedule.value.filter(course => {
    // 检查日期是否匹配
    if (course.day !== weekdayNum) return false
    
    // 检查时间是否匹配 - 只显示在课程开始的时间段
    if (!course.startTime) return false
    
    // 将时间转换为分钟数进行比较，允许5分钟的误差
    const [startHour, startMin] = course.startTime.split(':').map(Number)
    const [slotStartHour, slotStartMin] = time.split(':').map(Number)
    
    const courseStartMinutes = startHour * 60 + startMin
    const slotStartMinutes = slotStartHour * 60 + slotStartMin
    
    // 只在课程开始时间匹配的时间段显示（允许5分钟误差）
    return Math.abs(courseStartMinutes - slotStartMinutes) <= 5
  })
}

const getDayCourses = (time) => {
  const weekday = new Date(selectedDate.value).getDay().toString()
  return schedule.value.filter(course => 
    course.day === weekday && course.startTime === time
  )
}

// 计算课程跨越的时间段数量
const getTimeSlotCount = (startTime, endTime) => {
  if (!startTime || !endTime) return 1
  
  try {
    const [startHour, startMin] = startTime.split(':').map(Number)
    const [endHour, endMin] = endTime.split(':').map(Number)
    const startMinutes = startHour * 60 + startMin
    const endMinutes = endHour * 60 + endMin
    
    // 计算跨越的时间段数量
    let count = 0
    for (const slot of timeSlots) {
      const [slotStartHour, slotStartMin] = slot.start.split(':').map(Number)
      const [slotEndHour, slotEndMin] = slot.end.split(':').map(Number)
      const slotStartMinutes = slotStartHour * 60 + slotStartMin
      const slotEndMinutes = slotEndHour * 60 + slotEndMin
      
      // 如果课程时间与时间段有重叠
      if (startMinutes < slotEndMinutes && endMinutes > slotStartMinutes) {
        count++
      }
    }
    
    return Math.max(count, 1) // 至少跨越1个时间段
  } catch (error) {
    return 1
  }
}

const getCourseBlockStyle = (course) => {
  if (!course.startTime || !course.endTime) {
    return {
      height: '40px',
      backgroundColor: getCourseColor(course.course_type),
      position: 'absolute',
      top: '0',
      left: '2px',
      right: '2px',
      width: 'calc(100% - 4px)',
      zIndex: 10
    }
  }
  
  try {
    // 计算跨越的时间段数量
    const slotCount = getTimeSlotCount(course.startTime, course.endTime)
    // 每个时间段单元格高度为40px，每个时间段行有1px的border-bottom
    // 跨越n个时间段的课程块高度 = n个单元格高度 + (n-1)个边框高度
    // 即：n × 40px + (n-1) × 1px = n × 41px - 1px
    const height = slotCount * 41 - 1
    
    return {
      height: `${height}px`,
      backgroundColor: getCourseColor(course.course_type),
      position: 'absolute',
      top: '0',
      left: '2px',
      right: '2px',
      width: 'calc(100% - 4px)',
      zIndex: 10
    }
  } catch (error) {
    return {
      height: '40px',
      backgroundColor: getCourseColor(course.course_type),
      position: 'absolute',
      top: '0',
      left: '2px',
      right: '2px',
      width: 'calc(100% - 4px)',
      zIndex: 10
    }
  }
}

const getCourseColor = (type) => {
  const colors = {
    'required': '#ff6b6b',
    'elective': '#4ecdc4',
    'practical': '#45b7d1'
  }
  return colors[type] || '#95a5a6'
}

// 事件处理
const handleSearch = () => {
  // 搜索逻辑
}

const handleReset = () => {
  filterForm.courseId = ''
  filterForm.weekday = ''
  filterForm.time = ''
}

const refreshData = () => {
  // 清空localStorage强制重新初始化数据
  localStorage.removeItem('academic_database')
  ElMessage.info('已清空缓存，正在重新加载数据...')
  loading.value = true
  setTimeout(() => {
    loadSchedule()
    ElMessage.success('数据已刷新')
  }, 500)
}

const viewCourseDetail = (course) => {
  selectedCourse.value = course
  showDetailDialog.value = true
}

const loadDaySchedule = () => {
  // 加载指定日期的课程安排
}

// 加载课程安排数据
const loadSchedule = async () => {
  try {
    loading.value = true
    
    // 确保数据库连接
    await realDatabaseService.connect()
    
    // 检查localStorage中是否有旧数据，如果有则强制重新初始化
    const storedData = localStorage.getItem('academic_database')
    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData)
        // 检查是否有课程数据，且课程的teacher_id是否正确
        if (parsedData.courses && parsedData.courses.length > 0) {
          const teacherCourses = parsedData.courses.filter(c => c.teacher_id === 1)
          if (teacherCourses.length < 6) {
            // 如果T001教师的课程少于6门，说明数据不完整，清空localStorage强制重新加载
            console.log('检测到T001教师课程数据不完整，强制重新初始化')
            localStorage.removeItem('academic_database')
            // 重新连接数据库以加载新数据
            await realDatabaseService.connect()
          }
        }
      } catch (e) {
        console.error('检查数据失败:', e)
      }
    }
    
    // 获取教师ID
    const teacherId = authStore.user?.id || 1
    console.log('当前教师ID:', teacherId)
    
    // 从数据库获取教师教授的课程
    const allCourses = await realDatabaseService.getAllCourses()
    const teacherCourses = allCourses.filter(course => course.teacher_id === teacherId)
    console.log('教师课程:', teacherCourses)
    
    if (teacherCourses.length === 0) {
      ElMessage.warning('未找到该教师的课程，请检查数据库配置')
    }
    
    // 为每个课程添加学生信息
    const studentCourses = await realDatabaseService.getAllStudentCourses()
    
    // 获取课程时间映射
    const courseTimeMap = {
      // T001教师的课程（teacher_id: 1）
      1: { day: 1, startTime: '08:00', endTime: '11:10', classroom: 'A101', periods: 4 }, // 数据结构 - 周一
      43: { day: 2, startTime: '08:00', endTime: '09:30', classroom: 'A201', periods: 2 }, // 算法导论 - 周二
      44: { day: 3, startTime: '08:00', endTime: '11:10', classroom: 'A202', periods: 4 }, // 程序设计基础 - 周三
      45: { day: 4, startTime: '14:00', endTime: '16:20', classroom: 'A203', periods: 3 }, // 高级数据结构 - 周四
      46: { day: 5, startTime: '14:00', endTime: '15:30', classroom: 'A204', periods: 2 }, // 算法竞赛 - 周五
      47: { day: 1, startTime: '14:00', endTime: '17:10', classroom: 'A205', periods: 4 }, // 数据结构实验 - 周一
      
      // 其他教师的课程
      2: { day: 2, startTime: '08:00', endTime: '11:10', classroom: 'A102', periods: 4 },
      3: { day: 3, startTime: '08:00', endTime: '11:10', classroom: 'A103', periods: 4 },
      4: { day: 4, startTime: '08:00', endTime: '11:10', classroom: 'A104', periods: 4 },
      5: { day: 5, startTime: '08:00', endTime: '11:10', classroom: 'A105', periods: 4 },
      6: { day: 1, startTime: '14:00', endTime: '15:30', classroom: 'A106', periods: 2 },
      7: { day: 2, startTime: '14:00', endTime: '17:10', classroom: 'A107', periods: 4 },
      8: { day: 1, startTime: '16:00', endTime: '17:30', classroom: 'A108', periods: 2 },
      9: { day: 2, startTime: '19:00', endTime: '20:30', classroom: 'A109', periods: 2 },
      10: { day: 3, startTime: '14:00', endTime: '15:30', classroom: 'A110', periods: 2 }
    }
    
    const scheduleWithStudents = teacherCourses.map(course => {
      // 获取该课程的学生列表
      const courseStudents = studentCourses.filter(sc => sc.course_id === course.id)
      
      // 获取课程时间信息
      const timeInfo = courseTimeMap[course.id] || {}
      
      return {
        ...course,
        student_count: courseStudents.length,
        semester: course.semester || '2025-2',
        students: courseStudents.map(sc => ({
          id: sc.student_id,
          name: sc.student_name || '未知学生'
        })),
        day: timeInfo.day || course.day || null,
        startTime: timeInfo.startTime || course.startTime || null,
        endTime: timeInfo.endTime || course.endTime || null,
        classroom: timeInfo.classroom || course.classroom || '待定',
        periods: timeInfo.periods || course.periods || 2
      }
    })
    
    schedule.value = scheduleWithStudents
    courses.value = scheduleWithStudents
    
    console.log('加载的课程安排:', scheduleWithStudents)
    
    if (scheduleWithStudents.length === 0) {
      ElMessage.warning('暂无课程安排数据')
    } else {
      ElMessage.success(`成功加载 ${scheduleWithStudents.length} 门课程`)
    }
  } catch (error) {
    ElMessage.error('加载课程安排失败: ' + error.message)
    console.error('加载课程安排失败:', error)
  } finally {
    loading.value = false
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadSchedule()
})
</script>

<style scoped>
.teacher-schedule-page {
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

.stat-icon.today {
  background: linear-gradient(135deg, #66bb6a, #4caf50);
}

.stat-icon.hours {
  background: linear-gradient(135deg, #ffa726, #ff9800);
}

.stat-icon.students {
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

.filter-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* 周视图样式 */
.schedule-week-view {
  border: 1px solid #e4e7ed;
  border-radius: 4px;
  overflow: auto;
  max-height: calc(100vh - 350px);
}

.schedule-header {
  display: flex;
  background: #f5f7fa;
  border-bottom: 1px solid #e4e7ed;
}

.time-column {
  width: 80px;
  padding: 4px 2px;
  text-align: center;
  font-weight: bold;
  font-size: 11px;
  border-right: 1px solid #e4e7ed;
  line-height: 1.2;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.day-column {
  flex: 1;
  padding: 4px 2px;
  text-align: center;
  font-weight: bold;
  font-size: 11px;
  border-right: 1px solid #e4e7ed;
  line-height: 1.2;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.day-column.today {
  background: #e6f7ff;
  color: #1890ff;
}

.schedule-body {
  display: flex;
  flex-direction: column;
  overflow: visible;
}

.schedule-row {
  display: flex;
  border-bottom: 1px solid #e4e7ed;
  min-height: 40px;
  position: relative;
  overflow: visible;
}

.time-slot {
  width: 80px;
  padding: 4px 2px;
  text-align: center;
  font-size: 10px;
  border-right: 1px solid #e4e7ed;
  background: #fafafa;
  line-height: 1.2;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.schedule-cell {
  flex: 1;
  min-height: 40px;
  height: 40px;
  padding: 1px;
  border-right: 1px solid #e4e7ed;
  position: relative;
  overflow: visible;
}

.schedule-cell.today {
  background: #f0f9ff;
}

.course-block {
  background: #fff;
  border: 1px solid #d9d9d9;
  border-radius: 3px;
  padding: 4px 6px;
  margin: 0;
  cursor: pointer;
  transition: all 0.3s;
  overflow: hidden;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.course-block:hover {
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
  transform: translateY(-1px);
}

.course-name {
  font-weight: bold;
  font-size: 11px;
  margin: 0 0 2px 0;
  color: #fff;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.course-info {
  font-size: 9px;
  color: #fff;
  margin: 0 0 2px 0;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  opacity: 0.95;
}

.course-students {
  font-size: 8px;
  color: #fff;
  line-height: 1.2;
  opacity: 0.9;
}

/* 日视图样式 */
.schedule-day-view {
  padding: 20px;
}

.day-header {
  margin-bottom: 20px;
  text-align: center;
}

.day-schedule {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.day-slot {
  display: flex;
  align-items: center;
  padding: 16px;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  background: #fff;
}

.slot-time {
  width: 120px;
  font-weight: bold;
  color: #333;
}

.slot-content {
  flex: 1;
  display: flex;
  gap: 16px;
}

.day-course {
  flex: 1;
  padding: 12px;
  border: 1px solid #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.day-course:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.course-details {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #666;
  margin-top: 8px;
}

.course-detail {
  padding: 10px 0;
}

.course-students {
  margin-top: 20px;
}

.course-students h4 {
  margin-bottom: 10px;
  color: #333;
}
</style>
