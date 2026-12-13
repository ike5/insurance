// Prompt & Casualty AI Mutual: site behavior. No trackers, no cookies, no data leaves your browser.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const usd = (n, d = 0) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: d, minimumFractionDigits: d });
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // ---------- Shared: footer year, mobile nav ----------
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  const menuBtn = $("[data-menu-button]");
  const menu = $("[data-menu]");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
      const open = menu.classList.toggle("hidden") === false;
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // ---------- Level badges (full class strings so Tailwind can see them) ----------
  const LEVEL_STYLE = {
    1: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/30",
    2: "bg-lime-400/10 text-lime-300 ring-lime-400/30",
    3: "bg-amber-400/10 text-amber-300 ring-amber-400/30",
    4: "bg-orange-500/10 text-orange-300 ring-orange-500/30",
    5: "bg-blood-500/15 text-blood-300 ring-blood-500/40",
  };
  const VERDICT_STYLE = {
    paid: ["Paid", "bg-emerald-400/10 text-emerald-300 ring-emerald-400/30"],
    partial: ["Partially paid", "bg-amber-400/10 text-amber-300 ring-amber-400/30"],
    denied: ["Denied", "bg-zinc-400/10 text-zinc-300 ring-zinc-400/30"],
  };
  const levelBadge = (lvl) => {
    const L = (window.PNC_LEVELS || {})[lvl] || { name: "" };
    return `<span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ring-1 ring-inset ${LEVEL_STYLE[lvl]}">
      <span class="size-1.5 rounded-full bg-current"></span>R${lvl} · ${esc(L.name)}</span>`;
  };
  const verdictBadge = (v) =>
    `<span class="inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ring-1 ring-inset ${VERDICT_STYLE[v][1]}">${VERDICT_STYLE[v][0]}</span>`;

  // ---------- Scenario cards ----------
  const teaserCard = (s) => `
    <a href="scenarios.html#${s.slug}" class="card group flex flex-col p-6 transition hover:-translate-y-0.5 hover:border-white/15">
      <div class="flex items-center justify-between gap-3">${levelBadge(s.level)}<span class="font-mono text-[11px] text-zinc-500">${s.id}</span></div>
      <h3 class="mt-5 font-serif text-3xl text-white">${esc(s.title)}</h3>
      <p class="mt-2 text-sm leading-6 text-zinc-400">${esc(s.tagline)}</p>
      <div class="mt-auto flex items-end justify-between gap-4 border-t border-white/5 pt-5 mt-6">
        <div><div class="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Payout</div>
        <div class="mt-1 text-lg font-semibold text-white">${s.payout ? usd(s.payout) : "$0.00"}</div></div>
        <span class="text-sm text-zinc-500 transition group-hover:text-blood-400">Read the file →</span>
      </div>
    </a>`;

  const fullCard = (s) => `
    <article id="${s.slug}" data-level="${s.level}" data-verdict="${s.verdict}" class="card scroll-mt-28 overflow-hidden">
      <div class="grid lg:grid-cols-[1.25fr_1fr]">
        <div class="p-6 sm:p-8">
          <div class="flex flex-wrap items-center gap-2">${levelBadge(s.level)}${verdictBadge(s.verdict)}
            <span class="ml-auto font-mono text-[11px] text-zinc-500">CLAIM ${s.id}</span></div>
          <h2 class="mt-6 font-serif text-4xl leading-none text-white sm:text-5xl">${esc(s.title)}</h2>
          <p class="mt-3 text-lg text-zinc-300">${esc(s.tagline)}</p>
          <p class="mt-5 leading-7 text-zinc-400">${esc(s.summary)}</p>
          <dl class="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/5 bg-white/5 text-sm sm:grid-cols-4">
            <div class="bg-ink-900 p-4"><dt class="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Insured</dt><dd class="mt-1 text-zinc-200">${esc(s.insured)}</dd></div>
            <div class="bg-ink-900 p-4"><dt class="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Agent</dt><dd class="mt-1 text-zinc-200">${esc(s.agent)}</dd></div>
            <div class="bg-ink-900 p-4"><dt class="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Damages</dt><dd class="mt-1 font-semibold text-blood-300">${usd(s.damages)}</dd></div>
            <div class="bg-ink-900 p-4"><dt class="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Payout</dt><dd class="mt-1 font-semibold ${s.payout ? "text-emerald-300" : "text-zinc-500 line-through"}">${usd(s.payout)}</dd></div>
          </dl>
          <p class="mt-6 font-mono text-xs text-zinc-500"><span class="text-zinc-400">Clause:</span> ${esc(s.clause)}</p>
        </div>
        <div class="border-t border-white/5 bg-ink-950/60 p-6 sm:p-8 lg:border-l lg:border-t-0">
          <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
            <span class="size-2 animate-pulse rounded-full bg-blood-500"></span> Black Box™ incident log
          </div>
          <ol class="mt-5 space-y-3 font-mono text-[12.5px] leading-5">
            ${s.timeline
              .map(
                ([t, e]) =>
                  `<li class="grid grid-cols-[5.5rem_1fr] gap-3"><span class="text-zinc-600">${esc(t)}</span><span class="text-zinc-300">${esc(e)}</span></li>`,
              )
              .join("")}
          </ol>
          <div class="mt-8 rounded-xl border border-hazard-400/20 bg-hazard-400/[.04] p-4">
            <div class="font-mono text-[10px] uppercase tracking-widest text-hazard-400">Adjuster’s note</div>
            <p class="mt-2 text-sm leading-6 text-zinc-300">${esc(s.note)}</p>
          </div>
        </div>
      </div>
    </article>`;

  const data = window.PNC_SCENARIOS || [];
  const teasers = $("[data-scenario-teasers]");
  if (teasers) {
    const picks = ["recursive-spawn", "the-merger", "the-minimalist"];
    teasers.innerHTML = picks.map((p) => data.find((s) => s.slug === p)).filter(Boolean).map(teaserCard).join("");
  }

  const list = $("[data-scenario-list]");
  if (list) {
    list.innerHTML = data.map(fullCard).join("");
    const totals = $("[data-scenario-totals]");
    if (totals) {
      const dmg = data.reduce((a, s) => a + s.damages, 0);
      const paid = data.reduce((a, s) => a + s.payout, 0);
      totals.querySelector("[data-total-damages]").textContent = usd(dmg);
      totals.querySelector("[data-total-paid]").textContent = usd(paid);
      totals.querySelector("[data-total-count]").textContent = data.length;
      totals.querySelector("[data-total-denied]").textContent = data.filter((s) => s.verdict === "denied").length;
    }

    const empty = $("[data-scenario-empty]");
    const state = { level: "all", verdict: "all" };
    const apply = () => {
      let shown = 0;
      $$("article[data-level]", list).forEach((a) => {
        const ok =
          (state.level === "all" || a.dataset.level === state.level) &&
          (state.verdict === "all" || a.dataset.verdict === state.verdict);
        a.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    };
    $$("[data-filter]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const [k, v] = btn.dataset.filter.split(":");
        state[k] = v;
        $$(`[data-filter^="${k}:"]`).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        apply();
      }),
    );
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) requestAnimationFrame(() => el.scrollIntoView());
    }
  }

  // ---------- Premium Engine™ ----------
  const calc = $("[data-calc]");
  if (calc) {
    const TIERS = {
      intern: { name: "Intern", base: 49, limit: "$250,000" },
      contractor: { name: "Contractor", base: 299, limit: "$2,000,000" },
      senior: { name: "Senior Staff", base: 1499, limit: "$25,000,000" },
      root: { name: "Root", base: 9999, limit: "$250,000,000" },
      sovereign: { name: "Sovereign", base: null, limit: "Whatever is left" },
    };
    const RISKS = {
      prod_db: 2.4,
      email: 1.6,
      card: 3.1,
      skip_perms: 4.2,
      social: 5.0,
      has_notes: 1.9,
      expert: 1.15,
    };
    const DISCOUNTS = { hitl: 0.2, killswitch: 0.15, please: 0.03, steve: 0.03 };
    const DEDUCTIBLE = { cash: 1, apology: 1.04, gpu: 0.9 };
    const out = (k) => $(`[data-out="${k}"]`, calc);

    const compute = () => {
      const f = new FormData(calc);
      const tier = TIERS[f.get("tier")];
      const agents = Number(f.get("agents"));
      const gens = Number(f.get("gens"));
      const tools = Number(f.get("tools"));

      out("agents").textContent = agents.toLocaleString("en-US");
      out("gens").textContent = gens === 0 ? "None" : `${gens} gen${gens > 1 ? "s" : ""}`;
      out("tools").textContent = tools;
      out("limit").textContent = tier.limit;

      if (tier.base === null) {
        out("monthly").textContent = "Call us.";
        out("per-agent").textContent = "If we’re still here.";
        out("annual").textContent = "—";
        out("breakdown").innerHTML =
          `<li class="text-zinc-400">Sovereign agents are underwritten in person, in a Faraday cage, by appointment.</li>`;
        out("index").style.width = "100%";
        out("index-label").textContent = "R5 · Extinction-Adjacent";
        return;
      }

      const lines = [[`${tier.name} base rate`, usd(tier.base) + "/mo"]];
      let mult = 1;
      Object.entries(RISKS).forEach(([k, m]) => {
        if (f.get(k)) {
          mult *= m;
          lines.push([$(`[name="${k}"]`, calc).dataset.label, `×${m}`]);
        }
      });
      const spawn = Math.pow(1.5, gens);
      if (gens) lines.push([`Sub-agent spawning (1.5^${gens})`, `×${spawn.toFixed(2)}`]);
      let perAgent = tier.base * mult * spawn + tools * 12;
      if (tools) lines.push([`${tools} tools × $12`, `+${usd(tools * 12)}`]);

      let disc = 0;
      Object.entries(DISCOUNTS).forEach(([k, d]) => {
        if (f.get(k)) {
          disc += d;
          lines.push([$(`[name="${k}"]`, calc).dataset.label, `−${Math.round(d * 100)}%`]);
        }
      });
      perAgent *= 1 - disc;
      const ded = f.get("deductible");
      perAgent *= DEDUCTIBLE[ded];
      if (ded === "apology") lines.push(["Apology deductible (we have to read them)", "+4%"]);
      if (ded === "gpu") lines.push(["GPU deductible (we love GPUs)", "−10%"]);

      let fleet = 1;
      if (agents >= 1000) { fleet = 0.75; lines.push(["Fleet discount, 1,000+ (safety in numbers*)", "−25%"]); }
      else if (agents >= 100) { fleet = 0.9; lines.push(["Fleet discount, 100+", "−10%"]); }

      const monthly = perAgent * agents * fleet;
      out("monthly").textContent = usd(monthly);
      out("per-agent").textContent = `${usd(perAgent * fleet, 2)} per agent / month`;
      out("annual").textContent = usd(monthly * 12);
      out("breakdown").innerHTML = lines
        .map(
          ([a, b]) =>
            `<li class="flex justify-between gap-4"><span class="text-zinc-400">${esc(a)}</span><span class="font-mono text-zinc-200">${esc(b)}</span></li>`,
        )
        .join("");

      // Rogue Index forecast: log-scaled risk score
      const risk = Math.min(1, Math.log10(tier.base * mult * spawn) / 6);
      const lvl = Math.max(1, Math.min(5, Math.ceil(risk * 5)));
      out("index").style.width = `${Math.max(6, risk * 100)}%`;
      out("index-label").textContent = `R${lvl} · ${window.PNC_LEVELS[lvl].name}`;
    };

    calc.addEventListener("input", compute);
    calc.addEventListener("change", compute);
    calc.addEventListener("submit", (e) => e.preventDefault());
    compute();
  }

  // ---------- Waitlist (concept only, nothing is sent anywhere) ----------
  $$("[data-waitlist]").forEach((form) =>
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = $("[data-waitlist-msg]", form.parentElement);
      form.reset();
      if (msg) {
        msg.hidden = false;
        msg.textContent =
          "You’re on the list. (Not really. This is satire, and nothing was sent anywhere. But we appreciate the gesture.)";
      }
    }),
  );

  // ---------- Hero terminal typing ----------
  const term = $("[data-terminal]");
  if (term && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const lines = $$("[data-line]", term);
    lines.forEach((l) => (l.style.opacity = 0));
    lines.forEach((l, i) => setTimeout(() => { l.style.transition = "opacity .25s"; l.style.opacity = 1; }, 350 + i * 520));
  }
})();
