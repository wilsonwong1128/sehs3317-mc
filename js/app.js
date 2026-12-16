(function () {
  const PARTS = [
    ["cycle", "Machine cycle & registers", "Fetch, decode, execute, PC / IR / AC"],
    ["structure", "Structure, buses & program run", "CPU, core, processor, three buses"],
    ["boot", "BIOS, boot & storage", "Startup blanks and secondary storage"],
    ["formats", "Instructions & assemblers", "Address formats, one-pass and two-pass"],
    ["memory", "Memory types & locality", "ROM family, SRAM / DRAM, hit and miss"],
    ["cache", "Cache mapping & replacement", "Address fields, LRU / FIFO / LFU"],
    ["io", "I/O techniques & the I/O module", "Programmed, interrupt, DMA, DCA"],
    ["interrupt", "Interrupts & the keyboard path", "Classes, flowchart marks, scan code"],
    ["embedded", "Embedded systems & Arduino facts", "Classify, low power, sensors, APIs"],
    ["serial", "SPI, I²C, USB & buses", "Serial links, PWM, PCIe and QPI"],
    ["pipeline", "Pipelines & hazards", "Six stages, RAW / WAR / WAW, loop buffer"],
    ["older", "Older-paper concepts", "Flags, languages, fit, paging, shifts"]
  ];

  const home = document.getElementById("home");
  const quiz = document.getElementById("quiz");
  const results = document.getElementById("results");
  const partsEl = document.getElementById("parts");
  const startBtn = document.getElementById("start");
  const dockQuiz = document.getElementById("dock-quiz");
  const homeBtn = document.getElementById("home-btn");

  const counts = {};
  (window.QUESTIONS || []).forEach((q) => {
    counts[q.part] = (counts[q.part] || 0) + 1;
  });

  partsEl.innerHTML = PARTS.map(([id, title, blurb]) => `
    <label class="part">
      <input type="checkbox" name="part" value="${id}" checked>
      <span>
        <strong>${title}</strong>
        <small>${blurb} · ${counts[id] || 0} questions</small>
      </span>
    </label>`).join("");

  const state = { queue: [], index: 0, picks: [] };

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function selectedParts() {
    return [...document.querySelectorAll('input[name="part"]:checked')].map((el) => el.value);
  }

  function updateStart() {
    const n = selectedParts().length;
    const pool = (window.QUESTIONS || []).filter((q) => selectedParts().includes(q.part)).length;
    const mode = document.querySelector('input[name="length"]:checked').value;
    const ask = mode === "all" ? pool : Math.min(pool, Number(mode));
    startBtn.disabled = n === 0 || pool === 0;
    startBtn.textContent = ask ? `Start practice · ${ask} questions` : "Select a part";
  }

  document.getElementById("select-all").onclick = () => {
    document.querySelectorAll('input[name="part"]').forEach((el) => { el.checked = true; });
    updateStart();
  };
  document.getElementById("select-none").onclick = () => {
    document.querySelectorAll('input[name="part"]').forEach((el) => { el.checked = false; });
    updateStart();
  };
  partsEl.addEventListener("change", updateStart);
  document.querySelectorAll('input[name="length"]').forEach((el) => {
    el.addEventListener("change", updateStart);
  });
  updateStart();

  function show(which) {
    home.hidden = which !== "home";
    quiz.hidden = which !== "quiz";
    results.hidden = which !== "results";
    startBtn.hidden = which !== "home";
    dockQuiz.hidden = which !== "quiz";
    homeBtn.hidden = which !== "results";
    window.scrollTo(0, 0);
  }

  function begin(pool) {
    state.queue = shuffle(pool).map((q) => ({ q, options: shuffle(q.options) }));
    const mode = document.querySelector('input[name="length"]:checked').value;
    if (mode !== "all") state.queue = state.queue.slice(0, Number(mode));
    state.index = 0;
    state.picks = state.queue.map(() => null);
    if (!state.queue.length) return;
    show("quiz");
    renderQuestion();
  }

  startBtn.onclick = () => {
    const parts = selectedParts();
    begin((window.QUESTIONS || []).filter((q) => parts.includes(q.part)));
  };

  function partTitle(id) {
    const row = PARTS.find((p) => p[0] === id);
    return row ? row[1] : id;
  }

  function renderQuestion() {
    const item = state.queue[state.index];
    const q = item.q;
    const total = state.queue.length;
    const n = state.index + 1;
    document.getElementById("progress").textContent = `Question ${n} of ${total}`;
    document.getElementById("bar").style.width = `${(n / total) * 100}%`;
    document.getElementById("part-tag").textContent = partTitle(q.part);
    document.getElementById("source-tag").textContent = q.source;
    document.getElementById("stem").textContent = q.stem;

    const fig = document.getElementById("figure");
    const img = document.getElementById("figure-img");
    if (q.figure) {
      img.src = q.figure;
      img.alt = q.figureAlt || "";
      fig.hidden = false;
    } else {
      img.removeAttribute("src");
      img.alt = "";
      fig.hidden = true;
    }

    const box = document.getElementById("options");
    const picked = state.picks[state.index];
    box.innerHTML = "";
    item.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      const key = document.createElement("span");
      key.className = "key";
      key.textContent = String.fromCharCode(65 + i);
      const text = document.createElement("span");
      text.textContent = opt.text;
      btn.append(key, text);
      if (picked) {
        btn.disabled = true;
        if (opt.id === q.answer) btn.classList.add("good");
        if (opt.id === picked && picked !== q.answer) btn.classList.add("bad");
      } else {
        btn.onclick = () => choose(opt.id);
      }
      box.append(btn);
    });

    const explain = document.getElementById("explain");
    const next = document.getElementById("next");
    if (picked) {
      explain.hidden = false;
      const ok = picked === q.answer;
      const verdict = document.getElementById("verdict");
      verdict.textContent = ok ? "Correct" : "Not quite";
      verdict.className = `verdict ${ok ? "good" : "bad"}`;
      document.getElementById("explain-en").textContent = q.explainEn;
      document.getElementById("explain-zh").textContent = q.explainZh;
      next.disabled = false;
      next.textContent = state.index === total - 1 ? "See results" : "Next";
    } else {
      explain.hidden = true;
      next.disabled = true;
      next.textContent = "Next";
    }
  }

  function choose(id) {
    if (state.picks[state.index]) return;
    state.picks[state.index] = id;
    renderQuestion();
    document.getElementById("explain").scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  document.getElementById("next").onclick = () => {
    if (!state.picks[state.index]) return;
    if (state.index === state.queue.length - 1) renderResults();
    else {
      state.index += 1;
      renderQuestion();
    }
  };

  document.getElementById("end").onclick = () => renderResults();

  function optionText(q, id) {
    if (!id) return "Not answered";
    const opt = q.options.find((o) => o.id === id);
    return opt ? opt.text : id;
  }

  function renderResults() {
    const total = state.queue.length;
    let correct = 0;
    const review = document.getElementById("review");
    review.innerHTML = "";
    state.queue.forEach((item, i) => {
      const q = item.q;
      const pick = state.picks[i];
      const ok = pick === q.answer;
      if (ok) correct += 1;
      const li = document.createElement("li");
      li.className = pick == null ? "skip" : ok ? "good" : "bad";
      const head = document.createElement("p");
      head.className = "src";
      head.textContent = `${i + 1}. ${partTitle(q.part)} · ${q.source}`;
      const stem = document.createElement("h3");
      stem.textContent = q.stem;
      li.append(head, stem);
      if (q.figure) {
        const img = document.createElement("img");
        img.src = q.figure;
        img.alt = q.figureAlt || "";
        img.style.width = "100%";
        img.style.height = "auto";
        img.style.borderRadius = "12px";
        li.append(img);
      }
      const yours = document.createElement("p");
      yours.innerHTML = `<strong>Your answer.</strong> ${escapeText(optionText(q, pick))}`;
      const right = document.createElement("p");
      right.innerHTML = `<strong>Correct answer.</strong> ${escapeText(optionText(q, q.answer))}`;
      const en = document.createElement("p");
      en.innerHTML = `<strong>English.</strong> ${escapeText(q.explainEn)}`;
      const zh = document.createElement("p");
      zh.lang = "zh-Hant";
      zh.innerHTML = `<strong>中文.</strong> ${escapeText(q.explainZh)}`;
      li.append(yours, right, en, zh);
      review.append(li);
    });
    const pct = total ? Math.round((correct / total) * 100) : 0;
    document.getElementById("score").textContent = `${correct} / ${total}`;
    document.getElementById("score-sub").textContent = `${pct}% correct. Review every question below. A new attempt shuffles the order again.`;
    const missedBtn = document.getElementById("missed");
    const missed = state.queue.filter((item, i) => state.picks[i] !== item.q.answer).length;
    missedBtn.hidden = missed === 0;
    missedBtn.textContent = `Practice ${missed} missed`;
    show("results");
  }

  function escapeText(s) {
    return String(s).replace(/[&<>]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[ch]));
  }

  document.getElementById("again").onclick = () => show("home");
  homeBtn.onclick = () => show("home");
  document.getElementById("missed").onclick = () => {
    const pool = state.queue.filter((item, i) => state.picks[i] !== item.q.answer).map((item) => item.q);
    const all = document.querySelector('input[name="length"][value="all"]');
    if (all) all.checked = true;
    begin(pool);
  };
})();
