// components/Hero.tsx
interface HeroProps {
  name: string;
  title: string;
  bio: string;
}

export default function Hero({ name, title, bio }: HeroProps) {
  return (
    <section className="py-20 text-center">
      <h1 className="mb-4 text-5xl font-bold">{name}</h1>
      <h2 className="mb-6 text-2xl text-gray-600">{title}</h2>
      <p className="mx-auto max-w-2xl text-lg text-gray-700">{bio}</p>
      <div className="mt-10 flex justify-center gap-4">
        <a
          href="#projects"
          className="rounded-full bg-black px-6 py-3 text-white hover:bg-gray-800"
        >
          查看项目
        </a>
        <a
          href="/resume.pdf"
          className="rounded-full border border-black px-6 py-3 hover:bg-gray-50"
        >
          下载简历
        </a>
      </div>
    </section>
  );
}