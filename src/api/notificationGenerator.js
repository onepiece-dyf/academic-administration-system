// 通知生成器服务
class NotificationGenerator {
  constructor() {
    this.notifications = []
  }

  // 生成选课通知
  generateCourseSelectionNotification(studentId, courseId, action) {
    const notification = {
      id: Date.now(),
      type: 'course_selection',
      title: action === 'select' ? '选课成功' : '退课成功',
      content: `您已${action === 'select' ? '成功选择' : '成功退选'}课程`,
      studentId: studentId,
      courseId: courseId,
      timestamp: new Date().toISOString(),
      read: false
    }
    
    this.notifications.push(notification)
    return notification
  }

  // 生成成绩通知
  generateGradeNotification(studentId, courseId, grade) {
    const notification = {
      id: Date.now(),
      type: 'grade',
      title: '成绩发布',
      content: `您的课程成绩已发布，成绩：${grade}`,
      studentId: studentId,
      courseId: courseId,
      timestamp: new Date().toISOString(),
      read: false
    }
    
    this.notifications.push(notification)
    return notification
  }

  // 生成系统通知
  generateSystemNotification(title, content) {
    const notification = {
      id: Date.now(),
      type: 'system',
      title: title,
      content: content,
      timestamp: new Date().toISOString(),
      read: false
    }
    
    this.notifications.push(notification)
    return notification
  }

  // 获取所有通知
  getAllNotifications() {
    return this.notifications
  }

  // 获取学生通知
  getStudentNotifications(studentId) {
    return this.notifications.filter(n => n.studentId === studentId)
  }

  // 标记通知为已读
  markAsRead(notificationId) {
    const notification = this.notifications.find(n => n.id === notificationId)
    if (notification) {
      notification.read = true
    }
  }
}

// 创建默认实例并导出
const notificationGenerator = new NotificationGenerator()
export default notificationGenerator