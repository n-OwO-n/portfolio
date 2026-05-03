// components/Navigation.tsx
import Link from 'next/link';
import { usePathname } from 'next/navigation'; // 导入Next.js路由Hook
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname(); // 获取当前路径

  const navItems = [
    { name: '首页', href: '/pages/home' },
    { name: '作品集', href: '/pages/portfolio' },
    { name: '书影音', href: '/pages/records' },
    { name: '友链', href: '/pages/friends' },
  ];
  
  return (
    <nav className="sticky top-0  ">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold">
          Mary
        </Link>
        {/* 桌面端导航 */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-2"> {/* 使用 items-center 确保垂直居中 */}
              {navItems.map((item) => {
                const isActive = pathname === item.href; // 判断是否为当前页面
                
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className="relative px-4 py-2 text-sm font-medium rounded-md transition-colors" // 添加内边距和圆角
                  >
                    {/* 条件渲染：当前页面项的文字样式 */}
                    <span className={`relative z-10 ${isActive ? 'text-white' : 'text-gray-600 hover:text-white'}`}>
                      {item.name}
                    </span>
                    
                    {/* 矩形指示器 (仅对激活项显示) */}
                    {isActive && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-1 bg-white "></div>
                    )}
                  </a>
                );
              })}
            </div>
      </div>
      </div>
    </nav>
  );
}   