'use strict';

async function showAccess() {
  const status = document.getElementById('status');
  try {
    const response = await fetch('config.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Konfigurasi tidak tersedia');
    const { webApp } = await response.json();
    if (!webApp) {
      status.textContent = 'Asesmen belum dibuka. Tunggu informasi dari guru.';
      return;
    }
    const url = new URL(webApp);
    if (url.origin !== 'https://script.google.com' ||
        !/^\/macros\/s\/[\w-]+\/exec$/.test(url.pathname) || url.search || url.hash) {
      throw new Error('Alamat aplikasi tidak valid');
    }
    const access = new URLSearchParams(location.hash.slice(1)).get('akses');
    if (access && /^[a-f0-9-]{36}$/.test(access)) url.searchParams.set('akses', access);
    const start = document.getElementById('start');
    start.href = url.href;
    start.hidden = false;
    status.textContent = 'Aplikasi siap dibuka.';
  } catch {
    status.textContent = 'Akses asesmen belum dapat dimuat. Muat ulang halaman atau hubungi guru.';
  }
}

showAccess();
