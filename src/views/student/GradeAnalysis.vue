<template>
    <div class="grade-analysis-page">
      <div class="page-header">
        <h2>成绩分析</h2>
        <p>分析你的学习成绩趋势和分布</p>
      </div>
  
      <!-- 统计卡片 -->
      <el-row :gutter="20" class="stats-row">
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon gpa-icon">
                <el-icon><TrendCharts /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ studentStats.averageGPA }}</h3>
                <p>平均GPA</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon rank-icon">
                <el-icon><Trophy /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ studentStats.classRank }}</h3>
                <p>班级排名</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon courses-icon">
                <el-icon><Document /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ studentStats.totalCourses }}</h3>
                <p>已修课程</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon credits-icon">
                <el-icon><Star /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ studentStats.totalCredits }}</h3>
                <p>已修学分</p>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
  
      <!-- 分析图表区域 -->
      <el-row :gutter="20" class="charts-row">
        <el-col :span="12">
          <el-card class="chart-card" shadow="never">
            <template #header>
              <div class="card-header">
                <span>GPA趋势图</span>
              </div>
            </template>
            <div class="chart-container">
              <vue-echarts :option="gpaTrendOption" style="width:100%;height:300px" autoresize />
            </div>
          </el-card>
        </el-col>
        <el-col :span="12">
          <el-card class="chart-card" shadow="never">
            <template #header>
              <div class="card-header">
                <span>成绩分布图</span>
              </div>
            </template>
            <div class="chart-container">
              <vue-echarts :option="typePieOption" style="width:100%;height:300px" autoresize />
            </div>
          </el-card>
        </el-col>
      </el-row>
  
      <!-- 详细分析 -->
      <el-card class="analysis-card" shadow="never">
        <template #header>
          <div class="card-header">
            <span>详细分析</span>
          </div>
        </template>
        
        <el-tabs v-model="activeTab" type="card">
          <el-tab-pane label="学期分析" name="semester">
            <el-table :data="semesterAnalysis" stripe>
              <el-table-column prop="semester" label="学期" width="120" />
              <el-table-column prop="courses" label="课程数" width="100" />
              <el-table-column prop="credits" label="学分" width="100" />
              <el-table-column prop="averageScore" label="平均分" width="100" />
              <el-table-column prop="averageGPA" label="平均GPA" width="100" />
              <el-table-column prop="rank" label="排名" width="100" />
              <el-table-column prop="trend" label="趋势" width="100">
                <template #default="{ row }">
                  <el-tag :type="getTrendTag(row.trend)">
                    {{ getTrendText(row.trend) }}
                  </el-tag>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          
          <el-tab-pane label="课程类型分析" name="courseType">
            <el-table :data="courseTypeAnalysis" stripe>
              <el-table-column prop="type" label="课程类型" width="120" />
              <el-table-column prop="courses" label="课程数" width="100" />
              <el-table-column prop="credits" label="学分" width="100" />
              <el-table-column prop="averageScore" label="平均分" width="100" />
              <el-table-column prop="averageGPA" label="平均GPA" width="100" />
              <el-table-column prop="performance" label="表现评价" width="120">
                <template #default="{ row }">
                  <el-tag :type="getPerformanceTag(row.performance)">
                    {{ row.performance }}
                  </el-tag>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          
          <el-tab-pane label="成绩等级分析" name="gradeLevel">
            <el-table :data="gradeLevelAnalysis" stripe>
              <el-table-column prop="grade" label="成绩等级" width="120" />
              <el-table-column prop="count" label="课程数" width="100" />
              <el-table-column prop="percentage" label="占比" width="100" />
              <el-table-column prop="credits" label="学分" width="100" />
              <el-table-column prop="gpa" label="GPA" width="100" />
            </el-table>
          </el-tab-pane>
        </el-tabs>
      </el-card>
  
      <!-- 学习建议 -->
      <el-card class="suggestion-card" shadow="never">
        <template #header>
          <div class="card-header">
            <span>学习建议</span>
          </div>
        </template>
        
        <div class="suggestions">
          <el-alert
            v-for="(suggestion, index) in suggestions"
            :key="index"
            :title="suggestion.title"
            :description="suggestion.description"
            :type="suggestion.type"
            :closable="false"
            class="suggestion-item"
          />
        </div>
      </el-card>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { TrendCharts, Trophy, Document, Star } from '@element-plus/icons-vue'
  import { use } from 'echarts/core'
  import { CanvasRenderer } from 'echarts/renderers'
  import { LineChart, PieChart } from 'echarts/charts'
  import { GridComponent, TooltipComponent, LegendComponent, TitleComponent } from 'echarts/components'
  import VueECharts from 'vue-echarts'
  
  use([
    CanvasRenderer,
    LineChart,
    PieChart,
    GridComponent,
    TooltipComponent,
    LegendComponent,
    TitleComponent
  ])

  // 当前标签页
  const activeTab = ref('semester')
  
  // ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓ ⬇ 实时数据加载&分析 ⬇ ↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓↓
  import realDatabaseService from '@/api/realDatabase'
  const grades = ref([])
  const loading = ref(false)

  // 统计信息
  const studentStats = computed(() => {
    const validGrades = grades.value.filter(g => g && typeof g.gpa === 'number')
    const totalCredits = validGrades.reduce((sum, g) => sum + (g.credits || 0), 0)
    const totalCourses = validGrades.length
    const avgGPA = totalCourses > 0 ? (validGrades.reduce((sum, g) => sum + (g.gpa || 0), 0) / totalCourses).toFixed(2) : '0.00'
    // 假设排名/总人数为3/4（如需精细化可做排行榜）
    return {
      averageGPA: avgGPA,
      classRank: '3/4',
      totalCourses,
      totalCredits
    }
  })

  // 动态学期分析
  const semesterAnalysis = computed(() => {
    const gradesList = grades.value || []
    // 全部学期
    const semesters = [...new Set(gradesList.map(g => g?.semester).filter(Boolean))].sort()
    return semesters.map(semester => {
      const semesterGrades = gradesList.filter(g => g.semester === semester)
      const courses = semesterGrades.length
      const credits = semesterGrades.reduce((sum, g) => sum + (g.credits || 0), 0)
      const avgScore = semesterGrades.length > 0 ? (semesterGrades.reduce((sum, g) => sum + (g.score || 0), 0) / courses).toFixed(1) : 0
      const avgGPA = semesterGrades.length > 0 ? (semesterGrades.reduce((sum, g) => sum + (g.gpa || 0), 0) / courses).toFixed(2) : 0
      return {
        semester,
        courses,
        credits,
        averageScore: avgScore,
        averageGPA: avgGPA,
        rank: '3/4', // demo 默认
        trend: 'stable' // demo 默认
      }
    })
  })

  // 动态课程类型分析
  const courseTypeAnalysis = computed(() => {
    const gradesList = grades.value || []
    const typeMap = { required: '必修课', elective: '选修课', practical: '实践课' }
    // 分类计数
    const ret = []
    let typeCounter = {}
    gradesList.forEach(g => {
      let t = g.course_type || g.type
      let displayType = typeMap[t] || '其他'
      if (!typeCounter[displayType]) typeCounter[displayType] = []
      typeCounter[displayType].push(g)
    })
    Object.entries(typeCounter).forEach(([type, arr]) => {
      const courses = arr.length
      const credits = arr.reduce((sum, g) => sum + (g.credits || 0), 0)
      const averageScore = courses > 0 ? (arr.reduce((sum, g) => sum + (g.score || 0), 0) / courses).toFixed(1) : 0
      const averageGPA = courses > 0 ? (arr.reduce((sum, g) => sum + (g.gpa || 0), 0) / courses).toFixed(2) : 0
      // 简化评价
      let performance = averageGPA >= 3.7 ? '优秀' : averageGPA >= 3.0 ? '良好' : averageGPA >= 2.0 ? '一般' : '需改进'
      ret.push({ type, courses, credits, averageScore, averageGPA, performance })
    })
    return ret
  })

  // 动态等级分布统计
  const gradeLevelAnalysis = computed(() => {
    const gradesList = grades.value || []
    if (!gradesList.length) return []
    const levels = {}
    gradesList.forEach(g => {
      if (!levels[g.grade]) levels[g.grade] = []
      levels[g.grade].push(g)
    })
    const total = gradesList.length
    return Object.entries(levels).map(([grade, arr]) => {
      const count = arr.length
      const credits = arr.reduce((sum, g) => sum + (g.credits || 0), 0)
      const gpa = count > 0 ? (arr.reduce((sum, g) => sum + (g.gpa || 0), 0) / count).toFixed(2) : 0
      const percent = ((count / total) * 100).toFixed(1) + '%'
      return { grade, count, percentage: percent, credits, gpa }
    })
  })

  // 学习建议
  const suggestions = ref([
    {
      title: '保持良好势头',
      description: '你的学习成绩整体表现良好，GPA保持在3.5左右，班级排名第3位。继续保持当前的学习状态。',
      type: 'success'
    },
    {
      title: '加强薄弱科目',
      description: '建议在数学和物理等基础课程上多下功夫，这些课程对后续专业课程学习很重要。',
      type: 'warning'
    },
    {
      title: '提升学习效率',
      description: '可以尝试制定更详细的学习计划，合理安排时间，提高学习效率。',
      type: 'info'
    }
  ])
  
  // 获取趋势标签
  const getTrendTag = (trend) => {
    const tagMap = {
      'up': 'success',
      'down': 'danger',
      'stable': 'info',
      'progress': 'warning'
    }
    return tagMap[trend] || 'info'
  }
  
  // 获取趋势文本
  const getTrendText = (trend) => {
    const textMap = {
      'up': '上升',
      'down': '下降',
      'stable': '稳定',
      'progress': '进行中'
    }
    return textMap[trend] || trend
  }
  
  // 获取表现标签
  const getPerformanceTag = (performance) => {
    const tagMap = {
      '优秀': 'success',
      '良好': 'info',
      '一般': 'warning',
      '需改进': 'danger'
    }
    return tagMap[performance] || 'info'
  }

  const gpaTrendOption = computed(() => {
    const data = semesterAnalysis.value
    const semesters = data.map(item => item.semester)
    const gpas = data.map(item => parseFloat(item.averageGPA))
    return {
      title: { text: 'GPA趋势', left: 'center', top: 10, textStyle: { fontSize: 16 } },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: semesters, boundaryGap: false },
      yAxis: { type: 'value', min: 0, max: 4.5 },
      series: [
        {
          name: '平均GPA',
          type: 'line',
          smooth: true,
          data: gpas,
          lineStyle: { color: '#667eea', width: 3 },
          itemStyle: { color: '#667eea' },
          areaStyle: { color: 'rgba(102, 126, 234, 0.18)' }
        }
      ],
      grid: { left: 40, right: 20, top: 40, bottom: 30 },
    }
  })

  const typePieOption = computed(() => {
    const data = courseTypeAnalysis.value
    return {
      title: { text: '成绩分布', left: 'center', top: 10, textStyle: { fontSize: 16 } },
      tooltip: { trigger: 'item', formatter: '{b}: {c} 门 ({d}%)' },
      legend: { bottom: 'bottom', left: 'center' },
      series: [
        {
          name: '课程类型',
          type: 'pie',
          radius: ['35%', '65%'],
          avoidLabelOverlap: false,
          itemStyle: { borderRadius: 6, borderColor: '#fff', borderWidth: 2 },
          label: { show: true, formatter: '{b}: {c}门' },
          data: data.map(item => ({ value: item.courses, name: item.type }))
        }
      ]
    }
  })
  
  // 挂载时加载真实成绩
  onMounted(async () => {
    loading.value = true
    const studentId = 1 // 张明
    const [gradesData, teachers, allCourses] = await Promise.all([
      realDatabaseService.getStudentGrades(studentId),
      realDatabaseService.getTeachers(),
      realDatabaseService.getAllCourses()
    ])
    // 完善成绩所有字段
    const teacherMap = new Map((teachers || []).map(t => [t.id, t.name]))
    const courseMap = new Map((allCourses || []).map(c => [c.id, c]))
    grades.value = (gradesData || []).map(g => {
      const course = courseMap.get(g.course_id) || {}
      return {
        ...g,
        course_code: g.course_code || course.course_code || course.code || '',
        course_name: g.course_name || course.course_name || course.name || '',
        credits: typeof g.credits === 'number' ? g.credits : course.credits || 0,
        course_type: course.course_type || course.type || '',
        semester: g.semester || course.semester || '',
        teacher: teacherMap.get(g.teacher_id) || '',
      }
    })
    loading.value = false
  })
  </script>
  
  <style scoped>
  .grade-analysis-page {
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
  
  .gpa-icon {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }
  
  .rank-icon {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  }
  
  .courses-icon {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  }
  
  .credits-icon {
    background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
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
  
  .charts-row {
    margin-bottom: 20px;
  }
  
  .chart-card {
    border-radius: 8px;
  }
  
  .card-header {
    font-weight: 600;
    color: #303133;
  }
  
  .chart-container {
    height: 300px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .chart-placeholder {
    text-align: center;
    color: #909399;
  }
  
  .chart-placeholder .el-icon {
    font-size: 48px;
    margin-bottom: 10px;
  }
  
  .chart-placeholder p {
    margin: 0 0 5px 0;
    font-size: 16px;
  }
  
  .chart-placeholder small {
    font-size: 12px;
  }
  
  .analysis-card {
    margin-bottom: 20px;
    border-radius: 8px;
  }
  
  .suggestion-card {
    border-radius: 8px;
  }
  
  .suggestions {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  
  .suggestion-item {
    border-radius: 6px;
  }
  </style>