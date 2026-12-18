const root = document.body.dataset.root || "";

/* ---------- Header + footer ---------- */
(function buildChrome() {
    // Strip ".html", "index.html" and trailing slashes so /gallery and gallery.html both match
    const clean = s => s.replace(/index\.html$/, "").replace(/\.html$/, "").replace(/\/+$/, "");
    const current = clean(location.pathname);

    const header = document.getElementById("site-header");
    const brand = document.createElement("a");
    brand.className = "brand"; brand.href = root + "index.html"; brand.textContent = "Mush & Goop";
    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", "Main");
    PAGES.forEach(p => {
        const a = document.createElement("a");
        a.href = root + p.path; a.textContent = p.name;
        const target = clean("/" + p.path);
        const inSection = p.section && current.includes("/" + clean(p.section) + "/");
        if (current.endsWith(target) || inSection) a.setAttribute("aria-current", "page");
        nav.append(a);
    });
    header.append(brand, nav);
    document.getElementById("site-footer").textContent = "Created by Kimble Industries - legal cloud software coming soon";
})();

/* ---------- Home: reasons generator (no repeats until all are used) ---------- */
(function reasons() {
    const btn = document.getElementById("reason-btn");
    if (!btn) return;
    const out = document.getElementById("reason-text");
    let bag = [];
    btn.addEventListener("click", () => {
        if (bag.length === 0) bag = [...REASONS].sort(() => Math.random() - 0.5);
        out.textContent = bag.pop();
    });
})();

/* ---------- Home: countdown ---------- */
(function countdown() {
    const el = document.querySelector("[data-countdown]");
    if (!el) return;
    const target = new Date(el.dataset.countdown);
    function tick() {
        const ms = target - new Date();
        if (ms <= 0) { el.textContent = "It's here!"; return; }
        const s = Math.floor(ms / 1000);
        const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600),
            m = Math.floor(s % 3600 / 60), sec = s % 60;
        el.textContent = `${d} days, ${h} hours, ${m} minutes, ${sec} seconds`;
    }
    tick(); setInterval(tick, 1000);
})();

/* ---------- Home: time since ---------- */
(function since() {
    const grid = document.getElementById("since-grid");
    if (!grid) return;
    const items = SINCE.map(s => {
        const wrap = document.createElement("div"); wrap.className = "since-item";
        const h = document.createElement("h3"); h.textContent = s.label;
        const p = document.createElement("p");
        wrap.append(h, p); grid.append(wrap);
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
    tick(); setInterval(tick, 60000);
})();

/* ---------- Gallery ---------- */
(function gallery() {
    const box = document.getElementById("gallery-grid");
    if (!box) return;
    if (!ALBUMS.length) { box.innerHTML = '<p class="empty">No photos yet.</p>'; return; }

    const dialog = document.getElementById("lightbox");
    const lbImg = dialog.querySelector("img");
    const lbCap = dialog.querySelector("figcaption");
    const prev = dialog.querySelector(".lb-prev");
    const next = dialog.querySelector(".lb-next");
    let album = null, index = 0;

    function show() {
        const p = album.photos[index];
        lbImg.src = root + p.src;
        lbImg.alt = p.caption || album.title;
        lbCap.textContent = `${p.caption || album.title} (${index + 1} of ${album.photos.length})`;
        const single = album.photos.length < 2;
        prev.hidden = next.hidden = single;
    }
    function step(d) {
        index = (index + d + album.photos.length) % album.photos.length;
        show();
    }

    ALBUMS.forEach(a => {
        const sec = document.createElement("section");
        sec.className = "album";
        const h = document.createElement("h2");
        h.textContent = a.title;
        const grid = document.createElement("div");
        grid.className = "gallery-grid";
        a.photos.forEach((p, i) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "thumb";
            const img = document.createElement("img");
            img.src = root + p.src;
            img.alt = p.caption || a.title;
            img.loading = "lazy";
            btn.append(img);
            btn.addEventListener("click", () => { album = a; index = i; show(); dialog.showModal(); });
            grid.append(btn);
        });
        sec.append(h, grid);
        box.append(sec);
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

/* ---------- Music ---------- */
(function music() {
    const list = document.getElementById("track-list");
    if (!list) return;
    if (!TRACKS.length) { list.innerHTML = '<li class="empty">No songs yet.</li>'; return; }

    TRACKS.forEach(t => {
        const li = document.createElement("li");
        const b = document.createElement("strong");
        b.textContent = `${t.title} by ${t.artist}`;
        const n = document.createElement("p");
        n.textContent = t.note || "";
        li.append(b, n);

        if (t.soundcloud) {
            const params = new URLSearchParams({
                url: t.soundcloud,
                color: "#f08a3c",        // play button / waveform colour
                auto_play: "false",
                hide_related: "true",
                show_comments: "false",
                show_user: "true",
                show_reposts: "false",
                show_teaser: "false",
                visual: "false"          // "false" = compact player, "true" = big artwork
            });
            const frame = document.createElement("iframe");
            frame.src = "https://w.soundcloud.com/player/?" + params;
            frame.title = `${t.title} by ${t.artist}`;
            frame.height = "166";
            frame.loading = "lazy";
            li.append(frame);
        } else if (t.audio) {
            const audio = document.createElement("audio");
            audio.controls = true;
            audio.preload = "none";
            audio.src = root + t.audio;
            li.append(audio);
        }
        list.append(li);
    });
})();

/* ---------- Contact form: send without leaving the page ---------- */
(function contactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const status = document.getElementById("form-status");
    const button = form.querySelector("button[type=submit]");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();                    // stops the redirect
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

/* ---------- For when you're...: flip cards ---------- */
(function moodCards() {
    const grid = document.getElementById("mood-grid");
    if (!grid) return;

    MOODS.forEach(m => {
        const card = document.createElement("div");
        card.className = "flip-card";
        const inner = document.createElement("div");
        inner.className = "flip-inner";

        // Front: the feeling
        const front = document.createElement("button");
        front.type = "button";
        front.className = "flip-face flip-front";
        const h = document.createElement("h2");
        h.textContent = m.name;
        const hint = document.createElement("span");
        hint.textContent = "Tap to flip";
        front.append(h, hint);

        // Back: a short line + link to the page
        const back = document.createElement("div");
        back.className = "flip-face flip-back";
        const p = document.createElement("p");
        p.textContent = m.blurb || "";
        const go = document.createElement("a");
        go.className = "btn";
        go.href = root + m.path;
        go.textContent = "Open";
        const close = document.createElement("button");
        close.type = "button";
        close.className = "flip-link";
        close.textContent = "Flip back";
        back.append(p, go, close);

        function setFlipped(flipped, moveFocus) {
            card.classList.toggle("flipped", flipped);
            front.inert = flipped;      // hidden side can't be tabbed to
            back.inert = !flipped;
            if (moveFocus) (flipped ? go : front).focus();
        }
        setFlipped(false, false);
        front.addEventListener("click", () => setFlipped(true, true));
        close.addEventListener("click", () => setFlipped(false, true));

        inner.append(front, back);
        card.append(inner);
        grid.append(card);
    });
})();

(function memory() {
    const img = document.getElementById("memory-img");
    if (!img) return;
    const cap = document.getElementById("memory-caption");
    const albumEl = document.getElementById("memory-album");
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
        cap.textContent = p.caption;
        albumEl.textContent = "From: " + p.album;
    }
    btn.addEventListener("click", () => {
        let next;
        do { next = Math.floor(Math.random() * pool.length); } while (pool.length > 1 && next === current);
        current = next;
        show();
    });
    show();
})();