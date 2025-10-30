<template>
    <div class="library-page">
      <div class="page-header">
        <h2>图书馆</h2>
        <p>图书借阅和查询服务</p>
      </div>
  
      <!-- 统计卡片 -->
      <el-row :gutter="20" class="stats-row">
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon books-icon">
                <el-icon><Reading /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.borrowedBooks }}</h3>
                <p>已借图书</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon overdue-icon">
                <el-icon><Clock /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.overdueBooks }}</h3>
                <p>逾期图书</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon history-icon">
                <el-icon><Document /></el-icon>
              </div>
              <div class="stat-info">
                <h3>{{ stats.borrowHistory }}</h3>
                <p>借阅历史</p>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon fine-icon">
                <el-icon><Money /></el-icon>
              </div>
              <div class="stat-info">
                <h3>¥{{ stats.totalFine }}</h3>
                <p>欠费金额</p>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
  
      <!-- 图书搜索 -->
      <el-card class="search-card" shadow="never">
        <template #header>
          <div class="card-header">
            <span>图书搜索</span>
          </div>
        </template>
        
        <el-form :model="searchForm" inline>
          <el-form-item label="书名">
            <el-input v-model="searchForm.title" placeholder="请输入书名" style="width: 200px;" />
          </el-form-item>
          <el-form-item label="作者">
            <el-input v-model="searchForm.author" placeholder="请输入作者" style="width: 150px;" />
          </el-form-item>
          <el-form-item label="分类">
            <el-select v-model="searchForm.category" placeholder="选择分类" style="width: 150px;">
              <el-option label="计算机科学" value="computer" />
              <el-option label="数学" value="math" />
              <el-option label="英语" value="english" />
              <el-option label="文学" value="literature" />
              <el-option label="历史" value="history" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="searchBooks">
              <el-icon><Search /></el-icon>
              搜索
            </el-button>
            <el-button @click="resetSearch">
              <el-icon><Refresh /></el-icon>
              重置
            </el-button>
          </el-form-item>
        </el-form>
      </el-card>
  
      <!-- 功能标签页 -->
      <el-card class="main-card" shadow="never">
        <el-tabs v-model="activeTab" type="card">
          <!-- 图书搜索 -->
          <el-tab-pane label="图书搜索" name="search">
            <el-table :data="searchResults" v-loading="searchLoading" stripe>
              <el-table-column prop="title" label="书名" width="200" />
              <el-table-column prop="author" label="作者" width="150" />
              <el-table-column prop="category" label="分类" width="120">
                <template #default="{ row }">
                  <el-tag :type="getCategoryTag(row.category)">
                    {{ getCategoryText(row.category) }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="isbn" label="ISBN" width="150" />
              <el-table-column prop="publisher" label="出版社" width="150" />
              <el-table-column prop="publishYear" label="出版年份" width="100" />
              <el-table-column prop="available" label="可借状态" width="100">
                <template #default="{ row }">
                  <el-tag :type="row.available ? 'success' : 'danger'">
                    {{ row.available ? '可借' : '已借出' }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="120">
                <template #default="{ row }">
                  <el-button 
                    type="primary" 
                    size="small" 
                    @click="borrowBook(row)"
                    :disabled="!row.available"
                  >
                    借阅
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          
          <!-- 我的借阅 -->
          <el-tab-pane label="我的借阅" name="borrowed">
            <el-table :data="borrowedBooks" stripe>
              <el-table-column prop="title" label="书名" width="200" />
              <el-table-column prop="author" label="作者" width="150" />
              <el-table-column prop="borrowDate" label="借阅日期" width="120" />
              <el-table-column prop="dueDate" label="应还日期" width="120" />
              <el-table-column prop="status" label="状态" width="100">
                <template #default="{ row }">
                  <el-tag :type="getStatusTag(row.status)">
                    {{ getStatusText(row.status) }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="fine" label="罚金" width="100">
                <template #default="{ row }">
                  <span :class="{ 'fine-text': row.fine > 0 }">
                    ¥{{ row.fine }}
                  </span>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="150">
                <template #default="{ row }">
                  <el-button type="success" size="small" @click="renewBook(row)">
                    续借
                  </el-button>
                  <el-button type="danger" size="small" @click="returnBook(row)">
                    归还
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          
          <!-- 借阅历史 -->
          <el-tab-pane label="借阅历史" name="history">
            <el-table :data="borrowHistory" stripe>
              <el-table-column prop="title" label="书名" width="200" />
              <el-table-column prop="author" label="作者" width="150" />
              <el-table-column prop="borrowDate" label="借阅日期" width="120" />
              <el-table-column prop="returnDate" label="归还日期" width="120" />
              <el-table-column prop="days" label="借阅天数" width="100" />
              <el-table-column prop="status" label="状态" width="100">
                <template #default="{ row }">
                  <el-tag :type="row.status === 'returned' ? 'success' : 'warning'">
                    {{ row.status === 'returned' ? '已归还' : '逾期归还' }}
                  </el-tag>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          
          <!-- 座位预约 -->
          <el-tab-pane label="座位预约" name="seat">
            <div class="seat-reservation">
              <el-form :model="seatForm" inline>
                <el-form-item label="预约日期">
                  <el-date-picker v-model="seatForm.date" type="date" placeholder="选择日期" />
                </el-form-item>
                <el-form-item label="时间段">
                  <el-select v-model="seatForm.timeSlot" placeholder="选择时间段">
                    <el-option label="08:00-12:00" value="morning" />
                    <el-option label="14:00-18:00" value="afternoon" />
                    <el-option label="19:00-22:00" value="evening" />
                  </el-select>
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="searchSeats">
                    <el-icon><Search /></el-icon>
                    查找座位
                  </el-button>
                </el-form-item>
              </el-form>
              
              <div class="seat-grid" v-if="availableSeats.length > 0">
                <div
                  v-for="seat in availableSeats"
                  :key="seat.id"
                  :class="['seat-item', { 'seat-selected': selectedSeat === seat.id }]"
                  @click="selectSeat(seat.id)"
                >
                  <div class="seat-number">{{ seat.number }}</div>
                  <div class="seat-type">{{ seat.type }}</div>
                </div>
              </div>
              
              <div class="seat-actions" v-if="selectedSeat">
                <el-button type="primary" @click="reserveSeat">
                  预约座位
                </el-button>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, computed, onMounted } from 'vue'
  import { ElMessage, ElMessageBox } from 'element-plus'
  import { Reading, Clock, Document, Money, Search, Refresh } from '@element-plus/icons-vue'
  
  // 响应式数据
  const activeTab = ref('search')
  const searchLoading = ref(false)
  const selectedSeat = ref(null)
  
  // 搜索表单
  const searchForm = reactive({
    title: '',
    author: '',
    category: ''
  })
  
  // 座位预约表单
  const seatForm = reactive({
    date: '',
    timeSlot: ''
  })
  
  // 图书数据
  const books = ref([
    {
      id: 1,
      title: '数据结构与算法分析',
      author: 'Mark Allen Weiss',
      category: 'computer',
      isbn: '978-7-111-40701-0',
      publisher: '机械工业出版社',
      publishYear: '2013',
      available: true
    },
    {
      id: 2,
      title: '高等数学',
      author: '同济大学数学系',
      category: 'math',
      isbn: '978-7-04-039663-8',
      publisher: '高等教育出版社',
      publishYear: '2014',
      available: false
    },
    {
      id: 3,
      title: '大学英语综合教程',
      author: '李荫华',
      category: 'english',
      isbn: '978-7-5446-1234-5',
      publisher: '上海外语教育出版社',
      publishYear: '2015',
      available: true
    },
    {
      id: 4,
      title: 'Java核心技术',
      author: 'Cay S. Horstmann',
      category: 'computer',
      isbn: '978-7-111-54394-1',
      publisher: '机械工业出版社',
      publishYear: '2016',
      available: true
    },
    {
      id: 5,
      title: '软件工程',
      author: '张海藩',
      category: 'computer',
      isbn: '978-7-302-12345-6',
      publisher: '清华大学出版社',
      publishYear: '2017',
      available: true
    },
    {
      id: 6,
      title: '数据库系统概论',
      author: '王珊',
      category: 'computer',
      isbn: '978-7-04-012345-7',
      publisher: '高等教育出版社',
      publishYear: '2018',
      available: false
    },
    {
      id: 7,
      title: '计算机网络',
      author: '谢希仁',
      category: 'computer',
      isbn: '978-7-121-12345-8',
      publisher: '电子工业出版社',
      publishYear: '2019',
      available: true
    },
    {
      id: 8,
      title: '操作系统概念',
      author: 'Abraham Silberschatz',
      category: 'computer',
      isbn: '978-7-111-12345-9',
      publisher: '机械工业出版社',
      publishYear: '2020',
      available: true
    },
    {
      id: 9,
      title: '线性代数',
      author: '同济大学数学系',
      category: 'math',
      isbn: '978-7-04-012345-0',
      publisher: '高等教育出版社',
      publishYear: '2021',
      available: true
    },
    {
      id: 10,
      title: '概率论与数理统计',
      author: '盛骤',
      category: 'math',
      isbn: '978-7-04-012345-1',
      publisher: '高等教育出版社',
      publishYear: '2022',
      available: true
    },
    {
      id: 11,
      title: '红楼梦',
      author: '曹雪芹',
      category: 'literature',
      isbn: '978-7-02-012345-2',
      publisher: '人民文学出版社',
      publishYear: '2023',
      available: true
    },
    {
      id: 12,
      title: '中国历史',
      author: '钱穆',
      category: 'history',
      isbn: '978-7-108-012345-3',
      publisher: '生活·读书·新知三联书店',
      publishYear: '2024',
      available: true
    }
  ])
  
  // 已借图书
  const borrowedBooks = ref([
    {
      id: 1,
      title: 'Java核心技术',
      author: 'Cay S. Horstmann',
      borrowDate: '2025-11-15',
      dueDate: '2025-12-15',
      status: 'normal',
      fine: 0
    },
    {
      id: 2,
      title: 'Python编程从入门到实践',
      author: 'Eric Matthes',
      borrowDate: '2025-11-10',
      dueDate: '2025-12-10',
      status: 'overdue',
      fine: 5
    },
    {
      id: 3,
      title: '软件工程',
      author: '张海藩',
      borrowDate: '2025-12-01',
      dueDate: '2026-01-01',
      status: 'normal',
      fine: 0
    },
    {
      id: 4,
      title: '计算机网络',
      author: '谢希仁',
      borrowDate: '2025-11-20',
      dueDate: '2025-12-20',
      status: 'renewed',
      fine: 0
    }
  ])
  
  // 借阅历史
  const borrowHistory = ref([
    {
      id: 1,
      title: 'C++ Primer',
      author: 'Stanley B. Lippman',
      borrowDate: '2025-10-01',
      returnDate: '2025-10-15',
      days: 14,
      status: 'returned'
    },
    {
      id: 2,
      title: '算法导论',
      author: 'Thomas H. Cormen',
      borrowDate: '2025-09-20',
      returnDate: '2025-10-05',
      days: 15,
      status: 'overdue'
    },
    {
      id: 3,
      title: '操作系统概念',
      author: 'Abraham Silberschatz',
      borrowDate: '2025-10-15',
      returnDate: '2025-11-15',
      days: 31,
      status: 'returned'
    },
    {
      id: 4,
      title: '数据库系统概论',
      author: '王珊',
      borrowDate: '2025-09-01',
      returnDate: '2025-09-30',
      days: 29,
      status: 'returned'
    },
    {
      id: 5,
      title: '高等数学',
      author: '同济大学数学系',
      borrowDate: '2025-08-15',
      returnDate: '2025-09-15',
      days: 31,
      status: 'returned'
    }
  ])
  
  // 可用座位
  const availableSeats = ref([
    { id: 1, number: 'A01', type: '普通座位' },
    { id: 2, number: 'A02', type: '普通座位' },
    { id: 3, number: 'A03', type: '普通座位' },
    { id: 4, number: 'B01', type: '电脑座位' },
    { id: 5, number: 'B02', type: '电脑座位' },
    { id: 6, number: 'B03', type: '电脑座位' },
    { id: 7, number: 'C01', type: '讨论座位' },
    { id: 8, number: 'C02', type: '讨论座位' },
    { id: 9, number: 'D01', type: '静音座位' },
    { id: 10, number: 'D02', type: '静音座位' },
    { id: 11, number: 'E01', type: 'VIP座位' },
    { id: 12, number: 'E02', type: 'VIP座位' }
  ])
  
  // 搜索结果
  const searchResults = ref([])
  
  // 统计信息
  const stats = computed(() => {
    return {
      borrowedBooks: borrowedBooks.value.length,
      overdueBooks: borrowedBooks.value.filter(book => book.status === 'overdue').length,
      borrowHistory: borrowHistory.value.length,
      totalFine: borrowedBooks.value.reduce((sum, book) => sum + book.fine, 0)
    }
  })
  
  // 获取分类标签
  const getCategoryTag = (category) => {
    const tagMap = {
      'computer': 'primary',
      'math': 'success',
      'english': 'warning',
      'literature': 'info',
      'history': 'danger'
    }
    return tagMap[category] || 'info'
  }
  
  // 获取分类文本
  const getCategoryText = (category) => {
    const textMap = {
      'computer': '计算机科学',
      'math': '数学',
      'english': '英语',
      'literature': '文学',
      'history': '历史'
    }
    return textMap[category] || category
  }
  
  // 获取状态标签
  const getStatusTag = (status) => {
    const tagMap = {
      'normal': 'success',
      'overdue': 'danger',
      'renewed': 'warning'
    }
    return tagMap[status] || 'info'
  }
  
  // 获取状态文本
  const getStatusText = (status) => {
    const textMap = {
      'normal': '正常',
      'overdue': '逾期',
      'renewed': '已续借'
    }
    return textMap[status] || status
  }
  
  // 搜索图书
  const searchBooks = () => {
    searchLoading.value = true
    
    setTimeout(() => {
      let results = books.value
      
      if (searchForm.title) {
        results = results.filter(book => 
          book.title.toLowerCase().includes(searchForm.title.toLowerCase())
        )
      }
      
      if (searchForm.author) {
        results = results.filter(book => 
          book.author.toLowerCase().includes(searchForm.author.toLowerCase())
        )
      }
      
      if (searchForm.category) {
        results = results.filter(book => book.category === searchForm.category)
      }
      
      searchResults.value = results
      searchLoading.value = false
      ElMessage.success(`找到 ${results.length} 本图书`)
    }, 1000)
  }
  
  // 重置搜索
  const resetSearch = () => {
    searchForm.title = ''
    searchForm.author = ''
    searchForm.category = ''
    searchResults.value = []
  }
  
  // 借阅图书
  const borrowBook = async (book) => {
    try {
      await ElMessageBox.confirm(`确定要借阅《${book.title}》吗？`, '确认借阅', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      })
      
      // 模拟借阅成功
      book.available = false
      ElMessage.success('借阅成功！请按时归还')
    } catch (error) {
      // 用户取消
    }
  }
  
  // 续借图书
  const renewBook = async (book) => {
    try {
      await ElMessageBox.confirm(`确定要续借《${book.title}》吗？`, '确认续借', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      })
      
      // 模拟续借成功
      const newDueDate = new Date(book.dueDate)
      newDueDate.setDate(newDueDate.getDate() + 30)
      book.dueDate = newDueDate.toISOString().split('T')[0]
      book.status = 'renewed'
      
      ElMessage.success('续借成功！新的归还日期已更新')
    } catch (error) {
      // 用户取消
    }
  }
  
  // 归还图书
  const returnBook = async (book) => {
    try {
      await ElMessageBox.confirm(`确定要归还《${book.title}》吗？`, '确认归还', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      })
      
      // 模拟归还成功
      const index = borrowedBooks.value.findIndex(b => b.id === book.id)
      if (index > -1) {
        borrowedBooks.value.splice(index, 1)
        
        // 添加到借阅历史
        borrowHistory.value.unshift({
          id: Date.now(),
          title: book.title,
          author: book.author,
          borrowDate: book.borrowDate,
          returnDate: new Date().toISOString().split('T')[0],
          days: Math.ceil((new Date() - new Date(book.borrowDate)) / (1000 * 60 * 60 * 24)),
          status: book.status === 'overdue' ? 'overdue' : 'returned'
        })
      }
      
      ElMessage.success('归还成功！')
    } catch (error) {
      // 用户取消
    }
  }
  
  // 查找座位
  const searchSeats = () => {
    if (!seatForm.date || !seatForm.timeSlot) {
      ElMessage.warning('请选择预约日期和时间段')
      return
    }
    
    ElMessage.success('座位查询成功')
  }
  
  // 选择座位
  const selectSeat = (seatId) => {
    selectedSeat.value = seatId
  }
  
  // 预约座位
  const reserveSeat = async () => {
    try {
      await ElMessageBox.confirm('确定要预约这个座位吗？', '确认预约', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      })
      
      ElMessage.success('座位预约成功！')
      selectedSeat.value = null
    } catch (error) {
      // 用户取消
    }
  }
  
  onMounted(() => {
    console.log('图书馆页面加载完成')
  })
  </script>
  
  <style scoped>
  .library-page {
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
  
  .books-icon {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }
  
  .overdue-icon {
    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%);
  }
  
  .history-icon {
    background: linear-gradient(135deg, #4ecdc4 0%, #44a08d 100%);
  }
  
  .fine-icon {
    background: linear-gradient(135deg, #feca57 0%, #ff9ff3 100%);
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
  
  .search-card,
  .main-card {
    margin-bottom: 20px;
    border-radius: 8px;
  }
  
  .card-header {
    font-weight: 600;
    color: #303133;
  }
  
  .fine-text {
    color: #f56c6c;
    font-weight: 600;
  }
  
  .seat-reservation {
    padding: 20px 0;
  }
  
  .seat-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 15px;
    margin: 20px 0;
    padding: 20px;
    background: #f5f7fa;
    border-radius: 8px;
  }
  
  .seat-item {
    background: white;
    border: 2px solid #e4e7ed;
    border-radius: 8px;
    padding: 15px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .seat-item:hover {
    border-color: #409eff;
    transform: translateY(-2px);
  }
  
  .seat-selected {
    border-color: #409eff;
    background: #ecf5ff;
  }
  
  .seat-number {
    font-size: 16px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 5px;
  }
  
  .seat-type {
    font-size: 12px;
    color: #606266;
  }
  
  .seat-actions {
    text-align: center;
    margin-top: 20px;
  }
  </style>
  