<template>
    <div class="dashboard">
      <!-- 顶部欢迎区域 -->
      <div class="welcome-section">
        <div class="welcome-content">
          <div class="welcome-text">
            <div class="welcome-title">
              <h1>{{ getUserDisplayName() }}，智慧教育系统欢迎你！</h1>
              <div class="welcome-subtitle">
                <span class="date">{{ currentDate }}</span>
                <span class="greeting">{{ getGreeting() }}</span>
              </div>
            </div>
          </div>
          <div class="welcome-stats">
            <div class="stat-card" v-for="(stat, index) in studentStatsOnly" :key="index">
              <div class="stat-icon" :class="stat.iconClass">
                <el-icon><component :is="stat.icon" /></el-icon>
              </div>
              <div class="stat-content">
                <div class="stat-number">{{ stat.value }}</div>
                <div class="stat-label">{{ stat.label }}</div>
              </div>
              <div class="stat-trend" :class="stat.trend > 0 ? 'positive' : 'negative'">
                <el-icon><component :is="stat.trend > 0 ? 'ArrowUp' : 'ArrowDown'" /></el-icon>
                <span>{{ Math.abs(stat.trend) }}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <!-- 数据可视化区域 -->
      <div class="charts-section">
        <div class="section-header">
          <h2>数据统计分析</h2>
          <div class="chart-controls">
            <el-select v-model="selectedChartType" placeholder="选择图表类型" @change="updateChart">
              <el-option label="学生分布" value="student" />
              <el-option label="学院统计" value="college" />
              <el-option label="年级分析" value="grade" />
            </el-select>
            <el-button @click="refreshData" :loading="loading">
              <el-icon><Refresh /></el-icon>
              刷新数据
            </el-button>
          </div>
        </div>
  
        <el-row :gutter="20">
          <!-- 主图表区域 -->
          <el-col :span="24">
            <el-card class="main-chart-card">
              <template #header>
                <div class="chart-header">
                  <div class="chart-title">
                    <el-icon><component :is="currentChartConfig.icon" /></el-icon>
                    <span>{{ currentChartConfig.title }}</span>
                </div>
                  <div class="chart-actions">
                    <el-button-group>
                      <el-button 
                        v-for="view in chartViews" 
                        :key="view.value"
                        :type="selectedView === view.value ? 'primary' : ''"
                        @click="switchView(view.value)"
                        size="small"
                        :class="{ 'recommended': view.recommended && selectedView !== view.value }"
                      >
                        {{ view.label }}
                        <span v-if="view.recommended" class="recommended-badge">推荐</span>
                      </el-button>
                    </el-button-group>
                </div>
              </div>
              </template>
              <div class="chart-container">
                <div class="chart-content">
                  <!-- 饼图视图 -->
                  <div v-if="selectedView === 'pie'" class="pie-chart">
                    <div class="pie-chart-container">
                      <div class="pie-center">
                        <div class="pie-total">{{ getTotalValue() }}</div>
                        <div class="pie-label">总计</div>
                      </div>
                      <div class="pie-segments">
                        <div 
                          v-for="(item, index) in currentChartData" 
                          :key="index"
                          class="pie-segment"
                          :style="{ 
                            '--percentage': item.percentage,
                            '--color': item.color,
                            '--start-angle': getStartAngle(index)
                          }"
                        >
                          <div class="segment-fill"></div>
                        </div>
                      </div>
                    </div>
                    <div class="pie-legend">
                      <div 
                        v-for="(item, index) in currentChartData" 
                        :key="index"
                        class="legend-item"
                      >
                        <div class="legend-color" :style="{ backgroundColor: item.color }"></div>
                        <span class="legend-label">{{ item.name }}</span>
                        <span class="legend-value">{{ item.value }}</span>
                      </div>
                    </div>
                  </div>
  
                  <!-- 柱状图视图 -->
                  <div v-if="selectedView === 'bar'" class="bar-chart">
                    <div class="bar-chart-container">
                      <div 
                        v-for="(item, index) in currentChartData" 
                        :key="index"
                        class="bar-item"
                      >
                        <div class="bar-label">{{ item.name }}</div>
                        <div class="bar-track">
                          <div 
                            class="bar-fill"
                            :style="{ 
                              width: item.percentage + '%',
                              backgroundColor: item.color
                            }"
                          ></div>
                </div>
                        <div class="bar-value">{{ item.value }}</div>
                </div>
              </div>
                  </div>
  
                  <!-- 折线图视图 -->
                  <div v-if="selectedView === 'line'" class="line-chart">
                    <div class="line-chart-container">
                      <!-- Y轴标签 -->
                      <div class="y-axis-labels">
                        <div 
                          v-for="i in 6" 
                          :key="i" 
                          class="y-label"
                          :style="{ top: (i - 1) * 16.66 + '%' }"
                        >
                          {{ getYAxisValue(i) }}
                </div>
                </div>
                      
                      <!-- 网格线 -->
                      <div class="line-grid">
                        <div 
                          v-for="i in 6" 
                          :key="i" 
                          class="grid-line"
                          :style="{ top: (i - 1) * 16.66 + '%' }"
                        ></div>
                        <div 
                          v-for="i in currentChartData.length" 
                          :key="'v-' + i" 
                          class="grid-line-vertical"
                          :style="{ left: ((i - 1) / (currentChartData.length - 1)) * 100 + '%' }"
                        ></div>
              </div>
                      
                      <!-- 折线图主体 -->
                      <div class="line-path">
                        <svg viewBox="0 0 400 200" class="line-svg">
                          <!-- 渐变定义 -->
                          <defs>
                            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" style="stop-color:#667eea;stop-opacity:0.8" />
                              <stop offset="100%" style="stop-color:#667eea;stop-opacity:0.1" />
                            </linearGradient>
                            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                              <stop offset="0%" style="stop-color:#667eea;stop-opacity:0.3" />
                              <stop offset="100%" style="stop-color:#667eea;stop-opacity:0.05" />
                            </linearGradient>
                          </defs>
                          
                          <!-- 填充区域 -->
                          <path 
                            :d="getAreaPath()" 
                            fill="url(#areaGradient)"
                            class="area-fill"
                          />
                          
                          <!-- 主折线 -->
                          <path 
                            :d="getLinePath()" 
                            fill="none" 
                            stroke="url(#lineGradient)" 
                            stroke-width="4"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="main-line"
                          />
                          
                          <!-- 数据点 -->
                          <circle 
                            v-for="(point, index) in getLinePoints()" 
                            :key="index"
                            :cx="point.x" 
                            :cy="point.y" 
                            r="6" 
                            fill="#667eea"
                            stroke="#ffffff"
                            stroke-width="3"
                            class="data-point"
                            :class="{ 'active': hoveredPoint === index }"
                          />
                          
                          <!-- 数据点光晕效果 -->
                          <circle 
                            v-for="(point, index) in getLinePoints()" 
                            :key="'glow-' + index"
                            :cx="point.x" 
                            :cy="point.y" 
                            r="12" 
                            fill="none"
                            stroke="#667eea"
                            stroke-width="2"
                            opacity="0.3"
                            class="point-glow"
                            :class="{ 'active': hoveredPoint === index }"
                          />
                        </svg>
                </div>
                      
                      <!-- X轴标签 -->
                      <div class="x-axis-labels">
                        <div 
                          v-for="(item, index) in currentChartData" 
                          :key="index"
                          class="x-label"
                          :style="{ left: (index / (currentChartData.length - 1)) * 100 + '%' }"
                          @mouseenter="hoveredPoint = index"
                          @mouseleave="hoveredPoint = -1"
                        >
                          {{ item.name }}
                        </div>
                      </div>
                      
                      <!-- 数据提示框 -->
                      <div 
                        v-if="hoveredPoint >= 0" 
                        class="tooltip"
                        :style="getTooltipStyle()"
                      >
                        <div class="tooltip-content">
                          <div class="tooltip-title">{{ currentChartData[hoveredPoint]?.name }}</div>
                          <div class="tooltip-value">{{ currentChartData[hoveredPoint]?.value }}人</div>
                          <div class="tooltip-percentage">{{ currentChartData[hoveredPoint]?.percentage }}%</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>
  
        </el-row>
      </div>
  
  
      <!-- 系统动态区域 -->
      <div class="activity-section">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-card class="activity-card">
              <template #header>
                <div class="card-header">
                  <el-icon><Clock /></el-icon>
                  <span>最近活动</span>
                  <el-button type="text" @click="refreshActivities">
                    <el-icon><Refresh /></el-icon>
                  </el-button>
                </div>
              </template>
              <div class="activity-list">
                <div 
                  v-for="activity in recentActivities" 
                  :key="activity.id" 
                  class="activity-item"
                >
                  <div class="activity-icon" :class="activity.type">
                    <el-icon><component :is="getActivityIcon(activity.type)" /></el-icon>
                  </div>
                  <div class="activity-content">
                    <p class="activity-text">{{ activity.description }}</p>
                    <span class="activity-time">{{ activity.time }}</span>
                  </div>
                  <div class="activity-status" :class="activity.status">
                    <el-icon><component :is="getStatusIcon(activity.status)" /></el-icon>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>
          <el-col :span="12">
            <el-card class="announcement-card">
              <template #header>
                <div class="card-header">
                  <el-icon><Bell /></el-icon>
                  <span>系统公告</span>
                  <el-badge :value="unreadAnnouncements" class="announcement-badge">
                    <el-icon><Notification /></el-icon>
                  </el-badge>
                </div>
              </template>
              <div class="announcement-list">
                <div 
                  v-for="announcement in announcements" 
                  :key="announcement.id" 
                  class="announcement-item"
                  :class="{ 'unread': !announcement.read }"
                >
                  <div class="announcement-content">
                    <h4>{{ announcement.title }}</h4>
                    <p>{{ announcement.content }}</p>
                    <div class="announcement-meta">
                      <span class="announcement-time">{{ announcement.time }}</span>
                      <span class="announcement-priority" :class="announcement.priority">
                        {{ getPriorityText(announcement.priority) }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed, onMounted, watch } from 'vue'
  import { useRouter } from 'vue-router'
  import { useAuthStore } from '@/stores/auth'
  import { ElMessage } from 'element-plus'
  import { 
    Select, Calendar, EditPen, Check, User, School, Clock, Bell,
    DataAnalysis, Refresh, ArrowUp, ArrowDown, ArrowRight,
    Notification, Document, Warning, CircleCheck
  } from '@element-plus/icons-vue'
  import { 
    getDashboardStats, 
    getStudentDistribution, 
    getTeacherDistribution,
    getCourseDistribution,
    getCollegeDistribution,
    getRecentActivities,
    getAnnouncements,
    refreshDashboardData
  } from '@/api/dashboardService'
  
  const router = useRouter()
  const authStore = useAuthStore()
  
  // 响应式数据
  const currentDate = ref('')
  const loading = ref(false)
  const selectedChartType = ref('student')
  const selectedView = ref('pie')
  const selectedRole = ref('all')
  const hoveredPoint = ref(-1)
  
  // 图表视图选项
  const chartViews = computed(() => {
    switch (selectedChartType.value) {
      case 'student':
        return [
          { label: '饼图', value: 'pie', recommended: true },
          { label: '柱状图', value: 'bar' }
        ]
      case 'college':
      case 'grade':
        return [
          { label: '柱状图', value: 'bar', recommended: true },
          { label: '饼图', value: 'pie' }
        ]
      default:
        return [
          { label: '饼图', value: 'pie' },
          { label: '柱状图', value: 'bar' },
          { label: '折线图', value: 'line' }
        ]
    }
  })
  
  
  // 总统计数据
  const totalStats = ref([
    {
      label: '学生总数',
      value: 0,
      icon: 'User',
      iconClass: 'students',
      trend: 0
    },
    {
      label: '教师总数',
      value: 0,
      icon: 'Avatar',
      iconClass: 'teachers',
      trend: 0
    },
    {
      label: '课程总数',
      value: 0,
      icon: 'Document',
      iconClass: 'courses',
      trend: 0
    },
    {
      label: '学院总数',
      value: 0,
      icon: 'School',
      iconClass: 'colleges',
      trend: 0
    }
  ])
  
  // 图表数据
  const chartData = ref({
    student: [
      { name: '男生', value: 680, percentage: 54.4, color: '#5470c6' },
      { name: '女生', value: 570, percentage: 45.6, color: '#91cc75' }
    ],
    college: [
      { name: '计算机学院', value: 320, percentage: 25.6, color: '#5470c6' },
      { name: '经济管理学院', value: 280, percentage: 22.4, color: '#91cc75' },
      { name: '文学院', value: 200, percentage: 16.0, color: '#fac858' },
      { name: '理学院', value: 180, percentage: 14.4, color: '#ee6666' },
      { name: '工学院', value: 150, percentage: 12.0, color: '#73c0de' },
      { name: '医学院', value: 120, percentage: 9.6, color: '#3ba272' }
    ],
    grade: [
      { name: '2021级', value: 350, percentage: 28.0, color: '#5470c6' },
      { name: '2022级', value: 320, percentage: 25.6, color: '#91cc75' },
      { name: '2023级', value: 300, percentage: 24.0, color: '#fac858' },
      { name: '2024级', value: 280, percentage: 22.4, color: '#ee6666' }
    ],
  })
  
  // 图表配置
  const chartConfigs = ref({
    student: {
      title: '学生性别分布',
      icon: 'User'
    },
    college: {
      title: '学院人数统计',
      icon: 'School'
    },
    grade: {
      title: '年级人数分析',
      icon: 'Calendar'
    },
  })
  
  
  // 最近活动
  const recentActivities = ref([
    {
      id: 1,
      type: 'course',
      description: '学生张三选择了《数据结构》课程',
      time: '2小时前',
      status: 'success'
    },
    {
      id: 2,
      type: 'leave',
      description: '学生李四提交了请假申请',
      time: '4小时前',
      status: 'pending'
    },
    {
      id: 3,
      type: 'grade',
      description: '教师王五录入了《高等数学》成绩',
      time: '6小时前',
      status: 'success'
    },
    {
      id: 4,
      type: 'system',
      description: '系统进行了数据备份',
      time: '1天前',
      status: 'info'
    }
  ])
  
  // 系统公告
  const announcements = ref([
    {
      id: 1,
      title: '系统维护通知',
      content: '系统将于本周末进行维护，请提前保存重要数据。',
      time: '2024-01-15',
      priority: 'high',
      read: false
    },
    {
      id: 2,
      title: '选课系统开放',
      content: '新学期选课系统已开放，请及时选择课程。',
      time: '2024-01-10',
      priority: 'medium',
      read: true
    }
  ])
  
  // 计算属性
  const currentChartData = computed(() => {
    return chartData.value[selectedChartType.value] || []
  })
  
  const currentChartConfig = computed(() => {
    return chartConfigs.value[selectedChartType.value] || {}
  })
  
  // 只显示学生统计数据
  const studentStatsOnly = computed(() => {
    return [totalStats.value[0]] // 只返回学生总数
  })
  
  const unreadAnnouncements = computed(() => {
    return announcements.value.filter(a => !a.read).length
  })
  
  // 方法
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 6) return '夜深了，注意休息！'
    if (hour < 12) return '早上好！'
    if (hour < 14) return '中午好！'
    if (hour < 18) return '下午好！'
    if (hour < 22) return '晚上好！'
    return '夜深了，注意休息！'
  }
  
  const getUserDisplayName = () => {
    if (!authStore.user) return '用户'
    
    // 如果有用户名字段，优先使用
    if (authStore.user.name) {
      return authStore.user.name
    }
    
    // 根据用户角色显示对应名称
    switch (authStore.userRole) {
      case 'admin':
        return '管理员'
      case 'teacher':
        return '教师'
      case 'student':
        return '学生'
      default:
        return '用户'
    }
  }
  
  const canAccess = (roles) => {
    return roles.includes(authStore.userRole)
  }
  
  const navigateTo = (path) => {
    router.push(path)
  }
  
  const updateChart = () => {
    // 根据图表类型自动选择最合适的视图
    switch (selectedChartType.value) {
      case 'student':
        selectedView.value = 'pie' // 性别分布用饼图
        break
      case 'college':
        selectedView.value = 'bar' // 学院统计用柱状图
        break
      case 'grade':
        selectedView.value = 'bar' // 年级分析用柱状图
        break
      default:
        selectedView.value = 'pie'
    }
  }
  
  const switchView = (view) => {
    selectedView.value = view
  }
  
  
  // 加载仪表板数据
  const loadDashboardData = async () => {
    try {
      const response = await getDashboardStats()
      console.log('仪表板数据响应:', response)
      if (response.success) {
        const data = response.data
        console.log('仪表板数据:', data)
        totalStats.value[0].value = data.totalStudents || 0
        totalStats.value[1].value = data.totalTeachers || 0
        totalStats.value[2].value = data.totalCourses || 0
        totalStats.value[3].value = data.totalColleges || 0
        
        totalStats.value[0].trend = data.trends?.students || 0
        totalStats.value[1].trend = data.trends?.teachers || 0
        totalStats.value[2].trend = data.trends?.courses || 0
        totalStats.value[3].trend = data.trends?.colleges || 0
        
        console.log('更新后的统计数据:', totalStats.value)
      } else {
        console.error('获取仪表板数据失败:', response.message)
      }
    } catch (error) {
      console.error('加载仪表板数据失败:', error)
    }
  }
  
  // 加载图表数据
  const loadChartData = async () => {
    try {
      console.log('开始加载图表数据...')
      const [studentRes, collegeRes, gradeRes] = await Promise.all([
        getStudentDistribution('gender'),
        getStudentDistribution('colleges'),
        getStudentDistribution('grades')
      ])
      
      console.log('图表数据响应:', { studentRes, collegeRes, gradeRes })
      
      if (studentRes.success) {
        const genderData = studentRes.data
        console.log('性别分布数据:', genderData)
        const total = genderData.male + genderData.female
        console.log('性别总数:', total)
        if (total > 0) {
          const malePercentage = parseFloat((genderData.male / total * 100).toFixed(1))
          const femalePercentage = parseFloat((genderData.female / total * 100).toFixed(1))
          console.log('男生百分比:', malePercentage, '女生百分比:', femalePercentage)
          chartData.value.student = [
            { name: '男生', value: genderData.male, percentage: malePercentage, color: '#5470c6' },
            { name: '女生', value: genderData.female, percentage: femalePercentage, color: '#91cc75' }
          ]
          console.log('更新后的学生图表数据:', chartData.value.student)
        } else {
          chartData.value.student = [
            { name: '男生', value: 0, percentage: 0, color: '#5470c6' },
            { name: '女生', value: 0, percentage: 0, color: '#91cc75' }
          ]
        }
      } else {
        console.error('获取性别分布数据失败:', studentRes.message)
      }
      
      if (collegeRes.success) {
        console.log('学院分布数据:', collegeRes.data)
        chartData.value.college = collegeRes.data.map((item, index) => ({
          name: item.name,
          value: item.count,
          percentage: item.percentage,
          color: getRandomColor()
        }))
        console.log('更新后的学院图表数据:', chartData.value.college)
      } else {
        console.error('获取学院分布数据失败:', collegeRes.message)
      }
      
      if (gradeRes.success) {
        console.log('年级分布数据:', gradeRes.data)
        chartData.value.grade = gradeRes.data.map((item, index) => ({
          name: item.name,
          value: item.count,
          percentage: item.percentage,
          color: getRandomColor()
        }))
        console.log('更新后的年级图表数据:', chartData.value.grade)
      } else {
        console.error('获取年级分布数据失败:', gradeRes.message)
      }
      
    } catch (error) {
      console.error('加载图表数据失败:', error)
    }
  }
  
  // 加载活动数据
  const loadActivityData = async () => {
    try {
      const [activitiesRes, announcementsRes] = await Promise.all([
        getRecentActivities(),
        getAnnouncements()
      ])
      
      if (activitiesRes.success) {
        recentActivities.value = activitiesRes.data
      }
      
      if (announcementsRes.success) {
        announcements.value = announcementsRes.data
      }
    } catch (error) {
      console.error('加载活动数据失败:', error)
    }
  }
  
  // 生成随机颜色
  const getRandomColor = () => {
    const colors = ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272', '#fc8452', '#9a60b4']
    return colors[Math.floor(Math.random() * colors.length)]
  }
  
  const refreshData = async () => {
    loading.value = true
    try {
      await refreshDashboardData()
      await loadDashboardData()
      await loadChartData()
      ElMessage.success('数据已刷新')
    } catch (error) {
      ElMessage.error('刷新失败')
    } finally {
      loading.value = false
    }
  }
  
  const refreshActivities = () => {
    ElMessage.success('活动列表已刷新')
  }
  
  const getTotalValue = () => {
    return currentChartData.value.reduce((sum, item) => sum + item.value, 0)
  }
  
  const getStartAngle = (index) => {
    let angle = 0
    for (let i = 0; i < index; i++) {
      angle += (currentChartData.value[i]?.percentage || 0) * 3.6
    }
    return angle
  }
  
  const getLinePath = () => {
    const points = getLinePoints()
    if (points.length < 2) return ''
    
    let path = `M ${points[0].x} ${points[0].y}`
    for (let i = 1; i < points.length; i++) {
      path += ` L ${points[i].x} ${points[i].y}`
    }
    return path
  }
  
  const getLinePoints = () => {
    const maxValue = Math.max(...currentChartData.value.map(item => item.value))
    const minValue = Math.min(...currentChartData.value.map(item => item.value))
    const range = maxValue - minValue
    const padding = range * 0.1 // 10% padding
    
    return currentChartData.value.map((item, index) => ({
      x: (index / (currentChartData.value.length - 1)) * 380 + 10,
      y: 190 - ((item.value - minValue + padding) / (range + padding * 2)) * 160
    }))
  }
  
  // 获取Y轴标签值
  const getYAxisValue = (index) => {
    const maxValue = Math.max(...currentChartData.value.map(item => item.value))
    const minValue = Math.min(...currentChartData.value.map(item => item.value))
    const range = maxValue - minValue
    const padding = range * 0.1
    const adjustedMin = minValue - padding
    const adjustedMax = maxValue + padding
    const adjustedRange = adjustedMax - adjustedMin
    const step = adjustedRange / 5
    const value = Math.round(adjustedMin + step * (6 - index))
    return Math.max(0, value) // 确保不为负数
  }
  
  // 获取填充区域路径
  const getAreaPath = () => {
    const points = getLinePoints()
    if (points.length < 2) return ''
    
    const maxValue = Math.max(...currentChartData.value.map(item => item.value))
    const minValue = Math.min(...currentChartData.value.map(item => item.value))
    const range = maxValue - minValue
    const padding = range * 0.1
    const adjustedMin = minValue - padding
    const adjustedRange = range + padding * 2
    const bottomY = 190 - ((adjustedMin - minValue + padding) / adjustedRange) * 160
    
    let path = `M ${points[0].x} ${bottomY}`
    path += ` L ${points[0].x} ${points[0].y}`
    
    for (let i = 1; i < points.length; i++) {
      path += ` L ${points[i].x} ${points[i].y}`
    }
    
    path += ` L ${points[points.length - 1].x} ${bottomY} Z`
    return path
  }
  
  // 获取提示框样式
  const getTooltipStyle = () => {
    if (hoveredPoint.value < 0) return {}
    
    const points = getLinePoints()
    const point = points[hoveredPoint.value]
    if (!point) return {}
    
    return {
      left: `${(point.x / 400) * 100}%`,
      top: `${(point.y / 200) * 100}%`,
      transform: 'translate(-50%, -100%)'
    }
  }
  
  const getActivityIcon = (type) => {
    const iconMap = {
      course: 'Select',
      leave: 'EditPen',
      grade: 'Document',
      system: 'Check'
    }
    return iconMap[type] || 'Check'
  }
  
  const getStatusIcon = (status) => {
    const iconMap = {
      success: 'CircleCheck',
      pending: 'Clock',
      info: 'Bell',
      warning: 'Warning'
    }
    return iconMap[status] || 'Check'
  }
  
  const getPriorityText = (priority) => {
    const textMap = {
      high: '高',
      medium: '中',
      low: '低'
    }
    return textMap[priority] || '中'
  }
  
  // 监听图表类型变化
  watch(selectedChartType, () => {
    updateChart()
  })
  
  // 初始化
  onMounted(async () => {
    console.log('Dashboard组件已挂载，开始加载数据...')
    const now = new Date()
    currentDate.value = now.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    })
    
    try {
      // 加载所有数据
      await Promise.all([
        loadDashboardData(),
        loadChartData(),
        loadActivityData()
      ])
      console.log('所有数据加载完成')
    } catch (error) {
      console.error('数据加载过程中出现错误:', error)
    }
  })
  </script>
  
  <style scoped>
  .dashboard {
    padding: 20px;
    background: #f5f7fa;
    min-height: calc(100vh - 60px);
  }
  
  .welcome-section {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 40px;
    border-radius: 8px;
    margin-bottom: 20px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
  }
  
  .welcome-section:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
  
  .welcome-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .welcome-title h1 {
    font-size: 28px;
    margin: 0 0 8px 0;
    font-weight: 600;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .welcome-subtitle {
    display: flex;
    gap: 20px;
    font-size: 14px;
    opacity: 0.95;
    font-weight: 500;
    color: #6b7280;
  }
  
  .date {
    color: white !important;
    font-size: 18px !important;
    font-weight: bold !important;
  }
  
  .greeting {
    color: white !important;
    font-size: 18px !important;
    font-weight: bold !important;
  }
  
  .welcome-stats {
    display: flex;
    gap: 20px;
  }
  
  .stat-card {
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(10px);
    border-radius: 8px;
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 15px;
    min-width: 200px;
    border: 1px solid rgba(255, 255, 255, 0.2);
    transition: all 0.3s ease;
  }
  
  .stat-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
  
  .stat-icon {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
  }
  
  .stat-icon.students {
    background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
  }
  
  .stat-icon.teachers {
    background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  }
  
  .stat-icon.courses {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  }
  
  .stat-icon.colleges {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }
  
  .stat-content {
    flex: 1;
  }
  
  .stat-number {
    font-size: 28px;
    font-weight: 600;
    margin-bottom: 5px;
    color: #ffffff;
  }
  
  .stat-label {
    font-size: 14px;
    opacity: 0.9;
    color: #ffffff;
    font-weight: 500;
  }
  
  .stat-trend {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.8rem;
    font-weight: 600;
  }
  
  .stat-trend.positive {
    color: #4CAF50;
  }
  
  .stat-trend.negative {
    color: #f44336;
  }
  
  .charts-section {
    margin-bottom: 20px;
  }
  
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
  }
  
  .section-header h2 {
    color: #1f2937;
    font-size: 28px;
    font-weight: 600;
    margin: 0 0 8px 0;
  }
  
  .chart-controls {
    display: flex;
    gap: 15px;
    align-items: center;
  }
  
  .main-chart-card {
    border-radius: 8px;
    border: none;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
  }
  
  .main-chart-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
  
  .chart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .chart-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 600;
    color: #1f2937;
    font-size: 16px;
  }
  
  .recommended-badge {
    font-size: 0.6rem;
    background: #67c23a;
    color: white;
    padding: 1px 4px;
    border-radius: 2px;
    margin-left: 4px;
    font-weight: 500;
  }
  
  .el-button.recommended {
    border-color: #67c23a;
    color: #67c23a;
  }
  
  .el-button.recommended:hover {
    background-color: #f0f9ff;
    border-color: #67c23a;
  }
  
  .chart-container {
    padding: 20px;
  }
  
  .pie-chart {
    display: flex;
    gap: 30px;
    align-items: center;
  }
  
  .pie-chart-container {
    position: relative;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: conic-gradient(
      from 0deg,
      #3498db 0deg 196deg,
      #2ecc71 196deg 360deg
    );
  }
  
  .pie-center {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    color: white;
  }
  
  .pie-total {
    font-size: 1.5rem;
    font-weight: 700;
  }
  
  .pie-label {
    font-size: 0.8rem;
    opacity: 0.8;
  }
  
  .pie-legend {
    flex: 1;
  }
  
  .legend-item {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 15px;
  }
  
  .legend-color {
    width: 12px;
    height: 12px;
    border-radius: 2px;
  }
  
  .legend-color.male {
    background: #3498db;
  }
  
  .legend-color.female {
    background: #2ecc71;
  }
  
  .legend-label {
    flex: 1;
    color: #1f2937;
    font-weight: 500;
    font-size: 14px;
  }
  
  .legend-value {
    font-weight: 600;
    color: #1f2937;
    font-size: 14px;
  }
  
  .bar-chart-container {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  
  .bar-item {
    display: flex;
    align-items: center;
    gap: 15px;
  }
  
  .bar-label {
    width: 100px;
    color: #1f2937;
    font-size: 14px;
  }
  
  .bar-track {
    flex: 1;
    height: 20px;
    background: #ecf0f1;
    border-radius: 10px;
    overflow: hidden;
  }
  
  .bar-fill {
    height: 100%;
    border-radius: 10px;
    transition: width 0.3s ease;
  }
  
  .bar-value {
    width: 60px;
    text-align: right;
    font-weight: 600;
    color: #1f2937;
    font-size: 14px;
  }
  
  .line-chart-container {
    position: relative;
    height: 300px;
    padding: 20px 40px 40px 60px;
    background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);
    border-radius: 12px;
    border: 1px solid #e8ecf7;
  }
  
  /* Y轴标签 */
  .y-axis-labels {
    position: absolute;
    left: 0;
    top: 20px;
    bottom: 40px;
    width: 50px;
  }
  
  .y-label {
    position: absolute;
    font-size: 0.75rem;
    color: #666;
    font-weight: 500;
    transform: translateY(-50%);
    text-align: right;
    width: 100%;
    padding-right: 8px;
  }
  
  /* 网格线 */
  .line-grid {
    position: absolute;
    top: 20px;
    left: 60px;
    right: 20px;
    bottom: 40px;
  }
  
  .grid-line {
    position: absolute;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent 0%, #e8ecf7 20%, #e8ecf7 80%, transparent 100%);
  }
  
  .grid-line-vertical {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1px;
    background: linear-gradient(180deg, transparent 0%, #e8ecf7 20%, #e8ecf7 80%, transparent 100%);
  }
  
  /* 折线图主体 */
  .line-path {
    position: absolute;
    top: 20px;
    left: 60px;
    right: 20px;
    bottom: 40px;
  }
  
  .line-svg {
    width: 100%;
    height: 100%;
  }
  
  /* SVG元素样式 */
  .area-fill {
    transition: opacity 0.3s ease;
  }
  
  .main-line {
    filter: drop-shadow(0 2px 4px rgba(102, 126, 234, 0.2));
    transition: all 0.3s ease;
  }
  
  .data-point {
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .data-point:hover,
  .data-point.active {
    r: 8;
    filter: drop-shadow(0 4px 8px rgba(102, 126, 234, 0.4));
  }
  
  .point-glow {
    transition: all 0.3s ease;
    opacity: 0;
  }
  
  .point-glow.active {
    opacity: 0.6;
    r: 16;
  }
  
  /* X轴标签 */
  .x-axis-labels {
    position: absolute;
    bottom: 0;
    left: 60px;
    right: 20px;
    height: 40px;
    display: flex;
    justify-content: space-between;
  }
  
  .x-label {
    position: absolute;
    font-size: 0.8rem;
    color: #666;
    font-weight: 500;
    transform: translateX(-50%);
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 4px;
    transition: all 0.3s ease;
  }
  
  .x-label:hover {
    background: rgba(102, 126, 234, 0.1);
    color: #667eea;
  }
  
  /* 提示框 */
  .tooltip {
    position: absolute;
    z-index: 1000;
    pointer-events: none;
  }
  
  .tooltip-content {
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 8px 12px;
    border-radius: 6px;
    font-size: 0.8rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  .tooltip-title {
    font-weight: 600;
    margin-bottom: 2px;
  }
  
  .tooltip-value {
    font-size: 0.9rem;
    font-weight: 700;
    color: #667eea;
    margin-bottom: 2px;
  }
  
  .tooltip-percentage {
    font-size: 0.75rem;
    opacity: 0.8;
  }
  
  
  
  .activity-section {
    margin-bottom: 20px;
  }
  
  .activity-card,
  .announcement-card {
    border-radius: 8px;
    border: none;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
  }
  
  .activity-card:hover,
  .announcement-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
  
  .card-header {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 600;
    color: #1f2937;
    font-size: 16px;
  }
  
  .announcement-badge {
    margin-left: auto;
  }
  
  .activity-list {
    max-height: 300px;
    overflow-y: auto;
  }
  
  .activity-item {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 15px 0;
    border-bottom: 1px solid #f0f0f0;
  }
  
  .activity-item:last-child {
    border-bottom: none;
  }
  
  .activity-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
  }
  
  .activity-icon.course {
    background: linear-gradient(135deg, #4CAF50, #45a049);
  }
  
  .activity-icon.leave {
    background: linear-gradient(135deg, #FF9800, #F57C00);
  }
  
  .activity-icon.grade {
    background: linear-gradient(135deg, #2196F3, #1976D2);
  }
  
  .activity-icon.system {
    background: linear-gradient(135deg, #9C27B0, #7B1FA2);
  }
  
  .activity-content {
    flex: 1;
  }
  
  .activity-text {
    margin: 0 0 5px 0;
    color: #1f2937;
    font-size: 14px;
  }
  
  .activity-time {
    color: #6b7280;
    font-size: 12px;
  }
  
  .activity-status {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
  }
  
  .activity-status.success {
    background: #4CAF50;
    color: white;
  }
  
  .activity-status.pending {
    background: #FF9800;
    color: white;
  }
  
  .activity-status.info {
    background: #2196F3;
    color: white;
  }
  
  .announcement-list {
    max-height: 300px;
    overflow-y: auto;
  }
  
  .announcement-item {
    padding: 15px 0;
    border-bottom: 1px solid #f0f0f0;
  }
  
  .announcement-item:last-child {
    border-bottom: none;
  }
  
  .announcement-item.unread {
    background: #f8f9fa;
    border-radius: 8px;
    padding: 15px;
    margin-bottom: 10px;
  }
  
  .announcement-content h4 {
    margin: 0 0 8px 0;
    color: #1f2937;
    font-size: 16px;
    font-weight: 600;
  }
  
  .announcement-content p {
    margin: 0 0 8px 0;
    color: #6b7280;
    font-size: 14px;
    line-height: 1.4;
  }
  
  .announcement-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .announcement-time {
    color: #6b7280;
    font-size: 12px;
  }
  
  .announcement-priority {
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 600;
  }
  
  .announcement-priority.high {
    background: #ffebee;
    color: #c62828;
  }
  
  .announcement-priority.medium {
    background: #fff3e0;
    color: #ef6c00;
  }
  
  .announcement-priority.low {
    background: #e8f5e8;
    color: #2e7d32;
  }
  
  /* 响应式设计 */
  @media (max-width: 768px) {
    .dashboard {
      padding: 10px;
    }
    
    .welcome-content {
      flex-direction: column;
      gap: 20px;
    }
    
    .welcome-stats {
      flex-wrap: wrap;
      gap: 15px;
    }
    
    .stat-card {
      min-width: 150px;
    }
    
    .section-header {
      flex-direction: column;
      gap: 15px;
      align-items: flex-start;
    }
    
    .chart-controls {
      flex-direction: column;
      gap: 10px;
    }
    
    .pie-chart {
      flex-direction: column;
      gap: 20px;
    }
    
    .action-content {
      padding: 15px;
    }
  }
  </style>