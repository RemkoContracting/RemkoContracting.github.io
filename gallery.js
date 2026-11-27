// Simple full-screen photo viewer for work.html.
// Without JavaScript, each thumbnail still links straight to its full-size photo.
(function () {
    const links = Array.from(document.querySelectorAll("#gallery a"));
    const box = document.getElementById("lightbox");
    if (!links.length || !box || typeof box.showModal !== "function") return;

    const img = box.querySelector(".lb-img");
    const text = box.querySelector(".lb-text");
    const count = box.querySelector(".lb-count");
    let index = 0;

    function preload(i) {
        const link = links[(i + links.length) % links.length];
        const p = new Image();
        p.src = link.getAttribute("href");
    }

    function show(i) {
        index = (i + links.length) % links.length;
        const link = links[index];
        const thumb = link.querySelector("img");
        img.src = link.getAttribute("href");
        img.alt = thumb ? thumb.alt : "";
        text.textContent = link.dataset.caption || "";
        count.textContent = (index + 1) + " / " + links.length;
        preload(index + 1);
        preload(index - 1);
    }

    function open(i) {
        show(i);
        box.showModal();
        document.body.classList.add("lb-open");
    }

    function close() {
        box.close();
    }

    box.addEventListener("close", function () {
        document.body.classList.remove("lb-open");
        links[index].focus();
    });

    links.forEach(function (link, i) {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            open(i);
        });
    });

    box.querySelector(".lb-close").addEventListener("click", close);
    box.querySelector(".lb-prev").addEventListener("click", function () { show(index - 1); });
    box.querySelector(".lb-next").addEventListener("click", function () { show(index + 1); });

    // Click on the dark backdrop (not the photo or buttons) closes the viewer
    box.addEventListener("click", function (e) {
        if (e.target === box || e.target.classList.contains("lb-figure")) close();
    });

    box.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") { show(index - 1); e.preventDefault(); }
        if (e.key === "ArrowRight") { show(index + 1); e.preventDefault(); }
    });

    // Swipe left / right on touch screens
    let startX = null, startY = null;
    box.addEventListener("touchstart", function (e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });
    box.addEventListener("touchend", function (e) {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
            show(dx < 0 ? index + 1 : index - 1);
        }
        startX = startY = null;
    });
})();
