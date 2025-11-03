@echo off
chcp 65001 >nul
echo 🚀 正在启动教务管理系统...

:: 检查Node.js是否安装
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 错误：未检测到Node.js，请先安装Node.js
    echo 下载地址：https://nodejs.org/
    pause
    exit /b 1
)

:: 检查npm是否安装
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 错误：未检测到npm，请先安装npm
    pause
    exit /b 1
)

echo ✅ Node.js版本：
node --version
echo ✅ npm版本：
npm --version

:: 安装依赖
echo 📦 正在安装依赖包...
npm install

if %errorlevel% equ 0 (
    echo ✅ 依赖安装成功！
    echo.
    echo 🎉 教务管理系统安装完成！
    echo.
    echo 📋 测试账号：
    echo    管理员：admin / 123456
    echo    教师：teacher / 123456
    echo    学生：student / 123456
    echo.
    echo 🚀 正在启动开发服务器...
    echo    访问地址：http://localhost:3000
    echo.
    echo 按 Ctrl+C 停止服务器
    echo.
    
    :: 启动开发服务器
    npm run dev
) else (
    echo ❌ 依赖安装失败，请检查网络连接或重试
    pause
    exit /b 1
)








