const root = document.body.dataset.root || "";

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function shuffled(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

(function buildChrome() {
    const clean = s => s.replace(/index\.html$/, "").replace(/\.html$/, "").replace(/\/+$/, "");
    const current = clean(location.pathname);

    const nav = el("nav");
    nav.setAttribute("aria-label", "Main");
    PAGES.forEach(p => {
        const a = el("a", "", p.name);
        a.href = root + p.path;
        const inSection = p.section && current.includes("/" + clean(p.section) + "/");
        if (current.endsWith(clean("/" + p.path)) || inSection) a.setAttribute("aria-current", "page");
        nav.append(a);
    });

    const brand = el("a", "brand", "Mush & Goop");
    brand.href = root + "index.html";
    document.getElementById("site-header").append(brand, nav);
    document.getElementById("site-footer").textContent = "Created by Kimble Industries - legal cloud software coming soon";
})();

(function reasons() {
    const btn = document.getElementById("reason-btn");
    if (!btn) return;
    const out = document.getElementById("reason-text");
    let bag = [], last = null;

    btn.addEventListener("click", () => {
        if (!REASONS.length) return;
        if (bag.length === 0) {
            bag = shuffled(REASONS);
            if (bag.length > 1 && bag[bag.length - 1] === last) {
                [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
            }
        }
        last = bag.pop();
        out.textContent = last;
    });
})();

(function countdown() {
    const display = document.querySelector("[data-countdown]");
    if (!display) return;
    const target = new Date(display.dataset.countdown);

    function tick() {
        const ms = target - new Date();
        if (ms <= 0) { display.textContent = "It's here!"; return; }
        const s = Math.floor(ms / 1000);
        const d = Math.floor(s / 86400);
        const h = Math.floor(s % 86400 / 3600);
        const m = Math.floor(s % 3600 / 60);
        display.textContent = `${d} days, ${h} hours, ${m} minutes, ${s % 60} seconds`;
    }
    tick();
    setInterval(tick, 1000);
})();

(function since() {
    const grid = document.getElementById("since-grid");
    if (!grid) return;

    const items = SINCE.map(s => {
        const p = el("p");
        const wrap = el("div", "since-item");
        wrap.append(el("h3", "", s.label), p);
        grid.append(wrap);
        return { start: new Date(s.date + "T00:00:00"), p };
    });

    function ymd(start, end) {
        let y = end.getFullYear() - start.getFullYear();
        let m = end.getMonth() - start.getMonth();
        let d = end.getDate() - start.getDate();
        if (d < 0) { m--; d += new Date(end.getFullYear(), end.getMonth(), 0).getDate(); }
        if (m < 0) { y--; m += 12; }
        return { y, m, d };
    }

    function tick() {
        const now = new Date();
        items.forEach(({ start, p }) => {
            const { y, m, d } = ymd(start, now);
            const total = Math.floor((now - start) / 86400000);
            p.textContent = `${y}y ${m}m ${d}d (${total.toLocaleString()} days)`;
        });
    }
    tick();
    setInterval(tick, 60000);
})();

(function memory() {
    const img = document.getElementById("memory-img");
    if (!img) return;
    const caption = document.getElementById("memory-caption");
    const albumName = document.getElementById("memory-album");
    const btn = document.getElementById("memory-btn");

    const pool = [];
    ALBUMS.forEach(a => a.photos.forEach(p => { if (p.caption) pool.push({ ...p, album: a.title }); }));
    if (!pool.length) { document.getElementById("memory").hidden = true; return; }

    const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
    let current = day % pool.length;

    function show() {
        const p = pool[current];
        img.src = root + p.src;
        img.alt = p.caption;
        caption.textContent = p.caption;
        albumName.textContent = "From: " + p.album;
    }

    btn.addEventListener("click", () => {
        let next;
        do { next = Math.floor(Math.random() * pool.length); } while (pool.length > 1 && next === current);
        current = next;
        show();
    });
    show();
})();

(function moodCards() {
    const grid = document.getElementById("mood-grid");
    if (!grid) return;

    MOODS.forEach(m => {
        const front = el("button", "flip-face flip-front");
        front.type = "button";
        front.append(el("h2", "", m.name), el("span", "", "Tap to flip"));

        const go = el("a", "btn", "Open");
        go.href = root + m.path;
        const close = el("button", "flip-link", "Flip back");
        close.type = "button";
        const back = el("div", "flip-face flip-back");
        back.append(el("p", "", m.blurb || ""), go, close);

        const inner = el("div", "flip-inner");
        inner.append(front, back);
        const card = el("div", "flip-card");
        card.append(inner);

        function setFlipped(flipped, moveFocus) {
            card.classList.toggle("flipped", flipped);
            front.inert = flipped;
            back.inert = !flipped;
            if (moveFocus) (flipped ? go : front).focus();
        }
        setFlipped(false, false);
        front.addEventListener("click", () => setFlipped(true, true));
        close.addEventListener("click", () => setFlipped(false, true));

        grid.append(card);
    });
})();

(function gallery() {
    const box = document.getElementById("gallery-grid");
    if (!box) return;
    if (!ALBUMS.length) { box.append(el("p", "empty", "No photos yet.")); return; }

    const dialog = document.getElementById("lightbox");
    const lbImg = dialog.querySelector("img");
    const lbCaption = dialog.querySelector("figcaption");
    const prev = dialog.querySelector(".lb-prev");
    const next = dialog.querySelector(".lb-next");
    let album = null, index = 0;

    function show() {
        const p = album.photos[index];
        lbImg.src = root + p.src;
        lbImg.alt = p.caption || album.title;
        lbCaption.textContent = `${p.caption || album.title} (${index + 1} of ${album.photos.length})`;
        prev.hidden = next.hidden = album.photos.length < 2;
    }

    function step(delta) {
        index = (index + delta + album.photos.length) % album.photos.length;
        show();
    }

    ALBUMS.forEach(a => {
        const grid = el("div", "gallery-grid");
        a.photos.forEach((p, i) => {
            const img = el("img");
            img.src = root + p.src;
            img.alt = p.caption || a.title;
            img.loading = "lazy";
            const thumb = el("button", "thumb");
            thumb.type = "button";
            thumb.append(img);
            thumb.addEventListener("click", () => { album = a; index = i; show(); dialog.showModal(); });
            grid.append(thumb);
        });
        const section = el("section", "album");
        section.append(el("h2", "", a.title), grid);
        box.append(section);
    });

    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    dialog.querySelector(".lb-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", e => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
    });
})();

(function music() {
    const list = document.getElementById("track-list");
    if (!list) return;
    if (!TRACKS.length) { list.append(el("li", "empty", "No songs yet.")); return; }

    TRACKS.forEach(t => {
        const li = el("li");
        li.append(el("strong", "", `${t.title} by ${t.artist}`), el("p", "", t.note || ""));
        if (t.audio) {
            const audio = el("audio");
            audio.controls = true;
            audio.preload = "metadata";
            audio.src = root + t.audio;
            li.append(audio);
        }
        list.append(li);
    });
})();

(function contactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const status = document.getElementById("form-status");
    const button = form.querySelector("button[type=submit]");
    const box = document.getElementById("msg");
    const count = document.getElementById("msg-count");
    const toggle = document.getElementById("emoji-toggle");
    const panel = document.getElementById("emoji-panel");
    const tabs = document.getElementById("emoji-tabs");
    const grid = document.getElementById("emoji-grid");
    const moods = [...form.querySelectorAll("input[name=mood]")];

    const EMOJI = [
        { name: "Love", icon: "❤️", items: ["❤️", "🥰", "😍", "😘", "💕", "💖", "💗", "💞", "💌", "😚", "🫶", "🤍", "🩵", "🧡", "🥹", "😳"] },
        { name: "Faces", icon: "😊", items: ["😊", "😂", "🤣", "😭", "😅", "😴", "🙃", "😜", "🤪", "😎", "🥺", "😤", "🤔", "😖", "😢", "🥳"] },
        { name: "Cute", icon: "🍄", items: ["🍄", "🐶", "🐱", "🐻", "🐰", "🦊", "🐼", "🐸", "🐧", "🦆", "🌸", "🌙", "⭐", "🔥", "🌈", "☁️", "🐑"] }
    ];

    function updateCount() {
        count.textContent = `${box.value.length} / ${box.maxLength}`;
    }
    box.addEventListener("input", updateCount);
    updateCount();

    function insert(text) {
        const start = box.selectionStart, end = box.selectionEnd;
        if (box.value.length - (end - start) + text.length > box.maxLength) return;
        box.setRangeText(text, start, end, "end");
        box.dispatchEvent(new Event("input"));
        box.focus();
    }

    function showCategory(index) {
        [...tabs.children].forEach((tab, i) => tab.setAttribute("aria-pressed", String(i === index)));
        grid.replaceChildren(...EMOJI[index].items.map(ch => {
            const b = el("button", "emoji-btn", ch);
            b.type = "button";
            b.addEventListener("click", () => insert(ch));
            return b;
        }));
    }

    EMOJI.forEach((cat, i) => {
        const tab = el("button", "emoji-tab", cat.icon);
        tab.type = "button";
        tab.setAttribute("aria-label", cat.name);
        tab.addEventListener("click", () => showCategory(i));
        tabs.append(tab);
    });
    showCategory(0);

    function setPanel(open, returnFocus) {
        panel.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
        if (!open && returnFocus) toggle.focus();
    }
    toggle.addEventListener("click", () => setPanel(panel.hidden));
    document.addEventListener("click", e => {
        if (!panel.hidden && !panel.contains(e.target) && !toggle.contains(e.target)) setPanel(false);
    });
    form.addEventListener("keydown", e => {
        if (e.key === "Escape" && !panel.hidden) setPanel(false, true);
    });

    moods.forEach(radio => {
        radio.addEventListener("click", () => {
            if (radio.dataset.on === "1") {
                radio.checked = false;
                radio.dataset.on = "";
            } else {
                moods.forEach(r => { r.dataset.on = ""; });
                radio.dataset.on = "1";
            }
        });
    });
    form.addEventListener("reset", () => {
        moods.forEach(r => { r.dataset.on = ""; });
        setTimeout(updateCount, 0);
    });

    form.addEventListener("submit", async e => {
        e.preventDefault();
        if (!box.value.trim()) {
            status.textContent = "Write something first.";
            box.focus();
            return;
        }
        status.textContent = "";
        button.disabled = true;
        button.textContent = "Sending...";

        try {
            const res = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" }
            });
            if (res.ok) {
                form.reset();
                setPanel(false);
                status.textContent = "Sent!";
            } else {
                status.textContent = "Something went wrong. Please try again.";
            }
        } catch (err) {
            status.textContent = "Couldn't send. Check your connection and try again.";
        }

        button.disabled = false;
        button.textContent = "Send";
    });
})();

(function players() {
    const audios = document.querySelectorAll("audio[controls]");
    if (!audios.length) return;

    const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    const PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
    const fmt = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";

    audios.forEach(audio => {
        audio.removeAttribute("controls");
        audio.preload = "metadata";

        const btn = el("button", "player-btn");
        btn.type = "button";
        const cur = el("span", "player-time", "0:00");
        const dur = el("span", "player-time", "0:00");
        const seek = el("input", "player-seek");
        seek.type = "range";
        seek.min = 0; seek.max = 0; seek.step = "any"; seek.value = 0;
        seek.setAttribute("aria-label", "Seek");

        const wrap = el("div", "player");
        wrap.append(btn, cur, seek, dur);
        audio.after(wrap);

        function setButton(playing) {
            btn.innerHTML = playing ? PAUSE : PLAY;
            btn.setAttribute("aria-label", playing ? "Pause" : "Play");
        }

        function paint() {
            const d = audio.duration, t = audio.currentTime;
            seek.value = t;
            seek.style.setProperty("--pct", (isFinite(d) && d > 0 ? (t / d) * 100 : 0) + "%");
            cur.textContent = fmt(t);
            seek.setAttribute("aria-valuetext", fmt(t) + " of " + fmt(d));
        }

        function setDuration() {
            if (!isFinite(audio.duration)) return;
            seek.max = audio.duration;
            dur.textContent = fmt(audio.duration);
            paint();
        }

        btn.addEventListener("click", () => { audio.paused ? audio.play() : audio.pause(); });
        audio.addEventListener("play", () => {
            document.querySelectorAll("audio").forEach(a => { if (a !== audio) a.pause(); });
            setButton(true);
        });
        audio.addEventListener("pause", () => setButton(false));
        audio.addEventListener("ended", () => setButton(false));
        audio.addEventListener("timeupdate", paint);
        audio.addEventListener("loadedmetadata", setDuration);
        audio.addEventListener("durationchange", setDuration);
        seek.addEventListener("input", () => {
            audio.currentTime = parseFloat(seek.value);
            paint();
        });

        setButton(false);
        if (audio.readyState >= 1) setDuration();
        paint();
    });
})();