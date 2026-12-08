const EMAIL = "official@sysstacks.com";
const CHAT_ENDPOINT = "/api/chat/";
const CHAT_TIMEOUT_MS = 30000;
const CHAT_MAX = 1000;
const GREETING = `Hi — I'm the SysStacks assistant. Ask me about our services, how we engage, or the work we've published. For anything that needs a person, ${EMAIL} reaches the team.`;
const QUICK: [string, string][] = [
  ["What we build", "What services does SysStacks offer?"],
  ["How we engage", "What engagement models do you offer?"],
  ["See the work", "Can you show me some case studies?"],
  ["Talk to someone", "How do I get in touch with a person?"],
];
const PATH_RE =
  /\/(?:services|solutions|industries|projects|blog|about|careers|contact|support|privacy|terms)(?:\/[a-z0-9-]+)?(?:#[a-z0-9-]+)?/g;
const CHAT_KEY = "sysstacks.chat.v1";

type Turn = { role: "user" | "model"; text: string };

function loadChat() {
  try {
    const raw = sessionStorage.getItem(CHAT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.turns))
      return null;
    return parsed as { open?: boolean; greeted?: boolean; turns: Turn[] };
  } catch {
    return null;
  }
}

function saveChat(state: { open: boolean; greeted: boolean; turns: Turn[] }) {
  try {
    sessionStorage.setItem(CHAT_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

function bindNav() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = document.getElementById("nav");
  const toTop = document.getElementById("toTop");
  if (!nav || !toTop) return () => undefined;

  const onScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    nav.classList.toggle("scrolled", y > 40);
    toTop.classList.toggle("show", y > 700);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });

  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("open");
      hamburger.classList.toggle("open", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    mobileMenu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        hamburger.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
  }

  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          reveal.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px 15% 0px" },
  );
  document.querySelectorAll(".reveal, .reveal-left").forEach((el) => reveal.observe(el));

  document.querySelectorAll("[data-acc]").forEach((root) => {
    const items = Array.from(root.querySelectorAll<HTMLElement>(".hacc-item"));
    const activate = (idx: number) => {
      items.forEach((item, i) => {
        const on = i === idx;
        item.classList.toggle("active", on);
        item.setAttribute("aria-expanded", on ? "true" : "false");
      });
    };
    items.forEach((item, idx) => {
      item.addEventListener("click", () => activate(idx));
      item.addEventListener("focus", () => activate(idx));
      if (window.matchMedia("(pointer:fine)").matches) {
        item.addEventListener("mouseenter", () => activate(idx));
      }
    });
  });

  document.querySelectorAll("#faqList .faq-item").forEach((item) => {
    const q = item.querySelector<HTMLElement>(".faq-q");
    if (!q) return;
    q.addEventListener("click", () => {
      const open = item.classList.contains("open");
      document.querySelectorAll("#faqList .faq-item.open").forEach((el) => {
        el.classList.remove("open");
        el.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("open");
        q.setAttribute("aria-expanded", "true");
      }
    });
  });

  const counts = document.querySelectorAll<HTMLElement>(".count");
  if (counts.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          const el = entry.target as HTMLElement;
          const target =
            parseInt(el.getAttribute("data-to") || el.getAttribute("data-target") || "0", 10) ||
            0;
          if (reduce) {
            el.textContent = target.toLocaleString();
            return;
          }
          el.textContent = "0";
          let start: number | null = null;
          const dur = 1500;
          const tick = (ts: number) => {
            start ??= ts;
            const p = Math.min(1, (ts - start) / dur);
            const eased = 1 - (1 - p) ** 3;
            el.textContent = Math.round(target * eased).toLocaleString();
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
    );
    counts.forEach((c) => io.observe(c));
  }

  const consult = document.getElementById("consultForm") as HTMLFormElement | null;
  if (consult) {
    consult.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("consultEmail") as HTMLInputElement | null;
      const email = (input?.value || "").trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        input?.focus();
        return;
      }
      window.location.href = `/contact/?email=${encodeURIComponent(email)}#contact`;
    });
  }

  // testimonial dots / arrows if present
  const track = document.querySelector("[data-testimonials]");
  if (track) {
    const slides = Array.from(track.querySelectorAll<HTMLElement>(".t-slide, .testimonial"));
    const dots = Array.from(document.querySelectorAll<HTMLElement>("[data-t-dot], .t-dot, .t-dots button"));
    let idx = 0;
    const show = (n: number) => {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === idx));
      dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    };
    document.querySelector("[data-t-prev], .t-prev")?.addEventListener("click", () => show(idx - 1));
    document.querySelector("[data-t-next], .t-next")?.addEventListener("click", () => show(idx + 1));
    dots.forEach((d, i) => d.addEventListener("click", () => show(i)));
  }

  return () => {
    window.removeEventListener("scroll", onScroll);
  };
}

function bindChat() {
  const root = document.getElementById("chatRoot");
  const fab = document.getElementById("chatFab");
  const msgs = document.getElementById("chatMsgs");
  const quick = document.getElementById("chatQuick");
  const form = document.getElementById("chatForm") as HTMLFormElement | null;
  const input = document.getElementById("chatText") as HTMLInputElement | null;
  const close = document.getElementById("chatClose");
  const badge = document.getElementById("chatBadge");
  if (!root || !fab || !msgs || !form || !input) return () => undefined;

  const saved = loadChat();
  let turns: Turn[] = (saved?.turns || []).filter(
    (t) => t && typeof t.text === "string" && (t.role === "user" || t.role === "model"),
  ).slice(-40);
  let greeted = !!saved?.greeted;
  let busy = false;

  const persist = () =>
    saveChat({
      open: root.classList.contains("open"),
      greeted,
      turns: turns.slice(-40),
    });

  const scrollBottom = () => {
    msgs.scrollTop = msgs.scrollHeight;
  };

  const appendLinked = (el: HTMLElement, text: string) => {
    let last = 0;
    PATH_RE.lastIndex = 0;
    for (let m = PATH_RE.exec(text); m; m = PATH_RE.exec(text)) {
      if (m.index > last) el.appendChild(document.createTextNode(text.slice(last, m.index)));
      const a = document.createElement("a");
      a.href = m[0];
      a.textContent = m[0];
      el.appendChild(a);
      last = m.index + m[0].length;
    }
    if (last < text.length) el.appendChild(document.createTextNode(text.slice(last)));
  };

  const addMsg = (text: string, who: "user" | "bot") => {
    const div = document.createElement("div");
    div.className = `msg ${who}`;
    if (who === "bot") appendLinked(div, text);
    else div.textContent = text;
    msgs.appendChild(div);
    scrollBottom();
    return div;
  };

  const typing = () => {
    const el = document.createElement("div");
    el.className = "typing";
    for (let i = 0; i < 3; i += 1) {
      const dot = document.createElement("i");
      dot.style.setProperty("--n", String(i));
      el.appendChild(dot);
    }
    msgs.appendChild(el);
    scrollBottom();
    return () => el.remove();
  };

  const renderQuick = () => {
    if (!quick) return;
    quick.textContent = "";
    QUICK.forEach(([label, prompt]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "qchip";
      btn.textContent = label;
      btn.addEventListener("click", () => send(prompt));
      quick.appendChild(btn);
    });
  };

  const ask = async (message: string) => {
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), CHAT_TIMEOUT_MS);
    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ctrl.signal,
        body: JSON.stringify({ message, history: turns.slice(-12) }),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) throw new Error(body?.error || `The assistant returned ${res.status}.`);
      if (!body?.reply) throw new Error("The assistant sent an empty reply.");
      return body.reply as string;
    } finally {
      window.clearTimeout(timer);
    }
  };

  const setBusy = (v: boolean) => {
    busy = v;
    input.disabled = v;
    msgs.setAttribute("aria-busy", v ? "true" : "false");
  };

  async function send(raw: string) {
    const message = (raw || "").trim().slice(0, CHAT_MAX);
    if (!message || busy) return;
    if (quick) quick.textContent = "";
    addMsg(message, "user");
    setBusy(true);
    const stop = typing();
    try {
      const reply = await ask(message);
      stop();
      addMsg(reply, "bot");
      turns.push({ role: "user", text: message }, { role: "model", text: reply });
      persist();
    } catch (err) {
      stop();
      const offline = typeof navigator !== "undefined" && navigator.onLine === false;
      const aborted = (err as { name?: string })?.name === "AbortError";
      const msg = offline
        ? "You appear to be offline — reconnect and try again."
        : aborted
          ? `That took too long to come back. Try again, or email ${EMAIL}.`
          : `${(err as Error)?.message || "The assistant is unavailable."} You can always reach a person at ${EMAIL}.`;
      addMsg(msg, "bot");
      renderQuick();
    } finally {
      setBusy(false);
      if (input && !input.disabled) input.focus();
    }
  }

  const greet = () => {
    if (greeted) return;
    greeted = true;
    persist();
    const stop = typing();
    window.setTimeout(() => {
      stop();
      addMsg(GREETING, "bot");
      renderQuick();
    }, 500);
  };

  const setOpen = (open: boolean) => {
    root.classList.toggle("open", open);
    fab.setAttribute("aria-expanded", open ? "true" : "false");
    persist();
    if (open) {
      badge?.classList.add("off");
      greet();
      window.setTimeout(() => input.focus(), 350);
    }
  };

  // restore
  if (greeted) addMsg(GREETING, "bot");
  turns.forEach((t) => addMsg(t.text, t.role === "user" ? "user" : "bot"));
  if (!turns.length) renderQuick();
  if (saved?.open) {
    root.classList.add("open");
    fab.setAttribute("aria-expanded", "true");
    badge?.classList.add("off");
    scrollBottom();
  }

  const onFab = () => setOpen(!root.classList.contains("open"));
  const onClose = () => setOpen(false);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape" && root.classList.contains("open")) setOpen(false);
  };
  const onSubmit = (e: Event) => {
    e.preventDefault();
    const v = input.value;
    input.value = "";
    send(v);
  };

  fab.addEventListener("click", onFab);
  close?.addEventListener("click", onClose);
  document.addEventListener("keydown", onKey);
  form.addEventListener("submit", onSubmit);

  return () => {
    fab.removeEventListener("click", onFab);
    close?.removeEventListener("click", onClose);
    document.removeEventListener("keydown", onKey);
    form.removeEventListener("submit", onSubmit);
  };
}

function bindContactForm() {
  const form = document.querySelector<HTMLFormElement>("[data-contact-form]");
  if (!form) return () => undefined;

  const status = form.querySelector<HTMLElement>("[data-form-status]");
  const submit = form.querySelector<HTMLButtonElement>('[type="submit"]');
  const fields = Array.from(
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
      "input, textarea, select",
    ),
  ).filter((el) => el.type !== "hidden" && !["_gotcha", "botcheck"].includes(el.name));

  const params = new URLSearchParams(window.location.search);
  const emailParam = params.get("email");
  const emailInput = form.querySelector<HTMLInputElement>('input[name="email"]');
  if (emailParam && emailInput && !emailInput.value) {
    emailInput.value = emailParam.slice(0, Number(emailInput.maxLength) || 254);
  }
  const roleParam = params.get("role");
  const roleSelect = form.querySelector<HTMLSelectElement>('select[name="role"]');
  if (roleParam && roleSelect && !roleSelect.value) {
    if (Array.from(roleSelect.options).some((o) => o.value === roleParam)) {
      roleSelect.value = roleParam;
    }
  }

  const setStatus = (state: string, text: string) => {
    if (!status) return;
    status.setAttribute("data-state", state);
    status.textContent = text;
  };

  const validate = (el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) => {
    const field = el.closest(".field");
    const err = field?.querySelector(".field__error");
    const label = el.dataset.label || el.name || "This field";
    const value = (el.value || "").trim();
    const fail = (msg: string) => {
      field?.setAttribute("data-invalid", "");
      el.setAttribute("aria-invalid", "true");
      if (err) err.textContent = msg;
      return false;
    };
    const ok = () => {
      field?.removeAttribute("data-invalid");
      el.removeAttribute("aria-invalid");
      if (err) err.textContent = "";
      return true;
    };
    if (el.required && !value) return fail(`${label} is required.`);
    if (value && el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return fail("Enter a valid email address.");
    }
    const minLength = "minLength" in el ? Number(el.minLength) || 0 : 0;
    if (minLength > 0 && value && value.length < minLength) {
      return fail(`${label} needs at least ${minLength} characters.`);
    }
    return ok();
  };

  const counter = form.querySelector<HTMLElement>("[data-counter]");
  const message = form.querySelector<HTMLTextAreaElement>('[name="message"]');
  const updateCounter = () => {
    if (!counter || !message) return;
    const max = message.maxLength > 0 ? message.maxLength : 4000;
    const left = max - message.value.length;
    counter.textContent = message.value.length > max * 0.8 ? `${left} characters left` : "";
    counter.toggleAttribute("data-warn", left <= 40);
  };
  message?.addEventListener("input", updateCounter);
  updateCounter();

  let openedAt = Date.now();
  let confirmedFast = false;
  let sending = false;
  const originalSubmitHtml = submit?.innerHTML || "";

  const onSubmit = async (e: Event) => {
    e.preventDefault();
    if (sending) return;

    const gotcha = form.querySelector<HTMLInputElement>('[name="_gotcha"]');
    const bot = form.querySelector<HTMLInputElement>('[name="botcheck"]');
    if ((gotcha && gotcha.value) || (bot && bot.checked)) {
      setStatus("ok", "Thanks — your message has been sent.");
      return;
    }

    if (!confirmedFast && Date.now() - openedAt < 3000) {
      confirmedFast = true;
      setStatus("err", "That was quick — press send once more to confirm.");
      return;
    }

    const invalid = fields.find((f) => !validate(f));
    if (invalid) {
      setStatus("err", "Please correct the highlighted fields and try again.");
      invalid.focus();
      return;
    }

    sending = true;
    form.setAttribute("aria-busy", "true");
    if (submit) {
      submit.disabled = true;
      submit.textContent = "Sending…";
    }
    setStatus("", "");

    try {
      const fd = new FormData(form);
      const res = await fetch("/api/contact/", { method: "POST", body: fd });
      const body = await res.json().catch(() => null);
      if (!res.ok || body?.success === false) {
        throw new Error(body?.error || body?.message || `Request failed (${res.status})`);
      }
      form.reset();
      fields.forEach((f) => validate(f));
      updateCounter();
      confirmedFast = false;
      openedAt = Date.now();
      setStatus(
        "ok",
        body?.message ||
          "Thanks — your message is with us. A principal engineer will reply within one business day.",
      );
    } catch (err) {
      setStatus(
        "err",
        `Something went wrong sending that. Email us directly at ${EMAIL} and we'll pick it up.`,
      );
      console.error("[contact form]", err);
    } finally {
      sending = false;
      form.removeAttribute("aria-busy");
      if (submit) {
        submit.disabled = false;
        submit.innerHTML = originalSubmitHtml;
      }
    }
  };

  form.addEventListener("submit", onSubmit);
  return () => form.removeEventListener("submit", onSubmit);
}

export function bindChromeInteractions() {
  const cleanups = [bindNav(), bindChat()];
  return () => cleanups.forEach((fn) => fn?.());
}

export function bindPageInteractions() {
  return bindContactForm();
}
