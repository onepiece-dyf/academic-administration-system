import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import realDatabaseService from '@/api/realDatabase'

export const useAuthStore = defineStore('auth', () => {
  // 状态
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || '')
  const isLoggedIn = ref(false)

  // 计算属性
  const isAuthenticated = computed(() => !!token.value && !!user.value && isLoggedIn.value)
  const userRole = computed(() => user.value?.role || 'guest')

  // 登录
  const login = async (credentials) => {
    try {
      // 从真实数据库验证用户
      const userInfo = await validateUserFromDatabase(credentials.username, credentials.password, credentials.userType)
      
      if (userInfo) {
        user.value = userInfo
        token.value = 'token-' + Date.now()
        isLoggedIn.value = true
        
        // 保存到本地存储
        localStorage.setItem('token', token.value)
        localStorage.setItem('user', JSON.stringify(userInfo))
        
        return { success: true, user: userInfo }
      } else {
        return { success: false, error: '用户名或密码错误' }
      }
    } catch (error) {
      console.error('登录失败:', error)
      return { success: false, error: error.message }
    }
  }

  // 从数据库验证用户
  const validateUserFromDatabase = async (username, password, userType) => {
    try {
      await realDatabaseService.connect()
      
      if (userType === 'admin') {
        // 管理员验证
        if (username === 'admin' && password === 'admin123') {
          return {
            id: 1,
            username: 'admin',
            name: '系统管理员',
            role: 'admin',
            avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
          }
        }
      } else if (userType === 'student') {
        // 学生验证
        const students = realDatabaseService.data.students
        const student = students.find(s => s.student_no === username)
        
        if (student && password === '123456') {
          return {
            id: student.id,
            username: student.student_no,
            name: student.name,
            role: 'student',
            studentNo: student.student_no,
            college: realDatabaseService.data.colleges.find(c => c.id === student.college_id)?.name || '未知学院',
            major: student.major,
            grade: student.grade,
            gender: student.gender,
            avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
          }
        }
      } else if (userType === 'teacher') {
        // 教师验证
        const teachers = realDatabaseService.data.teachers
        const teacher = teachers.find(t => t.teacher_no === username)
        
        if (teacher && password === '123456') {
          return {
            id: teacher.id,
            username: teacher.teacher_no,
            name: teacher.name,
            role: 'teacher',
            teacher_id: teacher.id, // 添加teacher_id字段
            teacherNo: teacher.teacher_no,
            college: realDatabaseService.data.colleges.find(c => c.id === teacher.college_id)?.name || '未知学院',
            title: teacher.title,
            gender: teacher.gender,
            avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
          }
        }
      }
      
      return null
    } catch (error) {
      console.error('数据库验证失败:', error)
      return null
    }
  }

  // 登出
  const logout = () => {
    user.value = null
    token.value = ''
    isLoggedIn.value = false
    
    // 清除本地存储
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  // 检查认证状态
  const checkAuth = () => {
    const storedToken = localStorage.getItem('token')
    const storedUser = localStorage.getItem('user')
    
    if (storedToken && storedUser) {
      try {
        token.value = storedToken
        user.value = JSON.parse(storedUser)
        isLoggedIn.value = true
        console.log('认证状态恢复成功:', { user: user.value, token: token.value })
      } catch (error) {
        console.error('解析用户数据失败:', error)
        logout()
      }
    } else {
      // 确保未登录状态
      token.value = ''
      user.value = null
      isLoggedIn.value = false
      console.log('未找到认证信息，设置为未登录状态')
    }
  }

  // 更新用户信息
  const updateUser = (userData) => {
    user.value = { ...user.value, ...userData }
    localStorage.setItem('user', JSON.stringify(user.value))
  }

  return {
    // 状态
    user,
    token,
    isLoggedIn,
    
    // 计算属性
    isAuthenticated,
    userRole,
    
    // 方法
    login,
    logout,
    checkAuth,
    updateUser
  }
})