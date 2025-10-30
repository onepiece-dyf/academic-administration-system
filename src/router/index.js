import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// 路由配置
const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  // 用户登录
  {
    path: '/login',
    name: 'UserLogin',
    component: () => import('@/views/user/UserLogin.vue'),
    meta: { requiresAuth: false }
  },
  // 管理员登录
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: () => import('@/views/admin/AdminLogin.vue'),
    meta: { requiresAuth: false }
  },
  // 学生路由
  {
    path: '/student',
    component: () => import('@/layouts/UserLayout.vue'),
    meta: { requiresAuth: true, role: 'student' },
    children: [
      {
        path: '',
        redirect: '/student/dashboard'
      },
      {
        path: 'dashboard',
        name: 'StudentDashboard',
        component: () => import('@/views/Dashboard.vue')
      },
      {
        path: 'schedule',
        name: 'StudentSchedule',
        component: () => import('@/views/student/Schedule.vue')
      },
      {
        path: 'grades',
        name: 'StudentGrades',
        component: () => import('@/views/student/MyGrades.vue')
      },
      {
        path: 'course-selection',
        name: 'CourseSelection',
        component: () => import('@/views/student/CourseSelection.vue')
      },
      {
        path: 'leave-application',
        name: 'LeaveApplication',
        component: () => import('@/views/student/LeaveApplication.vue')
      },
      {
        path: 'dormitory',
        name: 'Dormitory',
        component: () => import('@/views/student/Dormitory.vue')
      },
      {
        path: 'library',
        name: 'Library',
        component: () => import('@/views/student/Library.vue')
      },
      {
        path: 'repair',
        name: 'Repair',
        component: () => import('@/views/student/Repair.vue')
      },
      {
        path: 'calculator',
        name: 'Calculator',
        component: () => import('@/views/student/Calculator.vue')
      },
      {
        path: 'credits',
        name: 'Credits',
        component: () => import('@/views/student/Credits.vue')
      },
      {
        path: 'exam-schedule',
        name: 'ExamSchedule',
        component: () => import('@/views/student/ExamSchedule.vue')
      },
      {
        path: 'grade-analysis',
        name: 'GradeAnalysis',
        component: () => import('@/views/student/GradeAnalysis.vue')
      },
      {
        path: 'notes',
        name: 'Notes',
        component: () => import('@/views/student/Notes.vue')
      },
      {
        path: 'sports',
        name: 'Sports',
        component: () => import('@/views/student/Sports.vue')
      },
      {
        path: 'study-plan',
        name: 'StudyPlan',
        component: () => import('@/views/student/StudyPlan.vue')
      },
      {
        path: 'academic-calendar',
        name: 'AcademicCalendar',
        component: () => import('@/views/student/AcademicCalendar.vue')
      },
      {
        path: 'ai-assistant',
        name: 'AIAssistant',
        component: () => import('@/views/student/AIAssistant.vue')
      },
      {
        path: 'profile',
        name: 'StudentProfile',
        component: () => import('@/views/student/Profile.vue')
      }
    ]
  },
  // 教师路由
  {
    path: '/teacher',
    component: () => import('@/layouts/UserLayout.vue'),
    meta: { requiresAuth: true, role: 'teacher' },
    children: [
      {
        path: '',
        redirect: '/teacher/dashboard'
      },
      {
        path: 'dashboard',
        name: 'TeacherDashboard',
        component: () => import('@/views/Dashboard.vue')
      },
      {
        path: 'profile',
        name: 'TeacherProfile',
        component: () => import('@/views/teacher/Profile.vue')
      },
      // 教学管理
      {
        path: 'courses',
        name: 'TeacherCourses',
        component: () => import('@/views/teacher/Courses.vue')
      },
      {
        path: 'schedule',
        name: 'TeacherSchedule',
        component: () => import('@/views/teacher/Schedule.vue')
      },
      {
        path: 'attendance',
        name: 'TeacherAttendance',
        component: () => import('@/views/teacher/Attendance.vue')
      },
      // 学生管理
      {
        path: 'students',
        name: 'TeacherStudents',
        component: () => import('@/views/teacher/Students.vue')
      },
      {
        path: 'grades',
        name: 'TeacherGrades',
        component: () => import('@/views/teacher/Grades.vue')
      },
      {
        path: 'grade-analysis',
        name: 'TeacherGradeAnalysis',
        component: () => import('@/views/teacher/GradeAnalysis.vue')
      },
      // 审批管理
      {
        path: 'leave-approval',
        name: 'LeaveApproval',
        component: () => import('@/views/teacher/LeaveApproval.vue')
      },
      {
        path: 'repair-approval',
        name: 'RepairApproval',
        component: () => import('@/views/teacher/RepairApproval.vue')
      },
      // 教学资源
      {
        path: 'materials',
        name: 'TeacherMaterials',
        component: () => import('@/views/teacher/Materials.vue')
      },
      {
        path: 'homework',
        name: 'TeacherHomework',
        component: () => import('@/views/teacher/Homework.vue')
      },
      {
        path: 'exams',
        name: 'TeacherExams',
        component: () => import('@/views/teacher/Exams.vue')
      },
      // 个人工具
      {
        path: 'notes',
        name: 'TeacherNotes',
        // 复用学生端的笔记组件
        component: () => import('@/views/student/Notes.vue')
      },
      {
        path: 'calendar',
        name: 'TeacherCalendar',
        // 复用学生端的学术日历组件
        component: () => import('@/views/student/AcademicCalendar.vue')
      },
      {
        path: 'ai-assistant',
        name: 'TeacherAIAssistant',
        component: () => import('@/views/student/AIAssistant.vue')
      }
    ]
  },
  // 管理员路由
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, role: 'admin' },
    children: [
      {
        path: '',
        redirect: '/admin/dashboard'
      },
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: () => import('@/views/Dashboard.vue')
      },
      {
        path: 'students',
        name: 'Students',
        component: () => import('@/views/admin/Students.vue')
      },
      {
        path: 'teachers',
        name: 'Teachers',
        component: () => import('@/views/admin/Teachers.vue')
      },
      {
        path: 'classes',
        name: 'Classes',
        component: () => import('@/views/admin/Classes.vue')
      },
      {
        path: 'colleges',
        name: 'Colleges',
        component: () => import('@/views/admin/Colleges.vue')
      },
      {
        path: 'course-management',
        name: 'CourseManagement',
        component: () => import('@/views/admin/CourseManagement.vue')
      },
      {
        path: 'grade-management',
        name: 'GradeManagement',
        component: () => import('@/views/admin/GradeManagement.vue')
      },
      {
        path: 'grades',
        name: 'Grades',
        component: () => import('@/views/admin/Grades.vue')
      },
      {
        path: 'major-management',
        name: 'MajorManagement',
        component: () => import('@/views/admin/MajorManagement.vue')
      },
      {
        path: 'leave-data',
        name: 'LeaveData',
        component: () => import('@/views/admin/LeaveData.vue')
      },
      {
        path: 'repair-data',
        name: 'RepairData',
        component: () => import('@/views/admin/RepairData.vue')
      },
      {
        path: 'system-logs',
        name: 'SystemLogs',
        component: () => import('@/views/admin/SystemLogs.vue')
      },
      {
        path: 'system-settings',
        name: 'SystemSettings',
        component: () => import('@/views/admin/SystemSettings.vue')
      },
      {
        path: 'account-management',
        name: 'AccountManagement',
        component: () => import('@/views/admin/AccountManagement.vue')
      },
      // 权限管理
      {
        path: 'permissions/student',
        name: 'StudentPermissions',
        component: () => import('@/views/admin/permissions/StudentPermissions.vue')
      },
      {
        path: 'permissions/teacher',
        name: 'TeacherPermissions',
        component: () => import('@/views/admin/permissions/TeacherPermissions.vue')
      },
      {
        path: 'permissions/points',
        name: 'PermissionPoints',
        component: () => import('@/views/admin/permissions/PermissionPoints.vue')
      },
      {
        path: 'profile',
        name: 'AdminProfile',
        component: () => import('@/views/admin/Profile.vue')
      }
    ]
  },
  // 404页面
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/login'
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  console.log('路由守卫:', { to: to.path, from: from.path, requiresAuth: to.meta.requiresAuth, userRole: authStore.userRole, isAuthenticated: authStore.isAuthenticated })
  
  // 检查是否需要认证
  if (to.meta.requiresAuth) {
    if (!authStore.isAuthenticated) {
      console.log('需要认证但未登录，重定向到登录页')
      // 未登录，重定向到登录页
      next('/login')
      return
    }
    
    // 检查角色权限
    if (to.meta.role && authStore.userRole !== to.meta.role) {
      console.log('角色不匹配，重定向到对应角色页面')
      // 角色不匹配，重定向到对应角色的首页
      switch (authStore.userRole) {
        case 'admin':
          next('/admin/dashboard')
          break
        case 'teacher':
          next('/teacher/dashboard')
          break
        case 'student':
          next('/student/dashboard')
          break
        default:
          next('/login')
      }
      return
    }
  }
  
  console.log('路由守卫通过，继续导航')
  next()
})

// 根据角色/路由设置页面标题
router.afterEach((to) => {
  const path = to.path || ''
  // 管理端与用户端不同系统名
  const systemName = path.startsWith('/admin') ? '智慧教育后台管理系统' : 'EduVision Elite'
  document.title = systemName
})

export default router