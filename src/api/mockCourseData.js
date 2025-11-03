// 模拟课程数据
export const mockCourses = [
  {
    id: 1,
    code: 'CS101',
    name: '计算机基础',
    type: 'online', // online: 线上课, offline: 线下课
    credits: 3,
    semester: '2024-1',
    department: '计算机学院',
    teacher: '张教授',
    description: '计算机科学基础课程，介绍计算机的基本概念和原理',
    prerequisites: [],
    maxStudents: 100,
    currentStudents: 45,
    weekDay: 'Monday',
    startTime: '08:00',
    endTime: '09:40',
    classroom: '在线',
    isRequired: false,
    status: 'active'
  },
  {
    id: 2,
    code: 'CS102',
    name: '数据结构',
    type: 'offline',
    credits: 4,
    semester: '2024-1',
    department: '计算机学院',
    teacher: '李教授',
    description: '数据结构与算法基础课程',
    prerequisites: ['CS101'],
    maxStudents: 50,
    currentStudents: 30,
    weekDay: 'Tuesday',
    startTime: '10:00',
    endTime: '11:40',
    classroom: 'A101',
    isRequired: true,
    status: 'active'
  },
  {
    id: 3,
    code: 'CS103',
    name: '算法设计',
    type: 'online',
    credits: 3,
    semester: '2024-1',
    department: '计算机学院',
    teacher: '王教授',
    description: '算法设计与分析',
    prerequisites: ['CS102'],
    maxStudents: 80,
    currentStudents: 60,
    weekDay: 'Wednesday',
    startTime: '14:00',
    endTime: '15:40',
    classroom: '在线',
    isRequired: false,
    status: 'active'
  },
  {
    id: 4,
    code: 'MATH101',
    name: '高等数学',
    type: 'offline',
    credits: 4,
    semester: '2024-1',
    department: '数学学院',
    teacher: '赵教授',
    description: '高等数学基础课程',
    prerequisites: [],
    maxStudents: 60,
    currentStudents: 55,
    weekDay: 'Thursday',
    startTime: '08:00',
    endTime: '09:40',
    classroom: 'B201',
    isRequired: true,
    status: 'active'
  },
  {
    id: 5,
    code: 'ENG101',
    name: '英语写作',
    type: 'online',
    credits: 2,
    semester: '2024-1',
    department: '外语学院',
    teacher: '刘教授',
    description: '英语写作基础课程',
    prerequisites: [],
    maxStudents: 120,
    currentStudents: 90,
    weekDay: 'Friday',
    startTime: '10:00',
    endTime: '11:40',
    classroom: '在线',
    isRequired: false,
    status: 'active'
  },
  {
    id: 6,
    code: 'PHY101',
    name: '大学物理',
    type: 'offline',
    credits: 3,
    semester: '2024-1',
    department: '物理学院',
    teacher: '陈教授',
    description: '大学物理基础课程',
    prerequisites: ['MATH101'],
    maxStudents: 40,
    currentStudents: 35,
    weekDay: 'Monday',
    startTime: '14:00',
    endTime: '15:40',
    classroom: 'C301',
    isRequired: false,
    status: 'active'
  }
]

// 模拟学生已选课程数据
export const mockSelectedCourses = [
  {
    id: 1,
    studentId: '2024001',
    courseId: 1,
    course: mockCourses[0],
    semester: '2024-1',
    selectedAt: '2024-01-15T10:00:00Z',
    status: 'selected'
  }
]

// 模拟选课历史
export const mockCourseHistory = [
  {
    id: 1,
    studentId: '2024001',
    courseId: 1,
    action: 'select', // select, cancel
    timestamp: '2024-01-15T10:00:00Z',
    course: mockCourses[0]
  }
]

// 模拟API响应
export const mockApiResponse = {
  success: true,
  message: '操作成功',
  data: null
}

// 模拟延迟
export const mockDelay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms))





