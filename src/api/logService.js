// 日志服务
class Logger {
  constructor() {
    this.logs = []
  }

  // 记录操作日志
  log(level, module, action, details = {}, userId = 'system', userName = 'System') {
    const logEntry = {
      id: this.logs.length + 1, // 使用递增ID而不是时间戳
      timestamp: new Date().toISOString(),
      level: level,
      module: module,
      action: action,
      description: action, // 操作描述
      operator: userName, // 操作人
      userId: userId,
      userName: userName,
      ip: details.ip || '127.0.0.1', // IP地址
      result: level === 'error' ? 'error' : level === 'warn' ? 'warning' : 'success', // 结果
      details: details,
      userAgent: navigator.userAgent,
      url: window.location.href
    }
    
    this.logs.push(logEntry)
    console.log('操作日志:', logEntry)
    
    // 保存到本地存储
    this.saveToStorage()
    
    return logEntry
  }

  // 记录学生操作
  logStudentAction(studentId, action, details = {}, userName = '学生') {
    return this.log('info', 'student', action, {
      studentId: studentId,
      ...details
    }, studentId, userName)
  }

  // 记录教师操作
  logTeacherAction(teacherId, action, details = {}, userName = '教师') {
    return this.log('info', 'teacher', action, {
      teacherId: teacherId,
      ...details
    }, teacherId, userName)
  }

  // 记录管理员操作
  logAdminAction(adminId, action, details = {}, userName = '管理员') {
    return this.log('info', 'admin', action, {
      adminId: adminId,
      ...details
    }, adminId, userName)
  }

  // 记录课程操作
  logCourseAction(courseId, action, details = {}, userName = '系统') {
    return this.log('info', 'course', action, {
      courseId: courseId,
      ...details
    }, 'system', userName)
  }

  // 获取所有日志（支持筛选和分页）
  getAllLogs(filters = {}) {
    let filteredLogs = [...this.logs]
    
    // 按操作类型筛选
    if (filters.action) {
      filteredLogs = filteredLogs.filter(log => 
        log.action.toLowerCase().includes(filters.action.toLowerCase())
      )
    }
    
    // 按操作人筛选
    if (filters.operator) {
      filteredLogs = filteredLogs.filter(log => 
        log.operator && 
        log.operator.toLowerCase().includes(filters.operator.toLowerCase())
      )
    }
    
    // 按模块筛选
    if (filters.module) {
      filteredLogs = filteredLogs.filter(log => 
        log.module.toLowerCase().includes(filters.module.toLowerCase())
      )
    }
    
    // 按时间范围筛选
    if (filters.dateRange && filters.dateRange.length === 2) {
      const startDate = new Date(filters.dateRange[0])
      const endDate = new Date(filters.dateRange[1])
      filteredLogs = filteredLogs.filter(log => {
        const logDate = new Date(log.timestamp)
        return logDate >= startDate && logDate <= endDate
      })
    }
    
    // 分页处理
    const page = filters.page || 1
    const pageSize = filters.pageSize || 20
    const start = (page - 1) * pageSize
    const end = start + pageSize
    const paginatedLogs = filteredLogs.slice(start, end)
    
    return {
      success: true,
      data: {
        logs: paginatedLogs,
        total: filteredLogs.length,
        page: page,
        pageSize: pageSize
      }
    }
  }

  // 获取指定模块的日志
  getLogsByModule(module) {
    return this.logs.filter(log => log.module === module)
  }

  // 获取指定用户的日志
  getLogsByUser(userId, userType) {
    return this.logs.filter(log => 
      log.details[`${userType}Id`] === userId
    )
  }

  // 保存到本地存储
  saveToStorage() {
    try {
      localStorage.setItem('operation_logs', JSON.stringify(this.logs))
    } catch (error) {
      console.error('保存日志到本地存储失败:', error)
    }
  }

  // 从本地存储加载
  loadFromStorage() {
    try {
      const stored = localStorage.getItem('operation_logs')
      if (stored) {
        this.logs = JSON.parse(stored)
      }
    } catch (error) {
      console.error('从本地存储加载日志失败:', error)
    }
  }

  // 清空日志
  clearLogs() {
    this.logs = []
    localStorage.removeItem('operation_logs')
  }

  // 导出日志
  exportLogs() {
    const dataStr = JSON.stringify(this.logs, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = `operation_logs_${new Date().toISOString().split('T')[0]}.json`
    link.click()
    
    URL.revokeObjectURL(url)
  }
}

// 创建默认实例并导出
const logger = new Logger()

// 初始化时从本地存储加载日志
logger.loadFromStorage()

// 清除旧格式的日志数据并添加新格式的示例数据
logger.clearLogs() // 清除旧数据
if (logger.logs.length === 0) {
  logger.log('info', 'auth', '用户登录', { ip: '127.0.0.1' }, 'admin', '系统管理员')
  logger.log('warn', 'student', '查看学生成绩', { studentId: 1 }, 'student1', '张明')
  logger.log('info', 'course', '学生选课', { courseId: 1, courseName: '数据结构' }, 'student1', '张明')
  logger.log('warn', 'admin', '添加新学生', { studentId: 2, studentName: '李华' }, 'admin', '系统管理员')
  logger.log('info', 'admin', '更新课程信息', { courseId: 1, courseName: '数据结构' }, 'admin', '系统管理员')
  logger.log('warn', 'teacher', '录入学生成绩', { studentId: 1, courseId: 1, score: 85 }, 'teacher1', '张老师')
  logger.log('info', 'system', '执行数据备份', { backupSize: '2.5MB' }, 'admin', '系统管理员')
  logger.log('warn', 'auth', '用户登出', {}, 'student1', '张明')
  logger.saveToStorage() // 保存新添加的示例日志
}

export { Logger, logger }