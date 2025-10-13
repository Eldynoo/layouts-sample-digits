// app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0f1e42] text-white font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-4 fixed w-full top-0 z-50 bg-gradient-to-r from-[#0f172a] via-[#0a192f] to-[#0f172a] shadow-md">
        <h1 className="text-lg md:text-xl font-bold text-white">Portofolio</h1>
        <ul className="flex space-x-6 md:space-x-10 text-sm md:text-base font-medium">
          <li><a href="#home" className="hover:text-cyan-400 transition">Home</a></li>
          <li><a href="#about" className="hover:text-cyan-400 transition">About</a></li>
          <li><a href="#skills" className="hover:text-cyan-400 transition">Skills</a></li>
          <li><a href="#portfolio" className="hover:text-cyan-400 transition">Portfolio</a></li>
          <li><a href="#services" className="hover:text-cyan-400 transition">My Services</a></li>
          <li><a href="#diskon" className="hover:text-cyan-400 transition">Diskon</a></li>
          <li><a href="#contact" className="hover:text-cyan-400 transition">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="flex flex-col md:flex-row items-center justify-center min-h-screen px-10 md:px-20 gap-12"
      >
        {/* Left Side */}
        <div className="flex-1 mt-20 md:mt-0">
          <h2 className="text-lg mb-2">Hello, It's Me</h2>
          <h1 className="text-3xl md:text-4xl font-bold">
            Muhammad Eldyno Brimulya
          </h1>
          <h3 className="text-xl md:text-2xl mt-2 font-semibold">
            And I am Frontend student SMK TELKOM MAKASSAR
          </h3>

          {/* Sosial Media */}
          <div className="flex space-x-4 mt-6">
            <a href="#" className="p-3 rounded-full border border-cyan-400 hover:bg-cyan-400 hover:text-black transition">📷</a>
            <a href="#" className="p-3 rounded-full border border-cyan-400 hover:bg-cyan-400 hover:text-black transition">💬</a>
            <a href="#" className="p-3 rounded-full border border-cyan-400 hover:bg-cyan-400 hover:text-black transition">🎵</a>
            <a href="#" className="p-3 rounded-full border border-cyan-400 hover:bg-cyan-400 hover:text-black transition">💼</a>
          </div>

          <div className="mt-8">
            <a
              href="#about"
              className="px-6 py-3 rounded-full bg-cyan-400 text-black font-semibold shadow-lg hover:shadow-cyan-400/70 transition"
            >
              More About Me
            </a>
          </div>
        </div>

        {/* Foto Profil */}
        <div className="flex-1 flex justify-center relative">
          <div className="w-64 h-64 rounded-full p-1 bg-gradient-to-r from-cyan-400 to-blue-500 shadow-lg">
            <Image
              src="/profile.jpg"
              alt="Profile"
              width={400}
              height={400}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-8 bg-slate-900 text-white"
      >
        <div className="w-60 h-60 rounded-full overflow-hidden shadow-xl border-4 border-cyan-400">
          <Image
            src="/foto.jpg"
            alt="foto"
            width={300}
            height={300}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold mb-2">
            About<span className="text-cyan-400">Me</span>
          </h2>
          <h3 className="font-semibold mb-4">Muhammad Eldyno Brimulya</h3>
          <p className="text-gray-300 leading-relaxed">
            Halo! Nama saya <span className="text-cyan-400 font-semibold">Muhammad Eldyno Brimulya</span>, 
            seorang pelajar yang sedang mendalami dunia frontend development di 
            <span className="text-cyan-400 font-semibold"> SMK Telkom Makassar </span>. 
            Saya juga suka olahraga seperti <span className="text-cyan-400 font-semibold">futsal</span> dan 
            <span className="text-cyan-400 font-semibold"> bulutangkis</span>.
          </p>
        </div>
      </section>

      {/* My Services */}
      <section
        id="services"
        className="min-h-screen flex flex-col items-center justify-center px-10 bg-slate-900 text-center"
      >
        <h2 className="text-3xl font-bold mb-12">
          My<span className="text-cyan-400"> Services</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
          <div className="p-6 rounded-xl bg-slate-800 border border-cyan-400 shadow-[0_0_30px_#06b6d4] hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-4">UI/UX Design</h3>
            <p className="text-gray-300 mb-6">
              Mendesain antarmuka yang menarik, ramah pengguna, dan responsif.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-800 border border-cyan-400 shadow-[0_0_30px_#06b6d4] hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-4">Graphic Design</h3>
            <p className="text-gray-300 mb-6">
              Menciptakan elemen visual yang profesional dan kreatif.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-800 border border-cyan-400 shadow-[0_0_30px_#06b6d4] hover:scale-105 transition">
            <h3 className="text-xl font-bold mb-4">Frontend Dev</h3>
            <p className="text-gray-300 mb-6">
              Mengembangkan website modern dan cepat dengan React & Next.js.
            </p>
          </div>
        </div>
      </section>

      {/* ✅ APLIKASI PERHITUNGAN DISKON SECTION */}
      <section
        id="diskon"
        className="min-h-screen flex justify-center items-center bg-[#f4f4f4] p-6 text-black"
      >
        <div className="flex flex-wrap gap-6 justify-center">
          {/* Card 1: Form Kosong */}
          <div className="bg-white shadow-md rounded-md p-6 w-[280px] text-center border border-gray-200">
            <h1 className="text-lg font-bold text-black mb-4">
              Aplikasi Perhitungan Diskon
            </h1>
            <input
              type="text"
              placeholder="Masukan nama barang"
              className="border border-gray-300 w-full p-2 mb-3 rounded text-sm text-gray-700"
            />
            <input
              type="text"
              placeholder="Masukan kategori barang"
              className="border border-gray-300 w-full p-2 mb-3 rounded text-sm text-gray-700"
            />
            <input
              type="text"
              placeholder="Masukan harga barang"
              className="border border-gray-300 w-full p-2 mb-3 rounded text-sm text-gray-700"
            />
            <input
              type="text"
              placeholder="Masukan diskon barang"
              className="border border-gray-300 w-full p-2 mb-4 rounded text-sm text-gray-700"
            />
            <button className="bg-[#0000FF] text-white w-full py-2 rounded mb-2 font-semibold hover:bg-blue-800 transition">
              Hitung
            </button>
            <button className="bg-[#8B0000] text-white w-full py-2 rounded font-semibold hover:bg-red-900 transition">
              Bersih
            </button>
          </div>

          {/* Card 2: Form Terisi */}
          <div className="bg-white shadow-md rounded-md p-6 w-[280px] text-center border border-gray-200">
            <h1 className="text-lg font-bold text-black mb-4">
              Aplikasi Perhitungan Diskon
            </h1>
            <input
              type="text"
              value="Susu Dancow"
              className="border border-gray-300 w-full p-2 mb-3 rounded text-sm text-gray-700"
            />
            <input
              type="text"
              value="Minuman"
              className="border border-gray-300 w-full p-2 mb-3 rounded text-sm text-gray-700"
            />
            <input
              type="text"
              value="6000"
              className="border border-gray-300 w-full p-2 mb-3 rounded text-sm text-gray-700"
            />
            <input
              type="text"
              value="10"
              className="border border-gray-300 w-full p-2 mb-4 rounded text-sm text-gray-700"
            />
            <button className="bg-[#0000FF] text-white w-full py-2 rounded mb-2 font-semibold hover:bg-blue-800 transition">
              Hitung
            </button>
            <button className="bg-[#8B0000] text-white w-full py-2 rounded font-semibold hover:bg-red-900 transition">
              Bersih
            </button>
          </div>

          {/* Card 3: Hasil */}
          <div className="bg-white shadow-md rounded-md p-6 w-[280px] text-center border border-gray-200">
            <h1 className="text-lg font-bold text-black mb-4">
              Aplikasi Perhitungan Diskon
            </h1>
            <div className="text-left text-sm text-gray-800 space-y-2 mb-5">
              <p><span className="font-semibold">Nama Barang:</span> Susu Dancow</p>
              <p><span className="font-semibold">Kategori Barang:</span> Minuman</p>
              <p><span className="font-semibold">Nilai Diskon:</span> 600.00</p>
              <p><span className="font-semibold">Total Harga:</span> 5400.00</p>
            </div>
            <button className="bg-[#FFA500] text-white w-full py-2 rounded font-semibold hover:bg-[#ff9100] transition">
              Kembali
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen flex flex-col items-center justify-center px-10 bg-[#0f1e42] text-center"
      >
        <h2 className="text-3xl font-bold mb-6">
          Contact<span className="text-cyan-400"> Me</span>
        </h2>
        <form className="w-full max-w-md space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          ></textarea>
          <button
            type="submit"
            className="w-full py-3 bg-cyan-400 text-black font-semibold rounded-lg hover:bg-cyan-300 transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}
