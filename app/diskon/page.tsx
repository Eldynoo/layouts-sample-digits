export default function Home() {
  return (
    <main className="min-h-screen flex justify-center items-center bg-[#f4f4f4] p-6">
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
            <p>
              <span className="font-semibold">Nama Barang:</span> Susu Dancow
            </p>
            <p>
              <span className="font-semibold">Kategori Barang:</span> Minuman
            </p>
            <p>
              <span className="font-semibold">Nilai Diskon:</span> 600.00
            </p>
            <p>
              <span className="font-semibold">Total Harga:</span> 5400.00
            </p>
          </div>

          <button className="bg-[#FFA500] text-white w-full py-2 rounded font-semibold hover:bg-[#ff9100] transition">
            Kembali
          </button>
        </div>
      </div>
    </main>
  );
}
