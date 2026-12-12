// RYZEN SMP site settings — edit these values before publishing.
const SERVER_IP = "play.ryzensmpx.fun"; // Replace with your Minecraft server IP/domain.
const DISCORD_INVITE = "https://discord.gg/REPLACE_ME"; // Replace with your permanent Discord invite.

document.getElementById("year").textContent = new Date().getFullYear();

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

document.getElementById("copyIp").addEventListener("click", async () => {
  if (SERVER_IP.includes("example.com")) {
    showToast("Set your real server IP in script.js first.");
    return;
  }
  try {
    await navigator.clipboard.writeText(SERVER_IP);
    showToast("Server IP copied: " + SERVER_IP);
  } catch {
    showToast("Your server IP is: " + SERVER_IP);
  }
});

// Update the server status using the public mcsrvstat.us status endpoint.
// Works for Java servers. For Bedrock, set bedrock=true in the URL below.
async function loadServerStatus() {
  const statusText = document.getElementById("statusText");
  const playerCount = document.getElementById("playerCount");
  const version = document.getElementById("serverVersion");
  if (SERVER_IP.includes("example.com")) {
    statusText.textContent = "Add your server address in script.js";
    return;
  }
  statusText.textContent = "Checking server…";
  try {
    const response = await fetch("https://api.mcsrvstat.us/3/" + encodeURIComponent(SERVER_IP));
    if (!response.ok) throw new Error("Status service unavailable");
    const data = await response.json();
    if (data.online) {
      statusText.textContent = "Online";
      playerCount.textContent = `${data.players?.online ?? 0} / ${data.players?.max ?? "?"}`;
      version.textContent = data.version || "Online";
    } else {
      statusText.textContent = "Currently offline";
      playerCount.textContent = "0 / —";
      version.textContent = "—";
    }
  } catch {
    statusText.textContent = "Status unavailable";
    playerCount.textContent = "— / —";
    version.textContent = "—";
  }
}
loadServerStatus();
setInterval(loadServerStatus, 60000);

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
