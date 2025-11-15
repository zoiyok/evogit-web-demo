'use client'; // 必须在文件顶部添加，因为使用了 useState 和 onClick

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  // 使用 useState 来管理当前选定的模型，并添加交互性
  const [activeModel, setActiveModel] = useState("Gemini Pro");
  // 使用 useState 来管理输入框的内容
  const [inputValue, setInputValue] = useState("");

  // 处理“新聊天”按钮点击事件
  const handleNewChatClick = () => {
    alert("New Chat clicked! (Functionality to be added in future mutations)");
  };

  // 处理模型选择点击事件
  const handleModelSelect = (model: string) => {
    setActiveModel(model);
    alert(`Model selected: ${model}`);
  };

  // 处理发送消息点击事件
  const handleSendMessage = () => {
    if (inputValue.trim()) {
      alert(`Message sent: "${inputValue}" (Functionality to be added in future mutations)`);
      setInputValue(""); // 发送后清空输入框
    } else {
      alert("Please enter a message.");
    }
  };

  return (
    // 主容器，flex布局，充满整个屏幕高度
    <div className="flex h-screen bg-gray-100 font-sans dark:bg-zinc-900 text-black dark:text-white">
      {/* 侧边栏 */}
      {/* 调整侧边栏宽度从 w-64 到 w-72，提供更多水平空间 */}
      <aside className="w-72 flex-shrink-0 bg-white dark:bg-zinc-800 border-r border-gray-200 dark:border-zinc-700 p-4 flex flex-col">
        {/* 新聊天按钮 */}
        <div className="mb-6">
          <button
            onClick={handleNewChatClick}
            className="flex items-center justify-center w-full px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium transition-colors
            focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <span className="mr-2 text-xl">+</span> 新聊天
          </button>
        </div>

        {/* 模型选择区域 */}
        <nav className="flex-1 overflow-y-auto">
          {/* 1. “模型”标签加粗并加深颜色 */}
          <h2 className="text-sm font-bold text-gray-700 dark:text-zinc-300 mb-2 uppercase">模型</h2>
          <ul>
            <li className="mb-1">
              <button
                onClick={() => handleModelSelect("Gemini Pro")}
                // 提升选中项背景和文字的对比度/饱和度
                className={`w-full text-left px-3 py-2 rounded-md transition-colors
                  ${activeModel === "Gemini Pro"
                    ? "bg-blue-200 text-blue-800 dark:bg-blue-800 dark:text-blue-200 hover:bg-blue-300 dark:hover:bg-blue-700" // 为激活状态添加hover
                    : "hover:bg-gray-100 dark:hover:bg-zinc-700"
                  } focus:outline-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-600`
                }
              >
                Gemini Pro
              </button>
            </li>
            <li className="mb-1">
              {/* 2. 为“Gemini Advanced”添加明确的视觉提示（升级徽章） */}
              <button
                onClick={() => handleModelSelect("Gemini Advanced")}
                // 提升选中项背景和文字的对比度/饱和度
                className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center justify-between
                  ${activeModel === "Gemini Advanced"
                    ? "bg-blue-200 text-blue-800 dark:bg-blue-800 dark:text-blue-200 hover:bg-blue-300 dark:hover:bg-blue-700" // 为激活状态添加hover
                    : "hover:bg-gray-100 dark:hover:bg-zinc-700"
                  } focus:outline-none focus:ring-2 focus:ring-blue-300 dark:focus:ring-blue-600`
                }
              >
                <span>Gemini Advanced</span>
                {activeModel !== "Gemini Advanced" && (
                  <span className="ml-2 px-2 py-0.5 text-xs font-medium bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full">
                    升级
                  </span>
                )}
              </button>
            </li>
          </ul>
        </nav>

        {/* 用户/设置区域（占位符） */}
        <div className="mt-auto pt-4 border-t border-gray-200 dark:border-zinc-700">
          <p className="text-sm text-gray-600 dark:text-zinc-400">设置 / 用户资料</p>
        </div>
      </aside>

      {/* 主聊天区域 */}
      <main className="flex-1 flex flex-col p-4">
        {/* 聊天头部 */}
        <header className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-zinc-700 mb-4">
          <h1 className="text-xl font-semibold">新聊天 ({activeModel})</h1>
          {/* 头部动作按钮（占位符） */}
          {/* 5. 顶部右侧三点菜单已具有清晰的悬停和点击反馈，保持不变 */}
          <button
            onClick={() => alert("Header action clicked! (e.g., Share, Settings)")}
            className="p-2 rounded-full text-gray-500 hover:text-gray-700 dark:text-zinc-400 dark:hover:text-zinc-200 text-2xl font-bold
            hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-zinc-600"
          >
            ...
          </button>
        </header>

        {/* 聊天记录显示区域 */}
        {/* 3. 为上方区域（聊天记录）添加更清晰的边框，并移除shadow-inner */}
        <section className="flex-1 overflow-y-auto p-4 bg-white dark:bg-zinc-800 rounded-lg border border-gray-200 dark:border-zinc-700 mb-4">
          {/* 聊天消息占位符 */}
          {/* 6. 文本占位符“开始对话...”已包含省略号，保持一致 */}
          <p className="text-gray-500 dark:text-zinc-400 text-center mt-20">
            与 {activeModel} 开始对话...
            <br />
            (聊天消息将显示在此处)
          </p>
        </section>

        {/* 输入区域 */}
        {/* 3. 增强底部输入区阴影 */}
        <footer className="relative bg-white dark:bg-zinc-800 p-4 rounded-lg shadow-md">
          <textarea
            // 3. 为输入框添加轻微阴影，使边界更清晰
            className="w-full p-3 pr-10 border-2 border-gray-200 dark:border-zinc-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-zinc-900 dark:text-white resize-none shadow-sm"
            rows={3}
            // 6. 文本占位符“发送消息...”已包含省略号，保持一致
            placeholder={`向 ${activeModel} 发送消息...`}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          ></textarea>
          {/* 4. 为发送按钮添加悬停阴影效果 */}
          <button
            onClick={handleSendMessage}
            className="absolute bottom-6 right-6 p-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white transition-colors flex items-center justify-center
            focus:outline-none focus:ring-2 focus:ring-blue-300 shadow-md hover:shadow-lg"
          >
            {/* 简单的发送图标或文本 */}
            发送
          </button>
        </footer>
      </main>
    </div>
  );
}