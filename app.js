const pesan = t => $('pesan').textContent = t;
const M = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.15/model';
let siap;
async function nyala() {
  siap ||= Promise.all([faceapi.nets.tinyFaceDetector.loadFromUri(M), faceapi.nets.faceLandmark68Net.loadFromUri(M), faceapi.nets.faceRecognitionNet.loadFromUri(M)]);
  if (!$('video').srcObject) $('video').srcObject = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
  await $('video').play(); await siap; pesan('Lihat ke kamera');
}
async function deteksi() {
  const f = await faceapi.detectAllFaces($('video'), new faceapi.TinyFaceDetectorOptions({ inputSize: 416 })).withFaceLandmarks().withFaceDescriptors();
  if (f.length !== 1 || f[0].detection.box.width < $('video').videoWidth * .22) throw Error('Wajah belum jelas. Pastikan satu wajah, dekat, dan terang.');
  return Array.from(f[0].descriptor);
}
function isiPelatih(list, label) {
  $('pelatih').innerHTML = `<option value="">${label}</option>` + list.map(c => `<option value="${esc(c.id)}">${esc(c.nama)}</option>`).join('');
}
// Pesan error yang jelas jika server tidak membalas data
async function api(action, data = {}) {
  if (!/^https:\/\/script\.google\.com\/.+\/exec$/.test(API_URL)) throw Error('URL di config.js belum benar (harus berakhiran /exec)');
  let j;
  try { j = await (await fetch(API_URL, { method: 'POST', body: JSON.stringify({ action, ...data }) })).json(); }
  catch { throw Error('Server tidak bisa dihubungi. Cek internet, URL, dan akses deployment (Anyone).'); }
  if (j.error) throw Error(j.error);
  return j;
}
// Tombol mata pada semua kolom password
const MATA = '<svg viewBox="0 0 24 24" width="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
document.querySelectorAll('input[type=password]').forEach(i => {
  const w = document.createElement('div'), b = document.createElement('button');
  w.className = 'sandi'; b.type = 'button'; b.className = 'mata'; b.innerHTML = MATA; b.setAttribute('aria-label', 'Tampilkan password');
  i.before(w); w.append(i, b);
  b.onclick = () => { i.type = i.type === 'password' ? 'text' : 'password'; b.style.opacity = i.type === 'text' ? .5 : 1; };
});
