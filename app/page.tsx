// Data demonstrasi transaksi.
// Nantinya data ini akan diganti dengan data dari Supabase.
const transactions = [
      {
            name: "Gaji Bulanan",
            category: "Pendapatan",
            date: "26 Des 2026",
            account: "BRI",
            amount: 7500000,
            type: "income",
      },
      {
            name: "Belanja Kebutuhan Rumah",
            category: "Kebutuhan Rumah",
            date: "25 Des 2026",
            account: "Cash",
            amount: 450000,
            type: "expense",
      },
      {
            name: "Pembayaran Listrik",
            category: "Tagihan",
            date: "24 Des 2026",
            account: "Mandiri",
            amount: 350000,
            type: "expense",
      },
      {
            name: "Pendapatan Usaha",
            category: "Usaha",
            date: "23 Des 2026",
            account: "CIMB NIAGA",
            amount: 1200000,
            type: "income",
      },
];

// Format angka menjadi mata uang Rupiah.
function formatRupiah(amount: number) {
      return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            maximumFractionDigits: 0,
      }).format(amount);
}

// Komponen halaman utama Dashboard.
export default function Home() {
      return (
            <div className="min-h-screen bg-slate-100 text-slate-800 md:flex">
                  {/* SIDEBAR NAVIGASI */}
                  <aside className="w-full bg-slate-950 p-6 text-white md:min-h-screen md:w-64 md:shrink-0">
                        {/* Identitas aplikasi */}
                        <div className="mb-10 flex items-center gap-3">
                              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500 text-xl font-bold">
                                    F
                              </div>

                              <div>
                                    <h1 className="text-lg font-bold">
                                          Finance Tracker
                                    </h1>
                                    <p className="text-xs text-slate-400">
                                          Keuangan Rumah Tangga
                                    </p>
                              </div>
                        </div>

                        {/* Menu navigasi */}
                        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                              Menu Utama
                        </p>

                        <nav className="space-y-2">
                              <a
                                    href="#dashboard"
                                    className="block rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white"
                              >
                                    ▦ Dashboard
                              </a>

                              <a
                                    href="#transaksi"
                                    className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
                              >
                                    ⇄ Transaksi
                              </a>

                              <a
                                    href="#rekening"
                                    className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
                              >
                                    ▤ Rekening
                              </a>

                              <a
                                    href="#kategori"
                                    className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
                              >
                                    ◈ Kategori
                              </a>

                              <a
                                    href="#anggaran"
                                    className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
                              >
                                    ▥ Anggaran
                              </a>

                              <a
                                    href="#utang"
                                    className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
                              >
                                    ⇆ Utang & Piutang
                              </a>

                              <a
                                    href="#aset"
                                    className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
                              >
                                    ◉ Aset & Investasi
                              </a>

                              <a
                                    href="#tabungan"
                                    className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
                              >
                                    ◎ Target Tabungan
                              </a>

                              <a
                                    href="#laporan"
                                    className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
                              >
                                    ▧ Laporan
                              </a>
                        </nav>

                        {/* Menu pengaturan */}
                        <div className="mt-10 border-t border-slate-800 pt-6">
                              <a
                                    href="#pengaturan"
                                    className="block rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-slate-800"
                              >
                                    ⚙ Pengaturan Rumah Tangga
                              </a>
                        </div>
                  </aside>

                  {/* KONTEN UTAMA */}
                  <main id="dashboard" className="min-w-0 flex-1 p-5 md:p-8">
                        {/* HEADER */}
                        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
                              <div>
                                    <h2 className="text-2xl font-bold text-slate-900">
                                          Dashboard
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                          Ringkasan keuangan rumah tangga
                                    </p>
                              </div>

                              <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm">
                                    <p className="font-semibold text-slate-700">
                                          Keluarga Sakinah Sejahtera
                                    </p>
                                    <p className="text-xs text-slate-500">
                                          Akun Pemilik
                                    </p>
                              </div>
                        </header>

                        {/* KARTU RINGKASAN KEUANGAN */}
                        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                              {/* Total saldo */}
                              <div className="rounded-2xl bg-white p-5 shadow-sm">
                                    <p className="text-sm text-slate-500">
                                          Total Saldo
                                    </p>
                                    <h3 className="mt-3 text-2xl font-bold text-slate-900">
                                          Rp977.528
                                    </h3>
                                    <p className="mt-2 text-xs text-slate-400">
                                          Saldo seluruh rekening
                                    </p>
                              </div>

                              {/* Pemasukan */}
                              <div className="rounded-2xl bg-white p-5 shadow-sm">
                                    <p className="text-sm text-slate-500">
                                          Total Pemasukan
                                    </p>
                                    <h3 className="mt-3 text-2xl font-bold text-emerald-600">
                                          Rp9.469.738
                                    </h3>
                                    <p className="mt-2 text-xs text-emerald-600">
                                          ↑ Pemasukan periode ini
                                    </p>
                              </div>

                              {/* Pengeluaran */}
                              <div className="rounded-2xl bg-white p-5 shadow-sm">
                                    <p className="text-sm text-slate-500">
                                          Total Pengeluaran
                                    </p>
                                    <h3 className="mt-3 text-2xl font-bold text-rose-600">
                                          Rp6.704.209
                                    </h3>
                                    <p className="mt-2 text-xs text-rose-500">
                                          ↓ Pengeluaran periode ini
                                    </p>
                              </div>

                              {/* Surplus */}
                              <div className="rounded-2xl bg-white p-5 shadow-sm">
                                    <p className="text-sm text-slate-500">
                                          Surplus
                                    </p>
                                    <h3 className="mt-3 text-2xl font-bold text-blue-600">
                                          Rp2.765.529
                                    </h3>
                                    <p className="mt-2 text-xs text-blue-500">
                                          Pemasukan dikurangi pengeluaran
                                    </p>
                              </div>
                        </section>

                        {/* GRAFIK DAN INFORMASI */}
                        <section className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-3">
                              {/* Grafik arus keuangan */}
                              <div className="rounded-2xl bg-white p-6 shadow-sm xl:col-span-2">
                                    <div className="mb-6">
                                          <h3 className="font-bold text-slate-900">
                                                Arus Keuangan
                                          </h3>
                                          <p className="mt-1 text-sm text-slate-500">
                                                Ilustrasi pemasukan dan
                                                pengeluaran
                                          </p>
                                    </div>

                                    <div className="flex h-52 items-end justify-around gap-4 border-b border-slate-200 pb-2">
                                          {[
                                                {
                                                      month: "Jul",
                                                      income: 65,
                                                      expense: 40,
                                                },
                                                {
                                                      month: "Agu",
                                                      income: 80,
                                                      expense: 55,
                                                },
                                                {
                                                      month: "Sep",
                                                      income: 55,
                                                      expense: 35,
                                                },
                                                {
                                                      month: "Okt",
                                                      income: 90,
                                                      expense: 60,
                                                },
                                                {
                                                      month: "Nov",
                                                      income: 70,
                                                      expense: 45,
                                                },
                                                {
                                                      month: "Des",
                                                      income: 100,
                                                      expense: 65,
                                                },
                                          ].map((item) => (
                                                <div
                                                      key={item.month}
                                                      className="flex h-full flex-1 items-end justify-center gap-1"
                                                >
                                                      <div
                                                            className="w-3 rounded-t-md bg-emerald-500 sm:w-5"
                                                            style={{
                                                                  height: `${item.income}%`,
                                                            }}
                                                      />

                                                      <div
                                                            className="w-3 rounded-t-md bg-rose-400 sm:w-5"
                                                            style={{
                                                                  height: `${item.expense}%`,
                                                            }}
                                                      />

                                                      <span className="absolute translate-y-7 text-xs text-slate-500">
                                                            {item.month}
                                                      </span>
                                                </div>
                                          ))}
                                    </div>

                                    <div className="mt-10 flex justify-center gap-6 text-xs">
                                          <span className="flex items-center gap-2">
                                                <span className="h-3 w-3 rounded-sm bg-emerald-500" />
                                                Pemasukan
                                          </span>

                                          <span className="flex items-center gap-2">
                                                <span className="h-3 w-3 rounded-sm bg-rose-400" />
                                                Pengeluaran
                                          </span>
                                    </div>
                              </div>

                              {/* Informasi rekening */}
                              <div
                                    id="rekening"
                                    className="rounded-2xl bg-white p-6 shadow-sm"
                              >
                                    <h3 className="font-bold text-slate-900">
                                          Informasi Keuangan
                                    </h3>

                                    <p className="mt-1 text-sm text-slate-500">
                                          Ringkasan rumah tangga
                                    </p>

                                    <div className="mt-6 space-y-5">
                                          <div className="flex items-center justify-between">
                                                <span className="text-sm text-slate-500">
                                                      Jumlah Rekening
                                                </span>
                                                <span className="font-bold">
                                                      6
                                                </span>
                                          </div>

                                          <div className="flex items-center justify-between">
                                                <span className="text-sm text-slate-500">
                                                      Jenis Transaksi
                                                </span>
                                                <span className="font-bold">
                                                      2
                                                </span>
                                          </div>

                                          <div className="flex items-center justify-between">
                                                <span className="text-sm text-slate-500">
                                                      Mata Uang
                                                </span>
                                                <span className="font-bold">
                                                      IDR
                                                </span>
                                          </div>

                                          <div className="border-t border-slate-100 pt-5">
                                                <p className="text-sm text-slate-500">
                                                      Status Keuangan
                                                </p>
                                                <span className="mt-2 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                                                      Surplus
                                                </span>
                                          </div>
                                    </div>
                              </div>
                        </section>

                        {/* TRANSAKSI TERBARU */}
                        <section
                              id="transaksi"
                              className="rounded-2xl bg-white p-6 shadow-sm"
                        >
                              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                          <h3 className="font-bold text-slate-900">
                                                Transaksi Terbaru
                                          </h3>
                                          <p className="mt-1 text-sm text-slate-500">
                                                Daftar transaksi rumah tangga
                                          </p>
                                    </div>

                                    <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">
                                          Lihat Semua
                                    </button>
                              </div>

                              <div className="overflow-x-auto">
                                    <table className="w-full min-w-[650px] text-left text-sm">
                                          <thead>
                                                <tr className="border-b border-slate-100 text-slate-500">
                                                      <th className="px-3 py-3 font-medium">
                                                            Transaksi
                                                      </th>
                                                      <th className="px-3 py-3 font-medium">
                                                            Kategori
                                                      </th>
                                                      <th className="px-3 py-3 font-medium">
                                                            Tanggal
                                                      </th>
                                                      <th className="px-3 py-3 font-medium">
                                                            Rekening
                                                      </th>
                                                      <th className="px-3 py-3 text-right font-medium">
                                                            Jumlah
                                                      </th>
                                                </tr>
                                          </thead>

                                          <tbody>
                                                {transactions.map(
                                                      (transaction, index) => (
                                                            <tr
                                                                  key={index}
                                                                  className="border-b border-slate-50 last:border-0"
                                                            >
                                                                  <td className="px-3 py-4 font-semibold text-slate-800">
                                                                        {
                                                                              transaction.name
                                                                        }
                                                                  </td>

                                                                  <td className="px-3 py-4 text-slate-500">
                                                                        {
                                                                              transaction.category
                                                                        }
                                                                  </td>

                                                                  <td className="px-3 py-4 text-slate-500">
                                                                        {
                                                                              transaction.date
                                                                        }
                                                                  </td>

                                                                  <td className="px-3 py-4 text-slate-500">
                                                                        {
                                                                              transaction.account
                                                                        }
                                                                  </td>

                                                                  <td
                                                                        className={`px-3 py-4 text-right font-semibold ${
                                                                              transaction.type ===
                                                                              "income"
                                                                                    ? "text-emerald-600"
                                                                                    : "text-rose-600"
                                                                        }`}
                                                                  >
                                                                        {transaction.type ===
                                                                        "income"
                                                                              ? "+"
                                                                              : "-"}
                                                                        {formatRupiah(
                                                                              transaction.amount,
                                                                        )}
                                                                  </td>
                                                            </tr>
                                                      ),
                                                )}
                                          </tbody>
                                    </table>
                              </div>
                        </section>

                        {/* FOOTER */}
                        <footer className="py-8 text-center text-xs text-slate-400">
                              Finance Tracker Web · Keuangan Rumah Tangga
                        </footer>
                  </main>
            </div>
      );
}
