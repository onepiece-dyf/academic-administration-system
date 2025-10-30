<template>
  <div class="teacher-courses-page">
    <div class="page-header">
      <h2>我的课程</h2>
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
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalCourses }}</h3>
              <p>总课程数</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon active">
              <el-icon><CircleCheck /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ activeCourses }}</h3>
              <p>进行中</p>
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
              <p>学生总数</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-icon credits">
              <el-icon><Trophy /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ totalCredits }}</h3>
              <p>总学分</p>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 筛选条件 -->
    <el-card class="filter-card">
      <el-form :model="filterForm" inline>
        <el-form-item label="课程名称">
          <el-input
            v-model="filterForm.name"
            placeholder="请输入课程名称"
            clearable
            style="width: 200px"
          />
        </el-form-item>
        <el-form-item label="课程类型">
          <el-select v-model="filterForm.type" placeholder="请选择类型" clearable>
            <el-option label="必修课" value="required" />
            <el-option label="选修课" value="elective" />
            <el-option label="实践课" value="practical" />
          </el-select>
        </el-form-item>
        <el-form-item label="学期">
          <el-select v-model="filterForm.semester" placeholder="请选择学期" clearable>
            <el-option label="2025-1" value="2025-1" />
            <el-option label="2025-2" value="2025-2" />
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
          <span>课程列表</span>
          <el-button type="text" @click="refreshData">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
      </template>

      <el-table
        :data="filteredCourses"
        v-loading="loading"
        style="width: 100%"
      >
        <el-table-column prop="course_code" label="课程代码" width="120" />
        <el-table-column prop="course_name" label="课程名称" min-width="200" />
        <el-table-column prop="course_type" label="课程类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getTypeTagType(row.course_type)" size="small">
              {{ getTypeLabel(row.course_type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="credits" label="学分" width="80" />
        <el-table-column prop="student_count" label="学生人数" width="100" />
        <el-table-column prop="semester" label="学期" width="100" />
        <el-table-column prop="schedule" label="上课时间" min-width="200" />
        <el-table-column prop="classroom" label="教室" width="120" />
        <el-table-column label="操作" width="200" fixed="right" align="center">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button
                type="primary"
                size="small"
                @click="viewCourseDetail(row)"
              >
                详情
              </el-button>
              <el-button
                type="success"
                size="small"
                @click="viewStudents(row)"
              >
                学生
              </el-button>
              <el-button
                type="warning"
                size="small"
                @click="manageGrades(row)"
              >
                成绩
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 课程详情对话框 -->
    <el-dialog
      v-model="showDetailDialog"
      title="课程详情"
      width="600px"
    >
      <div v-if="selectedCourse" class="course-detail">
        <el-descriptions :column="2" border>
          <el-descriptions-item label="课程代码">{{ selectedCourse.course_code }}</el-descriptions-item>
          <el-descriptions-item label="课程名称">{{ selectedCourse.course_name }}</el-descriptions-item>
          <el-descriptions-item label="课程类型">
            <el-tag :type="getTypeTagType(selectedCourse.course_type)" size="small">
              {{ getTypeLabel(selectedCourse.course_type) }}
            </el-tag>
          </el-descriptions-item>
          <el-descriptions-item label="学分">{{ selectedCourse.credits }}</el-descriptions-item>
          <el-descriptions-item label="学生人数">{{ selectedCourse.student_count }}</el-descriptions-item>
          <el-descriptions-item label="学期">{{ selectedCourse.semester }}</el-descriptions-item>
          <el-descriptions-item label="上课时间">{{ selectedCourse.schedule }}</el-descriptions-item>
          <el-descriptions-item label="教室">{{ selectedCourse.classroom }}</el-descriptions-item>
          <el-descriptions-item label="授课方式">{{ selectedCourse.delivery_mode }}</el-descriptions-item>
        </el-descriptions>
        
        <div class="course-description">
          <h4>课程描述</h4>
          <p>{{ selectedCourse.description || '暂无课程描述' }}</p>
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

const filterForm = reactive({
  name: '',
  type: '',
  semester: ''
})

// 模拟教师课程数据
const courses = ref([])

// 计算属性
const filteredCourses = computed(() => {
  let result = courses.value

  if (filterForm.name) {
    result = result.filter(course => 
      course.course_name.toLowerCase().includes(filterForm.name.toLowerCase())
    )
  }
  if (filterForm.type) {
    result = result.filter(course => course.course_type === filterForm.type)
  }
  if (filterForm.semester) {
    result = result.filter(course => course.semester === filterForm.semester)
  }

  return result
})

const totalCourses = computed(() => courses.value.length)
const activeCourses = computed(() => courses.value.filter(course => course.status === 'active').length)
const totalStudents = computed(() => courses.value.reduce((sum, course) => sum + (course.student_count || 0), 0))
const totalCredits = computed(() => courses.value.reduce((sum, course) => sum + (course.credits || 0), 0))

// 工具函数
const getTypeLabel = (type) => {
  const typeMap = {
    'required': '必修课',
    'elective': '选修课',
    'practical': '实践课'
  }
  return typeMap[type] || type
}

const getTypeTagType = (type) => {
  const typeMap = {
    'required': 'danger',
    'elective': 'success',
    'practical': 'warning'
  }
  return typeMap[type] || 'info'
}

// 事件处理
const handleSearch = () => {
  // 搜索逻辑已在computed中实现
}

const handleReset = () => {
  filterForm.name = ''
  filterForm.type = ''
  filterForm.semester = ''
}

const refreshData = () => {
  // 清空localStorage强制重新初始化数据
  localStorage.removeItem('academic_database')
  ElMessage.info('已清空缓存，正在重新加载数据...')
  loading.value = true
  setTimeout(() => {
    loadCourses()
    ElMessage.success('数据已刷新')
  }, 500)
}

const viewCourseDetail = (course) => {
  selectedCourse.value = course
  showDetailDialog.value = true
}

const viewStudents = (course) => {
  ElMessage.info(`查看课程 ${course.course_name} 的学生列表`)
  // 这里可以跳转到学生管理页面
}

const manageGrades = (course) => {
  ElMessage.info(`管理课程 ${course.course_name} 的成绩`)
  // 这里可以跳转到成绩管理页面
}

// 加载课程数据
const loadCourses = async () => {
  try {
    loading.value = true
    
    // 确保数据库连接
    await realDatabaseService.connect()
    
    // 检查localStorage中是否有旧数据，如果有则强制重新初始化
    const storedData = localStorage.getItem('academic_database')
    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData)
        // 检查是否有课程数据，且第一个课程的teacher_id是否正确
        if (parsedData.courses && parsedData.courses.length > 0) {
          const firstCourse = parsedData.courses.find(c => c.id === 1)
          if (!firstCourse || firstCourse.teacher_id !== 1) {
            // 数据不一致，清空localStorage强制重新加载
            console.log('检测到数据不一致，强制重新初始化')
            localStorage.removeItem('academic_database')
            // 重新连接数据库以加载新数据
            await realDatabaseService.connect()
          }
        }
      } catch (e) {
        console.error('检查数据失败:', e)
      }
    }
    
    // 获取教师ID（这里假设当前登录用户是教师）
    const teacherId = authStore.user?.id || 1
    console.log('当前教师ID:', teacherId)
    console.log('当前用户信息:', authStore.user)
    
    // 从数据库获取教师教授的课程
    const allCourses = await realDatabaseService.getAllCourses()
    console.log('所有课程:', allCourses)
    
    const teacherCourses = allCourses.filter(course => course.teacher_id === teacherId)
    console.log('教师课程:', teacherCourses)
    
    // 为每个课程添加学生人数等统计信息
    const studentCourses = await realDatabaseService.getAllStudentCourses()
    console.log('所有学生选课:', studentCourses)
    
    // 获取课程时间映射（从getStudentCourses方法中的courseTimeMap）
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
    
    const coursesWithStats = teacherCourses.map(course => {
      // 计算该课程的学生人数
      const courseStudents = studentCourses.filter(sc => sc.course_id === course.id)
      
      // 获取课程时间信息
      const timeInfo = courseTimeMap[course.id] || {}
      
      return {
        ...course,
        student_count: courseStudents.length,
        semester: course.semester || '2025-2',
        status: 'active',
        schedule: timeInfo.startTime && timeInfo.endTime 
          ? `周${['一','二','三','四','五','六','日'][(timeInfo.day || 1) - 1]} ${timeInfo.startTime}-${timeInfo.endTime}` 
          : '待安排',
        description: `这是${course.course_name}的课程描述，主要学习相关理论知识。`,
        classroom: timeInfo.classroom || course.classroom || '待定',
        teacher: course.teacher || '未知教师',
        day: timeInfo.day || course.day || null,
        startTime: timeInfo.startTime || course.startTime || null,
        endTime: timeInfo.endTime || course.endTime || null
      }
    })
    
    courses.value = coursesWithStats
    console.log('加载的教师课程:', coursesWithStats)
    
    if (coursesWithStats.length === 0) {
      ElMessage.warning('暂无课程数据，请检查数据库配置。如果这是第一次访问，请刷新页面。')
    } else {
      ElMessage.success(`成功加载 ${coursesWithStats.length} 门课程`)
    }
  } catch (error) {
    ElMessage.error('加载课程数据失败: ' + error.message)
    console.error('加载课程数据失败:', error)
  } finally {
    loading.value = false
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadCourses()
})
</script>

<style scoped>
.teacher-courses-page {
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

.stat-icon.active {
  background: linear-gradient(135deg, #66bb6a, #4caf50);
}

.stat-icon.students {
  background: linear-gradient(135deg, #ffa726, #ff9800);
}

.stat-icon.credits {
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
