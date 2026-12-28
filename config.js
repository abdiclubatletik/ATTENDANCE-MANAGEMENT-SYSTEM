// Tempel URL Web App Google Apps Script (berakhiran /exec)
const API_URL = 'TEMPEL_URL_DI_SINI';

async function api(action, data = {}) {
  const r = await fetch(API_URL, { method: 'POST', body: JSON.stringify({ action, ...data }) });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j;
}
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
