// components/ProjectsGrid.tsx
export default function ProjectsGrid() {
  const projects = [
    {
      title: '个人作品集网站',
      description: '您正在查看的网站，使用 Next.js 15 与 Tailwind CSS 构建。',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      status: '已完成',
    },
    {
      title: '[项目筹备中] 电商应用',
      description: '全栈电商演示项目，包含用户认证与支付。',
      tech: ['React', 'Node.js', 'MongoDB'],
      status: '开发中',
    },
    {
      title: '[项目筹备中] 数据仪表板',
      description: '实时数据可视化与管理面板。',
      tech: ['React', 'D3.js', 'Express'],
      status: '规划中',
    },
  ];
  
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <div
          key={index}
          className="rounded-xl border p-6 shadow-sm hover:shadow-md"
        >
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
              {project.status}
            </span>
          </div>
          <p className="mb-4 text-gray-600">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}