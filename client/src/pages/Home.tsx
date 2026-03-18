import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';
import { DocumentViewer } from '@/components/DocumentViewer';
import { QuestionArea } from '@/components/QuestionArea';

/**
 * 知识库主页面
 * 采用左右布局：
 * - 左侧：知识库目录导航
 * - 右侧上部：文档展示区
 * - 右侧下部：提问交互区
 */
export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-50 md:hidden bg-background border border-border p-2 rounded-md shadow-lg"
        aria-label={sidebarOpen ? "关闭菜单" : "打开菜单"}
      >
        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Left Sidebar - Hidden on mobile unless open */}
      <div 
        className={`
          fixed inset-y-0 left-0 z-40 w-64 transform transition-transform duration-200 ease-in-out
          md:relative md:translate-x-0 md:static
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <Sidebar />
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Right Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Document Viewer */}
        <DocumentViewer />

        {/* Question Area */}
        <QuestionArea />
      </div>
    </div>
  );
}
