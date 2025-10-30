<template>
    <div class="exam-schedule-page">
      <div class="page-header">
        <h2>考试安排</h2>
        <p>查看本学期考试时间安排</p>
      </div>
  
      <!-- 筛选条件 -->
      <el-card class="filter-card" shadow="never">
        <el-form :model="filterForm" inline>
          <el-form-item label="学期">
            <el-select v-model="filterForm.semester" placeholder="选择学期" clearable>
              <el-option label="2024-1" value="2024-1" />
              <el-option label="2023-2" value="2023-2" />
              <el-option label="2023-1" value="2023-1" />
            </el-select>
          </el-form-item>
          <el-form-item label="考试类型">
            <el-select v-model="filterForm.examType" placeholder="选择类型" clearable>
              <el-option label="期末考试" value="final" />
              <el-option label="期中考试" value="midterm" />
              <el-option label="随堂测验" value="quiz" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="searchExams">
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
  
      <!-- 考试列表 -->
      <el-card class="table-card" shadow="never">
        <el-table :data="filteredExams" v-loading="loading" stripe>
          <el-table-column prop="courseCode" label="课程代码" width="120" />
          <el-table-column prop="courseName" label="课程名称" width="200" />
          <el-table-column prop="examType" label="考试类型" width="100">
            <template #default="{ row }">
              <el-tag :type="getExamTypeTag(row.examType)">
                {{ getExamTypeText(row.examType) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="examDate" label="考试日期" width="120" />
          <el-table-column prop="examTime" label="考试时间" width="150" />
          <el-table-column prop="location" label="考试地点" width="150" />
          <el-table-column prop="duration" label="考试时长" width="100" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="getStatusTag(row.status)">
                {{ getStatusText(row.status) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="120">
            <template #default="{ row }">
              <el-button type="primary" size="small" @click="viewExamDetail(row)">
                详情
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
  
      <!-- 考试详情对话框 -->
      <el-dialog v-model="showDetailDialog" title="考试详情" width="600px">
        <div v-if="selectedExam" class="exam-detail">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="课程代码">{{ selectedExam.courseCode }}</el-descriptions-item>
            <el-descriptions-item label="课程名称">{{ selectedExam.courseName }}</el-descriptions-item>
            <el-descriptions-item label="考试类型">{{ getExamTypeText(selectedExam.examType) }}</el-descriptions-item>
            <el-descriptions-item label="考试日期">{{ selectedExam.examDate }}</el-descriptions-item>
            <el-descriptions-item label="考试时间">{{ selectedExam.examTime }}</el-descriptions-item>
            <el-descriptions-item label="考试地点">{{ selectedExam.location }}</el-descriptions-item>
            <el-descriptions-item label="考试时长">{{ selectedExam.duration }}</el-descriptions-item>
            <el-descriptions-item label="座位号">{{ selectedExam.seatNumber }}</el-descriptions-item>
            <el-descriptions-item label="监考老师">{{ selectedExam.proctor }}</el-descriptions-item>
            <el-descriptions-item label="状态">{{ getStatusText(selectedExam.status) }}</el-descriptions-item>
          </el-descriptions>
          
          <div class="exam-notes" v-if="selectedExam.notes">
            <h4>注意事项</h4>
            <p>{{ selectedExam.notes }}</p>
          </div>
        </div>
      </el-dialog>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { ElMessage } from 'element-plus'
  import { Search, Refresh } from '@element-plus/icons-vue'
  
  // 筛选表单
  const filterForm = reactive({
    semester: '',
    examType: ''
  })
  
  // 加载状态
  const loading = ref(false)
  
  // 考试数据
  const exams = ref([
    {
      id: 1,
      courseCode: 'CS101',
      courseName: '计算机基础',
      examType: 'final',
      examDate: '2024-06-15',
      examTime: '09:00-11:00',
      location: 'A101',
      duration: '120分钟',
      seatNumber: 'A101-15',
      proctor: '张教授',
      status: 'upcoming',
      semester: '2024-1',
      notes: '请携带学生证和身份证，提前15分钟到达考场'
    },
    {
      id: 2,
      courseCode: 'CS102',
      courseName: '数据结构',
      examType: 'final',
      examDate: '2024-06-18',
      examTime: '14:00-16:00',
      location: 'A102',
      duration: '120分钟',
      seatNumber: 'A102-08',
      proctor: '李老师',
      status: 'upcoming',
      semester: '2024-1',
      notes: '允许携带一张A4纸作为参考资料'
    },
    {
      id: 3,
      courseCode: 'CS103',
      courseName: '算法设计',
      examType: 'final',
      examDate: '2024-06-20',
      examTime: '09:00-11:00',
      location: 'A103',
      duration: '120分钟',
      seatNumber: 'A103-12',
      proctor: '王老师',
      status: 'upcoming',
      semester: '2024-1',
      notes: '上机考试，请提前熟悉编程环境'
    },
    {
      id: 4,
      courseCode: 'MATH101',
      courseName: '高等数学',
      examType: 'final',
      examDate: '2023-12-20',
      examTime: '09:00-11:00',
      location: 'B201',
      duration: '120分钟',
      seatNumber: 'B201-20',
      proctor: '刘老师',
      status: 'completed',
      semester: '2023-2',
      notes: '考试已结束'
    },
    {
      id: 5,
      courseCode: 'ENG101',
      courseName: '英语写作',
      examType: 'final',
      examDate: '2023-12-15',
      examTime: '14:00-16:00',
      location: 'C301',
      duration: '120分钟',
      seatNumber: 'C301-05',
      proctor: '陈老师',
      status: 'completed',
      semester: '2023-2',
      notes: '考试已结束'
    }
  ])
  
  // 详情对话框
  const showDetailDialog = ref(false)
  const selectedExam = ref(null)
  
  // 筛选后的考试数据
  const filteredExams = computed(() => {
    let result = exams.value
    
    if (filterForm.semester) {
      result = result.filter(exam => exam.semester === filterForm.semester)
    }
    
    if (filterForm.examType) {
      result = result.filter(exam => exam.examType === filterForm.examType)
    }
    
    return result
  })
  
  // 获取考试类型标签
  const getExamTypeTag = (type) => {
    const tagMap = {
      'final': 'danger',
      'midterm': 'warning',
      'quiz': 'info'
    }
    return tagMap[type] || 'info'
  }
  
  // 获取考试类型文本
  const getExamTypeText = (type) => {
    const textMap = {
      'final': '期末考试',
      'midterm': '期中考试',
      'quiz': '随堂测验'
    }
    return textMap[type] || type
  }
  
  // 获取状态标签
  const getStatusTag = (status) => {
    const tagMap = {
      'upcoming': 'warning',
      'completed': 'success',
      'cancelled': 'danger'
    }
    return tagMap[status] || 'info'
  }
  
  // 获取状态文本
  const getStatusText = (status) => {
    const textMap = {
      'upcoming': '即将开始',
      'completed': '已完成',
      'cancelled': '已取消'
    }
    return textMap[status] || status
  }
  
  // 搜索考试
  const searchExams = () => {
    ElMessage.success('搜索完成')
  }
  
  // 重置筛选
  const resetFilter = () => {
    filterForm.semester = ''
    filterForm.examType = ''
    ElMessage.success('筛选条件已重置')
  }
  
  // 查看考试详情
  const viewExamDetail = (exam) => {
    selectedExam.value = exam
    showDetailDialog.value = true
  }
  
  onMounted(() => {
    // 页面加载时获取数据
    console.log('考试安排页面加载完成')
  })
  </script>
  
  <style scoped>
  .exam-schedule-page {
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
  
  .filter-card {
    margin-bottom: 20px;
  }
  
  .table-card {
    margin-bottom: 20px;
  }
  
  .exam-detail {
    padding: 20px 0;
  }
  
  .exam-notes {
    margin-top: 20px;
    padding: 15px;
    background: #f5f7fa;
    border-radius: 6px;
  }
  
  .exam-notes h4 {
    margin: 0 0 10px 0;
    color: #303133;
    font-size: 16px;
  }
  
  .exam-notes p {
    margin: 0;
    color: #606266;
    line-height: 1.6;
  }
  </style>