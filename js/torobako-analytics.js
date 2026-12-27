// トロバコ用 GA4 計測
(() => {
    const measurementId = "G-ZR0XRSHJE0";

    // ファイルを直接開いた場合と通常のローカルプレビューは集計しない。
    if (location.protocol !== "https:" ||
        ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) return;
    if (/^G-X+$/.test(measurementId) || !/^G-[A-Z0-9]+$/.test(measurementId)) return;
    if (window.torobakoAnalyticsStarted) return;
    window.torobakoAnalyticsStarted = true;

    // GitHub Pages のサブディレクトリを維持し、トップの / と /index.html を統合。
    const path = location.pathname.replace(/\/index\.html$/, "/");
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
        window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    // config による自動送信を利用し、page_view を手動で重ねて送らない。
    window.gtag("config", measurementId, {
        page_location: location.origin + path,
        page_title: document.title || path,
        allow_google_signals: false,
        allow_ad_personalization_signals: false
    });

    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.appendChild(tag);
})();
