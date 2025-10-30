<template>
  <div class="teacher-materials-page">
    <div class="page-header">
      <div class="header-content">
        <div class="header-text">
          <h2>教学资料</h2>
          <p>管理您的教学资料和课件</p>
        </div>
        <el-button type="primary" @click="showAddDialog = true">
          <el-icon><Plus /></el-icon>
          上传资料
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
              <h3>{{ stats.totalMaterials }}</h3>
              <p>总资料数</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon ppt-icon">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ stats.pptCount }}</h3>
              <p>PPT课件</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon video-icon">
              <el-icon><VideoPlay /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ stats.videoCount }}</h3>
              <p>视频资料</p>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="stat-card" shadow="hover">
          <div class="stat-content">
            <div class="stat-icon download-icon">
              <el-icon><Download /></el-icon>
            </div>
            <div class="stat-info">
              <h3>{{ stats.totalDownloads }}</h3>
              <p>总下载量</p>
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
        <el-form-item label="资料类型">
          <el-select v-model="filterForm.type" placeholder="请选择类型" clearable>
            <el-option label="PPT课件" value="ppt" />
            <el-option label="视频资料" value="video" />
            <el-option label="文档资料" value="doc" />
            <el-option label="其他" value="other" />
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

    <!-- 资料列表 -->
    <el-card class="materials-card">
      <template #header>
        <div class="card-header">
          <span>教学资料列表</span>
          <el-button type="text" @click="refreshData">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
      </template>

      <el-table :data="filteredMaterials" stripe v-loading="loading">
        <el-table-column prop="title" label="资料标题" min-width="200" />
        <el-table-column prop="course_name" label="所属课程" width="150" />
        <el-table-column prop="type" label="类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getTypeTagType(row.type)" size="small">
              {{ getTypeText(row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="file_size" label="文件大小" width="100" />
        <el-table-column prop="download_count" label="下载次数" width="100" />
        <el-table-column prop="created_at" label="上传时间" width="150" />
        <el-table-column label="操作" width="200" align="center">
          <template #default="{ row }">
            <div class="action-buttons">
              <el-button type="primary" size="small" @click="previewMaterial(row)">
                <el-icon><View /></el-icon>
                预览
              </el-button>
              <el-button type="success" size="small" @click="downloadMaterial(row)">
                <el-icon><Download /></el-icon>
                下载
              </el-button>
              <el-button type="danger" size="small" @click="deleteMaterial(row)">
                <el-icon><Delete /></el-icon>
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 添加资料对话框 -->
    <el-dialog v-model="showAddDialog" title="上传教学资料" width="600px">
      <el-form :model="addForm" :rules="addRules" ref="addFormRef" label-width="100px">
        <el-form-item label="资料标题" prop="title">
          <el-input v-model="addForm.title" placeholder="请输入资料标题" />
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
        <el-form-item label="资料类型" prop="type">
          <el-select v-model="addForm.type" placeholder="请选择类型">
            <el-option label="PPT课件" value="ppt" />
            <el-option label="视频资料" value="video" />
            <el-option label="文档资料" value="doc" />
            <el-option label="其他" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="文件上传" prop="file">
          <el-upload
            class="upload-demo"
            drag
            :auto-upload="false"
            :on-change="handleFileChange"
            :file-list="fileList"
            accept=".ppt,.pptx,.pdf,.doc,.docx,.mp4,.avi,.mov"
          >
            <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
            <div class="el-upload__text">
              将文件拖到此处，或<em>点击上传</em>
            </div>
            <template #tip>
              <div class="el-upload__tip">
                支持 PPT、PDF、Word、视频等格式，文件大小不超过100MB
              </div>
            </template>
          </el-upload>
        </el-form-item>
        <el-form-item label="资料描述" prop="description">
          <el-input
            v-model="addForm.description"
            type="textarea"
            :rows="3"
            placeholder="请输入资料描述"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="submitAdd">确定</el-button>
      </template>
    </el-dialog>

    <!-- 预览对话框 -->
    <el-dialog v-model="showPreviewDialog" title="资料预览" width="600px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="标题">{{ previewItem?.title }}</el-descriptions-item>
        <el-descriptions-item label="课程">{{ previewItem?.course_name }}</el-descriptions-item>
        <el-descriptions-item label="类型">{{ getTypeText(previewItem?.type) }}</el-descriptions-item>
        <el-descriptions-item label="大小">{{ previewItem?.file_size }}</el-descriptions-item>
        <el-descriptions-item label="上传时间" :span="2">{{ previewItem?.created_at }}</el-descriptions-item>
        <el-descriptions-item label="描述" :span="2">{{ previewItem?.description || '无' }}</el-descriptions-item>
      </el-descriptions>
      <template #footer>
        <el-button @click="showPreviewDialog = false">关闭</el-button>
        <el-button type="primary" :disabled="!previewItem?.file_url" @click="openInNewTab(previewItem?.file_url)">
          <el-icon><View /></el-icon>
          在新标签打开
        </el-button>
        <el-button type="success" :disabled="!previewItem" @click="downloadMaterial(previewItem)">
          <el-icon><Download /></el-icon>
          下载
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Document, VideoPlay, Download, Plus, Search, Refresh, View, Delete, UploadFilled } from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'
import realDatabaseService from '@/api/realDatabase'

const authStore = useAuthStore()
const loading = ref(false)
const showAddDialog = ref(false)
const fileList = ref([])

const courses = ref([])
const materials = ref([])
const showPreviewDialog = ref(false)
const previewItem = ref(null)

const filterForm = reactive({
  courseId: '',
  type: ''
})

const addForm = reactive({
  title: '',
  course_id: '',
  type: '',
  description: ''
})

const addRules = {
  title: [{ required: true, message: '请输入资料标题', trigger: 'blur' }],
  course_id: [{ required: true, message: '请选择课程', trigger: 'change' }],
  type: [{ required: true, message: '请选择资料类型', trigger: 'change' }]
}

// 统计数据
const stats = computed(() => {
  const totalMaterials = materials.value.length
  const pptCount = materials.value.filter(m => m.type === 'ppt').length
  const videoCount = materials.value.filter(m => m.type === 'video').length
  const totalDownloads = materials.value.reduce((sum, m) => sum + (m.download_count || 0), 0)
  
  return {
    totalMaterials,
    pptCount,
    videoCount,
    totalDownloads
  }
})

// 过滤后的资料
const filteredMaterials = computed(() => {
  let filtered = materials.value

  if (filterForm.courseId) {
    filtered = filtered.filter(m => m.course_id === filterForm.courseId)
  }

  if (filterForm.type) {
    filtered = filtered.filter(m => m.type === filterForm.type)
  }

  return filtered
})

// 工具函数
const getTypeTagType = (type) => {
  const typeMap = {
    'ppt': 'primary',
    'video': 'success',
    'doc': 'info',
    'other': 'warning'
  }
  return typeMap[type] || 'info'
}

const getTypeText = (type) => {
  const textMap = {
    'ppt': 'PPT课件',
    'video': '视频资料',
    'doc': '文档资料',
    'other': '其他'
  }
  return textMap[type] || '未知'
}

// 事件处理
const handleSearch = () => {
  // 过滤逻辑在computed中处理
}

const handleReset = () => {
  filterForm.courseId = ''
  filterForm.type = ''
}

const handleFileChange = (file) => {
  fileList.value = [file]
}

const previewMaterial = (material) => {
  previewItem.value = material
  showPreviewDialog.value = true
}

const openInNewTab = (url) => {
  if (!url) return
  window.open(url, '_blank')
}

const downloadMaterial = async (material) => {
  const link = document.createElement('a')
  link.href = material.file_url || '#'
  link.download = material.title
  link.click()
  // 更新下载次数（持久化）
  const newCount = (material.download_count || 0) + 1
  await realDatabaseService.updateTeacherMaterial(material.id, { download_count: newCount })
  material.download_count = newCount
  ElMessage.success('下载成功')
}

const deleteMaterial = async (material) => {
  try {
    await ElMessageBox.confirm('确定要删除这个教学资料吗？', '确认删除', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    const res = await realDatabaseService.deleteTeacherMaterial(material.id)
    if (res?.success) {
      materials.value = materials.value.filter(m => m.id !== material.id)
      ElMessage.success('删除成功')
    } else {
      ElMessage.error('删除失败')
    }
  } catch {
    // 用户取消删除
  }
}

const submitAdd = async () => {
  if (fileList.value.length === 0) {
    ElMessage.warning('请选择要上传的文件')
    return
  }

  const payload = {
    title: addForm.title,
    course_id: addForm.course_id,
    type: addForm.type,
    description: addForm.description,
    file_url: '/files/materials/' + fileList.value[0].name,
    file_size: formatFileSize(fileList.value[0].size),
    teacher_id: authStore.user?.teacher_id || authStore.user?.id || 1,
    course_name: courses.value.find(c => c.id === addForm.course_id)?.course_name || '未知课程'
  }
  const res = await realDatabaseService.addTeacherMaterial(payload)
  if (res?.success) {
    materials.value.unshift(res.data)
  }
  showAddDialog.value = false
  
  // 重置表单
  addForm.title = ''
  addForm.course_id = ''
  addForm.type = ''
  addForm.description = ''
  fileList.value = []
  
  ElMessage.success('上传成功')
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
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

    // 获取教学资料
    materials.value = await realDatabaseService.getTeacherMaterials(teacherId)

    if (materials.value.length === 0) {
      ElMessage.warning('暂无教学资料')
    } else {
      ElMessage.success(`成功加载 ${materials.value.length} 条教学资料`)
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
</script>

<style scoped>
.teacher-materials-page {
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

.ppt-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.video-icon {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.download-icon {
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

.materials-card {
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
  min-width: 60px;   /* 更紧凑 */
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
