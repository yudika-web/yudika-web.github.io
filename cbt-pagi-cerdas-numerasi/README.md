# Pagi Cerdas Numerasi

Halaman masuk untuk asesmen numerasi kelas VII, VIII, dan IX di SMP Negeri 3 Segedong. Setiap paket memuat 20 soal dengan batas 90 menit.

Aplikasi CBT dan rekap berjalan di Web App Google Apps Script yang terikat ke Google Sheets guru. Repositori ini berisi halaman masuk.

## Aktifkan halaman masuk

Setelah deployment Apps Script siap, isi `webApp` pada `config.json` dengan URL deployment `https://script.google.com/macros/s/…/exec`. Simpan perubahan di cabang utama. GitHub Pages akan memperbarui halaman masuk.

Jika aplikasi menggunakan tautan terbatas, guru membagikan tautan GitHub Pages dengan fragmen `#akses=KODE_TAUTAN`. Halaman meneruskan kode tersebut dari peramban ketika siswa mengeklik **Buka asesmen**. Kode tautan dibagikan langsung kepada siswa.
