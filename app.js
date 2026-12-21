let installPrompt = null;
const installButton = document.getElementById("installButton");
const installNote = document.getElementById("installNote");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
  installNote.textContent = "Die App kann jetzt direkt auf diesem Gerät installiert werden.";
});

installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});

window.addEventListener("appinstalled", () => {
  installButton.hidden = true;
  installNote.textContent = "Die KLAK-App wurde auf diesem Gerät installiert.";
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}

// Installationshilfe: native Installationsaufforderung, wenn der Browser sie anbietet.
let deferredInstallPrompt = null;
const installButton = document.getElementById("installButton");
const installNote = document.getElementById("installNote");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (installButton) installButton.hidden = false;
});

if (installButton) {
  installButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) {
      if (installNote) {
        installNote.textContent = "Android mit Chrome: Menü ⋮ öffnen und „App installieren“ wählen. iPhone mit Safari: Teilen-Symbol öffnen und „Zum Home-Bildschirm“ wählen.";
      }
      return;
    }
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installButton.hidden = true;
  });
}

window.addEventListener("appinstalled", () => {
  if (installButton) installButton.hidden = true;
  if (installNote) installNote.textContent = "KLAK wurde auf diesem Gerät installiert. Viel Freude mit dem Klinik-Song!";
});
