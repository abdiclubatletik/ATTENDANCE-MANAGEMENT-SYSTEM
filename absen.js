let desc, orang;
nyala().then(() => { $('foto').disabled = false; $('foto').click(); }).catch(e => pesan('Kamera gagal dibuka: ' + e.message));
$('foto').onclick = async () => {
  $('foto').disabled = true; $('hadir').hidden = $('pelatih').hidden = $('reg').hidden = true; $('pesan').className = '';
  try {
    for (let n = 1; ; n++) {
      await new Promise(r => setTimeout(r, 900));
      try { desc = await deteksi(); break; } catch (e) { if (n >= 10) throw e; pesan(e.message); }
    }
    pesan('Mencocokkan wajah…');
    orang = await api('kenali', { peran, desc });
    if (!orang.found) { pesan('Wajah belum terdaftar.'); $('reg').hidden = false; $('belum').showModal(); }
    else {
      pesan(`Selamat datang (${orang.nama})`); $('pesan').className = 'cek';
      if (orang.sudah) pesan(`${orang.nama}, kehadiran hari ini sudah tercatat.`);
      else {
        if (peran === 'atlet') {
          isiPelatih(orang.pelatih, 'Pilih nama pelatih'); $('pelatih').hidden = false;
          if (orang.pelatih.some(c => c.id === orang.pelatihId)) $('pelatih').value = orang.pelatihId;
        }
        if (orang.sesi) $('hadir').hidden = false;
        else pesan(`Halo ${orang.nama}, sesi belum dimulai. Minta admin menekan Mulai sesi.`);
      }
    }
  } catch (e) { pesan(e.message); }
  $('foto').disabled = false;
};
$('hadir').onclick = async () => {
  if (peran === 'atlet' && !$('pelatih').value) return pesan('Pilih nama pelatih dulu.');
  $('hadir').disabled = true;
  try {
    await api('absen', { peran, desc, pelatihId: $('pelatih').value });
    $('isi').textContent = `Selamat datang ${orang.nama}, kehadiran Anda telah berhasil tercatat.`; $('dlg').showModal();
  } catch (e) { pesan(e.message); $('hadir').disabled = false; }
};
