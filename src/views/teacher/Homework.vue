<template>
  <div class="teacher-homework-page">
    <div class="page-header">
      <div class="header-content">
        <div class="header-text">
          <h2>作业管理</h2>
          <p>管理学生的作业布置和批改</p>
        </div>
        <el-button type="primary" @click="showAddDialog = true">
          <el-icon><Plus /></el-icon>
          布置作业
        </el-button>
      </div>
    </div>

    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon total-icon">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ stats.totalHomework }}</h3>
              <p>总作业数</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon pending-icon">
              <el-icon><Clock /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ stats.pendingCount }}</h3>
              <p>待批改</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon submitted-icon">
              <el-icon><Check /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ stats.submittedCount }}</h3>
              <p>已提交</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon graded-icon">
              <el-icon><CircleCheck /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ stats.gradedCount }}</h3>
              <p>已批改</p>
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
        <el-form-item label="状态">
          <el-select v-model="filterForm.status" placeholder="请选择状态" clearable>
            <el-option label="进行中" value="active" />
            <el-option label="已截止" value="expired" />
            <el-option label="已结束" value="completed" />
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

    <!-- 作业列表 -->
    <el-card class="homework-card">
      <template #header>
        <div class="card-header">
          <span>作业列表</span>
          <el-button type="text" @click="refreshData">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
      </template>

      <el-table :data="filteredHomework" stripe v-loading="loading">
        <el-table-column prop="title" label="作业标题" min-width="200" />
        <el-table-column prop="course_name" label="所属课程" width="150" />
        <el-table-column prop="deadline" label="截止时间" width="150" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="getStatusTagType(row.status)" size="small">
              {{ getStatusText(row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="submission_count" label="提交人数" width="100" />
        <el-table-column prop="graded_count" label="已批改" width="100" />
        <el-table-column label="操作" width="250" align="center">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button type="primary" size="small" @click="viewSubmissions(row)">
                <el-icon><View /></el-icon>
                查看提交
              </el-button>
              <el-button type="success" size="small" @click="editHomework(row)">
                <el-icon><Edit /></el-icon>
                编辑
              </el-button>
              <el-button type="danger" size="small" @click="deleteHomework(row)">
                <el-icon><Delete /></el-icon>
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 添加作业对话框 -->
    <el-dialog v-model="showAddDialog" title="布置作业" width="600px">
      <el-form :model="addForm" :rules="addRules" ref="addFormRef" label-width="100px">
        <el-form-item label="作业标题" prop="title">
          <el-input v-model="addForm.title" placeholder="请输入作业标题" />
        </el-form-item>
        <el-form-item label="所属课程" prop="course_id">
          <el-select v-model="addForm.course_id" placeholder="请选择课程">
            <el-option
              v-for="course in courses"
              :key="course.id"
              :label="course.course_name"
              :value="course.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="截止时间" prop="deadline">
          <el-date-picker
            v-model="addForm.deadline"
            type="datetime"
            placeholder="选择截止时间"
            format="YYYY-MM-DD HH:mm"
            value-format="YYYY-MM-DD HH:mm"
          />
        </el-form-item>
        <el-form-item label="作业描述" prop="description">
          <el-input
            v-model="addForm.description"
            type="textarea"
            :rows="4"
            placeholder="请输入作业描述和要求"
          />
        </el-form-item>
        <el-form-item label="附件上传">
          <el-upload
            class="upload-demo"
            drag
            :auto-upload="false"
            :on-change="handleFileChange"
            :file-list="fileList"
            accept=".pdf,.doc,.docx,.txt"
          >
            <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
            <div class="el-upload__text">
              将文件拖到此处，或<em>点击上传</em>
            </div>
            <template #tip>
              <div class="el-upload__tip">
                支持 PDF、Word、文本等格式，文件大小不超过50MB
              </div>
            </template>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="submitAdd">确定</el-button>
      </template>
    </el-dialog>

    <!-- 提交详情对话框 -->
    <el-dialog v-model="showSubmissionsDialog" title="作业提交详情" width="800px">
      <el-table :data="currentSubmissions" stripe>
        <el-table-column prop="student_name" label="学生姓名" width="120" />
        <el-table-column prop="student_no" label="学号" width="120" />
        <el-table-column prop="submitted_at" label="提交时间" width="150" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === 'graded' ? 'success' : 'warning'" size="small">
              {{ row.status === 'graded' ? '已批改' : '待批改' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="score" label="得分" width="100" />
        <el-table-column label="操作" width="150" align="center">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="gradeSubmission(row)">
              <el-icon><Edit /></el-icon>
              批改
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Document, Clock, Check, CircleCheck, Plus, Search, Refresh, View, Edit, Delete, UploadFilled } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import realDatabaseService from '@/api/realDatabase'

const authStore = useAuthStore()
const loading = ref(false)
const showAddDialog = ref(false)
const showSubmissionsDialog = ref(false)
const fileList = ref([])
const currentSubmissions = ref([])

const courses = ref([])
const homework = ref([])
const homeworkSubmissions = ref([])

const filterForm = reactive({
  courseId: '',
  status: ''
})

const addForm = reactive({
  title: '',
  course_id: '',
  deadline: '',
  description: ''
})

const addRules = {
  title: [{ required: true, message: '请输入作业标题', trigger: 'blur' }],
  course_id: [{ required: true, message: '请选择课程', trigger: 'change' }],
  deadline: [{ required: true, message: '请选择截止时间', trigger: 'change' }],
  description: [{ required: true, message: '请输入作业描述', trigger: 'blur' }]
}

// 统计数据
const stats = computed(() => {
  const totalHomework = homework.value.length
  const pendingCount = homework.value.filter(h => h.status === 'active').length
  const submittedCount = homework.value.reduce((sum, h) => sum + (h.submission_count || 0), 0)
  const gradedCount = homework.value.reduce((sum, h) => sum + (h.graded_count || 0), 0)
  
  return {
    totalHomework,
    pendingCount,
    submittedCount,
    gradedCount
  }
})

// 过滤后的作业
const filteredHomework = computed(() => {
  let filtered = homework.value

  if (filterForm.courseId) {
    filtered = filtered.filter(h => h.course_id === filterForm.courseId)
  }

  if (filterForm.status) {
    filtered = filtered.filter(h => h.status === filterForm.status)
  }

  return filtered
})

// 工具函数
const getStatusTagType = (status) => {
  const typeMap = {
    'active': 'success',
    'expired': 'warning',
    'completed': 'info'
  }
  return typeMap[status] || 'info'
}

const getStatusText = (status) => {
  const textMap = {
    'active': '进行中',
    'expired': '已截止',
    'completed': '已结束'
  }
  return textMap[status] || '未知'
}

// 事件处理
const handleSearch = () => {
  // 过滤逻辑在computed中处理
}

const handleReset = () => {
  filterForm.courseId = ''
  filterForm.status = ''
}

const handleFileChange = (file) => {
  fileList.value = [file]
}

const viewSubmissions = async (homeworkItem) => {
  try {
    const submissions = await realDatabaseService.getHomeworkSubmissions(homeworkItem.id)
    currentSubmissions.value = submissions
    showSubmissionsDialog.value = true
  } catch (error) {
    ElMessage.error('获取提交详情失败: ' + error.message)
  }
}

const editHomework = (homeworkItem) => {
  ElMessage.info('编辑功能开发中...')
}

const deleteHomework = async (homeworkItem) => {
  try {
    await ElMessageBox.confirm('确定要删除这个作业吗？', '确认删除', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    const res = await realDatabaseService.deleteTeacherHomework(homeworkItem.id)
    if (res?.success) {
      homework.value = homework.value.filter(h => h.id !== homeworkItem.id)
      ElMessage.success('删除成功')
    } else {
      ElMessage.error('删除失败')
    }
  } catch {
    // 用户取消删除
  }
}

const gradeSubmission = async (submission) => {
  try {
    const { value } = await ElMessageBox.prompt('请输入该提交的分数（0-100）', '批改作业', {
      inputPattern: /^(100|\d?\d)$/,
      inputErrorMessage: '请输入0-100的整数'
    })
    const score = parseInt(value, 10)
    const res = await realDatabaseService.updateHomeworkSubmission(submission.id, { score, status: 'graded' })
    if (res?.success) {
      Object.assign(submission, res.data)
      ElMessage.success('批改完成')
    }
  } catch {
    // 用户取消
  }
}

const submitAdd = async () => {
  const payload = {
    title: addForm.title,
    course_id: addForm.course_id,
    deadline: addForm.deadline,
    description: addForm.description,
    status: 'active',
    submission_count: 0,
    graded_count: 0,
    teacher_id: authStore.user?.teacher_id || authStore.user?.id || 1,
    course_name: courses.value.find(c => c.id === addForm.course_id)?.course_name || '未知课程'
  }
  const res = await realDatabaseService.addTeacherHomework(payload)
  if (res?.success) {
    homework.value.unshift(res.data)
  }
  showAddDialog.value = false
  
  // 重置表单
  addForm.title = ''
  addForm.course_id = ''
  addForm.deadline = ''
  addForm.description = ''
  fileList.value = []
  
  ElMessage.success('作业布置成功')
}

const refreshData = () => {
  loadData()
}

// 加载数据
const loadData = async () => {
  try {
    loading.value = true
    await realDatabaseService.connect()

    const teacherId = authStore.user?.teacher_id || authStore.user?.id || 1

    // 获取教师课程
    const allCourses = await realDatabaseService.getAllCourses()
    courses.value = allCourses.filter(course => course.teacher_id === teacherId)

    // 获取作业数据
    const rawHomework = await realDatabaseService.getTeacherHomework(teacherId)
    // 获取所有作业提交记录
    homeworkSubmissions.value = await realDatabaseService.getAllHomeworkSubmissions ? await realDatabaseService.getAllHomeworkSubmissions() : [];
    // 修正后的作业数据
    homework.value = rawHomework.map(hw => mapHomework(hw, homeworkSubmissions.value))

    if (homework.value.length === 0) {
      ElMessage.warning('暂无作业数据')
    } else {
      ElMessage.success(`成功加载 ${homework.value.length} 条作业`)
    }

  } catch (error) {
    ElMessage.error('加载数据失败: ' + error.message)
    console.error('加载数据失败:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadData()
})

const mapHomework = (hw, submissions) => {
  let status = hw.status;
  if (status === 'published') status = 'active';
  if (status === 'draft') status = 'expired';

  const submission_count = hw.submitted_students; // 提交人数
  const graded_count = submissions.filter(s => s.homework_id === hw.id && s.status === 'graded').length; // 已批改

  return {
    ...hw,
    status,
    submission_count,
    graded_count
  };
}
</script>

<style scoped>
.teacher-homework-page {
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.header-text h2 {
  margin: 0 0 8px 0;
  color: #303133;
  font-size: 24px;
  font-weight: 600;
}

.header-text p {
  margin: 0;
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
  height: 100px;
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
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
}

.pending-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.submitted-icon {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.graded-icon {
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

.filter-card {
  margin-bottom: 20px;
  border-radius: 8px;
}

.homework-card {
  border-radius: 8px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
  color: #303133;
}

.action-buttons {
  display: flex;
  gap: 6px;
  justify-content: center;
  align-items: center;
  flex-wrap: nowrap; /* 保持同一行平行对齐 */
  margin: 0;
  min-width: 50px;
  font-size: 12px;
  white-space: nowrap; /* 防止换行 */
}

/* 表格单元格内的操作按钮统一等宽、水平对齐 */
:deep(.el-table .cell) {
  display: flex;
  align-items: center;
}

.action-buttons :deep(.el-button) {
  min-width: 60px;
  height: 28px;
  padding: 4px 8px;
  font-size: 12px;
}

@media (max-width: 768px) {
  .action-buttons {
    flex-direction: column;
    gap: 4px;
  }
  
  .action-buttons .el-button {
    width: 100%;
    margin: 0;
  }
}
</style>
