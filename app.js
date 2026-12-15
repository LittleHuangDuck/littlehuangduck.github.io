/* ============================================================
   小煌鸭 · LittleHuangDuck — interactions
   No dependencies.
   ============================================================ */

(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /* ---------- Header state + reading progress ---------- */

  const header = $(".site-header");
  const progress = $("#progress");

  const onScroll = () => {
    const top = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle("scrolled", top > 8);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, top / max)) : 0;
      progress.style.width = `${(ratio * 100).toFixed(2)}%`;
    }
  };

  let scrollTicking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        onScroll();
        scrollTicking = false;
      });
    },
    { passive: true }
  );
  onScroll();

  /* ---------- Reveal on scroll ---------- */

  const reveals = $$(".reveal:not(.in)");
  if (!("IntersectionObserver" in window) || reduceMotion) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  /* ---------- Cursor glow (fine pointers only) ---------- */

  const glow = $("#cursorGlow");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (glow && finePointer && !reduceMotion) {
    let glowX = -999;
    let glowY = -999;
    let glowTicking = false;

    window.addEventListener(
      "pointermove",
      (event) => {
        glowX = event.clientX;
        glowY = event.clientY;
        if (!glowTicking) {
          glowTicking = true;
          window.requestAnimationFrame(() => {
            glow.style.transform = `translate3d(${glowX - 260}px, ${glowY - 260}px, 0)`;
            glow.classList.add("on");
            glowTicking = false;
          });
        }
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => glow.classList.remove("on"));
    window.addEventListener("blur", () => glow.classList.remove("on"));
  }

  /* ---------- Terminal typewriter ---------- */

  const terminalBody = $("#terminalBody");
  const cursor = $("#termCursor");

  const termLines = [
    { cls: "cmd", text: "gh repo create LittleHuangDuck/littlehuangduck.github.io --public" },
    { cls: "ok", text: "✓ Created repository LittleHuangDuck/littlehuangduck.github.io" },
    { cls: "gap", text: "" },
    { cls: "cmd", text: 'git add . && git commit -m "feat: first light"' },
    { cls: "dim", text: "[main] feat: first light · 4 files changed" },
    { cls: "cmd", text: "git push -u origin main" },
    { cls: "ok", text: "✓ Branch 'main' set up to track 'origin/main'" },
    { cls: "gap", text: "" },
    { cls: "cmd", text: "gh api repos/LittleHuangDuck/littlehuangduck.github.io/pages -X POST -f source.branch=main -f source.path=/" },
    { cls: "ok", text: "✓ GitHub Pages enabled" },
    { cls: "warn", text: "HTTP/2 200  ·  littlehuangduck.github.io" },
    { cls: "dim", text: "0 → 2 repositories. Still within 30 minutes." }
  ];

  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

  const showAllTerminalLines = () => {
    if (!terminalBody) return;
    $$(".term-line", terminalBody).forEach((node) => node.remove());
    termLines.forEach((line) => {
      const el = document.createElement("div");
      el.className = `term-line ${line.cls}`;
      el.textContent = line.text;
      terminalBody.insertBefore(el, cursor);
    });
  };

  const typeTerminal = async () => {
    if (!terminalBody) return;
    if (reduceMotion) {
      showAllTerminalLines();
      return;
    }

    await wait(450);
    for (const line of termLines) {
      const el = document.createElement("div");
      el.className = `term-line ${line.cls}`;
      terminalBody.insertBefore(el, cursor);

      if (line.cls === "gap") {
        await wait(70);
        continue;
      }

      const text = line.text;
      const charDelay = line.cls === "cmd" ? 14 : 5;
      for (let i = 0; i < text.length; i += 1) {
        el.textContent += text[i];
        await wait(charDelay);
      }
      await wait(line.cls === "cmd" ? 180 : 130);
    }
  };

  if (document.visibilityState === "visible") {
    typeTerminal();
  } else {
    showAllTerminalLines();
  }

  /* ---------- Copy verification commands ---------- */

  const copyBtn = $("#copyBtn");
  const codeBlock = $("#codeBlock");

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) throw new Error("copy command failed");
  };

  if (copyBtn && codeBlock) {
    let resetTimer = 0;
    copyBtn.addEventListener("click", async () => {
      try {
        await copyText(codeBlock.innerText);
        copyBtn.textContent = "已复制";
        copyBtn.classList.add("done");
      } catch (error) {
        copyBtn.textContent = "复制失败";
      }
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyBtn.textContent = "复制";
        copyBtn.classList.remove("done");
      }, 1800);
    });
  }

  /* ---------- Live GitHub data ---------- */

  const GH_USER = "LittleHuangDuck";
  const langColors = {
    HTML: "#e34c26",
    CSS: "#563d7c",
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    Python: "#3572A5",
    Markdown: "#5eead4",
    Shell: "#89e051",
    Vue: "#41b883",
    "C++": "#f34b7d",
    Go: "#00ADD8",
    Rust: "#dea584"
  };

  const formatDate = (iso, withDay = false) => {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "—";
    const options = withDay
      ? { year: "numeric", month: "2-digit", day: "2-digit" }
      : { year: "numeric", month: "2-digit" };
    const parts = new Intl.DateTimeFormat("zh-CN", options).formatToParts(date);
    const pick = (type) => parts.find((part) => part.type === type)?.value || "";
    const year = pick("year");
    const month = pick("month");
    const day = pick("day");
    return withDay ? `${year}.${month}.${day}` : `${year}.${month}`;
  };

  const setText = (selector, value) => {
    const el = $(selector);
    if (el) el.textContent = value;
  };

  const renderRepos = (repos) => {
    const list = $("#repo-list");
    if (!list) return;
    list.replaceChildren();

    if (!repos.length) {
      const empty = document.createElement("li");
      empty.className = "repo-item";
      empty.textContent = "这个账号还没有公开仓库。";
      list.appendChild(empty);
      return;
    }

    repos.slice(0, 4).forEach((repo) => {
      const item = document.createElement("li");
      item.className = "repo-item";

      const main = document.createElement("div");
      main.className = "repo-main";

      const link = document.createElement("a");
      link.className = "repo-name";
      link.href = repo.html_url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = repo.name;

      const desc = document.createElement("p");
      desc.textContent = repo.description || "暂无简介。";

      main.append(link, desc);

      const meta = document.createElement("div");
      meta.className = "repo-meta";

      const dot = document.createElement("span");
      dot.className = "lang-dot";
      dot.style.setProperty("--c", langColors[repo.language] || "#94a3b8");
      const lang = document.createElement("span");
      lang.textContent = repo.language || "Public";
      const sep = document.createElement("span");
      sep.className = "sep";
      sep.textContent = "·";
      const updated = document.createElement("span");
      updated.textContent = `更新于 ${formatDate(repo.pushed_at || repo.updated_at, true)}`;

      meta.append(dot, lang, sep, updated);
      item.append(main, meta);
      list.appendChild(item);
    });
  };

  const showSnapshot = (reason) => {
    setText("#gh-status", `实时数据暂不可用，显示构建时快照${reason ? `（${reason}）` : ""}`);
    const status = $("#gh-status");
    if (status) status.className = "live-note error";
  };

  const loadGitHub = async () => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 9000);

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GH_USER}`, {
          signal: controller.signal,
          headers: { Accept: "application/vnd.github+json" }
        }),
        fetch(`https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=8`, {
          signal: controller.signal,
          headers: { Accept: "application/vnd.github+json" }
        })
      ]);

      if (!userRes.ok) throw new Error(`GitHub API ${userRes.status}`);
      if (!reposRes.ok) throw new Error(`Repos API ${reposRes.status}`);

      const [user, repos] = await Promise.all([userRes.json(), reposRes.json()]);
      const displayName = user.name || user.login;

      setText("#gh-name", displayName);
      const login = $("#gh-login");
      if (login) {
        login.textContent = `@${user.login}`;
        login.href = user.html_url;
      }
      setText("#gh-bio", user.bio || "0 → 2 个公开仓库，刚刚发生。");
      setText("#gh-repos", String(user.public_repos ?? 0));
      setText("#gh-followers", String(user.followers ?? 0));
      setText("#gh-since", formatDate(user.created_at));

      const avatar = $("#gh-avatar");
      if (avatar && user.avatar_url) {
        avatar.src = user.avatar_url;
        avatar.alt = `${displayName} 的 GitHub 头像`;
      }

      renderRepos(Array.isArray(repos) ? repos : []);

      const status = $("#gh-status");
      if (status) {
        status.className = "live-note live";
        const now = new Intl.DateTimeFormat("zh-CN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(new Date());
        status.textContent = `● 实时数据 · ${now} 同步自 GitHub API`;
      }
    } catch (error) {
      const reason = error && error.name === "AbortError" ? "请求超时" : "网络或 API 限制";
      showSnapshot(reason);
    } finally {
      window.clearTimeout(timer);
    }
  };

  loadGitHub();

  // Expose a tiny hook for manual verification from the console.
  window.__liveSite = { refreshGitHub: loadGitHub };
})();
