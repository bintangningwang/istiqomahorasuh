/* SITE.JS — header, footer, pembaca CSV, dan fungsi bersama. Biasanya tidak perlu diubah. */
(function () {
  const C = window.CFG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rp = n => "Rp" + Math.round(n || 0).toLocaleString("id-ID");
  const num = v => parseInt(String(v ?? "").replace(/[^\d-]/g, ""), 10) || 0;
  const PAGE = document.body.dataset.page;
  const NEED = C.hargaLembar * C.lembarPerSantri;

  /* ---------- Ikon ---------- */
  document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <symbol id="i-heart" viewBox="0 0 16 16"><path d="M8 15s-6-3.9-6-8.2A3.4 3.4 0 0 1 8 4.6a3.4 3.4 0 0 1 6 2.2C14 11.1 8 15 8 15"/></symbol>
    <symbol id="i-wa" viewBox="0 0 16 16"><path d="M13.6 2.3A7.9 7.9 0 0 0 1.1 11.9L0 16l4.2-1.1A7.9 7.9 0 0 0 16 8a7.8 7.8 0 0 0-2.4-5.7M8 14.5a6.6 6.6 0 0 1-3.4-.9l-.2-.1-2.5.6.7-2.4-.2-.3A6.6 6.6 0 1 1 8 14.5m3.6-4.9c-.2-.1-1.2-.6-1.4-.7-.2-.1-.3-.1-.4.1l-.6.8c-.1.1-.2.1-.4 0a5.4 5.4 0 0 1-2.7-2.3c-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.6-1.5c-.2-.4-.3-.3-.4-.3h-.4a.8.8 0 0 0-.6.3 2.4 2.4 0 0 0-.7 1.8 4.2 4.2 0 0 0 .9 2.2 9.5 9.5 0 0 0 3.6 3.2c1.4.6 1.9.6 2.6.5.4-.1 1.2-.5 1.4-1 .2-.5.2-.9.1-1z"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 16 16"><path d="M1 8a.8.8 0 0 1 .8-.8h10.3L8.4 3.6a.8.8 0 1 1 1.1-1.1l5 5a.8.8 0 0 1 0 1.1l-5 5a.8.8 0 1 1-1.1-1.1l3.7-3.7H1.8A.8.8 0 0 1 1 8"/></symbol>
    <symbol id="i-pin" viewBox="0 0 16 16"><path d="M8 16s6-5.7 6-10A6 6 0 0 0 2 6c0 4.3 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6"/></symbol>
    <symbol id="i-ig" viewBox="0 0 16 16"><path d="M8 0C5.8 0 5.6 0 4.7.1 3.9.1 3.3.3 2.8.5a3.5 3.5 0 0 0-1.3.8A3.5 3.5 0 0 0 .6 2.7C.4 3.2.3 3.8.2 4.7.2 5.6.2 5.8.2 8s0 2.4.1 3.3c0 .8.2 1.4.4 1.9.2.5.5 1 .9 1.3.4.4.8.7 1.3.9.5.2 1.1.3 1.9.4.9 0 1.1.1 3.3.1s2.4 0 3.3-.1c.8 0 1.4-.2 1.9-.4a3.5 3.5 0 0 0 1.3-.9c.4-.4.7-.8.9-1.3.2-.5.3-1.1.4-1.9 0-.9.1-1.1.1-3.3s0-2.4-.1-3.3c0-.8-.2-1.4-.4-1.9a3.5 3.5 0 0 0-.9-1.3A3.5 3.5 0 0 0 13.2.5c-.5-.2-1.1-.3-1.9-.4C10.4 0 10.2 0 8 0m0 1.4c2.1 0 2.4 0 3.2.1.8 0 1.2.2 1.5.3.4.1.6.3.9.6.3.3.5.5.6.9.1.3.2.7.3 1.5 0 .8.1 1.1.1 3.2s0 2.4-.1 3.2c0 .8-.2 1.2-.3 1.5-.1.4-.3.6-.6.9a2.4 2.4 0 0 1-.9.6c-.3.1-.7.2-1.5.3-.8 0-1.1.1-3.2.1s-2.4 0-3.2-.1c-.8 0-1.2-.2-1.5-.3a2.4 2.4 0 0 1-.9-.6 2.4 2.4 0 0 1-.6-.9c-.1-.3-.2-.7-.3-1.5 0-.8-.1-1.1-.1-3.2s0-2.4.1-3.2c0-.8.2-1.2.3-1.5.1-.4.3-.6.6-.9.3-.3.5-.5.9-.6.3-.1.7-.2 1.5-.3.8 0 1.1-.1 3.2-.1M8 3.9a4.1 4.1 0 1 0 0 8.2 4.1 4.1 0 0 0 0-8.2m0 6.8a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4m5.2-6.9a1 1 0 1 1-1.9 0 1 1 0 0 1 1.9 0"/></symbol>
    <symbol id="i-copy" viewBox="0 0 16 16"><path d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-.5a.5.5 0 0 0-.5.5v8a.5.5 0 0 0 .5.5h8a.5.5 0 0 0 .5-.5V2a.5.5 0 0 0-.5-.5zM0 6a2 2 0 0 1 2-2v1.5a.5.5 0 0 0-.5.5v8a.5.5 0 0 0 .5.5h8a.5.5 0 0 0 .5-.5H12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2z"/></symbol>
    <symbol id="i-img" viewBox="0 0 16 16"><path d="M4.5 7a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/><path d="M14 14H2a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2M2 3a1 1 0 0 0-1 1v6.3l2.6-2.6a.5.5 0 0 1 .7 0l2.2 2.2 3.7-4.4a.5.5 0 0 1 .7 0L15 9V4a1 1 0 0 0-1-1z"/></symbol>
    <symbol id="i-menu" viewBox="0 0 16 16"><path d="M1 3h14v1.6H1zm0 4.2h14v1.6H1zm0 4.2h14V13H1z"/></symbol>
    <symbol id="i-left" viewBox="0 0 16 16"><path d="M11.4 1.6a1 1 0 0 1 0 1.4L6.4 8l5 5a1 1 0 1 1-1.4 1.4L4.3 8.7a1 1 0 0 1 0-1.4L10 1.6a1 1 0 0 1 1.4 0"/></symbol>
    <symbol id="i-right" viewBox="0 0 16 16"><path d="M4.6 1.6a1 1 0 0 1 1.4 0l5.7 5.7a1 1 0 0 1 0 1.4L6 14.4a1 1 0 1 1-1.4-1.4l5-5-5-5a1 1 0 0 1 0-1.4"/></symbol>
  </svg>`);

  /* ---------- Header & footer ---------- */
  const NAV = [["index.html", "beranda", "Donasi"], ["asuh.html", "asuh", "Laporan & Aturan"], ["santri.html", "santri", "Data Santri"], ["galeri.html", "galeri", "Galeri"]];
  const h = $("#site-header");
  if (h) h.outerHTML = `
  <header class="top">
    <div class="wrap">
      <a class="logo" href="index.html"><img src="img/logo.png" alt="Logo pondok" width="44" height="44"><span><b>${esc(C.pendek)}</b><small>Pondok Pesantren</small></span></a>
      <nav class="nav" id="nav" aria-label="Menu utama">${NAV.map(([href, id, label]) => `<a href="${href}"${PAGE === id ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>
      <a class="btn btn-gold btn-sm" href="index.html#pilih"><svg class="ico"><use href="#i-heart"/></svg><span>Donasi</span></a>
      <button class="burger" id="burger" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="nav"><svg class="ico"><use href="#i-menu"/></svg></button>
    </div>
  </header>`;
  const f = $("#site-footer");
  if (f) f.outerHTML = `
  <footer class="foot">
    <div class="wrap">
      <div><div class="flogo"><img src="img/logo.png" alt="" width="48" height="48"><b>${esc(C.pondok)}</b></div><p>${esc(C.alamat)}</p><p class="dim">${esc(C.yayasan)}</p></div>
      <div><h4>Halaman</h4><ul>${NAV.map(([href, , label]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul></div>
      <div><h4>Kontak resmi</h4><ul>
        <li>WhatsApp admin: ${C.waAdmin ? `<a href="https://wa.me/${esc(C.waAdmin)}" target="_blank" rel="noopener">+${esc(C.waAdmin)}</a>` : `<span class="todo">belum diisi</span>`}</li>
        ${C.instagram ? `<li>Instagram: <a href="https://www.instagram.com/${esc(C.instagram)}/" target="_blank" rel="noopener">@${esc(C.instagram)}</a></li>` : ""}
        <li class="dim">Kami tidak pernah meminta transfer melalui nomor lain.</li></ul></div>
      <p class="copy">© ${new Date().getFullYear()} ${esc(C.yayasan)}</p>
    </div>
  </footer>`;
  const burger = $("#burger");
  if (burger) burger.onclick = () => { const o = $("#nav").classList.toggle("open"); burger.setAttribute("aria-expanded", o); };

  /* ---------- CSV ---------- */
  function parseCSV(text) {
    const rows = []; let row = [], cell = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
      else if (ch === '"') q = true;
      else if (ch === ",") { row.push(cell); cell = ""; }
      else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
      else cell += ch;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    const head = (rows.shift() || []).map(x => x.trim().toLowerCase());
    return rows.filter(r => r.some(c => c.trim())).map(r => Object.fromEntries(head.map((k, i) => [k, (r[i] || "").trim()])));
  }
  const load = key => fetch(C.data[key], { cache: "no-store" }).then(r => { if (!r.ok) throw new Error(key); return r.text(); }).then(parseCSV);

  /* ---------- Hitungan bulanan ---------- */
  const ymNow = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; };
  const bulanLabel = ym => { const [y, m] = String(ym).split("-").map(Number); return y && m ? new Date(y, m - 1, 1).toLocaleDateString("id-ID", { month: "long", year: "numeric" }) : ym; };
  function hitung(row, santriAktif) {
    const terkumpul = num(row && row.terkumpul);
    const n = num(row && row.jumlah_santri) || santriAktif || 0;
    const kebutuhan = n * NEED;
    const lembar = Math.floor(terkumpul / C.hargaLembar);
    const perSantri = n ? Math.min(NEED, terkumpul / n) : 0;
    return { bulan: row ? row.bulan : ymNow(), terkumpul, n, kebutuhan, lembar, target: n * C.lembarPerSantri, perSantri, danaUmum: Math.max(0, terkumpul - kebutuhan), pct: kebutuhan ? Math.min(100, Math.round(terkumpul / kebutuhan * 100)) : 0 };
  }
  function bulanIni(laporan, santriAktif) {
    const now = ymNow();
    const sorted = [...laporan].sort((a, b) => String(b.bulan).localeCompare(String(a.bulan)));
    const row = sorted.find(r => r.bulan === now) || sorted[0];
    return { ...hitung(row, santriAktif), isNow: !!row && row.bulan === now };
  }

  /* Kotak lembar: dibagi rata ke tiap santri (diisi bergiliran). */
  function lembarGrid(el, h, santri) {
    const n = h.n || santri.length, L = C.lembarPerSantri;
    const filled = Math.min(h.lembar, n * L);
    const per = Array.from({ length: n }, (_, i) => Math.floor(filled / n) + (i < filled % n ? 1 : 0));
    el.innerHTML = Array.from({ length: n }, (_, i) => {
      const s = santri[i];
      return `<div class="lg-row"><span class="lg-name">${esc(s ? s.kode : "Santri " + (i + 1))}</span><div class="lg-cells">${Array.from({ length: L }, (_, j) => `<i class="${j < per[i] ? "on" : ""}" style="--d:${(j * n + i) * 18}ms"></i>`).join("")}</div><span class="lg-n num">${per[i]}/${L}</span></div>`;
    }).join("");
  }

  /* ---------- Placeholder gambar ---------- */
  const SH = ["#0d5c33", "#14814a", "#1f6f4a", "#0f4f2e", "#2a7d55", "#11663b"];
  const ph = i => `<div class="ph" style="background:linear-gradient(135deg,${SH[i % 6]},${SH[(i + 2) % 6]})"><svg class="ico"><use href="#i-img"/></svg></div>`;
  const foto = (g, i) => g.foto ? `<img src="${esc(g.foto)}" alt="${esc(g.judul)}" loading="lazy">` : ph(i);

  /* ---------- Lightbox ---------- */
  let lbItems = [], cur = 0, lastF = null;
  function lb() {
    if ($("#lb")) return $("#lb");
    document.body.insertAdjacentHTML("beforeend", `<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Foto" hidden>
      <div class="lb-top"><span id="lbN"></span><button class="lb-b" id="lbX" type="button" aria-label="Tutup">×</button></div>
      <div class="lb-stage"><button class="lb-b lb-p" id="lbP" type="button" aria-label="Sebelumnya"><svg class="ico"><use href="#i-left"/></svg></button><div class="lb-m" id="lbM"></div><button class="lb-b lb-n" id="lbNx" type="button" aria-label="Berikutnya"><svg class="ico"><use href="#i-right"/></svg></button></div>
      <div class="lb-cap" id="lbC"></div></div>`);
    $("#lbX").onclick = closeLb; $("#lbP").onclick = () => show(cur - 1); $("#lbNx").onclick = () => show(cur + 1);
    $("#lb").addEventListener("click", e => { if (e.target.id === "lb" || e.target.classList.contains("lb-stage")) closeLb(); });
    document.addEventListener("keydown", e => { if ($("#lb").hidden) return; if (e.key === "Escape") closeLb(); if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1); });
    let sx = null;
    $("#lb").addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
    $("#lb").addEventListener("touchend", e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); sx = null; });
    return $("#lb");
  }
  function show(i) { cur = (i + lbItems.length) % lbItems.length; const g = lbItems[cur]; $("#lbM").innerHTML = foto(g, g._i); $("#lbC").innerHTML = `<b>${esc(g.judul)}</b><span>${esc(g.kategori)}${g.jenjang && g.jenjang !== "Semua" ? " · " + esc(g.jenjang) : ""}</span>`; $("#lbN").textContent = `${cur + 1} / ${lbItems.length}`; }
  function openLb(items, i) { lastF = document.activeElement; lbItems = items; lb().hidden = false; show(i); document.body.style.overflow = "hidden"; $("#lbX").focus(); }
  function closeLb() { $("#lb").hidden = true; document.body.style.overflow = ""; lastF && lastF.focus(); }
  function galleryGrid(el, items) {
    el.innerHTML = items.length ? items.map((g, i) => `<figure class="gi"><button type="button" class="thumb" data-i="${i}" aria-label="Perbesar foto ${esc(g.judul)}">${foto(g, g._i)}<span class="cap"><b>${esc(g.judul)}</b><span>${esc(g.kategori)}${g.jenjang && g.jenjang !== "Semua" ? " · " + esc(g.jenjang) : ""}</span></span></button></figure>`).join("") : `<p class="state">Belum ada foto pada pilihan ini.</p>`;
    $$(".thumb", el).forEach(b => b.onclick = () => openLb(items, +b.dataset.i));
  }

  /* ---------- Salin & toast ---------- */
  function toast(t) { const el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); el.textContent = t; document.body.appendChild(el); setTimeout(() => el.remove(), 2200); }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-copy]"); if (!b) return;
    const t = b.dataset.copy;
    const fb = () => { const ta = document.createElement("textarea"); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); toast("Tersalin"); } catch (_) { toast(t); } ta.remove(); };
    navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t).then(() => toast("Tersalin"), fb) : fb();
  });

  $$(".sample").forEach(el => el.hidden = !C.dataContoh);

  /* ---------- Layar bayar (dipakai halaman Donasi) ---------- */
  let payLast = null;
  function openPay(n, perId) {
    const p = C.periode.find(x => x.id === perId) || C.periode[0];
    const total = n * C.hargaLembar * p.bulan;
    if (!$("#pay")) {
      document.body.insertAdjacentHTML("beforeend", `<div class="modal" id="pay" role="dialog" aria-modal="true" aria-labelledby="payT" hidden>
        <div class="sheet"><div class="sheet-h"><b id="payT">Bayar donasi</b><button class="x" type="button" id="payX" aria-label="Tutup">×</button></div><div class="sheet-b" id="payB"></div></div></div>`);
      const close = () => { $("#pay").hidden = true; document.body.style.overflow = ""; payLast && payLast.focus(); };
      $("#payX").onclick = close;
      $("#pay").addEventListener("click", e => { if (e.target.id === "pay") close(); });
      document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#pay").hidden) close(); });
    }
    const msg = nama => `Assalamu'alaikum. Saya sudah berdonasi untuk Orang Tua Asuh Santri.\n${nama ? `Nama: ${nama}\n` : ""}Jumlah: ${n} lembar (${rp(n * C.hargaLembar)}${p.id === "sekali" ? "" : "/bulan"})\nPilihan: ${p.label}\nTotal dibayar: ${rp(total)}\nBukti pembayaran saya lampirkan.`;
    $("#payB").innerHTML = `
      <div class="amt"><div><span style="font-size:13px;color:var(--muted)">${n} lembar · ${esc(p.label)}</span><b class="num" style="display:block">${rp(total)}</b></div><button class="copybtn" type="button" data-copy="${total}">Salin</button></div>
      <div class="step"><span>1</span><div><b>Scan QRIS, masukkan nominal di atas</b>
        ${C.qris ? `<div class="qris"><img src="${esc(C.qris)}" alt="QRIS donasi orang tua asuh" width="240" height="280"></div>` : ""}
        <details class="tip"><summary>Atau transfer ke rekening</summary>
          <div class="acc" style="margin-bottom:10px"><div><span>${esc(C.bank)} · a.n. ${esc(C.namaRekening)}</span><b class="num">${esc(C.rekening)}</b></div><button class="copybtn" type="button" data-copy="${esc(String(C.rekening).replace(/\s/g, ""))}">Salin</button></div>
          ${p.id === "bulanan" ? `<p style="font-size:13.5px;color:var(--muted);margin-bottom:12px">Agar tidak lupa, atur <b>transfer terjadwal bulanan</b> ke rekening ini di aplikasi bank Anda.</p>` : ""}
        </details></div></div>
      <div class="step"><span>2</span><div><b>Kabari admin</b>
        <input class="inp" id="payNm" autocomplete="name" placeholder="Nama Anda (boleh dikosongkan)" aria-label="Nama untuk dicatat">
        ${C.waAdmin ? `<a class="btn btn-wa" id="payWa" href="#" target="_blank" rel="noopener"><svg class="ico"><use href="#i-wa"/></svg>Saya sudah bayar</a>` : `<p class="warn">Nomor WhatsApp admin belum diatur di <b>assets/config.js</b>.</p>`}
      </div></div>
      <p class="fine">Penerima: <b>${esc(C.namaRekening)}</b>. Kami tidak pernah meminta transfer lewat nomor lain.</p>`;
    const setWa = () => { const b = $("#payWa"); if (b) b.href = `https://wa.me/${C.waAdmin}?text=${encodeURIComponent(msg($("#payNm").value.trim()))}`; };
    $("#payNm").addEventListener("input", setWa); setWa();
    payLast = document.activeElement;
    $("#pay").hidden = false; document.body.style.overflow = "hidden";
    setTimeout(() => $("#payX").focus(), 30);
  }

  window.APP = { C, $, $$, esc, rp, num, NEED, load, hitung, bulanIni, bulanLabel, lembarGrid, galleryGrid, ph, foto, toast, ymNow, openPay };
})();
