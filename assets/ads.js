// ===== GOOGLE ADSENSE SETTINGS =====
// 1. Put your publisher ID between the quotes, like this: "ca-pub-1234567890123456"
const ADSENSE_ID = "";
// 2. Create three "Display" ad units in AdSense and put their slot numbers here
const AD_SLOTS = { 1: "", 2: "", 3: "" };
// Nothing below needs to be changed. Without an ID no adverts and no empty boxes are shown.

if (/^ca-pub-\d{16}$/.test(ADSENSE_ID)) {
  const s = document.createElement("script");
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + ADSENSE_ID;
  document.head.append(s);
  for (const box of document.querySelectorAll(".ad")) {
    const slot = AD_SLOTS[box.dataset.slot];
    if (!/^\d+$/.test(slot)) continue;
    box.hidden = false;
    box.innerHTML = '<small>Advertisement</small><ins class="adsbygoogle" style="display:block" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    box.lastChild.dataset.adClient = ADSENSE_ID;
    box.lastChild.dataset.adSlot = slot;
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }
}
