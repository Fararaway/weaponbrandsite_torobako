document.querySelectorAll(".brand-carousel").forEach(carousel => {

    // 二重読み込み防止

    if (carousel.dataset.initialized === "true") return;

    carousel.dataset.initialized = "true";

    const track = carousel.querySelector(".carousel-track");
    const prev = carousel.querySelector(".carousel-prev");
    const next = carousel.querySelector(".carousel-next");
    const credit = carousel.querySelector(".carousel-credit");

    const originals = Array.from(track.children);
    const total = originals.length;

    if (total === 0) return;

    // アニメーション時間（ミリ秒）

    const duration = 600;

    carousel.style.setProperty(
        "--carousel-duration", `${duration}ms`
    );

    // ループ用の画像を前後に複製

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
    let queuedDirection = 0;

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

    // 初期表示

    track.classList.add("no-transition");

    updateCarousel();

    void track.offsetWidth;

    track.classList.remove("no-transition");

    // 左右への移動

    function moveCarousel(direction) {

        if (total <= 1) return;

        if (moving) {

            queuedDirection = direction;
            return;

        }

        moving = true;

        let finished = false;
        let timer;

        // アニメーション終了後の処理

        function finishMove() {

            if (finished) return;

            finished = true;

            clearTimeout(timer);

            track.removeEventListener(
                "transitionend", onTransitionEnd
            );

            // 一周した場合の位置補正

            if (current < total || current >= total * 2) {

                track.classList.add("no-transition");

                current =
                    total + ((current % total) + total) % total;

                updateCarousel();

                void track.offsetWidth;

                void getComputedStyle(track).transform;

            }

            // 位置補正が反映された後に操作を再開

            requestAnimationFrame(() => {

                requestAnimationFrame(() => {

                    track.classList.remove("no-transition");

                    moving = false;

                    if (queuedDirection !== 0) {

                        const direction = queuedDirection;

                        queuedDirection = 0;

                        moveCarousel(direction);

                    }

                });

            });

        }

        // アニメーションの終了を検知

        function onTransitionEnd(event) {

            if (
                event.target === track &&
                event.propertyName === "transform"
            ) {

                finishMove();

            }

        }

        track.addEventListener(
            "transitionend", onTransitionEnd
        );

        current += direction;

        updateCarousel();

        // 端末のアニメーション設定に対応

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) {

            finishMove();

        } else {

            timer = setTimeout(
                finishMove, duration + 150
            );

        }

    }

    // 左右の矢印

    prev.addEventListener("click", () => {

        moveCarousel(-1);

    });

    next.addEventListener("click", () => {

        moveCarousel(1);

    });

    // 左右の画像を直接クリック

    slides.forEach((slide, index) => {

        slide.addEventListener("click", () => {

            if (index === current - 1) {

                moveCarousel(-1);

            } else if (index === current + 1) {

                moveCarousel(1);

            }

        });

    });

    // 画像が1枚の場合は矢印を非表示

    if (total === 1) {

        prev.hidden = true;
        next.hidden = true;

    }

});