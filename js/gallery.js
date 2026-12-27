// ギャラリーの拡大表示

const galleryCards = document.querySelectorAll(
    ".gallery-card, .article-photo-grid figure"
);

if (galleryCards.length > 0) {

    // 拡大表示用のウィンドウを作成

    const dialog = document.createElement("dialog");

    dialog.className = "gallery-dialog";
    dialog.setAttribute("aria-label", "画像の拡大表示");

    dialog.innerHTML = `
        <button type="button" class="gallery-close"
                aria-label="閉じる">×</button>

        <img class="gallery-dialog-image" alt="">

        <div class="gallery-dialog-caption"></div>
    `;

    document.body.appendChild(dialog);

    const largeImage = dialog.querySelector(".gallery-dialog-image");
    const largeCaption = dialog.querySelector(".gallery-dialog-caption");
    const closeButton = dialog.querySelector(".gallery-close");

    // カードをクリックすると拡大

    galleryCards.forEach(card => {

        card.addEventListener("click", () => {

            const image = card.querySelector("img");
            const caption = card.querySelector(
                        ".gallery-caption, figcaption"
                    );

            largeImage.src = image.dataset.full || image.src;
            largeImage.alt = image.alt;

            largeCaption.textContent = caption
                ? caption.textContent.trim()
                : "";

            dialog.showModal();

        });

    });

    // 閉じるボタン

    closeButton.addEventListener("click", () => {

        dialog.close();

    });

    // 画像の外側をクリックして閉じる

    dialog.addEventListener("click", event => {

        if (event.target === dialog) {

            dialog.close();

        }

    });

}

/* ========================================
   本文画像のクリック拡大
======================================== */

function setupArticleZoom() {

    const images = document.querySelectorAll(`
        .brand-article figure img,
        .article-photo-grid img,
        .article-photo-single img,
        .article-photo-double img,
        .article-photo-pair img,
        .article-photo-five img
    `);

    const dialog = document.createElement("dialog");
    dialog.className = "gallery-dialog";
    dialog.setAttribute("aria-label", "画像の拡大表示");

    dialog.innerHTML = `
        <button type="button"
                class="gallery-close"
                aria-label="閉じる">×</button>
        <img class="gallery-dialog-image" alt="">
        <div class="gallery-dialog-caption"></div>
    `;

    document.body.appendChild(dialog);

    const popupImage = dialog.querySelector(".gallery-dialog-image");
    const popupCaption = dialog.querySelector(".gallery-dialog-caption");
    const closeButton = dialog.querySelector(".gallery-close");

    images.forEach(img => {

        // 拡大対象から除外
        if (img.closest(`
            .brand-weapon-list,
            .brand-weapon-panel,
            .weapon-inline,
            .brand-carousel,
            .brand-gallery,
            .gallery-card,
            .no-zoom,
            a,
            button,
            figcaption
        `)) return;

        img.classList.add("article-zoom");
        img.tabIndex = 0;
        img.setAttribute("role", "button");
        img.setAttribute("aria-haspopup", "dialog");

        function openImage() {

            const caption = img.closest("figure")
                ?.querySelector("figcaption");

            popupImage.src = img.currentSrc || img.src;
            popupImage.alt = img.alt;

            popupCaption.textContent =
                caption?.textContent.trim() || "";

            popupCaption.hidden = !popupCaption.textContent;

            dialog.showModal();
        }

        img.addEventListener("click", openImage);

        img.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openImage();
            }
        });
    });

    // 閉じるボタン
    closeButton.addEventListener("click", () => {
        dialog.close();
    });

    // 背景クリックで閉じる
    dialog.addEventListener("click", event => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupArticleZoom);
} else {
    setupArticleZoom();
}