// 仪表板数据服务
import { ref } from 'vue'
import realDatabaseService from './realDatabase.js'

// 模拟真实数据
const mockData = {
  // 学生数据
  students: {
    total: 1250,
    gender: {
      male: 680,
      female: 570
    },
    colleges: [
      { name: '计算机学院', count: 320, percentage: 25.6 },
      { name: '经济管理学院', count: 280, percentage: 22.4 },
      { name: '文学院', count: 200, percentage: 16.0 },
      { name: '理学院', count: 180, percentage: 14.4 },
      { name: '工学院', count: 150, percentage: 12.0 },
      { name: '医学院', count: 120, percentage: 9.6 }
    ],
    grades: [
      { name: '2021级', count: 350, percentage: 28.0 },
      { name: '2022级', count: 320, percentage: 25.6 },
      { name: '2023级', count: 300, percentage: 24.0 },
      { name: '2024级', count: 280, percentage: 22.4 }
    ],
    trend: [
      { year: '2020年', count: 1000, percentage: 80 },
      { year: '2021年', count: 1100, percentage: 88 },
      { year: '2022年', count: 1150, percentage: 92 },
      { year: '2023年', count: 1200, percentage: 96 },
      { year: '2024年', count: 1250, percentage: 100 }
    ]
  },
  
  // 教师数据
  teachers: {
    total: 85,
    departments: [
      { name: '计算机系', count: 25, percentage: 29.4 },
      { name: '经济管理系', count: 20, percentage: 23.5 },
      { name: '文学系', count: 15, percentage: 17.6 },
      { name: '理学系', count: 12, percentage: 14.1 },
      { name: '工学系', count: 8, percentage: 9.4 },
      { name: '医学系', count: 5, percentage: 5.9 }
    ],
    titles: [
      { name: '教授', count: 15, percentage: 17.6 },
      { name: '副教授', count: 25, percentage: 29.4 },
      { name: '讲师', count: 35, percentage: 41.2 },
      { name: '助教', count: 10, percentage: 11.8 }
    ]
  },
  
  // 课程数据
  courses: {
    total: 156,
    categories: [
      { name: '必修课', count: 80, percentage: 51.3 },
      { name: '选修课', count: 60, percentage: 38.5 },
      { name: '实践课', count: 16, percentage: 10.2 }
    ],
    credits: [
      { name: '1学分', count: 20, percentage: 12.8 },
      { name: '2学分', count: 45, percentage: 28.8 },
      { name: '3学分', count: 60, percentage: 38.5 },
      { name: '4学分', count: 25, percentage: 16.0 },
      { name: '5学分', count: 6, percentage: 3.9 }
    ]
  },
  
  // 学院数据
  colleges: {
    total: 12,
    details: [
      { name: '计算机学院', students: 320, teachers: 25, courses: 45 },
      { name: '经济管理学院', students: 280, teachers: 20, courses: 35 },
      { name: '文学院', students: 200, teachers: 15, courses: 25 },
      { name: '理学院', students: 180, teachers: 12, courses: 20 },
      { name: '工学院', students: 150, teachers: 8, courses: 15 },
      { name: '医学院', students: 120, teachers: 5, courses: 16 }
    ]
  }
}

// 模拟API延迟
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// 获取仪表板统计数据
export const getDashboardStats = async () => {
  try {
    await delay(300) // 模拟网络延迟
    const stats = await realDatabaseService.getStatistics()
    
    return {
      success: true,
      data: {
        totalStudents: stats.totalStudents,
        totalTeachers: stats.totalTeachers,
        totalCourses: stats.totalCourses,
        totalColleges: stats.totalColleges,
        trends: {
          students: 5.2,
          teachers: 2.1,
          courses: 8.3,
          colleges: 0
        }
      }
    }
  } catch (error) {
    console.error('获取统计数据失败:', error)
    return {
      success: false,
      message: '获取统计数据失败'
    }
  }
}

// 获取学生分布数据
export const getStudentDistribution = async (type) => {
  try {
    await delay(300)
    const data = await realDatabaseService.getStudentDistribution(type)
    
    if (!data) {
      throw new Error('Invalid distribution type')
    }
    
    return {
      success: true,
      data: data
    }
  } catch (error) {
    console.error('获取学生分布数据失败:', error)
    return {
      success: false,
      message: '获取学生分布数据失败'
    }
  }
}

// 获取教师分布数据
export const getTeacherDistribution = async (type) => {
  await delay(300)
  
  const data = mockData.teachers[type]
  if (!data) {
    throw new Error('Invalid distribution type')
  }
  
  return {
    success: true,
    data: data
  }
}

// 获取课程分布数据
export const getCourseDistribution = async (type) => {
  await delay(300)
  
  const data = mockData.courses[type]
  if (!data) {
    throw new Error('Invalid distribution type')
  }
  
  return {
    success: true,
    data: data
  }
}

// 获取学院分布数据
export const getCollegeDistribution = async () => {
  await delay(300)
  
  return {
    success: true,
    data: mockData.colleges.details
  }
}

// 获取趋势数据
export const getTrendData = async (type) => {
  try {
    await delay(300)
    const data = await realDatabaseService.getTrendData()
    
    return {
      success: true,
      data: data
    }
  } catch (error) {
    console.error('获取趋势数据失败:', error)
    return {
      success: false,
      message: '获取趋势数据失败'
    }
  }
}

// 获取最近活动
export const getRecentActivities = async () => {
  await delay(200)
  
  const activities = [
    {
      id: 1,
      type: 'course',
      description: '学生张三选择了《数据结构》课程',
      time: '2小时前',
      status: 'success'
    },
    {
      id: 2,
      type: 'leave',
      description: '学生李四提交了请假申请',
      time: '4小时前',
      status: 'pending'
    },
    {
      id: 3,
      type: 'grade',
      description: '教师王五录入了《高等数学》成绩',
      time: '6小时前',
      status: 'success'
    },
    {
      id: 4,
      type: 'system',
      description: '系统进行了数据备份',
      time: '1天前',
      status: 'info'
    },
    {
      id: 5,
      type: 'course',
      description: '新增课程《人工智能导论》',
      time: '2天前',
      status: 'success'
    }
  ]
  
  return {
    success: true,
    data: activities
  }
}

// 获取系统公告
export const getAnnouncements = async () => {
  await delay(200)
  
  const announcements = [
    {
      id: 1,
      title: '系统维护通知',
      content: '系统将于本周末进行维护，请提前保存重要数据。',
      time: '2024-01-15',
      priority: 'high',
      read: false
    },
    {
      id: 2,
      title: '选课系统开放',
      content: '新学期选课系统已开放，请及时选择课程。',
      time: '2024-01-10',
      priority: 'medium',
      read: true
    },
    {
      id: 3,
      title: '成绩查询功能更新',
      content: '成绩查询功能已更新，支持更多查询条件。',
      time: '2024-01-08',
      priority: 'low',
      read: true
    }
  ]
  
  return {
    success: true,
    data: announcements
  }
}

// 刷新数据
export const refreshDashboardData = async () => {
  await delay(1000) // 模拟刷新延迟
  
  // 模拟数据更新
  mockData.students.total += Math.floor(Math.random() * 10) - 5
  mockData.teachers.total += Math.floor(Math.random() * 3) - 1
  mockData.courses.total += Math.floor(Math.random() * 5) - 2
  
  return {
    success: true,
    message: '数据已刷新'
  }
}
