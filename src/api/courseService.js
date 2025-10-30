// 课程相关API服务
// 注意：由于项目使用realDatabase.js作为数据源，这些API方法主要用于模拟后端调用
export const courseService = {
  // 获取课程列表
  getCourses: async (params = {}) => {
    try {
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 100))
      return { success: true, data: [], message: '获取课程列表成功' }
    } catch (error) {
      console.error('获取课程列表失败:', error)
      throw error
    }
  },

  // 获取课程详情
  getCourseDetail: async (courseId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 100))
      return { success: true, data: null, message: '获取课程详情成功' }
    } catch (error) {
      console.error('获取课程详情失败:', error)
      throw error
    }
  },

  // 学生选课
  selectCourse: async (courseId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      return { success: true, message: '选课成功' }
    } catch (error) {
      console.error('选课失败:', error)
      throw error
    }
  },

  // 学生退课
  cancelCourse: async (courseId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300))
      return { success: true, message: '退课成功' }
    } catch (error) {
      console.error('退课失败:', error)
      throw error
    }
  },

  // 获取学生已选课程
  getSelectedCourses: async (semester) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 100))
      return { success: true, data: [], message: '获取已选课程成功' }
    } catch (error) {
      console.error('获取已选课程失败:', error)
      throw error
    }
  },

  // 提交选课
  submitCourseSelection: async (courseIds) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      return { success: true, message: '提交选课成功' }
    } catch (error) {
      console.error('提交选课失败:', error)
      throw error
    }
  },

  // 获取选课历史
  getCourseHistory: async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 100))
      return { success: true, data: [], message: '获取选课历史成功' }
    } catch (error) {
      console.error('获取选课历史失败:', error)
      throw error
    }
  },

  // 检查时间冲突
  checkTimeConflict: async (courseId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200))
      return { success: true, data: { hasConflict: false }, message: '检查时间冲突成功' }
    } catch (error) {
      console.error('检查时间冲突失败:', error)
      throw error
    }
  },

  // 获取课程先修课程
  getPrerequisites: async (courseId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 100))
      return { success: true, data: [], message: '获取先修课程成功' }
    } catch (error) {
      console.error('获取先修课程失败:', error)
      throw error
    }
  },

  // 管理员：添加课程
  addCourse: async (courseData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200))
      return { success: true, data: courseData, message: '添加课程成功' }
    } catch (error) {
      console.error('添加课程失败:', error)
      throw error
    }
  },

  // 管理员：更新课程
  updateCourse: async (courseId, courseData) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200))
      return { success: true, data: courseData, message: '更新课程成功' }
    } catch (error) {
      console.error('更新课程失败:', error)
      throw error
    }
  },

  // 管理员：删除课程
  deleteCourse: async (courseId) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200))
      return { success: true, message: '删除课程成功' }
    } catch (error) {
      console.error('删除课程失败:', error)
      throw error
    }
  },

  // 管理员：获取所有课程
  getAllCourses: async (params = {}) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 100))
      return { success: true, data: [], message: '获取所有课程成功' }
    } catch (error) {
      console.error('获取所有课程失败:', error)
      throw error
    }
  }
}

export default courseService