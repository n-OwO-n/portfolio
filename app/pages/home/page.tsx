// app/page.tsx
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Navigation from '../../components/Navigation';
import Hero from '../../components/Hero';
import ProjectsGrid from '../../components/ProjectsGrid';

export default function HomePage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      {/* 固定背景层 */}
      <div className="fixed inset-0 -z-20">
        {/* 占位背景，防止图片加载时空白 */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
        
        {/* 背景图片 */}
        {mounted && (
          <Image
            src="/background.jpg" // 确保图片在 public/ 文件夹中
            alt="星空背景"
            fill
            priority
            className="object-cover opacity-100" // 降低透明度，避免干扰文字
            quality={85}
            sizes="100vw"
            placeholder="blur"
            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
          />
        )}
        
        {/* 渐变遮罩层 */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/40 to-black/80" />
      </div>
      
      {/* 前景内容层 */}
      <div className="relative z-10">
        {/* 导航栏 */}
        <Navigation />
        
        {/* 主内容区 */}
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* 个人简介区域 */}
          <section className="py-12 lg:py-20">
            <div className="">
              <Hero 
                name="Mary Chen"
                title="前端开发工程师 | 交互设计师"
                bio="探索代码与美学的交汇点，在数字宇宙中创造深度体验。专注于 React/Next.js 生态系统，致力于构建高性能、可访问的现代 Web 应用。"
              />
            </div>
          </section>
          
          {/* 精选项目展示区 */}
          <section id="projects" className="py-12 lg:py-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">项目作品</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                探索我的技术实践与设计思考
              </p>
            </div>
            
            <div className="rounded-2xl bg-black/30 backdrop-blur-md p-6 md:p-8 border border-white/10">
              <ProjectsGrid />
            </div>
          </section>
          
          {/* 技能展示区（占位） */}
          <section id="skills" className="py-12 lg:py-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">技术栈</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                掌握现代化的前端开发工具链
              </p>
            </div>
            
            <div className="rounded-2xl bg-black/30 backdrop-blur-md p-8 border border-white/10">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Three.js', 'Git', 'Vercel'].map((skill) => (
                  <div 
                    key={skill} 
                    className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all hover:scale-105"
                  >
                    <span className="text-lg font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
          
          {/* 联系信息（占位） */}
          <section id="contact" className="py-12 lg:py-20">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">联系我</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                欢迎讨论合作机会或技术交流
              </p>
            </div>
            
            <div className="rounded-2xl bg-black/30 backdrop-blur-md p-8 border border-white/10">
              <div className="max-w-md mx-auto text-center">
                <p className="mb-6 text-lg text-gray-300">
                  您可以通过以下方式联系我：
                </p>
                <div className="flex justify-center gap-4">
                  <a 
                    href="mailto:example@email.com" 
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                  >
                    发送邮件
                  </a>
                  <a 
                    href="https://github.com/n-OwO-n" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
        
        {/* 页脚 */}
        <footer className="border-t border-white/10 mt-20 py-8 text-center">
          <div className="mx-auto max-w-7xl px-4">
            <p className="text-gray-400">
              © {new Date().getFullYear()} Mary Chen. 在数字宇宙中探索与创造.
            </p>
            <p className="mt-2 text-sm text-gray-500">
              本网站使用 Next.js 15 与 Tailwind CSS 构建，部署于 Vercel
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}