// 请假相关API服务
// 注意：由于项目使用realDatabase.js作为数据源，这些API方法主要用于模拟后端调用
export const leaveService = {
  // 学生提交请假申请
  submitLeaveApplication: async (leaveData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      return { success: true, data: leaveData, message: '提交请假申请成功' }
    } catch (error) {
      console.error('提交请假申请失败:', error)
      throw error
    }
  },

  // 获取学生的请假记录
  getStudentLeaves: async (params = {}) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 100))
      return { success: true, data: [], message: '获取请假记录成功' }
    } catch (error) {
      console.error('获取请假记录失败:', error)
      throw error
    }
  },

  // 获取请假详情
  getLeaveDetail: async (leaveId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 100))
      return { success: true, data: null, message: '获取请假详情成功' }
    } catch (error) {
      console.error('获取请假详情失败:', error)
      throw error
    }
  },

  // 更新请假申请
  updateLeaveApplication: async (leaveId, leaveData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200))
      return { success: true, data: leaveData, message: '更新请假申请成功' }
    } catch (error) {
      console.error('更新请假申请失败:', error)
      throw error
    }
  },

  // 撤销请假申请
  cancelLeaveApplication: async (leaveId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200))
      return { success: true, message: '撤销请假申请成功' }
    } catch (error) {
      console.error('撤销请假申请失败:', error)
      throw error
    }
  },

  // 获取老师待审核的请假申请
  getPendingLeaves: async (params = {}) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 100))
      return { success: true, data: [], message: '获取待审核请假成功' }
    } catch (error) {
      console.error('获取待审核请假失败:', error)
      throw error
    }
  },

  // 老师审核请假申请
  approveLeaveApplication: async (leaveId, approvalData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      return { success: true, data: approvalData, message: '审核请假申请成功' }
    } catch (error) {
      console.error('审核请假申请失败:', error)
      throw error
    }
  },

  // 获取消息通知
  getNotifications: async (params = {}) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 100))
      return { success: true, data: [], message: '获取消息通知成功' }
    } catch (error) {
      console.error('获取消息通知失败:', error)
      throw error
    }
  },

  // 标记消息为已读
  markNotificationAsRead: async (notificationId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 100))
      return { success: true, message: '标记消息已读成功' }
    } catch (error) {
      console.error('标记消息已读失败:', error)
      throw error
    }
  },

  // 上传附件
  uploadAttachment: async (file) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      return { success: true, data: { url: 'mock-url', filename: file.name }, message: '上传附件成功' }
    } catch (error) {
      console.error('上传附件失败:', error)
      throw error
    }
  }
}

export default leaveService