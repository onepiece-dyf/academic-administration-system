<template>
  <div class="course-selection-page">
    <div class="page-header">
      <h2>选课系统</h2>
      <div class="header-actions">
        <el-select v-model="selectedSemester" placeholder="选择学期" style="width: 150px; margin-right: 10px;" @change="handleSemesterChange">
          <el-option label="2024-1" value="2024-1" />
          <el-option label="2024-2" value="2024-2" />
        </el-select>
        <el-button type="warning" @click="undoLastAction" :disabled="courseHistory.length === 0">
          <el-icon><RefreshLeft /></el-icon>
          撤销操作
        </el-button>
        <el-button type="success" @click="submitSelection">
          <el-icon><Check /></el-icon>
          提交选课
        </el-button>
      </div>
    </div>

    <!-- 选课统计 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon selected">
              <el-icon><Check /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ selectedCourses.length }}</h3>
              <p>已选课程</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon credits">
              <el-icon><Medal /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalSelectedCredits }}</h3>
              <p>已选学分</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon required">
              <el-icon><Star /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ requiredCourses.length }}</h3>
              <p>必修课程</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon elective">
              <el-icon><Plus /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ electiveCourses.length }}</h3>
              <p>选修课程</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 课程筛选 -->
    <el-card class="filter-card">
      <el-form :model="filterForm" inline>
        <el-form-item label="课程名称">
          <el-input
            v-model="filterForm.name"
            placeholder="请输入课程名称"
            clearable
            @keyup.enter="handleSearch"
          />
        </el-form-item>
        <el-form-item label="课程类型">
          <el-select v-model="filterForm.type" placeholder="请选择类型" clearable>
            <el-option label="必修课" value="必修" />
            <el-option label="选修课" value="选修" />
          </el-select>
        </el-form-item>
        <el-form-item label="授课方式">
          <el-select v-model="filterForm.deliveryMode" placeholder="请选择授课方式" clearable>
            <el-option label="线上课" value="线上课" />
            <el-option label="线下课" value="线下课" />
          </el-select>
        </el-form-item>
        <el-form-item label="学分">
          <el-select v-model="filterForm.credits" placeholder="请选择学分" clearable>
            <el-option label="1学分" :value="1" />
            <el-option label="2学分" :value="2" />
            <el-option label="3学分" :value="3" />
            <el-option label="4学分" :value="4" />
            <el-option label="5学分" :value="5" />
          </el-select>
        </el-form-item>
        <el-form-item label="学院">
          <el-select v-model="filterForm.department" placeholder="请选择学院" clearable>
            <el-option label="计算机学院" value="计算机学院" />
            <el-option label="经济管理学院" value="经济管理学院" />
            <el-option label="外国语学院" value="外国语学院" />
            <el-option label="机械工程学院" value="机械工程学院" />
          </el-select>
        </el-form-item>
        <el-form-item label="上课时间">
          <el-select v-model="filterForm.weekDay" placeholder="请选择星期" clearable>
            <el-option label="周一" :value="1" />
            <el-option label="周二" :value="2" />
            <el-option label="周三" :value="3" />
            <el-option label="周四" :value="4" />
            <el-option label="周五" :value="5" />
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

    <!-- 课程列表 -->
    <el-card>
      <template #header>
        <div class="card-header">
          <span>可选课程列表</span>
          <el-button type="text" @click="showSelectedOnly = !showSelectedOnly">
            {{ showSelectedOnly ? '显示所有课程' : '只显示已选课程' }}
          </el-button>
        </div>
      </template>

      <el-table
        :data="filteredCourses"
        v-loading="loading"
        style="width: 100%"
      >
        <el-table-column prop="name" label="课程名称" width="200">
          <template #default="{ row }">
            <el-button type="text" @click="viewCourseDetail(row)" style="padding: 0;">
              {{ row.name }}
            </el-button>
          </template>
        </el-table-column>
        <el-table-column prop="code" label="课程代码" width="120" />
        <el-table-column prop="teacher" label="任课教师" width="120" />
        <el-table-column prop="credits" label="学分" width="80" />
        <el-table-column prop="hours" label="学时" width="80" />
        <el-table-column prop="course_type" label="类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getTypeTagType(row.course_type)" size="small">
              {{ row.course_type }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="delivery_mode" label="授课方式" width="100">
          <template #default="{ row }">
            <el-tag :type="getDeliveryModeTagType(row.delivery_mode)" size="small">
              {{ row.delivery_mode }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="schedule" label="上课时间" width="200" />
        <el-table-column prop="location" label="上课地点" width="150" />
        <el-table-column prop="capacity" label="容量" width="80" />
        <el-table-column prop="selected" label="已选" width="80" />
        <el-table-column label="状态" width="100">
          <template #default="{ row }">
            <el-tag v-if="isSelected(row.id)" type="success" size="small">已选</el-tag>
            <el-tag v-else-if="hasTimeConflict(row)" type="danger" size="small">时间冲突</el-tag>
            <el-tag v-else-if="row.selected >= row.capacity" type="warning" size="small">已满员</el-tag>
            <el-tag v-else type="info" size="small">可选</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button
              type="info"
              size="small"
              @click="viewCourseDetail(row)"
            >
              详情
            </el-button>
            <el-button
              v-if="!isSelected(row.id)"
              type="primary"
              size="small"
              :disabled="row.selected >= row.capacity || hasTimeConflict(row)"
              @click="selectCourse(row)"
            >
              选课
            </el-button>
            <el-button
              v-else
              type="danger"
              size="small"
              @click="cancelCourse(row)"
            >
              退课
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页组件 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="currentPage"
          v-model:page-size="pageSize"
          :page-sizes="[5, 10, 20, 50]"
          :total="totalCourses"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>

    <!-- 课程详情对话框 -->
    <el-dialog
      v-model="showCourseDetailDialog"
      title="课程详情"
      width="600px"
    >
      <div v-if="selectedCourseDetail" class="course-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="课程名称">{{ selectedCourseDetail.name }}</el-descriptions-item>
          <el-descriptions-item label="课程代码">{{ selectedCourseDetail.code }}</el-descriptions-item>
          <el-descriptions-item label="任课教师">{{ selectedCourseDetail.teacher }}</el-descriptions-item>
          <el-descriptions-item label="学分">{{ selectedCourseDetail.credits }}</el-descriptions-item>
          <el-descriptions-item label="学时">{{ selectedCourseDetail.hours }}</el-descriptions-item>
          <el-descriptions-item label="课程类型">
            <el-tag :type="getTypeTagType(selectedCourseDetail.type)" size="small">
              {{ selectedCourseDetail.type }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="上课时间">{{ selectedCourseDetail.schedule }}</el-descriptions-item>
          <el-descriptions-item label="上课地点">{{ selectedCourseDetail.location }}</el-descriptions-item>
          <el-descriptions-item label="课程容量">{{ selectedCourseDetail.capacity }}</el-descriptions-item>
          <el-descriptions-item label="已选人数">{{ selectedCourseDetail.selected }}</el-descriptions-item>
          <el-descriptions-item label="所属学院">{{ selectedCourseDetail.department }}</el-descriptions-item>
          <el-descriptions-item label="学期">{{ selectedCourseDetail.semester }}</el-descriptions-item>
        </el-descriptions>
        
        <div class="course-description">
          <h4>课程描述</h4>
          <p>{{ selectedCourseDetail.description }}</p>
        </div>
        
        <div v-if="selectedCourseDetail.prerequisites && selectedCourseDetail.prerequisites.length > 0" class="course-prerequisites">
          <h4>先修课程</h4>
          <el-tag v-for="prereq in selectedCourseDetail.prerequisites" :key="prereq" size="small" style="margin-right: 8px;">
            {{ prereq }}
          </el-tag>
        </div>
      </div>
    </el-dialog>

    <!-- 选课结果对话框 -->
    <el-dialog
      v-model="showResultDialog"
      title="选课结果"
      width="500px"
    >
      <div class="selection-result">
        <el-alert
          :title="selectionResult.title"
          :type="selectionResult.type"
          :description="selectionResult.description"
          show-icon
        />
        <div v-if="selectionResult.success" class="selected-courses">
          <h4>已选课程：</h4>
          <ul>
            <li v-for="course in selectedCourses" :key="course.id">
              {{ course.name }} ({{ course.code }}) - {{ course.credits }}学分
            </li>
          </ul>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import realDatabaseService from '@/api/realDatabase'

const loading = ref(false)
const selectedSemester = ref('2025-2')
const showSelectedOnly = ref(false)
const showResultDialog = ref(false)
const showCourseDetailDialog = ref(false)
const selectedCourseDetail = ref(null)
const selectionResult = ref({})

const filterForm = reactive({
  name: '',
  type: '',
  deliveryMode: '',
  credits: '',
  department: '',
  weekDay: ''
})

// 课程数据
const courses = ref([])
const selectedCourses = ref([])
const courseHistory = ref([]) // 选课历史记录

// 分页相关
const currentPage = ref(1)
const pageSize = ref(10)
const totalCourses = ref(0)

// 加载课程数据
const loadCourses = async () => {
  try {
    loading.value = true
    const [studentCourses, allCourses, teachers] = await Promise.all([
      realDatabaseService.getAllStudentCourses?.() || Promise.resolve([]),
      realDatabaseService.getAllCourses(),
      realDatabaseService.getTeachers()
    ])
    const teacherMap = new Map((teachers || []).map(t => [t.id, t.name]))
    // 用 student_courses 统计已选人数
    const courseSelectedCount = {}
    ;(studentCourses || []).forEach(sc => {
      if (sc.course_id) courseSelectedCount[sc.course_id] = (courseSelectedCount[sc.course_id] || 0) + 1
    })
    // 获取 courseTimeMap（要和student课程页面完全一致）
    let courseTimeMap = {};
    try {
      courseTimeMap = (realDatabaseService.__proto__.courseTimeMap || realDatabaseService.courseTimeMap)
        || window?.realDatabaseService?.courseTimeMap || {};
    } catch (e) { courseTimeMap = {} }
    if (!Object.keys(courseTimeMap).length && realDatabaseService.getStudentCourses) {
      // 兜底用getStudentCourses里的静态表（已知存量是硬编码）
      courseTimeMap = {
        1: { day: 1, startTime: '08:00', endTime: '11:10', classroom: 'A101', periods: 4 },
        2: { day: 2, startTime: '08:00', endTime: '11:10', classroom: 'A102', periods: 4 },
        3: { day: 3, startTime: '08:00', endTime: '11:10', classroom: 'A103', periods: 4 },
        4: { day: 4, startTime: '08:00', endTime: '11:10', classroom: 'A104', periods: 4 },
        5: { day: 5, startTime: '08:00', endTime: '11:10', classroom: 'A105', periods: 4 },
        6: { day: 1, startTime: '14:00', endTime: '15:30', classroom: 'A106', periods: 2 },
        7: { day: 2, startTime: '14:00', endTime: '17:10', classroom: 'A107', periods: 4 },
        8: { day: 1, startTime: '16:00', endTime: '17:30', classroom: 'A108', periods: 2 },
        9: { day: 2, startTime: '19:00', endTime: '20:30', classroom: 'A109', periods: 2 },
        10: { day: 3, startTime: '14:00', endTime: '15:30', classroom: 'A110', periods: 2 },
        43: { day: 2, startTime: '14:00', endTime: '15:30', classroom: 'A201', periods: 2 },
        44: { day: 3, startTime: '08:00', endTime: '11:10', classroom: 'A202', periods: 4 },
        45: { day: 4, startTime: '14:00', endTime: '16:20', classroom: 'A203', periods: 3 },
        46: { day: 5, startTime: '14:00', endTime: '15:30', classroom: 'A204', periods: 2 },
        47: { day: 1, startTime: '14:00', endTime: '17:10', classroom: 'A205', periods: 4 }
      }
    }
    // 统一字段映射，保证表格可显示
    courses.value = (allCourses || []).map(c => {
      let rawType = c.course_type || c.type
      let displayType = rawType === 'required' ? '必修' : rawType === 'elective' ? '选修' : rawType === 'practical' ? '实践课' : (rawType || '')
      // 与courseTimeMap对应
      const extTime = courseTimeMap[c.id] || {}
      const weekMap = {1:'周一',2:'周二',3:'周三',4:'周四',5:'周五',6:'周六',7:'周日'}
      let scheduleStr = ''
      if (extTime.day) scheduleStr += weekMap[extTime.day] || ''
      if (extTime.startTime && extTime.endTime) scheduleStr += ` ${extTime.startTime}~${extTime.endTime}`
      if (extTime.classroom) scheduleStr += ` ${extTime.classroom}`
      scheduleStr = scheduleStr.trim()
      return {
        ...c,
        name: c.name || c.course_name || '',
        code: c.code || c.course_code || '',
        hours: c.hours !== undefined ? c.hours : c.class_hours !== undefined ? c.class_hours : (typeof c.credits === 'number' ? c.credits * 16 : ''),
        credits: c.credits,
        course_type: displayType,
        delivery_mode: c.delivery_mode,
        teacher: c.teacher || teacherMap.get(c.teacher_id) || '',
        schedule: scheduleStr,
        location: extTime.classroom || c.location || c.classroom || '',
        capacity: typeof c.capacity === 'number' ? c.capacity : 50,
        selected: courseSelectedCount[c.id] || 0,
        weekDay: extTime.day || c.weekDay,
        startTime: extTime.startTime || c.startTime,
        endTime: extTime.endTime || c.endTime
      }
    })
    console.log('加载的课程数据(已映射):', courses.value)
  } catch (error) {
    ElMessage.error('加载课程数据失败')
    console.error('加载课程失败:', error)
  } finally {
    loading.value = false
  }
}

// 加载已选课程
const loadSelectedCourses = async () => {
  try {
    const studentId = 1 // 当前学生ID
    const [studentCourses, teachers] = await Promise.all([
      realDatabaseService.getStudentCourses(studentId),
      realDatabaseService.getTeachers()
    ])
    const teacherMap = new Map((teachers || []).map(t => [t.id, t.name]))
    // 统一字段，便于冲突检测与展示
    selectedCourses.value = (studentCourses || []).map(c => ({
      ...c,
      name: c.name || c.course_name || '',
      code: c.code || c.course_code || '',
      teacher: c.teacher || teacherMap.get(c.teacher_id) || ''
    }))
    console.log('加载的已选课程(已映射):', selectedCourses.value)
  } catch (error) {
    console.error('加载已选课程失败:', error)
  }
}


// 学期切换处理
const handleSemesterChange = () => {
  loadCourses()
  loadSelectedCourses()
  // 清空筛选条件
  handleReset()
}

// 组件挂载时加载数据
onMounted(() => {
  loadCourses()
  loadSelectedCourses()
})

// 时间冲突检测
const hasTimeConflict = (course) => {
  if (!course || !course.weekDay || !course.startTime || !course.endTime) {
    return false
  }
  
  return selectedCourses.value.some(selectedCourse => {
    if (!selectedCourse || !selectedCourse.weekDay || !selectedCourse.startTime || !selectedCourse.endTime) {
      return false
    }
    return selectedCourse.weekDay === course.weekDay && 
           isTimeOverlap(selectedCourse.startTime, selectedCourse.endTime, course.startTime, course.endTime)
  })
}

// 时间重叠检测
const isTimeOverlap = (start1, end1, start2, end2) => {
  const timeToMinutes = (time) => {
    if (!time || typeof time !== 'string') return 0
    const parts = time.split(':')
    if (parts.length !== 2) return 0
    const hours = parseInt(parts[0], 10) || 0
    const minutes = parseInt(parts[1], 10) || 0
    return hours * 60 + minutes
  }
  
  const start1Min = timeToMinutes(start1)
  const end1Min = timeToMinutes(end1)
  const start2Min = timeToMinutes(start2)
  const end2Min = timeToMinutes(end2)
  
  return !(end1Min <= start2Min || end2Min <= start1Min)
}

// 先修课程检查
const hasPrerequisites = (course) => {
  if (!course.prerequisites || course.prerequisites.length === 0) {
    return true
  }
  
  // 这里简化处理，实际应该检查学生已修课程
  return true
}

const filteredCourses = computed(() => {
  let result = courses.value

  if (showSelectedOnly.value) {
    result = selectedCourses.value
  }

  if (filterForm.name) {
    result = result.filter(course => 
      course.name.includes(filterForm.name) || 
      course.course_code.includes(filterForm.name) ||
      course.teacher?.includes(filterForm.name)
    )
  }
  if (filterForm.type) {
    result = result.filter(course => course.course_type === filterForm.type)
  }
  if (filterForm.deliveryMode) {
    result = result.filter(course => course.delivery_mode === filterForm.deliveryMode)
  }
  if (filterForm.credits) {
    result = result.filter(course => course.credits === filterForm.credits)
  }
  if (filterForm.department) {
    result = result.filter(course => course.department === filterForm.department)
  }
  if (filterForm.weekDay) {
    result = result.filter(course => course.weekDay === filterForm.weekDay)
  }

  // 更新总数
  totalCourses.value = result.length
  
  // 分页处理
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return result.slice(start, end)
})

const totalSelectedCredits = computed(() => {
  return selectedCourses.value.reduce((sum, course) => sum + (course.credits || 0), 0)
})

const requiredCourses = computed(() => {
  return selectedCourses.value.filter(course => course.course_type === '必修')
})

const electiveCourses = computed(() => {
  return selectedCourses.value.filter(course => course.course_type === '选修')
})

const isSelected = (courseId) => {
  if (!courseId) return false
  return selectedCourses.value.some(course => course && course.id === courseId)
}

const getTypeTagType = (type) => {
  const typeMap = {
    '必修': 'danger',
    '选修': 'primary'
  }
  return typeMap[type] || 'info'
}

// 获取授课方式标签样式
const getDeliveryModeTagType = (mode) => {
  const modeMap = {
    '线上课': 'primary',
    '线下课': 'success'
  }
  return modeMap[mode] || 'info'
}

const selectCourse = async (course) => {
  // 检查课程对象是否有效
  if (!course || !course.id) {
    ElMessage.error('课程信息无效')
    return
  }
  
  // 检查课程是否已满员
  if (course.selected >= course.capacity) {
    ElMessage.warning('该课程已满员')
    return
  }
  
  // 检查是否已选择该课程
  if (isSelected(course.id)) {
    ElMessage.warning('您已经选择了这门课程')
    return
  }

  // 检查时间冲突
  if (hasTimeConflict(course)) {
    ElMessage.error('该课程与已选课程时间冲突')
    return
  }

  // 检查先修课程
  if (!hasPrerequisites(course)) {
    ElMessage.error('您未满足该课程的先修课程要求')
    return
  }

  // 检查学分限制（假设最多选择30学分）
  if (totalSelectedCredits.value + (course.credits || 0) > 30) {
    ElMessage.warning('选课学分超过限制（最多30学分）')
    return
  }

  try {
    loading.value = true
    // 使用真实数据库进行选课
    await realDatabaseService.addStudentCourse(1, course.id) // 学生ID 1, 课程ID
    
    // 记录选课历史
    courseHistory.value.push({
      action: 'select',
      course: { ...course },
      timestamp: new Date()
    })

    selectedCourses.value.push(course)
    course.selected++
    ElMessage.success(`已选择课程：${course.name}`)
  } catch (error) {
    ElMessage.error('选课失败，请稍后重试')
    console.error('选课失败:', error)
  } finally {
    loading.value = false
  }
}

const cancelCourse = async (course) => {
  // 检查课程对象是否有效
  if (!course || !course.id) {
    ElMessage.error('课程信息无效')
    return
  }
  
  try {
    await ElMessageBox.confirm('确定要退选这门课程吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    try {
      loading.value = true
      // 使用真实数据库进行退课
      await realDatabaseService.removeStudentCourse(1, course.id) // 学生ID 1, 课程ID
      
      const index = selectedCourses.value.findIndex(c => c && c.id === course.id)
      if (index !== -1) {
        // 记录退课历史
        courseHistory.value.push({
          action: 'cancel',
          course: { ...course },
          timestamp: new Date()
        })

        selectedCourses.value.splice(index, 1)
        course.selected--
        ElMessage.success(`已退选课程：${course.name}`)
      }
    } catch (error) {
      ElMessage.error('退课失败，请稍后重试')
      console.error('退课失败:', error)
    } finally {
      loading.value = false
    }
  } catch {
    // 用户取消
  }
}

const handleSearch = () => {
  // 搜索逻辑已在computed中实现
  resetPagination()
}

const handleReset = () => {
  filterForm.name = ''
  filterForm.type = ''
  filterForm.deliveryMode = ''
  filterForm.credits = ''
  filterForm.department = ''
  filterForm.weekDay = ''
  resetPagination()
}

// 分页处理
const handlePageChange = (page) => {
  currentPage.value = page
}

const handleSizeChange = (size) => {
  pageSize.value = size
  currentPage.value = 1
}

// 重置分页
const resetPagination = () => {
  currentPage.value = 1
}

// 查看课程详情
const viewCourseDetail = (course) => {
  selectedCourseDetail.value = course
  showCourseDetailDialog.value = true
}

// 撤销最后一次选课操作
const undoLastAction = () => {
  if (courseHistory.value.length === 0) {
    ElMessage.warning('没有可撤销的操作')
    return
  }

  const lastAction = courseHistory.value.pop()
  if (lastAction.action === 'select') {
    const index = selectedCourses.value.findIndex(c => c.id === lastAction.course.id)
    if (index !== -1) {
      selectedCourses.value.splice(index, 1)
      const course = courses.value.find(c => c.id === lastAction.course.id)
      if (course) {
        course.selected--
      }
      ElMessage.success(`已撤销选择课程：${lastAction.course.name}`)
    }
  } else if (lastAction.action === 'cancel') {
    selectedCourses.value.push(lastAction.course)
    const course = courses.value.find(c => c.id === lastAction.course.id)
    if (course) {
      course.selected++
    }
    ElMessage.success(`已撤销退选课程：${lastAction.course.name}`)
  }
}

const submitSelection = async () => {
  if (selectedCourses.value.length === 0) {
    ElMessage.warning('请至少选择一门课程')
    return
  }

  try {
    await ElMessageBox.confirm(
      `确定要提交选课吗？\n已选课程：${selectedCourses.value.length}门\n已选学分：${totalSelectedCredits.value}分`,
      '确认选课',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }
    )

    try {
      loading.value = true
      const courseIds = selectedCourses.value.map(course => course.id)
      
      // 使用真实数据库提交选课
      for (const courseId of courseIds) {
        await realDatabaseService.addStudentCourse(1, courseId) // 学生ID 1
      }
      
      selectionResult.value = {
        success: true,
        title: '选课成功！',
        type: 'success',
        description: `您已成功选择${selectedCourses.value.length}门课程，共${totalSelectedCredits.value}学分。`
      }
      showResultDialog.value = true
      // 清空选课历史
      courseHistory.value = []
    } catch (error) {
      ElMessage.error('提交选课失败，请稍后重试')
      console.error('提交选课失败:', error)
    } finally {
      loading.value = false
    }
  } catch {
    // 用户取消
  }
}
</script>

<style scoped>
.course-selection-page {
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

.stat-icon.selected {
  background: linear-gradient(135deg, #4facfe, #00f2fe);
}

.stat-icon.credits {
  background: linear-gradient(135deg, #f093fb, #f5576c);
}

.stat-icon.required {
  background: linear-gradient(135deg, #ff6b6b, #ee5a24);
}

.stat-icon.elective {
  background: linear-gradient(135deg, #667eea, #764ba2);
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

.selection-result {
  padding: 10px 0;
}

.selected-courses {
  margin-top: 20px;
}

.selected-courses h4 {
  margin-bottom: 10px;
  color: #333;
}

.selected-courses ul {
  margin: 0;
  padding-left: 20px;
}

.selected-courses li {
  margin-bottom: 5px;
  color: #666;
}

.course-detail {
  padding: 10px 0;
}

.course-description {
  margin-top: 20px;
}

.course-description h4 {
  margin-bottom: 10px;
  color: #333;
}

.course-description p {
  color: #666;
  line-height: 1.6;
}

.course-prerequisites {
  margin-top: 20px;
}

.course-prerequisites h4 {
  margin-bottom: 10px;
  color: #333;
}

/* 分页样式 */
.pagination-container {
  display: flex;
  justify-content: center;
  margin-top: 20px;
  padding: 20px 0;
}
</style>
