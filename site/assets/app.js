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
    1: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    2: "bg-lime-50 text-lime-700 ring-lime-600/20",
    3: "bg-hazard-50 text-hazard-700 ring-hazard-500/30",
    4: "bg-orange-50 text-orange-700 ring-orange-600/20",
    5: "bg-blood-50 text-blood-700 ring-blood-500/30",
  };
  const VERDICT_STYLE = {
    paid: ["✓ Paid", "bg-emerald-50 text-emerald-700 ring-emerald-600/20"],
    partial: ["◐ Partially paid", "bg-hazard-50 text-hazard-700 ring-hazard-500/30"],
    denied: ["✕ Denied", "bg-zinc-100 text-zinc-600 ring-zinc-400/30"],
  };
  const levelBadge = (lvl) => {
    const L = (window.PNC_LEVELS || {})[lvl] || { name: "" };
    return `<span class="inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] font-medium ring-1 ring-inset ${LEVEL_STYLE[lvl]}">
      <span class="size-1.5 rounded-full bg-current"></span>R${lvl} · ${esc(L.name)}</span>`;
  };
  const verdictBadge = (v) =>
    `<span class="inline-flex items-center rounded-md px-2 py-1 font-mono text-[11px] font-medium ring-1 ring-inset ${VERDICT_STYLE[v][1]}">${VERDICT_STYLE[v][0]}</span>`;

  // ---------- Scenario cards ----------
  const money = (n) => (n ? usd(n) : "$0.00");
  const teaserCard = (s) => `
    <a href="scenarios.html#${s.slug}" class="panel group flex flex-col p-6 transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-16px_rgb(7_7_10/.25)]">
      <div class="flex items-center justify-between gap-3">${levelBadge(s.level)}<span class="font-mono text-[11px] text-zinc-400">${s.id}</span></div>
      <p class="mb-6 mt-6 text-xl font-medium leading-snug tracking-tight">${esc(s.hook)}</p>
      <div class="mt-auto flex items-end justify-between gap-4 border-t border-line pt-5">
        <div><div class="font-mono text-[10px] uppercase tracking-widest text-zinc-400">We paid</div>
        <div class="mt-1 text-lg font-medium tracking-tight text-emerald-600">${money(s.payout)}</div></div>
        <span class="inline-flex items-center gap-1 text-sm text-zinc-400 transition group-hover:text-blood-600">See the claim <svg class="chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 3.5 10.5 8 6 12.5"/></svg></span>
      </div>
    </a>`;

  // Real, sourced reporting under a fictional claim. Styled apart from the fiction on purpose:
  // white, ink label, the real number first. Hover the sentence for the fuller summary.
  const realityStrip = (r) =>
    !r
      ? ""
      : `<aside class="border-t border-line bg-white p-5 sm:px-6" aria-label="Reality check: real, sourced reporting">
      <div class="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
        <span class="inline-flex items-center gap-1.5 rounded bg-ink-950 px-1.5 py-0.5 font-medium text-white"><svg class="size-3" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5"/></svg>Real</span>
        <span>${esc(r.date)}</span>${r.label ? `<span class="text-hazard-700">· ${esc(r.label)}</span>` : ""}
      </div>
      <div class="mt-3 text-2xl font-semibold tracking-tight text-ink-950">${esc(r.stat)}</div>
      <p class="mt-1 text-sm leading-6 text-zinc-600" title="${esc(r.text)}">${esc(r.line)}</p>
      <p class="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-zinc-500">
        ${r.sources
          .map(
            ([name, url]) =>
              `<a class="underline decoration-zinc-300 underline-offset-4 hover:text-ink-950 hover:decoration-ink-950" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(name)} ↗</a>`,
          )
          .join("")}
      </p>
    </aside>`;

  // Front: hook + payout. Back (hover, focus, or tap): the Black Box log and the adjuster's note.
  // Both sides share one grid cell, so flipping never changes the card's height.
  const SIDE = "col-start-1 row-start-1 transition-opacity duration-300";
  const SHOW_BACK =
    "group-hover/f:visible group-hover/f:opacity-100 group-focus-visible/f:visible group-focus-visible/f:opacity-100 group-data-[open]/f:visible group-data-[open]/f:opacity-100";
  const HIDE_FRONT = "group-hover/f:opacity-0 group-focus-visible/f:opacity-0 group-data-[open]/f:opacity-0";
  const fullCard = (s) => `
    <article id="${s.slug}" data-level="${s.level}" data-verdict="${s.verdict}" class="panel flex scroll-mt-32 flex-col overflow-hidden">
      <div class="group/f grid flex-1 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blood-500" tabindex="0" role="button" aria-expanded="false" aria-label="${esc(s.title)}: open the claim file" data-flip>
        <div class="${SIDE} ${HIDE_FRONT} flex flex-col p-6">
          <div class="flex flex-wrap items-center gap-2">${levelBadge(s.level)}${verdictBadge(s.verdict)}<span class="ml-auto font-mono text-[11px] text-zinc-400">${s.id}</span></div>
          <h2 class="mt-6 font-mono text-xs uppercase tracking-widest text-zinc-400">${esc(s.title)}</h2>
          <p class="mt-2 text-2xl font-semibold leading-tight tracking-[-0.02em]">${esc(s.hook)}</p>
          <div class="mt-auto flex items-end justify-between gap-4 pt-8">
            <div><div class="font-mono text-[10px] uppercase tracking-widest text-zinc-400">We paid</div>
              <div class="mt-1 text-3xl font-medium tracking-tight ${s.payout ? "text-emerald-600" : "text-zinc-400 line-through"}">${money(s.payout)}</div></div>
            <span class="font-mono text-[11px] text-zinc-400">Hover or tap for the file</span>
          </div>
        </div>
        <div class="${SIDE} ${SHOW_BACK} invisible relative overflow-hidden bg-ink-950 p-6 opacity-0">
          <div class="bg-dots-dark absolute inset-0" aria-hidden="true"></div>
          <div class="relative">
            <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500"><span class="size-2 animate-pulse rounded-full bg-blood-500"></span>Black Box™ · ${esc(s.insured)}</div>
            <ol class="mt-4 space-y-2 font-mono text-[12px] leading-5">
              ${s.timeline.map(([t, e]) => `<li class="grid grid-cols-[4.75rem_1fr] gap-3"><span class="text-zinc-600">${esc(t)}</span><span class="text-zinc-300">${esc(e)}</span></li>`).join("")}
            </ol>
            <p class="mt-5 border-l-2 border-hazard-400 pl-3 text-sm leading-6 text-zinc-300"><span class="font-mono text-[10px] uppercase tracking-widest text-hazard-400">Adjuster</span><br />${esc(s.note)}</p>
            <div class="mt-5 flex gap-6 font-mono text-xs"><span class="text-zinc-500">Damages <span class="text-blood-400">${usd(s.damages)}</span></span><span class="text-zinc-500">Paid <span class="${s.payout ? "text-emerald-400" : "text-zinc-500"}">${money(s.payout)}</span></span></div>
          </div>
        </div>
      </div>
      ${realityStrip(s.reality)}
    </article>`;

  // Tap, or press Enter/Space, to flip a card. Hover devices also flip on hover.
  const bindFlips = (root) =>
    $$("[data-flip]", root).forEach((el) => {
      const toggle = () => {
        const open = !el.hasAttribute("data-open");
        el.toggleAttribute("data-open", open);
        el.setAttribute("aria-expanded", String(open));
      };
      el.addEventListener("click", toggle);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });

  const data = window.PNC_SCENARIOS || [];
  const teasers = $("[data-scenario-teasers]");
  if (teasers) {
    const picks = ["the-swarm", "code-blue", "cold-front"];
    teasers.innerHTML = picks.map((p) => data.find((s) => s.slug === p)).filter(Boolean).map(teaserCard).join("");
  }

  const list = $("[data-scenario-list]");
  if (list) {
    list.innerHTML = data.map(fullCard).join("");
    bindFlips(list);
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
        out("index-label").textContent = "R6 · Post-Human";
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
          "You’re on the list. Stay calm. (Not really: this is satire, and nothing was sent anywhere.)";
      }
    }),
  );

  // ---------- Header hairline on scroll ----------
  const header = $("[data-header]");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", scrollY > 8);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---------- Column-style dot chart (incidents per month, rising) ----------
  const chart = $("[data-dotchart]");
  if (chart) {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const N = 34, W = 600, H = 280;
    let out = "";
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1);
      const x = 20 + t * (W - 40);
      const base = H - 30 - Math.pow(t, 1.6) * (H - 80);
      const hi = base - 8 - rnd() * 34;
      const lo = base + 10 + rnd() * 24;
      const op = (0.25 + t * 0.75).toFixed(2);
      out += `<line x1="${x}" x2="${x}" y1="${hi}" y2="${Math.min(H - 4, lo + 40)}" stroke="url(#fade)" stroke-width="5" stroke-linecap="round" opacity="${op}"/>`;
      out += `<circle cx="${x}" cy="${hi}" r="4.2" fill="#ff3b3b" opacity="${op}"/>`;
      if (rnd() > 0.55) out += `<circle cx="${x}" cy="${lo}" r="4.2" fill="#ff9c9c" opacity="${op}"/>`;
    }
    chart.innerHTML = `<div class="bg-dots absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]"></div>
      <svg viewBox="0 0 ${W} ${H}" class="relative h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff3b3b" stop-opacity=".35"/><stop offset="1" stop-color="#ff3b3b" stop-opacity="0"/></linearGradient></defs>${out}</svg>
      <div class="absolute right-0 top-0 rounded-md border border-line bg-white px-2 py-1 font-mono text-[11px] text-zinc-500 shadow-sm">rogue agents / month <span class="text-blood-600">↑ 4,180% and climbing</span></div>`;
  }

  // ---------- "Prompt & Casualty for" rotating highlight ----------
  const cycle = $("[data-cycle]");
  if (cycle && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const items = $$("li", cycle);
    let i = 0;
    setInterval(() => {
      items[i].removeAttribute("data-on");
      i = (i + 1) % items.length;
      items[i].setAttribute("data-on", "");
    }, 2200);
  }
})();
