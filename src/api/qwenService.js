 // 通义千问API服务
// 使用直接的HTTP请求，不依赖dashscope包

// API配置
const API_URL = '/api/qwen' // 使用代理路径
const API_KEY = import.meta.env.VITE_QWEN_API_KEY || 'sk-b33b4fd6d9c74a228505477186702ef2'
const MODEL = 'qwen-plus' // 使用qwen-plus模型

/**
 * 调用通义千问API
 * @param {string} message - 用户输入的消息
 * @param {string} systemPrompt - 系统提示词
 * @returns {Promise<string>} - AI回复
 */
export async function callQwenAPI(message, systemPrompt = '') {
  try {
    console.log('开始调用通义千问API...')
    console.log('API URL:', API_URL)
    console.log('API Key:', API_KEY ? `${API_KEY.substring(0, 10)}...` : '未设置')
    
    // 构建消息数组
    const messages = []
    
    // 添加系统提示词
    if (systemPrompt) {
      messages.push({
        role: 'system',
        content: systemPrompt
      })
    }
    
    // 添加用户消息
    messages.push({
      role: 'user',
      content: message
    })
    
    // 构建请求体
    const requestBody = {
      model: MODEL,
      input: {
        messages: messages
      },
      parameters: {
        temperature: 0.7,
        max_tokens: 1000
      }
    }
    
    console.log('请求体:', JSON.stringify(requestBody, null, 2))
    
    // 发送HTTP请求
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify(requestBody)
    })
    
    console.log('响应状态:', response.status)
    console.log('响应头:', response.headers)
    
    if (!response.ok) {
      const errorText = await response.text()
      console.error('API错误响应:', errorText)
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`)
    }
    
    const data = await response.json()
    console.log('API响应数据:', data)
    
    // 处理响应
    if (data && data.output && data.output.text) {
      console.log('成功获取AI回复:', data.output.text)
      return data.output.text
    } else {
      console.error('API返回格式异常:', data)
      throw new Error('API返回格式异常')
    }
  } catch (error) {
    console.error('通义千问API调用失败:', error)
    throw error
  }
}

/**
 * 获取学习建议
 * @param {string} question - 用户问题
 * @returns {Promise<string>} - AI回复
 */
export async function getLearningAdvice(question) {
  const systemPrompt = `你是一个专业的学习顾问AI助手，专门为大学生提供学习建议和指导。请根据用户的问题，提供专业、实用、个性化的学习建议。

要求：
1. 回答要专业、准确、实用
2. 语言要友好、鼓励性
3. 提供具体可操作的建议
4. 适当使用emoji表情
5. 回答长度控制在200-500字之间
6. 如果是学习效率相关问题，重点介绍时间管理、学习方法等
7. 如果是GPA相关问题，详细解释计算方法
8. 如果是学习计划问题，提供制定步骤`

  return await callQwenAPI(question, systemPrompt)
}

/**
 * 课程答疑
 * @param {string} question - 用户问题
 * @returns {Promise<string>} - AI回复
 */
export async function getCourseHelp(question) {
  const systemPrompt = `你是一个专业的课程答疑AI助手，专门帮助大学生解答各学科的概念和问题。

要求：
1. 回答要准确、专业
2. 用通俗易懂的语言解释复杂概念
3. 提供具体的例子和类比
4. 适当使用emoji表情
5. 回答长度控制在200-500字之间
6. 如果是概念性问题，先解释定义，再举例说明
7. 如果是计算问题，提供详细步骤
8. 如果是编程问题，提供代码示例`

  return await callQwenAPI(question, systemPrompt)
}

/**
 * 作业辅导
 * @param {string} question - 用户问题
 * @returns {Promise<string>} - AI回复
 */
export async function getHomeworkHelp(question) {
  const systemPrompt = `你是一个专业的作业辅导AI助手，专门帮助大学生完成作业和项目。

要求：
1. 提供思路和方法，而不是直接给答案
2. 引导学生思考，培养解决问题的能力
3. 语言要鼓励性、支持性
4. 适当使用emoji表情
5. 回答长度控制在200-500字之间
6. 如果是数学题，提供解题思路和步骤
7. 如果是编程题，提供算法思路和伪代码
8. 如果是论文写作，提供结构建议和写作技巧`

  return await callQwenAPI(question, systemPrompt)
}

/**
 * 通用问答
 * @param {string} question - 用户问题
 * @returns {Promise<string>} - AI回复
 */
export async function getGeneralAnswer(question) {
  const systemPrompt = `你是一个友好的AI学习助手，专门为大学生提供帮助。

要求：
1. 回答要友好、专业
2. 语言要鼓励性、支持性
3. 适当使用emoji表情
4. 回答长度控制在200-500字之间
5. 如果不知道答案，诚实说明并提供替代建议
6. 始终保持积极正面的态度`

  return await callQwenAPI(question, systemPrompt)
}

// 导出默认对象
export default {
  callQwenAPI,
  getLearningAdvice,
  getCourseHelp,
  getHomeworkHelp,
  getGeneralAnswer
}
