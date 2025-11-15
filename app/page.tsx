import Image from "next/image"; // Keep Image import for now, though not used in this iteration.

export default function Home() {
  return (
    // 修改背景颜色，从纯黑色改为深紫色到深靛蓝的渐变，以增加色彩，更符合苹果官网的风格。
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-purple-950 to-indigo-950 text-white font-sans">
      <main className="flex flex-col items-center justify-center h-screen w-full px-4 text-center">
        {/* 调整 "Introducing" 文本的样式，使其更细微，符合苹果官网的低调引导风格 */}
        <p className="text-lg text-zinc-500 mb-2">Introducing</p>
        <h1 className="text-7xl md:text-8xl font-bold tracking-tighter mb-4">
          iPhone 15 Pro
        </h1>
        {/* 调整标语的文本颜色，使其更加突出和清晰 */}
        <p className="text-3xl text-white mb-8">
          Titanium. So strong. So light. So Pro.
        </p>
        <div className="flex gap-6">
          <a
            href="#" // Placeholder link for now
            className="text-2xl font-semibold text-blue-500 hover:underline"
          >
            Learn more &gt;
          </a>
          <a
            href="#" // Placeholder link for now
            className="text-2xl font-semibold text-blue-500 hover:underline"
          >
            Buy &gt;
          </a>
        </div>
      </main>
    </div>
  );
}