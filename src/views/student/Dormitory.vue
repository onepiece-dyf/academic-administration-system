<template>
    <div class="dormitory-page">
      <div class="page-header">
        <h2>宿舍管理</h2>
        <p>宿舍信息和生活管理</p>
      </div>
      
      <!-- 宿舍基本信息 -->
      <el-card class="service-card" shadow="never">
        <template #header><span>我的宿舍信息</span></template>
        <el-descriptions :column="2" border>
          <el-descriptions-item label="宿舍号">A栋301</el-descriptions-item>
          <el-descriptions-item label="床位">1号床</el-descriptions-item>
          <el-descriptions-item label="室友">李强、王敏、刘磊</el-descriptions-item>
          <el-descriptions-item label="宿舍长">李强</el-descriptions-item>
          <el-descriptions-item label="入住时间">2023年9月1日</el-descriptions-item>
          <el-descriptions-item label="宿舍状态">正常</el-descriptions-item>
          <el-descriptions-item label="宿舍评分">4.5分</el-descriptions-item>
          <el-descriptions-item label="卫生等级">优秀</el-descriptions-item>
        </el-descriptions>
      </el-card>
      
      <!-- 室友信息 -->
      <el-card class="service-card" shadow="never">
        <template #header><span>室友信息</span></template>
        <el-table :data="roommates" stripe>
          <el-table-column prop="name" label="姓名" width="120" />
          <el-table-column prop="bed" label="床位" width="100" />
          <el-table-column prop="major" label="专业" width="150" />
          <el-table-column prop="phone" label="联系电话" width="150" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="row.status === '在宿舍' ? 'success' : 'info'">
                {{ row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="120">
            <template #default="{ row }">
              <el-button type="primary" size="small">联系</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
      
      <!-- 宿舍公告 -->
      <el-card class="service-card" shadow="never">
        <template #header><span>宿舍公告</span></template>
        <el-timeline>
          <el-timeline-item
            v-for="(notice, index) in notices"
            :key="index"
            :timestamp="notice.date"
            :type="notice.type"
          >
            <h4>{{ notice.title }}</h4>
            <p>{{ notice.content }}</p>
          </el-timeline-item>
        </el-timeline>
      </el-card>
      
      <!-- 宿舍活动 -->
      <el-card class="service-card" shadow="never">
        <template #header><span>宿舍活动</span></template>
        <el-table :data="activities" stripe>
          <el-table-column prop="title" label="活动名称" width="200" />
          <el-table-column prop="date" label="活动日期" width="120" />
          <el-table-column prop="time" label="活动时间" width="120" />
          <el-table-column prop="location" label="活动地点" width="150" />
          <el-table-column prop="participants" label="参与人数" width="100" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="getActivityStatusTag(row.status)">
                {{ row.status }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100">
            <template #default="{ row }">
              <el-button type="primary" size="small" :disabled="row.status !== '进行中'">参与</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  
  // 室友信息
  const roommates = ref([
    {
      id: 1,
      name: '李强',
      bed: '2号床',
      major: '计算机科学与技术',
      phone: '138****1234',
      status: '在宿舍'
    },
    {
      id: 2,
      name: '王敏',
      bed: '3号床',
      major: '软件工程',
      phone: '139****5678',
      status: '外出'
    },
    {
      id: 3,
      name: '刘磊',
      bed: '4号床',
      major: '网络工程',
      phone: '137****9012',
      status: '在宿舍'
    }
  ])
  
  // 宿舍公告
  const notices = ref([
    {
      title: '宿舍卫生检查通知',
      content: '本周五下午2点进行宿舍卫生检查，请各位同学提前整理好个人物品，保持宿舍整洁。',
      date: '2025-12-15 10:00',
      type: 'primary'
    },
    {
      title: '宿舍用电安全提醒',
      content: '冬季用电量增加，请注意用电安全，不要使用大功率电器，避免安全隐患。',
      date: '2025-12-10 14:30',
      type: 'warning'
    },
    {
      title: '宿舍门禁时间调整',
      content: '从下周开始，宿舍门禁时间调整为晚上11点，请同学们合理安排回寝时间。',
      date: '2025-12-05 16:20',
      type: 'info'
    }
  ])
  
  // 宿舍活动
  const activities = ref([
    {
      id: 1,
      title: '宿舍聚餐',
      date: '2025-12-20',
      time: '18:00-20:00',
      location: '学校食堂',
      participants: 4,
      status: '进行中'
    },
    {
      id: 2,
      title: '宿舍清洁日',
      date: '2025-12-18',
      time: '14:00-16:00',
      location: 'A栋301',
      participants: 4,
      status: '已结束'
    },
    {
      id: 3,
      title: '学习讨论会',
      date: '2025-12-25',
      time: '19:00-21:00',
      location: 'A栋301',
      participants: 4,
      status: '未开始'
    }
  ])
  
  // 获取活动状态标签
  const getActivityStatusTag = (status) => {
    const tagMap = {
      '进行中': 'success',
      '已结束': 'info',
      '未开始': 'warning'
    }
    return tagMap[status] || 'info'
  }
  </script>
  
  <style scoped>
  .dormitory-page { padding: 20px; }
  .page-header { margin-bottom: 20px; }
  .page-header h2 { margin: 0; color: #303133; font-size: 24px; font-weight: 600; }
  .page-header p { margin: 8px 0 0 0; color: #606266; font-size: 14px; }
  .service-card { margin-bottom: 20px; border-radius: 8px; }
  </style>
  