// Trỏ nút "Tải bộ cài" thẳng tới file .exe của bản phát hành mới nhất.
// Không lấy được (mất mạng, GitHub giới hạn lượt gọi) thì nút vẫn mở trang phát hành như bình thường.
(async () => {
  try {
    const r = await fetch('https://api.github.com/repos/caytrevietnamnyt-arch/TaiHoaDonCTVN-Release/releases/latest');
    if (!r.ok) return;
    const file = ((await r.json()).assets || []).find((a) => /^TaiHoaDonCTVN-Setup-[\d.]+\.exe$/.test(a.name));
    if (!file) return;
    document.querySelectorAll('[data-download]').forEach((a) => {
      a.href = file.browser_download_url;
      a.title = `${file.name} – ${Math.round(file.size / 1048576)} MB`;
    });
  } catch { /* giữ liên kết mặc định */ }
})();
