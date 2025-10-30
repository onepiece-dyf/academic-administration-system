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
              <div class="chart-placeholder">
                <el-icon><TrendCharts /></el-icon>
                <p>GPA趋势图表</p>
                <small>显示各学期GPA变化趋势</small>
              </div>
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
              <div class="chart-placeholder">
                <el-icon><PieChart /></el-icon>
                <p>成绩分布图表</p>
                <small>显示各等级成绩分布情况</small>
              </div>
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
  import { TrendCharts, Trophy, Document, Star, PieChart } from '@element-plus/icons-vue'
  
  // 当前标签页
  const activeTab = ref('semester')
  
  // 学生统计信息
  const studentStats = computed(() => {
    return {
      averageGPA: '3.50',
      classRank: '3/4',
      totalCourses: '8',
      totalCredits: '25'
    }
  })
  
  // 学期分析数据
  const semesterAnalysis = ref([
    {
      semester: '2023-1',
      courses: 2,
      credits: 6,
      averageScore: 88.5,
      averageGPA: 3.5,
      rank: '3/4',
      trend: 'stable'
    },
    {
      semester: '2023-2',
      courses: 3,
      credits: 9,
      averageScore: 88.3,
      averageGPA: 3.5,
      rank: '3/4',
      trend: 'stable'
    },
    {
      semester: '2024-1',
      courses: 3,
      credits: 10,
      averageScore: 0,
      averageGPA: 0,
      rank: '进行中',
      trend: 'progress'
    }
  ])
  
  // 课程类型分析数据
  const courseTypeAnalysis = ref([
    {
      type: '必修课',
      courses: 6,
      credits: 19,
      averageScore: 88.2,
      averageGPA: 3.5,
      performance: '良好'
    },
    {
      type: '选修课',
      courses: 2,
      credits: 6,
      averageScore: 88.5,
      averageGPA: 3.5,
      performance: '良好'
    }
  ])
  
  // 成绩等级分析数据
  const gradeLevelAnalysis = ref([
    { grade: 'A', count: 1, percentage: '20%', credits: 4, gpa: 4.0 },
    { grade: 'A-', count: 1, percentage: '20%', credits: 3, gpa: 3.7 },
    { grade: 'B+', count: 2, percentage: '40%', credits: 5, gpa: 3.4 },
    { grade: 'B', count: 1, percentage: '20%', credits: 3, gpa: 3.0 }
  ])
  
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
  
  onMounted(() => {
    console.log('成绩分析页面加载完成')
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