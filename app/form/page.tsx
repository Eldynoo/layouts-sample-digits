// app/page.tsx
import Image from "next/image";

export default function Home() {
  const messages = [
    { id: 1, name: "DANIEL DUMA TANAN", text: "tabe, ada yang liat kunci motor ku?", time: "2 hari yang lalu" },
    { id: 2, name: "ANANDA DZIKMAH AMALIA", text: "Keren sekali ini aplikasinya :)", time: "2 hari yang lalu" },
    { id: 3, name: "ANANDA DZIKMAH AMALIA", text: "Keren sekali ini aplikasinya :)", time: "2 hari yang lalu" },
    { id: 4, name: "RISDAYANTI", text: "malam mingguannya dengan DIGITS... SEMANGAT untuk kita semua bapak/ibu", time: "2 hari yang lalu" },
    { id: 5, name: "RAODATUL JANNAH", text: "Ketik sesuatu ...", time: "" },
  ];

  return (
    <main className="min-h-screen bg-gray-100 text-gray-900 font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-white shadow fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="Logo" width={40} height={40} />
          <span className="font-bold">SMK TELKOM MAKASSAR</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-medium">OKTAVIANTO</span>
          <Image
            src="/profile-user.png"
            alt="User"
            width={40}
            height={40}
            className="rounded-full"
          />
        </div>
      </nav>

      {/* Content */}
      <div className="pt-20 px-6 grid grid-cols-12 gap-6">
        {/* LEFT SIDE */}
        <div className="col-span-9 space-y-6">
          {/* Jurnal Mengajar Header */}
          <div className="bg-white rounded-xl shadow p-4 flex justify-between items-center">
            <h2 className="font-semibold">Jurnal Mengajar</h2>
            <div className="flex items-center gap-3">
              <select className="border rounded px-2 py-1 text-sm">
                <option>XI RPL 4</option>
                <option>XI RPL 3</option>
              </select>
              <input
                type="date"
                defaultValue="2025-09-29"
                className="border rounded px-2 py-1 text-sm"
              />
            </div>
          </div>

          {/* Status Kehadiran & Jurnal */}
          <div className="grid grid-cols-2 gap-4">
            {/* Status Kehadiran */}
            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="font-medium mb-2">Status Kehadiran</h3>
              <div className="grid grid-cols-2 text-center">
                <div>
                  <h2 className="text-2xl font-bold">0</h2>
                  <p className="text-xs text-gray-500">Hadir</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold">0</h2>
                  <p className="text-xs text-gray-500">Tidak Hadir</p>
                </div>
              </div>
            </div>
            {/* Status Jurnal */}
            <div className="bg-white rounded-xl shadow p-4">
              <h3 className="font-medium mb-2">Status Jurnal</h3>
              <div className="grid grid-cols-2 text-center">
                <div>
                  <h2 className="text-2xl font-bold">0</h2>
                  <p className="text-xs text-gray-500">Draft</p>
                </div>
                <div>
                  <h2 className="text-2xl font-bold">0</h2>
                  <p className="text-xs text-gray-500">Simpan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Aplikasi */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="font-semibold mb-6">Aplikasi</h2>
            <div className="grid grid-cols-5 gap-6">
              <div className="flex flex-col items-center">
                <Image src="/jurnal.png" alt="Jurnal" width={50} height={50} />
                <p className="mt-2 text-sm">JURNAL MENGAJAR</p>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/nilai.png" alt="Nilai" width={50} height={50} />
                <p className="mt-2 text-sm">NILAI</p>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/akademik.png" alt="Akademik" width={50} height={50} />
                <p className="mt-2 text-sm">AKADEMIK</p>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/presensi.png" alt="Presensi" width={50} height={50} />
                <p className="mt-2 text-sm">PRESENSI</p>
              </div>
              <div className="flex flex-col items-center">
                <Image src="/rapor.png" alt="Rapor" width={50} height={50} />
                <p className="mt-2 text-sm">RAPOR</p>
              </div>
            </div>
          </div>

          {/* Jadwal Mengajar Hari Ini */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="font-semibold mb-4">Jadwal Mengajar Hari Ini</h2>
            <p className="text-sm text-gray-500">Belum ada jadwal</p>
          </div>

          {/* To Do List */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="font-semibold mb-4">To Do List</h2>
            <div className="flex gap-4 text-sm mb-4">
              <button className="px-4 py-1 bg-blue-600 text-white rounded-full">To Do</button>
              <button className="px-4 py-1 bg-gray-200 rounded-full">Doing</button>
              <button className="px-4 py-1 bg-gray-200 rounded-full">Done</button>
            </div>
            <div className="p-4 border rounded-lg text-gray-600 text-sm">
              Belum ada tugas
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="col-span-3 space-y-6">
          {/* Guru Terbaik */}
          <div className="bg-white rounded-xl shadow p-6 text-center">
            <h3 className="font-medium">Guru Terbaik</h3>
            <p className="text-xs text-gray-500">Belum ada guru terbaik</p>
            <Image src="/guru.png" alt="Guru Terbaik" width={80} height={80} className="mx-auto mt-2" />
          </div>

          {/* News */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="font-semibold mb-3">News</h2>
            <div className="border rounded-lg overflow-hidden shadow-sm">
              <Image src="/botak.png" alt="News" width={400} height={200} className="w-full object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">Aplikasi CUTI 3.0</h3>
                <p className="text-sm text-gray-600 mt-2">
                  Kami informasikan bahwa Aplikasi CUTI telah diperbarui ke Versi 3.0.
                  Pembaruan ini dilakukan untuk menyesuaikan sistem dengan kebijakan Cuti...
                </p>
                <p className="text-xs text-gray-400 mt-2">6 hari yang lalu</p>
              </div>
            </div>
          </div>

          {/* Sapa Guru */}
          <div className="bg-white rounded-xl shadow flex flex-col h-[400px]">
            <div className="flex justify-between items-center border-b p-4">
              <h2 className="font-semibold">Sapa Guru</h2>
              <span className="cursor-pointer">⋮</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div key={msg.id} className="flex items-start space-x-3">
                  <Image
                    src="/profile-user.png"
                    alt={msg.name}
                    width={36}
                    height={36}
                    className="rounded-full"
                  />
                  <div className="flex-1 bg-gray-50 rounded-xl p-3 shadow-sm">
                    <p className="font-semibold text-sm">{msg.name}</p>
                    <p className="text-sm text-gray-700">{msg.text}</p>
                    {msg.time && (
                      <p className="text-xs text-gray-400 mt-1">{msg.time}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 border-t">
              <input
                type="text"
                placeholder="Ketik sesuatu ..."
                className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
