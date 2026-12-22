const CHECK_INTERVAL_MS = 10_000;

// Panggil onUpdate sekali ketika version.json di server berbeda dari versi app ini.
// Mengembalikan fungsi untuk menghentikan pengecekan.
export function watchForUpdate(onUpdate) {
  if (import.meta.env.DEV) return () => {};

  const url = `${import.meta.env.BASE_URL}version.json`;
  let stopped = false;

  async function check() {
    if (stopped || document.hidden) return;
    try {
      const res = await fetch(`${url}?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const { version } = await res.json();
      if (version && version !== __APP_VERSION__) {
        stop();
        onUpdate();
      }
    } catch {
      // offline atau gangguan jaringan: coba lagi di interval berikutnya
    }
  }

  const timer = setInterval(check, CHECK_INTERVAL_MS);
  // Cek langsung saat app kembali dibuka dari latar belakang
  document.addEventListener('visibilitychange', check);
  check();

  function stop() {
    stopped = true;
    clearInterval(timer);
    document.removeEventListener('visibilitychange', check);
  }
  return stop;
}
