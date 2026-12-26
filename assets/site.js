// Menu
const drawer = document.getElementById("drawer");
document.getElementById("menuOpen").onclick = () => drawer.showModal();
document.getElementById("menuClose").onclick = () => drawer.close();
drawer.addEventListener("click", (e) => { if (e.target === drawer) drawer.close(); });

// Game frame
const box = document.getElementById("gameBox");
if (box) {
  const full = document.getElementById("fullBtn");
  const isFull = () => document.fullscreenElement === box || box.classList.contains("fill");
  const game = (kind = "") => {
    let f = box.querySelector("iframe");
    if (!f) {
      f = document.createElement("iframe");
      f.src = "play/index.html#" + kind;
      f.title = "3D Bowling";
      f.allow = "fullscreen; autoplay";
      f.onload = () => f.contentWindow.focus();
      document.getElementById("poster").replaceWith(f);
    }
    return f;
  };
  const label = () => { full.textContent = isFull() ? "Exit full screen" : "Full screen"; const f = box.querySelector("iframe"); if (f && f.contentWindow) f.contentWindow.focus(); };
  const fill = (on) => { box.classList.toggle("fill", on); document.documentElement.classList.toggle("locked", on); label(); };
  // Some phones (iPhone) have no full screen for page parts: there the frame fills the window instead
  window.toggleFull = () => {
    game();
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.classList.contains("fill")) fill(false);
    else if (box.requestFullscreen) box.requestFullscreen().catch(() => fill(true));
    else fill(true);
  };
  document.addEventListener("fullscreenchange", label);
  full.onclick = window.toggleFull;
  for (const b of document.querySelectorAll("[data-go]")) b.onclick = () => { game(b.dataset.go); if (matchMedia("(pointer: coarse) and (max-width: 900px), (pointer: coarse) and (max-height: 500px)").matches) window.toggleFull(); else { box.scrollIntoView({ block: "center" }); } };
}

// Load the game files quietly once the page is ready, so the game opens faster
if (box && !(navigator.connection && navigator.connection.saveData)) addEventListener("load", () => setTimeout(() => {
  for (const f of ["game.js", "bowler.js"]) { const l = document.createElement("link"); l.rel = "prefetch"; l.href = "play/" + f; document.head.append(l); }
}, 800));
