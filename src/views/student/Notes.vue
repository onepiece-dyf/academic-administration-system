<template>
    <div class="notes-page">
      <div class="page-header">
        <h2>学习笔记</h2>
        <p>记录和管理学习笔记</p>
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
                <h3>{{ stats.totalNotes }}</h3>
                <p>总笔记数</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon recent-icon">
                <el-icon><Clock /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.recentNotes }}</h3>
                <p>最近更新</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon favorite-icon">
                <el-icon><Star /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.favoriteNotes }}</h3>
                <p>收藏笔记</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon words-icon">
                <el-icon><Edit /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.totalWords }}</h3>
                <p>总字数</p>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
  
      <!-- 操作区域 -->
      <el-card class="action-card" shadow="never">
        <template #header>
          <div class="card-header">
            <span>笔记管理</span>
            <div class="header-actions">
              <el-button type="primary" @click="showAddDialog = true">
                <el-icon><Plus /></el-icon>
                新建笔记
              </el-button>
              <el-button @click="refreshNotes">
                <el-icon><Refresh /></el-icon>
                刷新
              </el-button>
            </div>
          </div>
        </template>
        
        <!-- 搜索和筛选 -->
        <el-form :model="filterForm" inline class="filter-form">
          <el-form-item label="搜索">
            <el-input v-model="filterForm.keyword" placeholder="搜索笔记标题或内容" style="width: 250px;" />
          </el-form-item>
          <el-form-item label="分类">
            <el-select v-model="filterForm.category" placeholder="选择分类" clearable>
              <el-option label="全部" value="" />
              <el-option label="课程笔记" value="course" />
              <el-option label="考试复习" value="exam" />
              <el-option label="项目记录" value="project" />
              <el-option label="学习心得" value="reflection" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="searchNotes">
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
  
      <!-- 笔记列表 -->
      <el-card class="notes-card" shadow="never">
        <el-table :data="filteredNotes" v-loading="loading" stripe>
          <el-table-column prop="title" label="笔记标题" width="200" />
          <el-table-column prop="category" label="分类" width="120">
            <template #default="{ row }">
              <el-tag :type="getCategoryTag(row.category)">
                {{ getCategoryText(row.category) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="course" label="相关课程" width="150" />
          <el-table-column prop="wordCount" label="字数" width="100" />
          <el-table-column prop="updateTime" label="更新时间" width="150" />
          <el-table-column prop="isFavorite" label="收藏" width="80">
            <template #default="{ row }">
              <el-icon 
                :class="['favorite-icon', { 'favorited': row.isFavorite }]"
                @click="toggleFavorite(row)"
              >
                <Star />
              </el-icon>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="200">
            <template #default="{ row }">
              <el-button type="primary" size="small" @click="viewNote(row)">
                查看
              </el-button>
              <el-button type="success" size="small" @click="editNote(row)">
                编辑
              </el-button>
              <el-button type="danger" size="small" @click="deleteNote(row)">
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
  
      <!-- 添加/编辑笔记对话框 -->
      <el-dialog v-model="showAddDialog" :title="editingNote ? '编辑笔记' : '新建笔记'" width="800px">
        <el-form :model="noteForm" :rules="noteRules" ref="noteFormRef" label-width="80px">
          <el-form-item label="标题" prop="title">
            <el-input v-model="noteForm.title" placeholder="请输入笔记标题" />
          </el-form-item>
          <el-form-item label="分类" prop="category">
            <el-select v-model="noteForm.category" placeholder="选择分类">
              <el-option label="课程笔记" value="course" />
              <el-option label="考试复习" value="exam" />
              <el-option label="项目记录" value="project" />
              <el-option label="学习心得" value="reflection" />
            </el-select>
          </el-form-item>
          <el-form-item label="相关课程">
            <el-input v-model="noteForm.course" placeholder="请输入相关课程名称" />
          </el-form-item>
          <el-form-item label="内容" prop="content">
            <el-input v-model="noteForm.content" type="textarea" :rows="15" placeholder="请输入笔记内容" />
          </el-form-item>
          <el-form-item label="标签">
            <el-input v-model="noteForm.tags" placeholder="请输入标签，用逗号分隔" />
          </el-form-item>
        </el-form>
        
        <template #footer>
          <el-button @click="showAddDialog = false">取消</el-button>
          <el-button type="primary" @click="saveNote">保存</el-button>
        </template>
      </el-dialog>
  
      <!-- 笔记详情对话框 -->
      <el-dialog v-model="showDetailDialog" title="笔记详情" width="700px">
        <div v-if="selectedNote" class="note-detail">
          <div class="note-header">
            <h3>{{ selectedNote.title }}</h3>
            <div class="note-meta">
              <el-tag :type="getCategoryTag(selectedNote.category)">
                {{ getCategoryText(selectedNote.category) }}
              </el-tag>
              <span class="meta-item">相关课程：{{ selectedNote.course }}</span>
              <span class="meta-item">字数：{{ selectedNote.wordCount }}</span>
              <span class="meta-item">更新时间：{{ selectedNote.updateTime }}</span>
            </div>
          </div>
          
          <div class="note-content">
            <h4>笔记内容</h4>
            <div class="content-text">{{ selectedNote.content }}</div>
          </div>
          
          <div class="note-tags" v-if="selectedNote.tags">
            <h4>标签</h4>
            <el-tag v-for="tag in selectedNote.tags.split(',')" :key="tag" class="tag-item">
              {{ tag.trim() }}
            </el-tag>
          </div>
        </div>
      </el-dialog>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { ElMessage, ElMessageBox } from 'element-plus'
  import { Plus, Refresh, Search, Document, Clock, Star, Edit } from '@element-plus/icons-vue'
  
  // 响应式数据
  const loading = ref(false)
  const showAddDialog = ref(false)
  const showDetailDialog = ref(false)
  const editingNote = ref(null)
  const selectedNote = ref(null)
  
  // 筛选表单
  const filterForm = reactive({
    keyword: '',
    category: ''
  })
  
  // 笔记表单
  const noteForm = reactive({
    title: '',
    category: '',
    course: '',
    content: '',
    tags: ''
  })
  
  // 表单验证规则
  const noteRules = {
    title: [{ required: true, message: '请输入笔记标题', trigger: 'blur' }],
    category: [{ required: true, message: '请选择分类', trigger: 'change' }],
    content: [{ required: true, message: '请输入笔记内容', trigger: 'blur' }]
  }
  
  // 笔记数据（优先从本地恢复）
  const notes = ref([
    {
      id: 1,
      title: '数据结构与算法学习笔记',
      category: 'course',
      course: '数据结构',
      content: '## 线性表\n\n线性表是最基本的数据结构之一，包括顺序表和链表两种实现方式。\n\n### 顺序表\n- 优点：随机访问，存储密度高\n- 缺点：插入删除需要移动元素\n\n### 链表\n- 优点：插入删除方便\n- 缺点：不支持随机访问',
      tags: '数据结构,算法,线性表',
      wordCount: 156,
      updateTime: '2025-11-15 14:30:00',
      isFavorite: true
    },
    {
      id: 2,
      title: '期末考试复习要点',
      category: 'exam',
      course: '软件工程',
      content: '## 重要知识点\n\n1. 软件开发生命周期\n2. 需求分析\n3. 系统设计\n4. 测试方法\n\n## 常考题型\n- 需求分析题\n- 系统设计题\n- 测试用例设计',
      tags: '软件工程,考试,复习',
      wordCount: 89,
      updateTime: '2025-12-10 09:20:00',
      isFavorite: false
    },
    {
      id: 3,
      title: 'Java项目开发心得',
      category: 'project',
      course: 'Java编程',
      content: '## 项目总结\n\n在开发学生管理系统项目过程中，学到了很多实用的编程技巧。\n\n### 主要收获\n1. 面向对象编程的应用\n2. Spring Boot框架使用\n3. 数据库操作\n4. 异常处理\n\n### 遇到的问题\n- 数据库连接问题\n- 异常处理不够完善\n- 代码结构需要优化',
      tags: 'Java,项目,编程',
      wordCount: 234,
      updateTime: '2025-10-08 16:45:00',
      isFavorite: true
    }
  ])
  
  // 统计信息
  const stats = computed(() => {
    const totalNotes = notes.value.length
    const recentNotes = notes.value.filter(note => {
      const updateDate = new Date(note.updateTime)
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      return updateDate > weekAgo
    }).length
    const favoriteNotes = notes.value.filter(note => note.isFavorite).length
    const totalWords = notes.value.reduce((sum, note) => sum + note.wordCount, 0)
    
    return {
      totalNotes,
      recentNotes,
      favoriteNotes,
      totalWords
    }
  })
  
  // 筛选后的笔记
  const filteredNotes = computed(() => {
    let result = notes.value
    
    if (filterForm.keyword) {
      result = result.filter(note => 
        note.title.toLowerCase().includes(filterForm.keyword.toLowerCase()) ||
        note.content.toLowerCase().includes(filterForm.keyword.toLowerCase())
      )
    }
    
    if (filterForm.category) {
      result = result.filter(note => note.category === filterForm.category)
    }
    
    return result.sort((a, b) => new Date(b.updateTime) - new Date(a.updateTime))
  })
  
  // 获取分类标签
  const getCategoryTag = (category) => {
    const tagMap = {
      'course': 'primary',
      'exam': 'warning',
      'project': 'success',
      'reflection': 'info'
    }
    return tagMap[category] || 'info'
  }
  
  // 获取分类文本
  const getCategoryText = (category) => {
    const textMap = {
      'course': '课程笔记',
      'exam': '考试复习',
      'project': '项目记录',
      'reflection': '学习心得'
    }
    return textMap[category] || category
  }
  
  // 搜索笔记
  const searchNotes = () => {
    ElMessage.success('搜索完成')
  }
  
  // 重置筛选
  const resetFilter = () => {
    filterForm.keyword = ''
    filterForm.category = ''
    ElMessage.success('筛选条件已重置')
  }
  
  // 刷新笔记
  const refreshNotes = () => {
    loading.value = true
    setTimeout(() => {
      loading.value = false
      ElMessage.success('刷新完成')
    }, 1000)
  }
  
  // 查看笔记详情
  const viewNote = (note) => {
    selectedNote.value = note
    showDetailDialog.value = true
  }
  
  // 编辑笔记
  const editNote = (note) => {
    editingNote.value = note
    Object.assign(noteForm, {
      title: note.title,
      category: note.category,
      course: note.course,
      content: note.content,
      tags: note.tags
    })
    showAddDialog.value = true
  }
  
  // 删除笔记
  const deleteNote = async (note) => {
    try {
      await ElMessageBox.confirm('确定要删除这个笔记吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
      
      const index = notes.value.findIndex(n => n.id === note.id)
      if (index > -1) {
        notes.value.splice(index, 1)
        persist()
        ElMessage.success('笔记删除成功')
      }
    } catch (error) {
      // 用户取消
    }
  }
  
  // 切换收藏状态
  const toggleFavorite = (note) => {
    note.isFavorite = !note.isFavorite
    persist()
    ElMessage.success(note.isFavorite ? '已添加到收藏' : '已取消收藏')
  }
  
  // 保存笔记
  const saveNote = () => {
    const wordCount = noteForm.content.length
    
    if (editingNote.value) {
      // 编辑模式
      const index = notes.value.findIndex(n => n.id === editingNote.value.id)
      if (index > -1) {
        notes.value[index] = {
          ...notes.value[index],
          ...noteForm,
          wordCount,
          updateTime: new Date().toLocaleString()
        }
        persist()
        ElMessage.success('笔记更新成功')
      }
    } else {
      // 新建模式
      const newNote = {
        id: Date.now(),
        ...noteForm,
        wordCount,
        updateTime: new Date().toLocaleString(),
        isFavorite: false
      }
      notes.value.unshift(newNote)
      persist()
      ElMessage.success('笔记创建成功')
    }
    
    showAddDialog.value = false
    editingNote.value = null
    resetNoteForm()
  }
  
  // 重置笔记表单
  const resetNoteForm = () => {
    Object.assign(noteForm, {
      title: '',
      category: '',
      course: '',
      content: '',
      tags: ''
    })
  }
  
  // 本地持久化与恢复
  const persist = () => {
    try {
      localStorage.setItem('student_notes', JSON.stringify(notes.value))
    } catch {}
  }

  const restore = () => {
    try {
      const raw = localStorage.getItem('student_notes')
      if (raw) {
        notes.value = JSON.parse(raw)
      }
    } catch {}
  }

  onMounted(() => {
    restore()
  })
  </script>
  
  <style scoped>
  .notes-page {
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
  
  .recent-icon {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  }
  
  .favorite-icon {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  }
  
  .words-icon {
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
  .notes-card {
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
  
  .favorite-icon {
    cursor: pointer;
    font-size: 18px;
    color: #c0c4cc;
    transition: color 0.3s ease;
  }
  
  .favorite-icon.favorited {
    color: #f56c6c;
  }
  
  .note-detail {
    padding: 20px 0;
  }
  
  .note-header {
    margin-bottom: 20px;
    padding-bottom: 15px;
    border-bottom: 1px solid #e4e7ed;
  }
  
  .note-header h3 {
    margin: 0 0 10px 0;
    color: #303133;
    font-size: 20px;
  }
  
  .note-meta {
    display: flex;
    align-items: center;
    gap: 15px;
    flex-wrap: wrap;
  }
  
  .meta-item {
    font-size: 14px;
    color: #606266;
  }
  
  .note-content {
    margin-bottom: 20px;
  }
  
  .note-content h4 {
    margin: 0 0 10px 0;
    color: #303133;
    font-size: 16px;
  }
  
  .content-text {
    background: #f8f9fa;
    padding: 15px;
    border-radius: 6px;
    line-height: 1.6;
    white-space: pre-line;
    color: #606266;
  }
  
  .note-tags h4 {
    margin: 0 0 10px 0;
    color: #303133;
    font-size: 16px;
  }
  
  .tag-item {
    margin-right: 8px;
    margin-bottom: 8px;
  }
  </style>
  