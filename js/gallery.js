// ギャラリーの拡大表示

const galleryCards = document.querySelectorAll(".gallery-card");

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
            const caption = card.querySelector(".gallery-caption");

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