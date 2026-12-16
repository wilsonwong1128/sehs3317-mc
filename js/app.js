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
    ["older", "Older-paper concepts", "Flags, languages, fit, paging, shifts"],
    ["arduino-mc", "Arduino program MC", "A sketch is on screen. Pick the line or the outcome"],
    ["arduino-fill", "Arduino program fill-in", "Tap the missing lines inside the sketch"],
    ["flows", "Ordered flows", "Tap BIOS, keyboard, SPI and other steps in order"],
    ["match", "Word-bank matching", "Cache, I/O, assembler, ROM and register tables"],
    ["embed-class", "Is it embedded?", "Yes or no, including the usual traps"]
  ];

  const STORE = "sehs3317-missed-v1";

  const home = document.getElementById("home");
  const quiz = document.getElementById("quiz");
  const results = document.getElementById("results");
  const partsEl = document.getElementById("parts");
  const startBtn = document.getElementById("start");
  const dockQuiz = document.getElementById("dock-quiz");
  const homeBtn = document.getElementById("home-btn");
  const backBtn = document.getElementById("back");
  const nextBtn = document.getElementById("next");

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

  const state = { queue: [], index: 0, picks: [], drafts: [], forceAll: false };
  let clearArmed = false;
  let clearTimer = 0;

  function kind(q) {
    return q.type || "mc";
  }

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

  function readMissed() {
    try {
      const raw = localStorage.getItem(STORE);
      if (!raw) return [];
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.filter((id) => typeof id === "string") : [];
    } catch (err) {
      return null;
    }
  }

  function writeMissed(ids) {
    try {
      localStorage.setItem(STORE, JSON.stringify(ids));
      return true;
    } catch (err) {
      return false;
    }
  }

  function noteResult(q, ok) {
    const ids = readMissed();
    if (!ids) return;
    const set = new Set(ids);
    if (ok) set.delete(q.id);
    else set.add(q.id);
    writeMissed([...set]);
  }

  function refreshNotebook() {
    const blurb = document.getElementById("notebook-blurb");
    const practice = document.getElementById("practice-saved");
    const clear = document.getElementById("clear-notebook");
    const ids = readMissed();
    if (ids === null) {
      blurb.textContent = "This browser is not storing the notebook, so missed questions stay for this visit only.";
      practice.hidden = true;
      clear.hidden = true;
      return;
    }
    const known = new Set((window.QUESTIONS || []).map((q) => q.id));
    const n = ids.filter((id) => known.has(id)).length;
    practice.hidden = n === 0;
    clear.hidden = n === 0;
    if (!clearArmed) clear.textContent = "Clear notebook";
    blurb.textContent = n
      ? `${n} missed question${n === 1 ? "" : "s"} saved on this device. Practice them now, or clear the list.`
      : "No missed questions saved on this device yet. Wrong answers are added here when you submit them.";
    practice.textContent = `Practice saved misses · ${n}`;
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

  document.getElementById("practice-saved").onclick = () => {
    const ids = new Set(readMissed() || []);
    const pool = (window.QUESTIONS || []).filter((q) => ids.has(q.id));
    begin(pool, true);
  };
  document.getElementById("clear-notebook").onclick = () => {
    if (!clearArmed) {
      clearArmed = true;
      document.getElementById("clear-notebook").textContent = "Tap again to clear";
      clearTimeout(clearTimer);
      clearTimer = setTimeout(() => {
        clearArmed = false;
        refreshNotebook();
      }, 4000);
      return;
    }
    clearArmed = false;
    clearTimeout(clearTimer);
    writeMissed([]);
    refreshNotebook();
  };

  updateStart();
  refreshNotebook();

  function syncDockSpace() {
    const dock = document.getElementById("dock");
    const extra = 28;
    document.documentElement.style.setProperty("--dock-space", `${dock.offsetHeight + extra}px`);
  }

  function show(which) {
    home.hidden = which !== "home";
    quiz.hidden = which !== "quiz";
    results.hidden = which !== "results";
    startBtn.hidden = which !== "home";
    dockQuiz.hidden = which !== "quiz";
    homeBtn.hidden = which !== "results";
    if (which === "home") refreshNotebook();
    requestAnimationFrame(syncDockSpace);
    if (which !== "quiz") window.scrollTo(0, 0);
  }

  function prepare(q) {
    const item = { q };
    if (kind(q) === "mc") item.options = shuffle(q.options);
    if (kind(q) === "fill") {
      item.blanks = q.blanks.map((b) => ({ id: b.id, answer: b.answer, choices: shuffle(b.choices) }));
    }
    if (kind(q) === "order") item.pool = shuffle(q.steps.map((text, i) => ({ i, text })));
    if (kind(q) === "match") {
      item.rows = shuffle(q.rows.map((r) => ({ id: r.id, prompt: r.prompt, answer: r.answer })));
      item.bank = shuffle(q.bank.slice());
    }
    if (kind(q) === "classify") item.yesFirst = Math.random() < 0.5;
    return item;
  }

  function emptyDraft(item) {
    const k = kind(item.q);
    if (k === "fill") return { values: {}, focus: item.blanks[0] ? item.blanks[0].id : null };
    if (k === "order") return { seq: [] };
    if (k === "match") return { values: {}, open: item.rows[0] ? item.rows[0].id : null };
    return null;
  }

  function begin(pool, forceAll) {
    state.queue = shuffle(pool).map(prepare);
    state.forceAll = !!forceAll;
    const mode = forceAll ? "all" : document.querySelector('input[name="length"]:checked').value;
    if (mode !== "all") state.queue = state.queue.slice(0, Number(mode));
    state.index = 0;
    state.picks = state.queue.map(() => null);
    state.drafts = state.queue.map(emptyDraft);
    if (!state.queue.length) return;
    show("quiz");
    renderQuestion({ scroll: "top" });
  }

  startBtn.onclick = () => {
    const parts = selectedParts();
    begin((window.QUESTIONS || []).filter((q) => parts.includes(q.part)), false);
  };

  function partTitle(id) {
    const row = PARTS.find((p) => p[0] === id);
    return row ? row[1] : id;
  }

  function answered(i) {
    return state.picks[i] != null;
  }

  function isCorrect(item, pick) {
    const q = item.q;
    if (pick == null) return false;
    const k = kind(q);
    if (k === "mc" || k === "classify") return pick === q.answer;
    if (k === "fill") return q.blanks.every((b) => pick[b.id] === b.answer);
    if (k === "order") return pick.length === q.steps.length && pick.every((text, i) => text === q.steps[i]);
    if (k === "match") return q.rows.every((r) => pick[r.id] === r.answer);
    return false;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function renderCode(lines, blanks, values, locked, onFocus) {
    const code = el("div", "code");
    lines.forEach((line) => {
      const row = el("div", "code-line");
      if (typeof line === "string") {
        row.textContent = line;
      } else {
        const blank = (blanks || []).find((b) => b.id === line.b);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "blank";
        const chosen = values ? values[line.b] : "";
        const n = el("span", "n", String(line.n || ""));
        const label = el("span", null, chosen || "Tap to fill this line");
        btn.append(n, label);
        if (locked) {
          btn.disabled = true;
          if (chosen === blank.answer) btn.classList.add("good");
          else btn.classList.add("bad");
        } else if (onFocus) {
          btn.onclick = () => onFocus(line.b);
        }
        row.append(btn);
      }
      code.append(row);
    });
    return code;
  }

  function renderQuestion(scrollMode) {
    const item = state.queue[state.index];
    const q = item.q;
    const total = state.queue.length;
    const n = state.index + 1;
    document.getElementById("progress").textContent = `Question ${n} of ${total}`;
    document.getElementById("bar").style.width = `${(n / total) * 100}%`;
    document.getElementById("part-tag").textContent = partTitle(q.part);
    document.getElementById("source-tag").textContent = q.source || "";
    document.getElementById("stem").textContent = q.stem;

    const fig = document.getElementById("figure");
    const img = document.getElementById("figure-img");
    if (q.figure) {
      img.onload = () => {
        if (state.picks[state.index] != null) revealExplanation();
      };
      img.src = q.figure;
      img.alt = q.figureAlt || "";
      fig.hidden = false;
    } else {
      img.removeAttribute("src");
      img.alt = "";
      fig.hidden = true;
    }

    const board = document.getElementById("board");
    board.innerHTML = "";
    const picked = state.picks[state.index];
    const k = kind(q);
    if (k === "mc") renderMc(item, board, picked);
    else if (k === "fill") renderFill(item, board, picked);
    else if (k === "order") renderOrder(item, board, picked);
    else if (k === "match") renderMatch(item, board, picked);
    else if (k === "classify") renderClassify(item, board, picked);

    const explain = document.getElementById("explain");
    if (picked != null) {
      explain.hidden = false;
      const ok = isCorrect(item, picked);
      const verdict = document.getElementById("verdict");
      verdict.textContent = ok ? "Correct" : "Not quite";
      verdict.className = `verdict ${ok ? "good" : "bad"}`;
      document.getElementById("explain-en").textContent = q.explainEn;
      document.getElementById("explain-zh").textContent = q.explainZh;
      nextBtn.disabled = false;
      nextBtn.textContent = state.index === total - 1 ? "See results" : "Next";
    } else {
      explain.hidden = true;
      nextBtn.disabled = true;
      nextBtn.textContent = "Next";
    }
    backBtn.disabled = state.index === 0;
    requestAnimationFrame(syncDockSpace);
    if (scrollMode === "top") window.scrollTo(0, 0);
    if (scrollMode === "explain" && picked != null) {
      requestAnimationFrame(() => requestAnimationFrame(revealExplanation));
    }
  }

  function revealExplanation() {
    const explain = document.getElementById("explain");
    const zh = document.getElementById("explain-zh");
    const dock = document.getElementById("dock");
    if (!explain || explain.hidden || !zh || !dock) return;
    syncDockSpace();
    const limit = dock.getBoundingClientRect().top - 14;
    const card = explain.getBoundingClientRect();
    if (card.height <= Math.max(120, limit - 8)) {
      const overflow = card.bottom - limit;
      if (overflow > 1) window.scrollBy(0, overflow);
      return;
    }
    const overflow = zh.getBoundingClientRect().bottom - limit;
    if (overflow > 1) window.scrollBy(0, overflow);
  }

  function renderMc(item, board, picked) {
    const q = item.q;
    if (q.program) board.append(renderProgram(q.program));
    const box = el("div", "options");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Answer choices");
    item.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      btn.dataset.id = opt.id;
      const key = el("span", "key", String.fromCharCode(65 + i));
      const text = el("span", null, opt.text);
      btn.append(key, text);
      if (picked) {
        btn.disabled = true;
        if (opt.id === q.answer) btn.classList.add("good");
        if (opt.id === picked && picked !== q.answer) btn.classList.add("bad");
      } else {
        btn.onclick = () => submit(opt.id);
      }
      box.append(btn);
    });
    board.append(box);
  }

  function renderProgram(lines) {
    const wrap = el("div", "code");
    lines.forEach((line) => wrap.append(el("div", "code-line", line)));
    return wrap;
  }

  function renderFill(item, board, picked) {
    const q = item.q;
    const draft = state.drafts[state.index];
    const values = picked || draft.values;
    const locked = picked != null;
    let num = 0;
    const lines = q.lines.map((line) => {
      if (typeof line === "string") return line;
      num += 1;
      return { b: line.b, n: num };
    });
    board.append(renderCode(lines, item.blanks, values, locked, (id) => {
      draft.focus = id;
      renderQuestion();
    }));
    if (!locked) {
      const blank = item.blanks.find((b) => b.id === draft.focus) || item.blanks[0];
      board.append(el("p", "prompt-label", `Choose the line for blank ${lines.find((l) => l && l.b === blank.id).n}`));
      const list = el("div", "choice-list");
      blank.choices.forEach((choice) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice";
        if (values[blank.id] === choice) btn.classList.add("picked");
        btn.textContent = choice;
        btn.onclick = () => {
          draft.values[blank.id] = choice;
          const next = item.blanks.find((b) => !draft.values[b.id]);
          if (next) draft.focus = next.id;
          renderQuestion();
        };
        list.append(btn);
      });
      board.append(list);
      const check = document.createElement("button");
      check.type = "button";
      check.className = "check-btn";
      check.textContent = "Check program";
      check.disabled = item.blanks.some((b) => !draft.values[b.id]);
      check.onclick = () => submit(Object.assign({}, draft.values));
      board.append(check);
    } else {
      board.append(el("p", "done-title", "Completed program"));
      const solved = {};
      q.blanks.forEach((b) => { solved[b.id] = b.answer; });
      let n2 = 0;
      const solvedLines = q.lines.map((line) => {
        if (typeof line === "string") return line;
        n2 += 1;
        return { b: line.b, n: n2 };
      });
      const done = renderCode(solvedLines, q.blanks.map((b) => ({ id: b.id, answer: b.answer })), solved, true);
      done.querySelectorAll("button").forEach((btn) => btn.classList.add("good"));
      board.append(done);
    }
  }

  function renderOrder(item, board, picked) {
    const q = item.q;
    const draft = state.drafts[state.index];
    const seq = picked || draft.seq;
    const locked = picked != null;
    board.append(el("p", "prompt-label", locked
      ? "The order you submitted"
      : `Tap the next step. Next is step ${seq.length + 1} of ${q.steps.length}.`));
    const built = el("ol", "built");
    seq.forEach((text, i) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "step";
      btn.disabled = true;
      btn.append(el("span", "n", String(i + 1)), el("span", null, text));
      if (locked) btn.classList.add(text === q.steps[i] ? "good" : "bad");
      li.append(btn);
      built.append(li);
    });
    board.append(built);
    if (!locked) {
      const reset = document.createElement("button");
      reset.type = "button";
      reset.className = "reset-btn";
      reset.textContent = "Reset";
      reset.disabled = seq.length === 0;
      reset.onclick = () => {
        draft.seq = [];
        renderQuestion();
      };
      board.append(reset);
      const pool = el("div", "steps");
      pool.setAttribute("role", "group");
      pool.setAttribute("aria-label", "Shuffled steps");
      item.pool.forEach((step) => {
        const used = seq.indexOf(step.text) !== -1;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "step";
        btn.disabled = used;
        btn.append(el("span", "n", used ? String(seq.indexOf(step.text) + 1) : "·"), el("span", null, step.text));
        btn.onclick = () => {
          if (draft.seq.indexOf(step.text) !== -1) return;
          draft.seq = draft.seq.concat([step.text]);
          renderQuestion();
        };
        pool.append(btn);
      });
      board.append(pool);
      const check = document.createElement("button");
      check.type = "button";
      check.className = "check-btn";
      check.textContent = "Check order";
      check.disabled = seq.length !== q.steps.length;
      check.onclick = () => submit(draft.seq.slice());
      board.append(check);
    } else {
      board.append(el("p", "done-title", "Correct order"));
      const right = el("ol", "built");
      q.steps.forEach((text, i) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "step good";
        btn.disabled = true;
        btn.append(el("span", "n", String(i + 1)), el("span", null, text));
        li.append(btn);
        right.append(li);
      });
      board.append(right);
    }
  }

  function renderMatch(item, board, picked) {
    const q = item.q;
    const draft = state.drafts[state.index];
    const values = picked || draft.values;
    const locked = picked != null;
    const used = new Set(Object.values(values));
    board.append(el("p", "prompt-label", "Tap a row, then tap the term from the word bank."));
    const list = el("div", "match-list");
    item.rows.forEach((row) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-row";
      const chosen = values[row.id];
      if (!locked && draft.open === row.id) btn.classList.add("open");
      btn.append(el("span", null, row.prompt));
      const slot = el("small", null, chosen ? `Your match: ${chosen}` : "Choose a term");
      btn.append(slot);
      if (locked) {
        btn.disabled = true;
        btn.classList.add(chosen === row.answer ? "good" : "bad");
        if (chosen !== row.answer) btn.append(el("small", null, `Correct: ${row.answer}`));
      } else {
        btn.onclick = () => {
          draft.open = draft.open === row.id ? null : row.id;
          renderQuestion();
        };
      }
      list.append(btn);
      if (!locked && draft.open === row.id) {
        const bank = el("div", "choice-list");
        item.bank.forEach((term) => {
          const take = document.createElement("button");
          take.type = "button";
          take.className = "bank-btn";
          take.textContent = term;
          const taken = !q.reuse && used.has(term) && values[row.id] !== term;
          take.disabled = taken;
          if (values[row.id] === term) take.classList.add("picked");
          take.onclick = () => {
            if (values[row.id] === term) delete draft.values[row.id];
            else draft.values[row.id] = term;
            const pending = item.rows.find((r) => !draft.values[r.id]);
            draft.open = pending ? pending.id : null;
            renderQuestion();
          };
          bank.append(take);
        });
        list.append(bank);
      }
    });
    board.append(list);
    if (!locked) {
      const check = document.createElement("button");
      check.type = "button";
      check.className = "check-btn";
      check.textContent = "Check matches";
      check.disabled = item.rows.some((r) => !values[r.id]);
      check.onclick = () => submit(Object.assign({}, draft.values));
      board.append(check);
    }
  }

  function renderClassify(item, board, picked) {
    const q = item.q;
    board.append(el("p", "example-card", q.example));
    const box = el("div", "options");
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Embedded or not");
    const buttons = [
      ["yes", "Yes, it is an embedded system"],
      ["no", "No, it is not an embedded system"]
    ];
    const order = item.yesFirst ? buttons : [buttons[1], buttons[0]];
    order.forEach(([id, text], i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      btn.dataset.id = id;
      btn.append(el("span", "key", String.fromCharCode(65 + i)), el("span", null, text));
      if (picked) {
        btn.disabled = true;
        if (id === q.answer) btn.classList.add("good");
        if (id === picked && picked !== q.answer) btn.classList.add("bad");
      } else {
        btn.onclick = () => submit(id);
      }
      box.append(btn);
    });
    board.append(box);
  }

  function submit(pick) {
    if (state.picks[state.index] != null) return;
    state.picks[state.index] = pick;
    const item = state.queue[state.index];
    noteResult(item.q, isCorrect(item, pick));
    renderQuestion("explain");
  }

  backBtn.onclick = () => {
    if (state.index === 0) return;
    state.index -= 1;
    renderQuestion(state.picks[state.index] != null ? "explain" : "top");
  };

  nextBtn.onclick = () => {
    if (state.picks[state.index] == null) return;
    if (state.index === state.queue.length - 1) renderResults();
    else {
      state.index += 1;
      renderQuestion(state.picks[state.index] != null ? "explain" : "top");
    }
  };

  document.getElementById("end").onclick = () => renderResults();

  function mcText(q, id) {
    if (!id) return "Not answered";
    const opt = (q.options || []).find((o) => o.id === id);
    return opt ? opt.text : id;
  }

  function yourSummary(item, pick) {
    const q = item.q;
    if (pick == null) return "Not answered";
    const k = kind(q);
    if (k === "mc") return mcText(q, pick);
    if (k === "classify") return pick === "yes" ? "Yes, it is an embedded system" : "No, it is not an embedded system";
    if (k === "fill") return q.blanks.map((b, i) => `Blank ${i + 1}: ${pick[b.id] || "blank"}`).join("\n");
    if (k === "order") return pick.map((text, i) => `${i + 1}. ${text}`).join("\n");
    if (k === "match") return q.rows.map((r) => `${r.prompt} → ${pick[r.id] || "blank"}`).join("\n");
    return String(pick);
  }

  function rightSummary(item) {
    const q = item.q;
    const k = kind(q);
    if (k === "mc") return mcText(q, q.answer);
    if (k === "classify") return q.answer === "yes" ? "Yes, it is an embedded system" : "No, it is not an embedded system";
    if (k === "fill") return q.blanks.map((b, i) => `Blank ${i + 1}: ${b.answer}`).join("\n");
    if (k === "order") return q.steps.map((text, i) => `${i + 1}. ${text}`).join("\n");
    if (k === "match") return q.rows.map((r) => `${r.prompt} → ${r.answer}`).join("\n");
    return "";
  }

  function renderResults() {
    const total = state.queue.length;
    let correct = 0;
    const review = document.getElementById("review");
    review.innerHTML = "";
    state.queue.forEach((item, i) => {
      const q = item.q;
      const pick = state.picks[i];
      const ok = isCorrect(item, pick);
      if (ok) correct += 1;
      const li = document.createElement("li");
      li.className = pick == null ? "skip" : ok ? "good" : "bad";
      const head = el("p", "src", `${i + 1}. ${partTitle(q.part)} · ${q.source || ""}`);
      const stem = el("h3", null, q.example ? `${q.stem} ${q.example}` : q.stem);
      li.append(head, stem);
      if (q.figure) {
        const image = document.createElement("img");
        image.src = q.figure;
        image.alt = q.figureAlt || "";
        image.style.width = "100%";
        image.style.height = "auto";
        image.style.borderRadius = "12px";
        li.append(image);
      }
      if (q.program) li.append(renderProgram(q.program));
      const yours = el("p", null, "");
      yours.innerHTML = `<strong>Your answer.</strong> ${escapeText(yourSummary(item, pick))}`;
      const right = el("p", null, "");
      right.innerHTML = `<strong>Correct answer.</strong> ${escapeText(rightSummary(item))}`;
      const en = el("p", null, "");
      en.innerHTML = `<strong>English.</strong> ${escapeText(q.explainEn)}`;
      const zh = el("p", null, "");
      zh.lang = "zh-Hant";
      zh.innerHTML = `<strong>中文.</strong> ${escapeText(q.explainZh)}`;
      li.append(yours, right, en, zh);
      review.append(li);
    });
    const pct = total ? Math.round((correct / total) * 100) : 0;
    document.getElementById("score").textContent = `${correct} / ${total}`;
    document.getElementById("score-sub").textContent = `${pct}% correct. Wrong answers are in the missed notebook on this device. A new attempt shuffles the order again.`;
    const missedBtn = document.getElementById("missed");
    const missed = state.queue.filter((item, i) => !isCorrect(item, state.picks[i])).length;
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
    const pool = state.queue.filter((item, i) => !isCorrect(item, state.picks[i])).map((item) => item.q);
    const all = document.querySelector('input[name="length"][value="all"]');
    if (all) all.checked = true;
    begin(pool, true);
  };

  window.addEventListener("resize", syncDockSpace);
  requestAnimationFrame(syncDockSpace);
})();
