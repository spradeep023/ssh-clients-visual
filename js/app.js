"use strict";

const STEPS = [
  {
    title: "EC2 and Key Pair — the shop and its key",
    subtitle: "EC2 running, public IP, port 22, .pem key",
    plain: "Pradeep rented a shop on AWS — that is his EC2 instance running Amazon Linux. The public IPv4 is the shop's address, port 22 is the staff entrance, and the downloaded .pem file is the one shop key. Without that key, nobody can enter.",
    tech: "Launch an Amazon Linux EC2 instance, create/download a key pair (.pem), note the Public IPv4 address, and keep the security group ready for SSH (TCP 22). The private key proves your identity — AWS never stores a copy you can re-download.",
    cmd: "# In AWS Console:\nEC2 → Launch instance → Amazon Linux\nKey pair → Create new → download key.pem\nNote: Public IPv4 + Port 22 (SSH)",
    watch: "The gold key file at home, the envelope leaving home, and the EC2 shop on the right with its address and staff entrance (port 22)."
  },
  {
    title: "CMD — enter with Command Prompt",
    subtitle: "ssh -i \"key.pem\" ec2-user@PUBLIC-IP",
    plain: "Pradeep opens Command Prompt on his Windows home computer, walks to the folder where the shop key is kept, and knocks on the shop door using the key and the manager's name, ec2-user.",
    tech: "Windows Command Prompt has OpenSSH built in. -i selects the identity (private key) file. On first connection, verify the host fingerprint prompt and type yes to trust the server.",
    cmd: "cd Downloads\nssh -i \"key.pem\" ec2-user@PUBLIC-IP\n# First time only: type yes",
    watch: "The CMD card lights up below. The envelope (SSH request) travels home → internet → shop."
  },
  {
    title: "Git Bash — same key, Unix-style terminal",
    subtitle: "Same ssh command, chmod 400 if needed",
    plain: "Git Bash is another doorbell at home. Pradeep uses exactly the same key and same manager name — only the terminal window looks different.",
    tech: "Git Bash (from Git for Windows) provides a Unix-like shell with OpenSSH. If SSH complains the key file is too open, restrict its permissions with chmod 400 so only you can read it.",
    cmd: "cd ~/Downloads\nchmod 400 key.pem   # only if permission error\nssh -i \"key.pem\" ec2-user@PUBLIC-IP",
    watch: "The Git Bash card joins CMD below — same key, same address, same ec2-user."
  },
  {
    title: "MobaXterm — enter by clicking, no typing",
    subtitle: "Session → SSH → IP, ec2-user, select .pem",
    plain: "MobaXterm is like a reception desk: Pradeep fills a small form — shop address, manager name, and shows the shop key — then clicks Connect.",
    tech: "Create a saved SSH session: Remote host = Public IPv4, Specify username = ec2-user, Port 22, Advanced SSH settings → tick 'Use private key' and select the .pem file directly (no conversion needed).",
    cmd: "# No commands — GUI steps:\nSession → SSH\nRemote host: PUBLIC-IP\nUsername: ec2-user · Port: 22\n☑ Use private key → select key.pem → OK",
    watch: "The MobaXterm card appears. Notice it uses the .pem key directly, unlike PuTTY."
  },
  {
    title: "PuTTY — first reshape the key (.pem → .ppk)",
    subtitle: "PuTTYgen converts, then PuTTY connects",
    plain: "PuTTY cannot use the shop key in its original shape. Pradeep first reshapes it with PuTTYgen into a .ppk key, then unlocks the shop door with PuTTY.",
    tech: "PuTTYgen: Load key.pem (All Files) → Save private key as key.ppk. PuTTY: Host Name ec2-user@PUBLIC-IP, Port 22, Connection → SSH → Auth → Credentials → select key.ppk → Open → Accept host key.",
    cmd: "# PuTTYgen: Load key.pem → Save private key → key.ppk\n# PuTTY:\nHost Name: ec2-user@PUBLIC-IP\nPort: 22\nConnection → SSH → Auth → key.ppk → Open",
    watch: "The PuTTY card completes the row of four clients. All four reach the same shop terminal."
  },
  {
    title: "Security Group — the guard at the staff entrance",
    subtitle: "SSH TCP 22 open only for My IP",
    plain: "A guard stands at the staff entrance. He lets Pradeep in only when he comes from his own home address (My IP). Strangers are turned away before they even reach the door.",
    tech: "The EC2 security group is a virtual firewall. Allow inbound SSH TCP 22 from My IP only — never 0.0.0.0/0. If your home IP changes (new Wi-Fi, mobile hotspot), update the rule or the connection will time out.",
    cmd: "# AWS Console:\nEC2 → Security Groups → Inbound rules\nSSH · TCP · 22 · Source: My IP",
    watch: "The red dashed guard gate appears before the shop: lock checks, green check passes, red cross is blocked."
  },
  {
    title: "Common Errors — when the door won't open",
    subtitle: "Permission denied, timeout, key, username",
    plain: "If Pradeep cannot enter, it is usually one of a few simple reasons: wrong key, wrong manager name, the guard does not recognise his new home address, or the key is lying around unprotected.",
    tech: "Permission denied (publickey): wrong key pair or wrong username (Amazon Linux/Red Hat = ec2-user, Ubuntu = ubuntu). Timeout: security group, changed IP, or instance stopped. Unprotected key file: chmod 400 key.pem (Git Bash/Linux/macOS).",
    cmd: "# Quick fixes:\nchmod 400 key.pem\nssh -i \"key.pem\" ec2-user@PUBLIC-IP\n# Check: instance Running? SG port 22 = My IP?\n# Username: ec2-user (Amazon Linux)",
    watch: "The red error panel and magnifying glass — troubleshoot in order: address, guard, key, username."
  },
  {
    title: "Complete Workflow — home to shop terminal",
    subtitle: "Home → client → internet → SG 22 → EC2",
    plain: "Every visit follows the same journey: Pradeep at home picks any of the four clients, the request travels over the internet, the guard checks port 22, the key unlocks the door, and he is inside his shop terminal.",
    tech: "Home computer → SSH client (CMD / Git Bash / MobaXterm / PuTTY) → Internet → Security Group (TCP 22, My IP) → EC2 Amazon Linux terminal as ec2-user, authenticated by the .pem/.ppk private key.",
    cmd: "ssh -i \"key.pem\" ec2-user@PUBLIC-IP\n# then inside EC2:\nwhoami && hostname && pwd",
    watch: "Numbered labels 1–5 trace the full journey while the envelope and green check travel the whole path."
  }
];

const $ = (s) => document.querySelector(s);
const stepList = $("#stepList");
const playBtn = $("#playBtn");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let current = 1;
let playing = !reduced;
let timer = null;
const AUTOPLAY_MS = 5000;

STEPS.forEach((step, i) => {
  const btn = document.createElement("button");
  btn.className = "step-btn";
  btn.type = "button";
  btn.dataset.step = String(i + 1);
  btn.setAttribute("aria-label", "Step " + (i + 1) + ": " + step.title);
  btn.innerHTML = '<span class="num">' + (i + 1) + '</span><span><span class="ttl"></span><span class="subt"></span></span>';
  btn.querySelector(".ttl").textContent = step.title.split(" — ")[0];
  btn.querySelector(".subt").textContent = step.subtitle;
  btn.addEventListener("click", () => { goTo(i + 1); restartTimer(); });
  stepList.appendChild(btn);
});

function render() {
  const step = STEPS[current - 1];
  document.querySelectorAll("#diagram .comp").forEach((el) => {
    const n = Number(el.dataset.step);
    el.classList.toggle("visible", n <= current);
    el.classList.toggle("is-new", n === current);
  });
  document.querySelectorAll(".step-btn").forEach((btn) => {
    const n = Number(btn.dataset.step);
    btn.classList.toggle("active", n === current);
    btn.classList.toggle("done", n < current);
    if (n === current) btn.setAttribute("aria-current", "step");
    else btn.removeAttribute("aria-current");
  });
  $("#capKicker").textContent = "Step " + current + " of " + STEPS.length;
  $("#capTitle").textContent = step.title;
  $("#capPlain").textContent = step.plain;
  $("#capTech").textContent = step.tech;
  $("#capCmd").textContent = step.cmd;
  $("#capWatch").textContent = step.watch;
  $("#progressBar").style.width = (current / STEPS.length * 100) + "%";
  $("#prevBtn").disabled = current === 1;
  $("#nextBtn").disabled = current === STEPS.length;
  playBtn.textContent = playing ? "⏸ Pause" : "▶ Play";
  playBtn.setAttribute("aria-pressed", String(playing));
}

function goTo(n) {
  current = Math.min(STEPS.length, Math.max(1, n));
  render();
}
function next() { goTo(current >= STEPS.length ? 1 : current + 1); }
function restartTimer() {
  clearInterval(timer);
  if (playing && !reduced) timer = setInterval(next, AUTOPLAY_MS);
}

playBtn.addEventListener("click", () => { playing = !playing; render(); restartTimer(); });
$("#resetBtn").addEventListener("click", () => { goTo(1); restartTimer(); });
$("#prevBtn").addEventListener("click", () => { goTo(current - 1); restartTimer(); });
$("#nextBtn").addEventListener("click", () => { goTo(current + 1); restartTimer(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") { goTo(current + 1); restartTimer(); }
  if (e.key === "ArrowLeft") { goTo(current - 1); restartTimer(); }
});

const themeToggle = $("#themeToggle");
themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const light = html.dataset.theme !== "light";
  html.dataset.theme = light ? "light" : "dark";
  themeToggle.textContent = light ? "🌙 Dark" : "☀️ Light";
});

if (reduced) {
  const svg = document.querySelector("#diagram");
  if (svg && typeof svg.pauseAnimations === "function") svg.pauseAnimations();
}

render();
restartTimer();
