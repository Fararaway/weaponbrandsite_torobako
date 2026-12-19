document.querySelectorAll(".brand-carousel").forEach(carousel => {

    const track = carousel.querySelector(".carousel-track");
    const prev = carousel.querySelector(".carousel-prev");
    const next = carousel.querySelector(".carousel-next");
    const credit = carousel.querySelector(".carousel-credit");

    const originals = Array.from(track.children);
    const total = originals.length;

    if (total === 0) return;

    // アニメーションの時間（ミリ秒）
    const duration = 600;

    carousel.style.setProperty(
        "--carousel-duration", `${duration}ms`
    );

    // ループ用に画像を前後へ複製
    if (total > 1) {

        track.prepend(
            ...originals.map(slide => slide.cloneNode(true))
        );

        track.append(
            ...originals.map(slide => slide.cloneNode(true))
        );

    }

    const slides = Array.from(track.children);

    let current = total > 1 ? total : 0;
    let moving = false;

    // 画像の位置・サイズ・クレジットを更新
    function updateCarousel() {

        track.style.setProperty("--slide-index", current);

        slides.forEach((slide, index) => {

            slide.classList.toggle(
                "is-active", index === current
            );

            slide.setAttribute(
                "aria-hidden", index !== current
            );

        });

        credit.textContent =
            slides[current].dataset.credit || "";

    }

    // 最初の画像を表示
    track.classList.add("no-transition");

    updateCarousel();

    void track.offsetWidth;

    track.classList.remove("no-transition");

    // 左右への移動
    function moveCarousel(direction) {

        if (moving || total <= 1) return;

        moving = true;
        current += direction;

        updateCarousel();

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        setTimeout(() => {

            // 画像の終端に達した場合のループ処理
            if (current < total || current >= total * 2) {

                track.classList.add("no-transition");

                current = total + (current % total);

                updateCarousel();

                void track.offsetWidth;

                track.classList.remove("no-transition");

            }

            moving = false;

        }, reducedMotion ? 0 : duration + 30);

    }

    prev.addEventListener("click", () => {
        moveCarousel(-1);
    });

    next.addEventListener("click", () => {
        moveCarousel(1);
    });

    // 左右の画像をクリックして移動

slides.forEach((slide, index) => {

    slide.addEventListener("click", () => {

        if (index === current - 1) {
            moveCarousel(-1);
        }

        if (index === current + 1) {
            moveCarousel(1);
        }

    });

});

    // 画像が1枚だけの場合は矢印を非表示
    if (total === 1) {

        prev.hidden = true;
        next.hidden = true;

    }

});