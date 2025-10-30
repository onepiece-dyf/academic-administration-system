// 通知服务
class NotificationService {
  constructor() {
    this.notifications = []
    this.loadFromStorage()
  }

  // 生成通知
  generateNotification(type, title, content, targetUserId = null, metadata = {}) {
    const notification = {
      id: Date.now() + Math.random(),
      type: type,
      title: title,
      content: content,
      targetUserId: targetUserId,
      metadata: metadata,
      timestamp: new Date().toISOString(),
      read: false,
      priority: metadata.priority || 'normal'
    }
    
    this.notifications.push(notification)
    this.saveToStorage()
    
    console.log('生成通知:', notification)
    return notification
  }

  // 获取用户通知
  getUserNotifications(userId) {
    return this.notifications.filter(n => 
      n.targetUserId === userId || n.targetUserId === null
    ).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  }

  // 获取未读通知数量
  getUnreadCount(userId) {
    return this.getUserNotifications(userId).filter(n => !n.read).length
  }

  // 标记通知为已读
  markAsRead(notificationId) {
    const notification = this.notifications.find(n => n.id === notificationId)
    if (notification) {
      notification.read = true
      this.saveToStorage()
    }
  }

  // 标记所有通知为已读
  markAllAsRead(userId) {
    this.notifications.forEach(n => {
      if ((n.targetUserId === userId || n.targetUserId === null) && !n.read) {
        n.read = true
      }
    })
    this.saveToStorage()
  }

  // 删除通知
  deleteNotification(notificationId) {
    const index = this.notifications.findIndex(n => n.id === notificationId)
    if (index > -1) {
      this.notifications.splice(index, 1)
      this.saveToStorage()
    }
  }

  // 清空通知
  clearNotifications(userId) {
    this.notifications = this.notifications.filter(n => 
      n.targetUserId !== userId
    )
    this.saveToStorage()
  }

  // 保存到本地存储
  saveToStorage() {
    try {
      localStorage.setItem('notifications', JSON.stringify(this.notifications))
    } catch (error) {
      console.error('保存通知到本地存储失败:', error)
    }
  }

  // 从本地存储加载
  loadFromStorage() {
    try {
      const stored = localStorage.getItem('notifications')
      if (stored) {
        this.notifications = JSON.parse(stored)
      }
    } catch (error) {
      console.error('从本地存储加载通知失败:', error)
    }
  }

  // 生成系统通知
  generateSystemNotification(title, content, priority = 'normal') {
    return this.generateNotification('system', title, content, null, { priority })
  }

  // 生成用户通知
  generateUserNotification(userId, type, title, content, metadata = {}) {
    return this.generateNotification(type, title, content, userId, metadata)
  }

  // 生成选课通知
  generateCourseSelectionNotification(studentId, courseName, action) {
    const title = action === 'select' ? '选课成功' : '退课成功'
    const content = `您已${action === 'select' ? '成功选择' : '成功退选'}课程：${courseName}`
    return this.generateUserNotification(studentId, 'course_selection', title, content, {
      courseName: courseName,
      action: action
    })
  }

  // 生成成绩通知
  generateGradeNotification(studentId, courseName, grade) {
    const title = '成绩发布'
    const content = `您的课程"${courseName}"成绩已发布，成绩：${grade}`
    return this.generateUserNotification(studentId, 'grade', title, content, {
      courseName: courseName,
      grade: grade
    })
  }
}

// 创建默认实例并导出
const notificationService = new NotificationService()
export default notificationService