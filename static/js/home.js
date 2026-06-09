// ─── Algo card entrance animation ────────────────────────────────────────────
document.querySelectorAll('.algo-card').forEach((card, i) => {
  card.style.opacity = '0';
  card.style.animation = `fadeUp 0.6s ${0.4 + i * 0.08}s ease forwards`;
});

// ─── Algorithm data ───────────────────────────────────────────────────────────
const ALGO_DATA = {
  caesar: {
    num: '01',
    name: 'CAESAR CIPHER',
    type: 'SUBSTITUSI MONOALFABETIK',
    simKeyLabel: 'KEY (angka, contoh: 3)',
    simKeyPlaceholder: 'Contoh: 3',
    penjelasan: `
      <div class="modal-desc-section">
        <h3>APA ITU CAESAR CIPHER?</h3>
        <p>Caesar Cipher adalah cara menyembunyikan pesan dengan <strong style="color:var(--text)">menggeser huruf</strong> di alfabet sebanyak angka tertentu. Misalnya kalau kamu geser 3, maka huruf A jadi D, B jadi E, C jadi F, dan seterusnya.</p>
        <p style="margin-top:.6rem">Nama ini diambil dari <strong style="color:var(--amber)">Julius Caesar</strong>, pemimpin Romawi yang konon menggunakannya untuk mengirim pesan rahasia ke pasukannya sekitar 58 SM. Ini salah satu teknik enkripsi tertua di dunia.</p>
      </div>
      <div class="modal-desc-section">
        <h3>CARA GAMPANGNYA</h3>
        <p>Bayangkan alfabet seperti lingkaran. Kamu punya angka kunci, misalnya <strong style="color:var(--amber)">3</strong>. Setiap huruf di pesan kamu geser maju 3 langkah ke kanan:</p>
        <div class="modal-formula">A → D &nbsp;|&nbsp; B → E &nbsp;|&nbsp; C → F &nbsp;|&nbsp; ... &nbsp;|&nbsp; Z → C</div>
        <p style="margin-top:.6rem">Untuk <strong style="color:var(--green)">membaca kembali</strong> pesan, tinggal geser balik ke kiri sebanyak angka yang sama.</p>
      </div>
      <div class="modal-desc-section">
        <h3>KARAKTERISTIK</h3>
        <div class="modal-kv-grid">
          <div class="modal-kv"><div class="modal-kv-label">TIPE</div><div class="modal-kv-val">Substitusi Monoalfabetik</div></div>
          <div class="modal-kv"><div class="modal-kv-label">KEY</div><div class="modal-kv-val">Angka bulat (1–25)</div></div>
          <div class="modal-kv"><div class="modal-kv-label">KEAMANAN</div><div class="modal-kv-val">Rendah</div></div>
          <div class="modal-kv"><div class="modal-kv-label">KELEMAHAN</div><div class="modal-kv-val">Hanya ada 25 kemungkinan, mudah ditebak</div></div>
        </div>
      </div>
      <div class="modal-desc-section">
        <h3>CONTOH</h3>
        <p>Pesan <strong style="color:var(--text)">HELLO</strong> dengan angka kunci <strong style="color:var(--amber)">3</strong> menghasilkan <strong style="color:var(--green)">KHOOR</strong>.<br>H geser 3 → K, E geser 3 → H, L geser 3 → O, O geser 3 → R.</p>
      </div>`,
    steps: [
      { num: '1', title: 'TENTUKAN ANGKA KUNCI', desc: 'Pilih satu angka antara 1 sampai 25. Angka ini menentukan seberapa jauh setiap huruf akan digeser. Pengirim dan penerima harus tahu angka yang sama.', example: 'Contoh: angka kunci = 3' },
      { num: '2', title: 'GESER SETIAP HURUF', desc: 'Ambil setiap huruf dalam pesan, lalu geser maju di alfabet sebanyak angka kunci. Huruf Z akan berputar balik ke A jika sudah melebihi batas.', example: 'H geser 3 → K,  E geser 3 → H,  L geser 3 → O' },
      { num: '3', title: 'BIARKAN KARAKTER LAIN', desc: 'Spasi, angka, dan tanda baca tidak ikut digeser — dibiarkan apa adanya. Hanya huruf A–Z yang berubah.', example: '"HELLO WORLD" → "KHOOR ZRUOG"' },
      { num: '4', title: 'HASIL = CIPHERTEXT', desc: 'Kumpulkan semua huruf yang sudah digeser. Itulah pesan terenkripsi yang bisa dikirim ke penerima.', example: 'HELLO → KHOOR' },
      { num: '5', title: 'CARA MEMBACA KEMBALI', desc: 'Penerima cukup geser setiap huruf ke arah sebaliknya (mundur) sebanyak angka kunci yang sama, dan pesan asli akan muncul kembali.', example: 'KHOOR geser balik 3 → HELLO' },
    ]
  },

  vigenere: {
    num: '02',
    name: 'VIGENÈRE CIPHER',
    type: 'SUBSTITUSI POLIALFABETIK',
    simKeyLabel: 'KEY (kata, contoh: KEY)',
    simKeyPlaceholder: 'Contoh: KEY',
    penjelasan: `
      <div class="modal-desc-section">
        <h3>APA ITU VIGENÈRE CIPHER?</h3>
        <p>Vigenère Cipher adalah <strong style="color:var(--text)">versi lebih canggih dari Caesar</strong>. Bedanya, kamu tidak menggunakan satu angka untuk menggeser semua huruf — melainkan menggunakan <strong style="color:var(--amber)">sebuah kata kunci</strong> di mana setiap hurufnya memberikan angka geser yang berbeda-beda.</p>
        <p style="margin-top:.6rem">Efeknya, huruf yang sama di pesan asli bisa menghasilkan huruf yang berbeda di pesan terenkripsi — tergantung posisinya. Ini membuat Vigenère jauh lebih sulit ditebak dibanding Caesar.</p>
      </div>
      <div class="modal-desc-section">
        <h3>BAGAIMANA KATA KUNCI BEKERJA?</h3>
        <p>Setiap huruf di kata kunci punya <strong style="color:var(--green)">nilai geser</strong> tersendiri sesuai posisinya di alfabet (A=geser 0, B=geser 1, ..., Z=geser 25).</p>
        <div class="modal-formula">Kunci KEY → K=geser 10 &nbsp;|&nbsp; E=geser 4 &nbsp;|&nbsp; Y=geser 24</div>
        <p style="margin-top:.6rem">Kalau kata kunci lebih pendek dari pesan, kata kunci diulang terus menerus sampai panjangnya cukup menutup semua huruf pesan.</p>
      </div>
      <div class="modal-desc-section">
        <h3>KARAKTERISTIK</h3>
        <div class="modal-kv-grid">
          <div class="modal-kv"><div class="modal-kv-label">TIPE</div><div class="modal-kv-val">Substitusi Polialfabetik</div></div>
          <div class="modal-kv"><div class="modal-kv-label">KEY</div><div class="modal-kv-val">Kata/frasa huruf (A–Z)</div></div>
          <div class="modal-kv"><div class="modal-kv-label">KEAMANAN</div><div class="modal-kv-val">Sedang – Tinggi</div></div>
          <div class="modal-kv"><div class="modal-kv-label">KELEMAHAN</div><div class="modal-kv-val">Bisa dipecahkan jika kunci terlalu pendek</div></div>
        </div>
      </div>
      <div class="modal-desc-section">
        <h3>CONTOH SINGKAT</h3>
        <p>Pesan <strong style="color:var(--text)">HELLO</strong> + kunci <strong style="color:var(--amber)">KEY</strong>:<br>
        H digeser 10 (K) → R &nbsp;|&nbsp; E digeser 4 (E) → I &nbsp;|&nbsp; L digeser 24 (Y) → J<br>
        L digeser 10 (K, kunci diulang) → V &nbsp;|&nbsp; O digeser 4 (E) → S<br>
        Hasil: <strong style="color:var(--green)">RIJVS</strong></p>
      </div>`,
    steps: [
      { num: '1', title: 'SIAPKAN KATA KUNCI', desc: 'Tuliskan kata kunci di bawah setiap huruf pesan. Jika kata kunci habis sebelum pesan selesai, ulangi kata kunci dari awal lagi. Spasi dan tanda baca di pesan dilewati.', example: 'Pesan: H E L L O  →  Kunci: K E Y K E' },
      { num: '2', title: 'CARI NILAI GESER TIAP HURUF KUNCI', desc: 'Setiap huruf kunci punya nilai geser sesuai posisinya di alfabet. A=0, B=1, C=2, dan seterusnya hingga Z=25. Nilai inilah yang dipakai untuk menggeser huruf pesan.', example: 'K=10,  E=4,  Y=24,  K=10,  E=4' },
      { num: '3', title: 'GESER HURUF PESAN', desc: 'Geser setiap huruf pesan sebanyak nilai kunci yang berpasangan dengannya. Jika geseran melewati Z, putaran kembali ke A.', example: 'H geser 10 → R  |  E geser 4 → I  |  L geser 24 → J' },
      { num: '4', title: 'KUMPULKAN HASILNYA', desc: 'Kumpulkan semua huruf hasil geseran menjadi satu. Itulah ciphertext. Karakter bukan huruf (spasi, angka) tidak berubah dan tidak ikut menghitung posisi kunci.', example: 'HELLO + KEY = RIJVS' },
      { num: '5', title: 'CARA MEMBACA KEMBALI', desc: 'Untuk mendekripsi, gunakan kata kunci yang sama lalu geser setiap huruf ciphertext ke arah mundur sesuai nilai kuncinya. Pesan asli akan muncul kembali.', example: 'R mundur 10 (K) → H,  I mundur 4 (E) → E' },
    ]
  },

  columnar: {
    num: '03',
    name: 'COLUMNAR TRANSPOSITION',
    type: 'TRANSPOSISI',
    simKeyLabel: 'KEY (kata, contoh: ZEBRAS)',
    simKeyPlaceholder: 'Contoh: ZEBRAS',
    penjelasan: `
      <div class="modal-desc-section">
        <h3>APA ITU COLUMNAR TRANSPOSITION?</h3>
        <p>Columnar Transposition bekerja dengan cara yang berbeda dari Caesar maupun Vigenere. Di sini <strong style="color:var(--text)">hurufnya tidak diubah sama sekali</strong> - yang berubah adalah <strong style="color:var(--amber)">urutan/posisinya</strong>. Pesan diacak dengan cara dituliskan ke dalam kotak (grid), lalu dibaca ulang dengan urutan kolom tertentu.</p>
      </div>
      <div class="modal-desc-section">
        <h3>ANALOGINYA SEPERTI INI</h3>
        <p>Bayangkan kamu menulis pesan di selembar kertas kotak-kotak ke bawah, baris per baris. Lebar kertasnya ditentukan oleh kata kunci. Setelah penuh, kertas itu dibaca bukan dari kiri ke kanan, tapi dari kolom-kolom tertentu berdasarkan urutan abjad dari kata kuncinya.</p>
        <div class="modal-formula">Lebar grid = jumlah huruf pada kata kunci</div>
        <div class="modal-formula" style="margin-top:0.4rem">Urutan baca kolom = urutan abjad huruf kunci</div>
      </div>
      <div class="modal-desc-section">
        <h3>KARAKTERISTIK</h3>
        <div class="modal-kv-grid">
          <div class="modal-kv"><div class="modal-kv-label">TIPE</div><div class="modal-kv-val">Transposisi (posisi huruf diacak)</div></div>
          <div class="modal-kv"><div class="modal-kv-label">KEY</div><div class="modal-kv-val">Kata/frasa huruf</div></div>
          <div class="modal-kv"><div class="modal-kv-label">KEAMANAN</div><div class="modal-kv-val">Sedang</div></div>
          <div class="modal-kv"><div class="modal-kv-label">KELEMAHAN</div><div class="modal-kv-val">Huruf yang dipakai tetap sama, bisa dianalisis</div></div>
        </div>
      </div>
      <div class="modal-desc-section">
        <h3>CONTOH SINGKAT</h3>
        <p>Pesan <strong style="color:var(--text)">ATTACK</strong> + kunci <strong style="color:var(--amber)">KEY</strong> (3 kolom):<br>
        Grid diisi: baris 1 = A T T, baris 2 = A C K.<br>
        Kolom K=0, E=1, Y=2. Urutan abjad: E(1), K(0), Y(2).<br>
        Baca E(col1): T,C lalu K(col0): A,A lalu Y(col2): T,K<br>
        Hasil: <strong style="color:var(--green)">TCAATK</strong></p>
      </div>`,
    steps: [
      { num: '1', title: 'TULIS PESAN KE DALAM KOTAK', desc: 'Tuliskan pesan baris per baris ke dalam kotak (grid). Lebar kotak = jumlah huruf kata kunci. Jika baris terakhir tidak penuh, isi sisa kotak dengan huruf X sebagai pengisi (padding).', example: 'ATTACK + Key: KEY (3 kolom) → baris1: ATT | baris2: ACK' },
      { num: '2', title: 'URUTKAN KOLOM BERDASARKAN ABJAD', desc: 'Lihat kata kunci, urutkan huruf-hurufnya secara abjad. Urutan inilah yang menentukan kolom mana yang dibaca pertama, kedua, dan seterusnya.', example: 'KEY → E di abjad paling awal (col1), lalu K (col0), lalu Y (col2)' },
      { num: '3', title: 'BACA KOLOM SESUAI URUTAN', desc: 'Baca isi kotak kolom per kolom sesuai urutan abjad yang sudah ditentukan. Bukan dari kiri ke kanan, tapi sesuai urutan kuncinya.', example: 'Baca col1 (E): T,C → lalu col0 (K): A,A → lalu col2 (Y): T,K' },
      { num: '4', title: 'GABUNGKAN HASILNYA', desc: 'Sambungkan semua huruf yang sudah dibaca menjadi satu rangkaian. Itulah ciphertext yang siap dikirim.', example: 'ATTACK + KEY → TCAATK' },
      { num: '5', title: 'CARA MEMBACA KEMBALI', desc: 'Untuk mendekripsi, hitung dulu berapa baris grid dan panjang tiap kolom. Isi kolom-kolom sesuai urutan kunci, lalu baca grid dari kiri ke kanan baris per baris.', example: 'Isi kolom per urutan kunci → baca baris → ATTACK' },
    ]
  }
};

// ─── Modal logic ──────────────────────────────────────────────────────────────
const modal       = document.getElementById('algoModal');
const modalClose  = document.getElementById('modalClose');
const modalNum    = document.getElementById('modalNum');
const modalType   = document.getElementById('modalType');
const modalName   = document.getElementById('modalName');
const modalDesc   = document.getElementById('modalDesc');
const modalSteps  = document.getElementById('modalSteps');
const simInput    = document.getElementById('simInput');
const simKey      = document.getElementById('simKey');
const simKeyLabel = document.getElementById('simKeyLabel');
const simRunBtn   = document.getElementById('simRunBtn');
const simVisual   = document.getElementById('simVisual');
const simResult   = document.getElementById('simResult');
const simResultInput  = document.getElementById('simResultInput');
const simResultKey    = document.getElementById('simResultKey');
const simResultOutput = document.getElementById('simResultOutput');

let currentAlgo = null;

function openModal(algo) {
  currentAlgo = algo;
  const d = ALGO_DATA[algo];

  modalNum.textContent  = d.num;
  modalType.textContent = d.type;
  modalName.textContent = d.name;
  modalDesc.innerHTML   = d.penjelasan;

  // Build steps
  modalSteps.innerHTML = `<div class="step-list">${
    d.steps.map(s => `
      <div class="step-item">
        <div class="step-num">${s.num}</div>
        <div class="step-content">
          <div class="step-title">${s.title}</div>
          <div class="step-desc">${s.desc}</div>
          <div class="step-example">${s.example}</div>
        </div>
      </div>`).join('')
  }</div>`;

  // Reset simulasi
  simKeyLabel.textContent   = d.simKeyLabel;
  simKey.placeholder        = d.simKeyPlaceholder;
  simInput.value = simKey.value = '';
  simVisual.innerHTML = '';
  simResult.style.display = 'none';

  // Default sim values
  if (algo === 'caesar')   { simInput.value = 'HELLO'; simKey.value = '3'; }
  if (algo === 'vigenere') { simInput.value = 'HELLO'; simKey.value = 'KEY'; }
  if (algo === 'columnar') { simInput.value = 'HELLOWORLD'; simKey.value = 'ZEBRA'; }

  // Switch to penjelasan tab
  switchTab('penjelasan');

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Open on card click
document.querySelectorAll('.algo-card[data-algo]').forEach(card => {
  card.addEventListener('click', () => openModal(card.dataset.algo));
  card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openModal(card.dataset.algo); });
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ─── Tabs ─────────────────────────────────────────────────────────────────────
function switchTab(name) {
  document.querySelectorAll('.modal-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${name}`));
}
document.querySelectorAll('.modal-tab').forEach(t => {
  t.addEventListener('click', () => switchTab(t.dataset.tab));
});

// ─── Simulasi ─────────────────────────────────────────────────────────────────
simRunBtn.addEventListener('click', runSimulation);
simInput.addEventListener('keydown',  e => { if (e.key === 'Enter') runSimulation(); });
simKey.addEventListener('keydown',    e => { if (e.key === 'Enter') runSimulation(); });

function runSimulation() {
  const text = simInput.value.toUpperCase().trim();
  const key  = simKey.value.toUpperCase().trim();
  if (!text || !key) return;

  let output = '';
  simVisual.innerHTML = '';

  if (currentAlgo === 'caesar') {
    const shift = parseInt(key);
    if (isNaN(shift)) { simVisual.innerHTML = '<p style="color:var(--red);font-family:var(--font-mono);font-size:.8rem">Key harus angka!</p>'; return; }
    output = '';
    const wrap = document.createElement('div');
    wrap.className = 'caesar-visual';
    for (const ch of text) {
      const box = document.createElement('div');
      box.className = 'caesar-char-box';
      if (ch.match(/[A-Z]/)) {
        const enc = String.fromCharCode(((ch.charCodeAt(0) - 65 + shift) % 26 + 26) % 26 + 65);
        output += enc;
        box.innerHTML = `<span class="caesar-orig">${ch}</span><span class="caesar-arrow">+${shift}</span><span class="caesar-enc">${enc}</span>`;
      } else {
        output += ch;
        box.classList.add('non-alpha');
        box.innerHTML = `<span class="caesar-orig">${ch}</span><span class="caesar-arrow">—</span><span class="caesar-enc">${ch}</span>`;
      }
      wrap.appendChild(box);
    }
    simVisual.appendChild(wrap);

  } else if (currentAlgo === 'vigenere') {
    const keyClean = key.replace(/[^A-Z]/g, '');
    if (!keyClean) { simVisual.innerHTML = '<p style="color:var(--red);font-family:var(--font-mono);font-size:.8rem">Key harus huruf!</p>'; return; }
    const textClean = text.replace(/[^A-Z]/g, '');
    if (!textClean) { simVisual.innerHTML = '<p style="color:var(--red);font-family:var(--font-mono);font-size:.8rem">Teks harus mengandung huruf!</p>'; return; }

    // ── Hitung output & pasangan (plain, kunci, cipher) ──
    output = '';
    const pairs = []; // { p, k, c, pv, kv, cv }
    let ki = 0;
    for (const ch of text) {
      if (ch.match(/[A-Z]/)) {
        const k  = keyClean[ki % keyClean.length];
        const pv = ch.charCodeAt(0) - 65;
        const kv = k.charCodeAt(0) - 65;
        const cv = (pv + kv) % 26;
        const c  = String.fromCharCode(cv + 65);
        output += c;
        pairs.push({ p: ch, k, c, pv, kv, cv });
        ki++;
      } else { output += ch; }
    }

    const maxShow = Math.min(pairs.length, 6);

    // ── Step navigator ──
    let activeStep = 0;

    const navWrap = document.createElement('div');
    navWrap.style.cssText = 'margin-bottom:.75rem';

    // label
    const navLabel = document.createElement('div');
    navLabel.style.cssText = 'font-family:var(--font-mono);font-size:.62rem;letter-spacing:.15em;color:var(--text3);margin-bottom:.4rem';
    navLabel.textContent = 'PILIH HURUF UNTUK LIHAT DI TABEL:';
    navWrap.appendChild(navLabel);

    // step buttons
    const stepBtns = document.createElement('div');
    stepBtns.style.cssText = 'display:flex;flex-wrap:wrap;gap:.35rem';
    pairs.slice(0, maxShow).forEach((pair, idx) => {
      const btn = document.createElement('button');
      btn.style.cssText = `font-family:var(--font-mono);font-size:.75rem;padding:.3rem .65rem;
        border:1px solid var(--border);background:var(--bg);color:var(--text2);cursor:pointer;transition:all .15s;`;
      btn.innerHTML = `<span style="color:var(--text2)">${pair.p}</span><span style="color:var(--text3);font-size:.6rem">+</span><span style="color:var(--amber)">${pair.k}</span><span style="color:var(--text3);font-size:.6rem">=</span><span style="color:var(--green)">${pair.c}</span>`;
      btn.dataset.idx = idx;
      btn.addEventListener('click', () => {
        activeStep = idx;
        renderAll();
      });
      stepBtns.appendChild(btn);
    });
    if (pairs.length > maxShow) {
      const more = document.createElement('span');
      more.style.cssText = 'font-family:var(--font-mono);font-size:.62rem;color:var(--text3);align-self:center;margin-left:.2rem';
      more.textContent = `+${pairs.length - maxShow} lagi`;
      stepBtns.appendChild(more);
    }
    navWrap.appendChild(stepBtns);
    simVisual.appendChild(navWrap);

    // ── Info card (atas tabel) ──
    const infoCard = document.createElement('div');
    infoCard.style.cssText = `font-family:var(--font-mono);font-size:.78rem;
      background:var(--bg);border:1px solid var(--border);padding:.6rem 1rem;
      margin-bottom:.6rem;display:flex;flex-wrap:wrap;gap:.5rem 1.5rem;`;
    simVisual.appendChild(infoCard);

    // ── Tabel Vigenère 26×26 ──
    const tableWrap = document.createElement('div');
    tableWrap.style.cssText = 'overflow:auto;max-height:320px;border:1px solid var(--border)';

    const tbl = document.createElement('table');
    tbl.style.cssText = 'border-collapse:collapse;font-family:var(--font-mono);font-size:.62rem;';

    // Header row (kolom = huruf plain, A–Z)
    const hRow = document.createElement('tr');
    const cornerTh = document.createElement('th');
    cornerTh.textContent = 'K\\P';
    cornerTh.style.cssText = `padding:4px 6px;background:#0a1a0d;color:var(--text3);
      border:1px solid var(--border);position:sticky;top:0;left:0;z-index:3;`;
    hRow.appendChild(cornerTh);
    for (let c = 0; c < 26; c++) {
      const th = document.createElement('th');
      th.textContent = String.fromCharCode(65 + c);
      th.id = `vth-col-${c}`;
      th.style.cssText = `padding:4px 6px;background:var(--bg3);color:var(--text2);
        border:1px solid var(--border);min-width:22px;text-align:center;
        position:sticky;top:0;z-index:2;`;
      hRow.appendChild(th);
    }
    tbl.appendChild(hRow);

    // Data rows (baris = huruf kunci)
    for (let r = 0; r < 26; r++) {
      const tr = document.createElement('tr');
      const rowTh = document.createElement('th');
      rowTh.textContent = String.fromCharCode(65 + r);
      rowTh.id = `vth-row-${r}`;
      rowTh.style.cssText = `padding:4px 6px;background:var(--bg3);color:var(--amber);
        border:1px solid var(--border);text-align:center;
        position:sticky;left:0;z-index:1;`;
      tr.appendChild(rowTh);

      for (let c = 0; c < 26; c++) {
        const td = document.createElement('td');
        td.textContent = String.fromCharCode((r + c) % 26 + 65);
        td.id = `vtd-${r}-${c}`;
        td.style.cssText = `padding:4px 6px;border:1px solid var(--border);
          color:var(--text3);text-align:center;transition:background .15s,color .15s;`;
        tr.appendChild(td);
      }
      tbl.appendChild(tr);
    }
    tableWrap.appendChild(tbl);
    simVisual.appendChild(tableWrap);

    // ── Legenda ──
    const legend = document.createElement('div');
    legend.style.cssText = 'display:flex;gap:1rem;flex-wrap:wrap;margin-top:.5rem;font-family:var(--font-mono);font-size:.62rem;color:var(--text3)';
    legend.innerHTML = `
      <span><span style="display:inline-block;width:10px;height:10px;background:rgba(0,255,65,.25);border:1px solid var(--green);margin-right:.3rem"></span>Hasil (cipher)</span>
      <span><span style="display:inline-block;width:10px;height:10px;background:rgba(0,255,225,.12);border:1px solid var(--cyan);margin-right:.3rem"></span>Kolom plaintext</span>
      <span><span style="display:inline-block;width:10px;height:10px;background:rgba(255,165,0,.12);border:1px solid var(--amber);margin-right:.3rem"></span>Baris kunci</span>`;
    simVisual.appendChild(legend);

    // ── Render function ──
    function renderAll() {
      // reset semua highlight
      for (let r = 0; r < 26; r++) {
        document.getElementById(`vth-row-${r}`).style.cssText =
          `padding:4px 6px;background:var(--bg3);color:var(--amber);border:1px solid var(--border);text-align:center;position:sticky;left:0;z-index:1;`;
        for (let c = 0; c < 26; c++) {
          const td = document.getElementById(`vtd-${r}-${c}`);
          td.style.background = '';
          td.style.color = 'var(--text3)';
          td.style.fontWeight = '';
          td.style.border = '1px solid var(--border)';
        }
      }
      for (let c = 0; c < 26; c++) {
        document.getElementById(`vth-col-${c}`).style.cssText =
          `padding:4px 6px;background:var(--bg3);color:var(--text2);border:1px solid var(--border);min-width:22px;text-align:center;position:sticky;top:0;z-index:2;`;
      }

      // highlight step aktif
      const pr = pairs[activeStep];
      const colIdx = pr.pv;  // kolom = plain
      const rowIdx = pr.kv;  // baris = kunci

      // warnai kolom header (plain)
      const colTh = document.getElementById(`vth-col-${colIdx}`);
      colTh.style.cssText = `padding:4px 6px;background:rgba(0,255,225,.2);color:var(--cyan);
        border:1px solid var(--cyan);min-width:22px;text-align:center;
        font-weight:bold;position:sticky;top:0;z-index:2;`;

      // warnai baris header (kunci)
      const rowTh = document.getElementById(`vth-row-${rowIdx}`);
      rowTh.style.cssText = `padding:4px 6px;background:rgba(255,165,0,.2);color:var(--amber);
        border:1px solid var(--amber);text-align:center;font-weight:bold;
        position:sticky;left:0;z-index:1;`;

      // warnai seluruh kolom (redup)
      for (let r = 0; r < 26; r++) {
        if (r !== rowIdx) {
          document.getElementById(`vtd-${r}-${colIdx}`).style.background = 'rgba(0,255,225,.05)';
        }
      }
      // warnai seluruh baris (redup)
      for (let c = 0; c < 26; c++) {
        if (c !== colIdx) {
          document.getElementById(`vtd-${rowIdx}-${c}`).style.background = 'rgba(255,165,0,.05)';
        }
      }

      // warnai sel hasil (terang)
      const resultTd = document.getElementById(`vtd-${rowIdx}-${colIdx}`);
      resultTd.style.background = 'rgba(0,255,65,.25)';
      resultTd.style.color = 'var(--green)';
      resultTd.style.fontWeight = 'bold';
      resultTd.style.border = '2px solid var(--green)';
      resultTd.style.textShadow = '0 0 8px #00ff4180';

      // scroll ke sel hasil
      resultTd.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });

      // update step buttons
      stepBtns.querySelectorAll('button').forEach((btn, idx) => {
        btn.style.border = idx === activeStep
          ? '1px solid var(--green)' : '1px solid var(--border)';
        btn.style.background = idx === activeStep
          ? 'rgba(0,255,65,.07)' : 'var(--bg)';
      });

      // update info card
      infoCard.innerHTML = `
        <span>PLAIN: <strong style="color:var(--text)">${pr.p}</strong> <span style="color:var(--text3)">(pos ${pr.pv})</span></span>
        <span style="color:var(--text3)">→ kolom ke-${pr.pv + 1}</span>
        <span>KUNCI: <strong style="color:var(--amber)">${pr.k}</strong> <span style="color:var(--text3)">(pos ${pr.kv}, geser ${pr.kv} langkah)</span></span>
        <span style="color:var(--text3)">→ baris ke-${pr.kv + 1}</span>
        <span>PERTEMUAN: <strong style="color:var(--green);text-shadow:var(--glow-sm)">${pr.c}</strong>
          <span style="color:var(--text3);font-size:.65rem">(${pr.pv}+${pr.kv}=${pr.pv+pr.kv}${pr.pv+pr.kv>25?` → ${pr.cv} mod26`:''} = ${pr.c})</span></span>`;
    }

    renderAll();

  } else if (currentAlgo === 'columnar') {
    const keyClean = key.replace(/[^A-Z]/g, '');
    if (!keyClean) { simVisual.innerHTML = '<p style="color:var(--red);font-family:var(--font-mono);font-size:.8rem">Key harus huruf!</p>'; return; }
    const textClean = text.replace(/[^A-Z]/g, '');
    const numCols = keyClean.length;
    const pad = (numCols - textClean.length % numCols) % numCols;
    const padded = textClean + 'X'.repeat(pad);
    const numRows = padded.length / numCols;
    const grid = [];
    for (let r = 0; r < numRows; r++) grid.push(padded.slice(r * numCols, (r + 1) * numCols).split(''));

    // order[i] = indeks kolom ke-i yang dibaca (urutan alfabet kunci)
    const order = [...keyClean]
      .map((c, i) => ({ c, i }))
      .sort((a, b) => a.c < b.c ? -1 : a.c > b.c ? 1 : 0)
      .map(x => x.i);
    output = '';
    for (const col of order) for (const row of grid) output += row[col];

    // Render grid
    const wrap = document.createElement('div');
    wrap.className = 'col-visual';

    // Order badges
    const orderRow = document.createElement('div');
    orderRow.className = 'col-order-row';
    orderRow.innerHTML = '<span style="font-family:var(--font-mono);font-size:.62rem;color:var(--text3);margin-right:.4rem">URUTAN BACA:</span>' +
      order.map((col, rank) => `<span class="col-order-badge active">${rank+1}:${keyClean[col]}</span>`).join('');
    wrap.appendChild(orderRow);

    // Grid table
    const gridWrap = document.createElement('div');
    gridWrap.className = 'col-grid-wrap';

    const leftDiv = document.createElement('div');
    const leftTitle = document.createElement('div');
    leftTitle.className = 'col-section-title';
    leftTitle.textContent = 'GRID PLAINTEXT';
    leftDiv.appendChild(leftTitle);
    const tbl = document.createElement('table');
    tbl.className = 'col-table';
    // header row = key letters
    const hRow = document.createElement('tr');
    for (let c = 0; c < numCols; c++) {
      const th = document.createElement('th');
      th.textContent = keyClean[c];
      hRow.appendChild(th);
    }
    tbl.appendChild(hRow);
    for (let r = 0; r < Math.min(numRows, 5); r++) {
      const tr = document.createElement('tr');
      for (let c = 0; c < numCols; c++) {
        const td = document.createElement('td');
        td.textContent = grid[r][c];
        if (r * numCols + c >= textClean.length) td.classList.add('col-pad');
        if (order.indexOf(c) === 0) td.classList.add('col-highlight');
        tr.appendChild(td);
      }
      tbl.appendChild(tr);
    }
    leftDiv.appendChild(tbl);
    if (numRows > 5) {
      const note = document.createElement('p');
      note.style.cssText = 'font-family:var(--font-mono);font-size:.6rem;color:var(--text3);margin-top:.3rem';
      note.textContent = `+${numRows - 5} baris lagi...`;
      leftDiv.appendChild(note);
    }
    gridWrap.appendChild(leftDiv);
    wrap.appendChild(gridWrap);
    simVisual.appendChild(wrap);
  }

  // Show result
  simResultInput.textContent  = text;
  simResultKey.textContent    = key;
  simResultOutput.textContent = output;
  simResult.style.display     = 'block';
}

// Auto-run sim when switching to simulasi tab
document.querySelectorAll('.modal-tab').forEach(t => {
  t.addEventListener('click', () => {
    if (t.dataset.tab === 'simulasi' && simInput.value) setTimeout(runSimulation, 50);
  });
});
