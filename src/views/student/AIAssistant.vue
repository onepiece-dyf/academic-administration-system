<template>
    <div class="ai-assistant-page">
      <div class="page-header">
        <h2>AI助手</h2>
        <p>智能学习助手，为你提供学习建议和答疑服务</p>
      </div>
  
      <!-- 聊天界面 -->
      <el-card class="chat-card" shadow="never">
        <template #header>
          <div class="card-header">
            <span>AI学习助手</span>
            <div class="header-actions">
              <el-button size="small" @click="clearChat">
                <el-icon><Delete /></el-icon>
                清空对话
              </el-button>
              <el-button size="small" @click="toggleFullscreen">
                <el-icon><FullScreen /></el-icon>
                全屏
              </el-button>
            </div>
          </div>
        </template>
        
        <!-- 聊天消息区域 -->
        <div class="chat-container" ref="chatContainer">
          <div class="chat-messages">
            <div 
              v-for="(message, index) in messages" 
              :key="index"
              :class="['message', message.type]"
            >
              <div class="message-avatar">
                <el-avatar :size="32">
                  <el-icon v-if="message.type === 'user'"><User /></el-icon>
                  <el-icon v-else><Avatar /></el-icon>
                </el-avatar>
              </div>
              <div class="message-content">
                <div class="message-text">{{ message.text }}</div>
                <div class="message-time">{{ message.time }}</div>
              </div>
            </div>
            
            <!-- 加载状态 -->
            <div v-if="isLoading" class="message ai">
              <div class="message-avatar">
                <el-avatar :size="32">
                  <el-icon><Avatar /></el-icon>
                </el-avatar>
              </div>
              <div class="message-content">
                <div class="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 输入区域 -->
        <div class="chat-input">
          <el-input
            v-model="inputMessage"
            type="textarea"
            :rows="3"
            placeholder="请输入你的问题..."
            @keydown.ctrl.enter="sendMessage"
            :disabled="isLoading"
          />
          <div class="input-actions">
            <div class="quick-questions">
              <el-button 
                v-for="question in quickQuestions" 
                :key="question"
                size="small" 
                plain
                @click="sendQuickQuestion(question)"
                :disabled="isLoading"
              >
                {{ question }}
              </el-button>
            </div>
            <el-button 
              type="primary" 
              @click="sendMessage"
              :loading="isLoading"
              :disabled="!inputMessage.trim()"
            >
              <el-icon><ArrowRight /></el-icon>
              发送
            </el-button>
          </div>
        </div>
      </el-card>
  
      <!-- 功能面板 -->
      <el-row :gutter="20" class="features-row">
        <el-col :span="8">
          <el-card class="feature-card" shadow="hover">
            <template #header>
              <div class="feature-header">
                <el-icon><InfoFilled /></el-icon>
                <span>学习建议</span>
              </div>
            </template>
            <p>获取个性化的学习建议和规划</p>
            <el-button type="primary" plain @click="handleLearningAdvice">
              获取建议
            </el-button>
          </el-card>
        </el-col>
        
        <el-col :span="8">
          <el-card class="feature-card" shadow="hover">
            <template #header>
              <div class="feature-header">
                <el-icon><QuestionFilled /></el-icon>
                <span>课程答疑</span>
              </div>
            </template>
            <p>解答课程相关问题和概念</p>
            <el-button type="success" plain @click="handleCourseHelp">
              开始答疑
            </el-button>
          </el-card>
        </el-col>
        
        <el-col :span="8">
          <el-card class="feature-card" shadow="hover">
            <template #header>
              <div class="feature-header">
                <el-icon><Document /></el-icon>
                <span>作业辅导</span>
              </div>
            </template>
            <p>协助完成作业和项目</p>
            <el-button type="warning" plain @click="handleHomeworkHelp">
              作业辅导
            </el-button>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive, onMounted, nextTick } from 'vue'
  import { ElMessage } from 'element-plus'
  import { 
    User, Avatar, ArrowRight, Delete, FullScreen, 
    InfoFilled, QuestionFilled, Document 
  } from '@element-plus/icons-vue'
  import { 
    getLearningAdvice, 
    getCourseHelp, 
    getHomeworkHelp, 
    getGeneralAnswer 
  } from '@/api/qwenService'
  
  // 聊天消息
  const messages = ref([
    {
      type: 'ai',
      text: '你好！我是你的AI学习助手，可以帮助你解答学习问题、提供学习建议和作业辅导。有什么我可以帮助你的吗？',
      time: new Date().toLocaleTimeString()
    }
  ])
  
  // 输入消息
  const inputMessage = ref('')
  
  // 加载状态
  const isLoading = ref(false)
  
  // 聊天容器引用
  const chatContainer = ref()
  
  // 快速问题
  const quickQuestions = ref([
    '如何提高学习效率？',
    'GPA如何计算？',
    '如何制定学习计划？',
    '推荐一些学习方法'
  ])
  
  // 发送消息
  const sendMessage = async () => {
    if (!inputMessage.value.trim() || isLoading.value) return
    
    const userMessage = inputMessage.value.trim()
    inputMessage.value = ''
    
    // 添加用户消息
    messages.value.push({
      type: 'user',
      text: userMessage,
      time: new Date().toLocaleTimeString()
    })
    
    // 滚动到底部
    await nextTick()
    scrollToBottom()
    
    // 发送到AI API
    isLoading.value = true
    try {
      const response = await callAIAPI(userMessage)
      messages.value.push({
        type: 'ai',
        text: response,
        time: new Date().toLocaleTimeString()
      })
    } catch (error) {
      console.error('AI API调用失败:', error)
      messages.value.push({
        type: 'ai',
        text: '抱歉，我现在无法回答你的问题。请稍后再试或联系技术支持。',
        time: new Date().toLocaleTimeString()
      })
    } finally {
      isLoading.value = false
      await nextTick()
      scrollToBottom()
    }
  }
  
  // 发送快速问题
  const sendQuickQuestion = (question) => {
    inputMessage.value = question
    sendMessage()
  }
  
  // 调用AI API
  const callAIAPI = async (message) => {
    try {
      // 根据问题类型选择合适的API函数
      if (message.includes('学习效率') || message.includes('效率') || message.includes('建议')) {
        return await getLearningAdvice(message)
      } else if (message.includes('课程') || message.includes('概念') || message.includes('答疑')) {
        return await getCourseHelp(message)
      } else if (message.includes('作业') || message.includes('项目') || message.includes('辅导')) {
        return await getHomeworkHelp(message)
      } else {
        return await getGeneralAnswer(message)
      }
    } catch (error) {
      console.error('通义千问API调用失败:', error)
      // 如果API调用失败，返回友好的错误信息
      return `抱歉，我现在无法连接到AI服务。请检查网络连接或稍后再试。如果问题持续存在，请联系技术支持。
  
  错误信息：${error.message}`
    }
  }
  
  // 滚动到底部
  const scrollToBottom = () => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    }
  }
  
  // 清空对话
  const clearChat = () => {
    messages.value = [{
      type: 'ai',
      text: '对话已清空。你好！我是你的AI学习助手，有什么可以帮助你的吗？',
      time: new Date().toLocaleTimeString()
    }]
  }
  
  // 全屏切换
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }
  
  // 获取学习建议
  const handleLearningAdvice = () => {
    inputMessage.value = '请给我一些学习建议'
    sendMessage()
  }
  
  // 获取课程帮助
  const handleCourseHelp = () => {
    inputMessage.value = '我需要课程答疑帮助'
    sendMessage()
  }
  
  // 获取作业辅导
  const handleHomeworkHelp = () => {
    inputMessage.value = '我需要作业辅导'
    sendMessage()
  }
  
  onMounted(() => {
    console.log('AI助手页面加载完成')
  })
  </script>
  
  <style scoped>
  .ai-assistant-page {
    padding: 20px;
  }
  
  .page-header {
    margin-bottom: 20px;
  }
  
  .page-header h2 {
    margin: 0;
    color: #303133;
    font-size: 24px;
    font-weight: 600;
  }
  
  .page-header p {
    margin: 8px 0 0 0;
    color: #606266;
    font-size: 14px;
  }
  
  .chat-card {
    margin-bottom: 20px;
    border-radius: 8px;
  }
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-weight: 600;
    color: #303133;
  }
  
  .header-actions {
    display: flex;
    gap: 10px;
  }
  
  .chat-container {
    height: 400px;
    overflow-y: auto;
    border: 1px solid #e4e7ed;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
    background: #fafafa;
  }
  
  .chat-messages {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
  
  .message {
    display: flex;
    gap: 10px;
  }
  
  .message.user {
    flex-direction: row-reverse;
  }
  
  .message.user .message-content {
    background: #409eff;
    color: white;
    border-radius: 18px 18px 4px 18px;
  }
  
  .message.ai .message-content {
    background: white;
    color: #303133;
    border-radius: 18px 18px 18px 4px;
    border: 1px solid #e4e7ed;
  }
  
  .message-content {
    max-width: 70%;
    padding: 12px 16px;
  }
  
  .message-text {
    margin-bottom: 5px;
    line-height: 1.5;
    white-space: pre-wrap;
  }
  
  .message-time {
    font-size: 12px;
    opacity: 0.7;
  }
  
  .typing-indicator {
    display: flex;
    gap: 4px;
    align-items: center;
  }
  
  .typing-indicator span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #409eff;
    animation: typing 1.4s infinite ease-in-out;
  }
  
  .typing-indicator span:nth-child(2) {
    animation-delay: 0.2s;
  }
  
  .typing-indicator span:nth-child(3) {
    animation-delay: 0.4s;
  }
  
  @keyframes typing {
    0%, 60%, 100% {
      transform: translateY(0);
      opacity: 0.5;
    }
    30% {
      transform: translateY(-10px);
      opacity: 1;
    }
  }
  
  .chat-input {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  
  .input-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .quick-questions {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
  }
  
  .features-row {
    margin-top: 20px;
  }
  
  .feature-card {
    border-radius: 8px;
    transition: all 0.3s ease;
  }
  
  .feature-card:hover {
    transform: translateY(-2px);
  }
  
  .feature-header {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 600;
    color: #303133;
  }
  
  .feature-header .el-icon {
    font-size: 18px;
  }
  
  .feature-card p {
    margin: 10px 0 15px 0;
    color: #606266;
    font-size: 14px;
  }
  </style>
  