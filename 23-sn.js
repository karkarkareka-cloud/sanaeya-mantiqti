window.SN = (function () {
  var CFG = { url: 'https://twblzkqabqwafmomndra.supabase.co', key: 'sb_publishable_fYoWmSR1ZfFsdherYx2pqg_uWj04hhj' };
  function LSget(k, d) { try { var v = localStorage.getItem('sn_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function LSset(k, v) { try { localStorage.setItem('sn_' + k, JSON.stringify(v)); } catch (e) {} }
  function LSdel(k) { try { localStorage.removeItem('sn_' + k); } catch (e) {} }
  function token() { return LSget('token', ''); }
  function saveToken(t) { LSset('token', t); }
  function clearToken() { LSdel('token'); LSdel('who'); }
  function who() { return LSget('who', null); }
  function saveWho(u) { LSset('who', u); }
  async function rpc(fn, body) {
    var tk = token();
    var r = await fetch(CFG.url + '/rest/v1/rpc/' + fn, {
      method: 'POST',
      headers: { apikey: CFG.key, Authorization: 'Bearer ' + (tk || CFG.key), 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    });
    var t = await r.text();
    if (!r.ok) { var e = new Error(t || ('HTTP ' + r.status)); e.status = r.status; throw e; }
    return t ? JSON.parse(t) : null;
  }
  function device() {
    var d = LSget('device', null);
    if (!d) { d = 'd' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4); LSset('device', d); }
    return d;
  }
  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(msg) {
    var t = el('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(window.__tt); window.__tt = setTimeout(function () { t.classList.remove('on'); }, 2600);
  }
  function ago(ts) {
    if (!ts) return '';
    var d = (Date.now() - new Date(ts).getTime()) / 1000;
    if (d < 60) return 'الآن';
    if (d < 3600) return 'من ' + Math.floor(d / 60) + ' دقيقة';
    if (d < 86400) return 'من ' + Math.floor(d / 3600) + ' ساعة';
    return 'من ' + Math.floor(d / 86400) + ' يوم';
  }
  function clock(ts) {
    if (!ts) return '';
    var d = new Date(ts);
    var h = d.getHours(), m = d.getMinutes(), ap = h < 12 ? 'ص' : 'م';
    h = h % 12; if (h === 0) h = 12;
    return h + ':' + (m < 10 ? '0' + m : m) + ' ' + ap;
  }
  function copy(text, msg) {
    var done = function () { toast(msg || 'تم النسخ'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast('انسخ يدوي: ' + text); }
      document.body.removeChild(ta);
    }
  }
  var TR = {}, AR = {};
  function maps(boot) {
    TR = {}; AR = {};
    (boot.trades || []).forEach(function (t) { TR[t.k] = t; });
    (boot.areas || []).forEach(function (a) { AR[a.k] = a; });
  }
  function tradeName(k) { return TR[k] ? TR[k].n : (k || ''); }
  function tradeEmoji(k) { return ''; }
  function areaName(k) { return AR[k] ? AR[k].n : (k || ''); }
  function logo(size) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0 5 5L21 10l-7 7-3-3 7-7z"/><path d="M7 17l4-4"/><path d="M3.5 20.5l2-2"/><circle cx="6" cy="18" r="1.6"/></svg>';
  }
  async function signin(phone, password) {
    var r = await fetch(CFG.url + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: { apikey: CFG.key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: phone + '@users.sanaeya.app', password: password })
    });
    var j = await r.json();
    if (!r.ok) { var e = new Error((j && (j.msg || j.error_description)) || 'signin'); e.code = j && j.error_code; throw e; }
    saveToken(j.access_token);
    return j;
  }
  async function signup(phone, password, name, area) {
    var s2 = await rpc('sn_signup', { p_phone: phone, p_password: password, p_name: name, p_area: area || null });
    if (!s2 || !s2.ok) { var e = new Error((s2 && s2.error) || 'signup'); e.code = s2 && s2.error; throw e; }
    return signin(phone, password);
  }
  function signout() { clearToken(); }
  return { CFG: CFG, token: token, saveToken: saveToken, clearToken: clearToken, who: who, saveWho: saveWho, signin: signin, signup: signup, signout: signout, LSget: LSget, LSset: LSset, LSdel: LSdel, rpc: rpc, device: device, el: el, esc: esc, toast: toast, ago: ago, clock: clock, copy: copy, maps: maps, tradeName: tradeName, tradeEmoji: tradeEmoji, areaName: areaName, logo: logo, TR: function(){return TR;}, AR: function(){return AR;} };
})();
