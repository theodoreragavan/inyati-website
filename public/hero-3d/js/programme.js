// The programme: one list of weeks that the loader, the sheet, the schedule and the 3D site all read.
// Branded for Inyati Turnkey Construction & Maintenance (Pty) Ltd.
(function () {
  const WEEKS = 38;
  // [name, start, end] in weeks, continuous: 0 is groundbreaking, 38 is turnkey handover
  const PROG = [
    ['Site Prep & Excavation', 0, 4],
    ['Reinforced Foundations', 4, 7],
    ['Substructure & Slabs', 7, 10],
    ['Face-Brick Superstructure', 10, 16],
    ['Roof Trusses & Sheeting', 16, 21],
    ['Glazing & Verandah', 21, 26],
    ['Interior Finishes & Solar', 26, 33],
    ['Turnkey Handover', 33, 38],
  ];
  // the six drawings of sheet INY-A901, each the house at the end of its weeks
  const TILES = [
    { n: '01', name: 'Earthwork & Footings', w0: 0, w1: 7 },
    { n: '02', name: 'Engineered Slabs', w0: 7, w1: 10 },
    { n: '03', name: 'Face-Brick Superstructure', w0: 10, w1: 16 },
    { n: '04', name: 'Trusses, Roof & Solar', w0: 16, w1: 21 },
    { n: '05', name: 'Glazing & Verandah Patio', w0: 21, w1: 26 },
    { n: '06', name: 'Turnkey Handover', w0: 26, w1: 38 },
  ];
  const pad = (n) => String(n).padStart(2, '0');
  const SEQ = window.SEQ = { WEEKS, PROG, TILES, pad, progress: 0, real: false };

  // the programme block: rows, a now line, a foot line for the loader
  const prog = document.getElementById('prog');
  prog.innerHTML = '<div class="rows"><div class="rowsbg"></div>' + PROG.map(([n, a, b], i) =>
    `<div class="row"><span>${pad(i + 1)} ${n}</span><div class="trk"><i class="plan" style="left:${a / WEEKS * 100}%;width:${(b - a) / WEEKS * 100}%"><i class="done"></i></i></div></div>`).join('') +
    '<div class="now"><b>Wk 00</b></div></div><div class="foot"><span>INY-A901 &nbsp;//&nbsp; Inyati Programme &nbsp;//&nbsp; 38 Weeks Turnkey</span><span class="pct">000</span></div>';
  // the six tiles of the sheet
  document.getElementById('grid').innerHTML = TILES.map((t) =>
    `<figure class="tile"><div class="frame" data-num="${t.n}"></div><figcaption><span class="nm"><b>${t.n}</b>${t.name}</span><span class="wk">Wk ${pad(t.w0 + 1)}–${pad(t.w1)}</span></figcaption></figure>`).join('');

  // place the programme in the middle of the screen, larger, until the page is ready
  const isPhone = () => innerWidth <= 700;
  prog.style.setProperty('--lab', isPhone() ? '104px' : '158px');
  SEQ.place = function (mode) {
    const phone = isPhone();
    prog.style.setProperty('--lab', phone ? '104px' : '158px');
    const slot = document.getElementById('progSlot').getBoundingClientRect();
    prog.style.left = slot.left + 'px'; prog.style.top = slot.top + 6 + 'px'; prog.style.width = slot.width + 'px';
    if (mode === 'loader') {
      const k = phone ? 1.0 : 1.32, w = slot.width * k, h = prog.offsetHeight * k;
      prog.style.transform = `translate(${(innerWidth - w) / 2 - slot.left}px, ${(innerHeight - h) / 2 - slot.top - 6}px) scale(${k})`;
    } else prog.style.transform = 'none';
  };
  SEQ.place('loader');

  // the loader: each row's planned bar draws in as the page gets ready
  const plans = prog.querySelectorAll('.plan'), pct = prog.querySelector('.pct');
  const t0 = performance.now();
  (function tick() {
    if (SEQ.docked) return;
    // until the page reports real progress, creep forward so the first bars draw while three.js downloads
    const shown = SEQ.real ? SEQ.progress : Math.min(0.3, (performance.now() - t0) / 4000);
    SEQ.shown = Math.max(SEQ.shown || 0, shown);
    plans.forEach((p, i) => p.classList.toggle('in', SEQ.shown >= (i + 0.5) / PROG.length));
    pct.textContent = String(Math.round(SEQ.shown * 100)).padStart(3, '0');
    requestAnimationFrame(tick);
  })();
})();
