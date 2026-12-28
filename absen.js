let desc, orang;
nyala().then(() => $('foto').disabled = false).catch(e => pesan(e.message));
$('foto').onclick = async () => {
  $('foto').disabled = true; $('hadir').hidden = $('pelatih').hidden = $('reg').hidden = true; $('pesan').className = '';
  try {
    desc = await deteksi(); pesan('Mencocokkan wajah…');
    orang = await api('kenali', { peran, desc });
    if (!orang.found) { pesan('Wajah belum terdaftar.'); $('reg').hidden = false; }
    else {
      pesan(`Selamat datang (${orang.nama})`); $('pesan').className = 'cek';
      if (!orang.sesi) pesan(`${orang.nama}, sesi belum dimulai.`);
      else if (orang.sudah) pesan(`${orang.nama}, kehadiran sudah tercatat.`);
      else {
        if (peran === 'atlet') { isiPelatih(orang.pelatih, 'Pilih nama pelatih'); $('pelatih').value = orang.pelatihId; $('pelatih').hidden = false; }
        $('hadir').hidden = false;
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
