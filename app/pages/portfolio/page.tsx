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