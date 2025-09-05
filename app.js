// Register Service Worker
if ("serviceWorker" in navigator) {
// Optional: enable navigation preload for faster responses
// (SW must call self.registration.navigationPreload.enable() in install event)
window.addEventListener("load", async () => {
try {
const reg = await navigator.serviceWorker.register("./sw.js", { scope: "./" });
console.log("SW registered", reg);
} catch (err) {
console.error("SW registration failed", err);
}
});
}


// Install prompt (Add to Home Screen)
let deferredPrompt;
const installBtn = document.getElementById("installBtn");


window.addEventListener("beforeinstallprompt", (e) => {
e.preventDefault();
deferredPrompt = e;
installBtn.hidden = false;
});


installBtn?.addEventListener("click", async () => {
installBtn.hidden = true;
if (!deferredPrompt) return;
deferredPrompt.prompt();
const { outcome } = await deferredPrompt.userChoice;
console.log("Install prompt outcome:", outcome);
deferredPrompt = null;
});


// Optional: detect app mode
window.matchMedia("(display-mode: standalone)").addEventListener("change", (e) => {
console.log("display-mode:", e.matches ? "standalone" : "browser");
});