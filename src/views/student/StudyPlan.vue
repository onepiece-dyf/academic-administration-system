<template>
    <div class="study-plan-page">
      <div class="page-header">
        <h2>学习计划</h2>
        <p>制定和管理你的学习计划</p>
      </div>
  
      <!-- 统计卡片 -->
      <el-row :gutter="20" class="stats-row">
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon total-icon">
                <el-icon><List /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.totalPlans }}</h3>
                <p>总计划数</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon active-icon">
                <el-icon><Clock /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.activePlans }}</h3>
                <p>进行中</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon completed-icon">
                <el-icon><Check /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.completedPlans }}</h3>
                <p>已完成</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon progress-icon">
                <el-icon><TrendCharts /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.completionRate }}%</h3>
                <p>完成率</p>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
  
      <!-- 操作区域 -->
      <el-card class="action-card" shadow="never">
        <template #header>
          <div class="card-header">
            <span>学习计划管理</span>
            <div class="header-actions">
              <el-button type="primary" @click="showAddDialog = true">
                <el-icon><Plus /></el-icon>
                新建计划
              </el-button>
              <el-button @click="refreshPlans">
                <el-icon><Refresh /></el-icon>
                刷新
              </el-button>
            </div>
          </div>
        </template>
        
        <!-- 筛选条件 -->
        <el-form :model="filterForm" inline class="filter-form">
          <el-form-item label="计划状态">
            <el-select v-model="filterForm.status" placeholder="选择状态" clearable>
              <el-option label="全部" value="" />
              <el-option label="进行中" value="active" />
              <el-option label="已完成" value="completed" />
              <el-option label="已暂停" value="paused" />
              <el-option label="已取消" value="cancelled" />
            </el-select>
          </el-form-item>
          <el-form-item label="计划类型">
            <el-select v-model="filterForm.type" placeholder="选择类型" clearable>
              <el-option label="全部" value="" />
              <el-option label="课程学习" value="course" />
              <el-option label="考试准备" value="exam" />
              <el-option label="技能提升" value="skill" />
              <el-option label="项目实践" value="project" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="searchPlans">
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
  
      <!-- 计划列表 -->
      <el-card class="plans-card" shadow="never">
        <el-table :data="filteredPlans" v-loading="loading" stripe>
          <el-table-column prop="title" label="计划标题" width="200" />
          <el-table-column prop="type" label="计划类型" width="120">
            <template #default="{ row }">
              <el-tag :type="getTypeTag(row.type)">
                {{ getTypeText(row.type) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="priority" label="优先级" width="100">
            <template #default="{ row }">
              <el-tag :type="getPriorityTag(row.priority)">
                {{ getPriorityText(row.priority) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="startDate" label="开始日期" width="120" />
          <el-table-column prop="endDate" label="结束日期" width="120" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="getStatusTag(row.status)">
                {{ getStatusText(row.status) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="progress" label="进度" width="150">
            <template #default="{ row }">
              <el-progress :percentage="row.progress" :status="getProgressStatus(row.progress)" />
            </template>
          </el-table-column>
          <el-table-column label="操作" width="200">
            <template #default="{ row }">
              <el-button type="primary" size="small" @click="viewPlanDetail(row)">
                详情
              </el-button>
              <el-button type="success" size="small" @click="editPlan(row)">
                编辑
              </el-button>
              <el-button type="danger" size="small" @click="deletePlan(row)">
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
  
      <!-- 添加/编辑计划对话框 -->
      <el-dialog v-model="showAddDialog" :title="editingPlan ? '编辑计划' : '新建计划'" width="600px">
        <el-form :model="planForm" :rules="planRules" ref="planFormRef" label-width="100px">
          <el-form-item label="计划标题" prop="title">
            <el-input v-model="planForm.title" placeholder="请输入计划标题" />
          </el-form-item>
          <el-form-item label="计划类型" prop="type">
            <el-select v-model="planForm.type" placeholder="选择计划类型">
              <el-option label="课程学习" value="course" />
              <el-option label="考试准备" value="exam" />
              <el-option label="技能提升" value="skill" />
              <el-option label="项目实践" value="project" />
            </el-select>
          </el-form-item>
          <el-form-item label="优先级" prop="priority">
            <el-select v-model="planForm.priority" placeholder="选择优先级">
              <el-option label="高" value="high" />
              <el-option label="中" value="medium" />
              <el-option label="低" value="low" />
            </el-select>
          </el-form-item>
          <el-form-item label="开始日期" prop="startDate">
            <el-date-picker v-model="planForm.startDate" type="date" placeholder="选择开始日期" />
          </el-form-item>
          <el-form-item label="结束日期" prop="endDate">
            <el-date-picker v-model="planForm.endDate" type="date" placeholder="选择结束日期" />
          </el-form-item>
          <el-form-item label="计划描述" prop="description">
            <el-input v-model="planForm.description" type="textarea" :rows="4" placeholder="请输入计划描述" />
          </el-form-item>
          <el-form-item label="目标" prop="goals">
            <el-input v-model="planForm.goals" type="textarea" :rows="3" placeholder="请输入学习目标" />
          </el-form-item>
        </el-form>
        
        <template #footer>
          <el-button @click="showAddDialog = false">取消</el-button>
          <el-button type="primary" @click="savePlan">保存</el-button>
        </template>
      </el-dialog>
  
      <!-- 计划详情对话框 -->
      <el-dialog v-model="showDetailDialog" title="计划详情" width="700px">
        <div v-if="selectedPlan" class="plan-detail">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="计划标题">{{ selectedPlan.title }}</el-descriptions-item>
            <el-descriptions-item label="计划类型">{{ getTypeText(selectedPlan.type) }}</el-descriptions-item>
            <el-descriptions-item label="优先级">{{ getPriorityText(selectedPlan.priority) }}</el-descriptions-item>
            <el-descriptions-item label="状态">{{ getStatusText(selectedPlan.status) }}</el-descriptions-item>
            <el-descriptions-item label="开始日期">{{ selectedPlan.startDate }}</el-descriptions-item>
            <el-descriptions-item label="结束日期">{{ selectedPlan.endDate }}</el-descriptions-item>
            <el-descriptions-item label="进度">{{ selectedPlan.progress }}%</el-descriptions-item>
            <el-descriptions-item label="创建时间">{{ selectedPlan.createdAt }}</el-descriptions-item>
          </el-descriptions>
          
          <div class="plan-content">
            <h4>计划描述</h4>
            <p>{{ selectedPlan.description }}</p>
            
            <h4>学习目标</h4>
            <p>{{ selectedPlan.goals }}</p>
            
            <h4>进度记录</h4>
            <el-timeline>
              <el-timeline-item
                v-for="(record, index) in selectedPlan.progressRecords"
                :key="index"
                :timestamp="record.date"
                :type="record.type"
              >
                {{ record.content }}
              </el-timeline-item>
            </el-timeline>
          </div>
        </div>
      </el-dialog>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { ElMessage, ElMessageBox } from 'element-plus'
  import { Plus, Refresh, Search, List, Clock, Check, TrendCharts } from '@element-plus/icons-vue'
  
  // 响应式数据
  const loading = ref(false)
  const showAddDialog = ref(false)
  const showDetailDialog = ref(false)
  const editingPlan = ref(null)
  const selectedPlan = ref(null)
  
  // 筛选表单
  const filterForm = reactive({
    status: '',
    type: ''
  })
  
  // 计划表单
  const planForm = reactive({
    title: '',
    type: '',
    priority: '',
    startDate: '',
    endDate: '',
    description: '',
    goals: ''
  })
  
  // 表单验证规则
  const planRules = {
    title: [{ required: true, message: '请输入计划标题', trigger: 'blur' }],
    type: [{ required: true, message: '请选择计划类型', trigger: 'change' }],
    priority: [{ required: true, message: '请选择优先级', trigger: 'change' }],
    startDate: [{ required: true, message: '请选择开始日期', trigger: 'change' }],
    endDate: [{ required: true, message: '请选择结束日期', trigger: 'change' }]
  }
  
  // 计划数据
  const plans = ref([
    {
      id: 1,
      title: '数据结构与算法深入学习',
      type: 'course',
      priority: 'high',
      startDate: '2025-09-15',
      endDate: '2026-01-15',
      status: 'active',
      progress: 45,
      description: '深入学习数据结构与算法，掌握各种数据结构的实现和应用',
      goals: '1. 掌握线性表、栈、队列的实现\n2. 理解树和图的基本操作\n3. 学会常见排序和查找算法',
      createdAt: '2025-09-10 09:00:00',
      progressRecords: [
        { date: '2025-09-15', content: '开始学习线性表', type: 'primary' },
        { date: '2025-10-01', content: '完成栈和队列学习', type: 'success' },
        { date: '2025-11-01', content: '开始学习树结构', type: 'primary' }
      ]
    },
    {
      id: 2,
      title: '期末考试复习计划',
      type: 'exam',
      priority: 'high',
      startDate: '2025-12-01',
      endDate: '2026-01-20',
      status: 'active',
      progress: 20,
      description: '准备期末考试，复习本学期所有课程内容',
      goals: '1. 复习数据结构重点章节\n2. 巩固软件工程知识\n3. 准备数据库考试',
      createdAt: '2025-11-25 14:30:00',
      progressRecords: [
        { date: '2025-12-01', content: '开始制定复习计划', type: 'primary' },
        { date: '2025-12-10', content: '完成数据结构第一轮复习', type: 'success' }
      ]
    },
    {
      id: 3,
      title: 'Java编程技能提升',
      type: 'skill',
      priority: 'medium',
      startDate: '2025-09-01',
      endDate: '2025-12-31',
      status: 'completed',
      progress: 100,
      description: '学习Java编程语言，提升编程技能',
      goals: '1. 掌握Java基础语法\n2. 学习Spring框架\n3. 完成几个小项目',
      createdAt: '2025-08-25 16:20:00',
      progressRecords: [
        { date: '2025-09-01', content: '开始学习Java基础', type: 'primary' },
        { date: '2025-10-15', content: '完成基础语法学习', type: 'success' },
        { date: '2025-12-31', content: '完成所有学习目标', type: 'success' }
      ]
    }
  ])
  
  // 统计信息
  const stats = computed(() => {
    const totalPlans = plans.value.length
    const activePlans = plans.value.filter(plan => plan.status === 'active').length
    const completedPlans = plans.value.filter(plan => plan.status === 'completed').length
    const completionRate = totalPlans > 0 ? Math.round((completedPlans / totalPlans) * 100) : 0
    
    return {
      totalPlans,
      activePlans,
      completedPlans,
      completionRate
    }
  })
  
  // 筛选后的计划
  const filteredPlans = computed(() => {
    let result = plans.value
    
    if (filterForm.status) {
      result = result.filter(plan => plan.status === filterForm.status)
    }
    
    if (filterForm.type) {
      result = result.filter(plan => plan.type === filterForm.type)
    }
    
    return result
  })
  
  // 获取类型标签
  const getTypeTag = (type) => {
    const tagMap = {
      'course': 'primary',
      'exam': 'warning',
      'skill': 'success',
      'project': 'info'
    }
    return tagMap[type] || 'info'
  }
  
  // 获取类型文本
  const getTypeText = (type) => {
    const textMap = {
      'course': '课程学习',
      'exam': '考试准备',
      'skill': '技能提升',
      'project': '项目实践'
    }
    return textMap[type] || type
  }
  
  // 获取优先级标签
  const getPriorityTag = (priority) => {
    const tagMap = {
      'high': 'danger',
      'medium': 'warning',
      'low': 'info'
    }
    return tagMap[priority] || 'info'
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
  
  // 获取状态标签
  const getStatusTag = (status) => {
    const tagMap = {
      'active': 'success',
      'completed': 'info',
      'paused': 'warning',
      'cancelled': 'danger'
    }
    return tagMap[status] || 'info'
  }
  
  // 获取状态文本
  const getStatusText = (status) => {
    const textMap = {
      'active': '进行中',
      'completed': '已完成',
      'paused': '已暂停',
      'cancelled': '已取消'
    }
    return textMap[status] || status
  }
  
  // 获取进度状态
  const getProgressStatus = (progress) => {
    if (progress === 100) return 'success'
    if (progress >= 70) return 'success'
    if (progress >= 40) return 'warning'
    return 'exception'
  }
  
  // 搜索计划
  const searchPlans = () => {
    ElMessage.success('搜索完成')
  }
  
  // 重置筛选
  const resetFilter = () => {
    filterForm.status = ''
    filterForm.type = ''
    ElMessage.success('筛选条件已重置')
  }
  
  // 刷新计划
  const refreshPlans = () => {
    loading.value = true
    setTimeout(() => {
      loading.value = false
      ElMessage.success('刷新完成')
    }, 1000)
  }
  
  // 查看计划详情
  const viewPlanDetail = (plan) => {
    selectedPlan.value = plan
    showDetailDialog.value = true
  }
  
  // 编辑计划
  const editPlan = (plan) => {
    editingPlan.value = plan
    Object.assign(planForm, {
      title: plan.title,
      type: plan.type,
      priority: plan.priority,
      startDate: plan.startDate,
      endDate: plan.endDate,
      description: plan.description,
      goals: plan.goals
    })
    showAddDialog.value = true
  }
  
  // 删除计划
  const deletePlan = async (plan) => {
    try {
      await ElMessageBox.confirm('确定要删除这个学习计划吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
      
      const index = plans.value.findIndex(p => p.id === plan.id)
      if (index > -1) {
        plans.value.splice(index, 1)
        ElMessage.success('计划删除成功')
      }
    } catch (error) {
      // 用户取消
    }
  }
  
  // 保存计划
  const savePlan = () => {
    if (editingPlan.value) {
      // 编辑模式
      const index = plans.value.findIndex(p => p.id === editingPlan.value.id)
      if (index > -1) {
        plans.value[index] = {
          ...plans.value[index],
          ...planForm
        }
        ElMessage.success('计划更新成功')
      }
    } else {
      // 新建模式
      const newPlan = {
        id: Date.now(),
        ...planForm,
        status: 'active',
        progress: 0,
        createdAt: new Date().toLocaleString(),
        progressRecords: []
      }
      plans.value.unshift(newPlan)
      ElMessage.success('计划创建成功')
    }
    
    showAddDialog.value = false
    editingPlan.value = null
    resetPlanForm()
  }
  
  // 重置计划表单
  const resetPlanForm = () => {
    Object.assign(planForm, {
      title: '',
      type: '',
      priority: '',
      startDate: '',
      endDate: '',
      description: '',
      goals: ''
    })
  }
  
  onMounted(() => {
    console.log('学习计划页面加载完成')
  })
  </script>
  
  <style scoped>
  .study-plan-page {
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
  
  .total-icon {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }
  
  .active-icon {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  }
  
  .completed-icon {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  }
  
  .progress-icon {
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
  
  .action-card,
  .plans-card {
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
  
  .header-actions {
    display: flex;
    gap: 10px;
  }
  
  .filter-form {
    margin-bottom: 0;
  }
  
  .plan-detail {
    padding: 20px 0;
  }
  
  .plan-content {
    margin-top: 20px;
  }
  
  .plan-content h4 {
    margin: 20px 0 10px 0;
    color: #303133;
    font-size: 16px;
  }
  
  .plan-content p {
    margin: 0 0 15px 0;
    color: #606266;
    line-height: 1.6;
    white-space: pre-line;
  }
  </style>
  