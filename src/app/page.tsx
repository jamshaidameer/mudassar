export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white px-6">
      {/* Profile Image */}
      <img
        src="/jamshaid.jpg"
        alt="My Photo"
        className="w-40 h-40 rounded-full shadow-2xl border-4 border-white mb-6"
      />

      {/* Name */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-wide drop-shadow-lg">
        Jamshaid Ameer
      </h1>

      {/* Details */}
      <p className="text-center max-w-2xl text-lg md:text-xl leading-relaxed font-light">
        I am a passionate <span className="font-semibold">Web Developer</span> who loves
        building beautiful and functional websites.  
        With a strong focus on <span className="underline decoration-yellow-400">Next.js</span>,  
        <span className="underline decoration-green-400"> TailwindCSS</span>, and modern web technologies,  
        I create projects that are <span className="italic">fast, responsive, and user-friendly</span>. 🚀
      </p>

      {/* Stylish footer text */}
      <div className="mt-10 text-sm opacity-80">
        © 2025 Jamshaid | All Rights Reserved
      </div>
    </main>
  );
}
