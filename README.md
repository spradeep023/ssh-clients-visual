# ssh-clients-visual 🔑

An animated, beginner-friendly interactive diagram explaining how **four SSH clients** — **CMD, Git Bash, MobaXterm and PuTTY** — connect to an **AWS EC2** instance.

**#BuildWithPradeep**

## The story

Pradeep is a shop owner who needs to enter his rented shop (**EC2**) from his home computer.

| In the story | In AWS / SSH |
|---|---|
| Rented shop | EC2 instance (Amazon Linux) |
| Shop address | Public IPv4 address |
| Staff entrance | Port 22 |
| Secure key-door | SSH |
| Shop key | `.pem` private key file (`.ppk` for PuTTY) |
| Shop manager's name | `ec2-user` |
| Guard at the entrance | Security Group (SSH TCP 22, My IP only) |

## What you see

- Left sidebar with numbered step buttons (title + subtitle), auto-play every 5 seconds, Play/Pause, Reset, Previous/Next
- One large inline SVG diagram (`viewBox="0 0 1100 620"`) with moving objects (`animateMotion` + `mpath` on dashed paths)
- Caption card per step: **Step Title · In Plain Words · Technical Explanation · Commands · Watch the Picture**
- Clicking a step shows everything from previous steps; new components fade in with a glow
- Legend, light/dark toggle, keyboard arrows, accessible focus, `prefers-reduced-motion` support
- Responsive: steps and SVG scroll horizontally on mobile

### Legend — moving objects

- 🔑 Key = authentication (.pem / .ppk)
- ✉️ Envelope = SSH request travelling
- ✅ Green check = connected
- ❌ Red cross = blocked / error
- 🔒 Lock = security group filtering
- 🔍 Magnifying glass = troubleshooting

## The 8 steps

1. **EC2 and Key Pair** — EC2 running Amazon Linux, public IPv4, port 22, downloaded `.pem` key file.
2. **CMD** — Open Command Prompt, go to the key folder, run the ssh command. First time, type `yes`.
3. **Git Bash** — Same ssh command in Git Bash; `chmod 400 key.pem` if a permission error appears.
4. **MobaXterm** — Session → SSH → public IP, username `ec2-user`, tick *Use private key*, select `.pem`, connect.
5. **PuTTY** — Convert `.pem` → `.ppk` with PuTTYgen, then PuTTY host `ec2-user@PUBLIC-IP`, port 22, SSH → Auth → select `.ppk`, Open.
6. **Security Group** — SSH TCP 22 open only for *My IP*; if your IP changes, you are blocked until you update the rule.
7. **Common Errors** — Permission denied, timeout, unprotected key file, wrong username, wrong key — with fixes.
8. **Complete Workflow** — Home computer → SSH client → Internet → Security Group port 22 → EC2 terminal.

## All commands

```bash
# CMD / Git Bash (from the folder containing the key)
cd Downloads
ssh -i "key.pem" ec2-user@PUBLIC-IP
# First connection only: type yes

# Git Bash / Linux / macOS — fix key permissions if needed
chmod 400 key.pem
ssh -i "key.pem" ec2-user@PUBLIC-IP

# Inside EC2 after connecting
whoami && hostname && pwd
```

```text
MobaXterm (GUI): Session → SSH → Remote host: PUBLIC-IP
                 Username: ec2-user · Port: 22
                 Advanced SSH settings → ☑ Use private key → select key.pem → OK

PuTTYgen: Load key.pem (All Files) → Save private key → key.ppk
PuTTY:    Host Name: ec2-user@PUBLIC-IP · Port: 22
          Connection → SSH → Auth → Credentials → key.ppk → Open → Accept
```

> Replace `PUBLIC-IP` with your instance's Public IPv4 and `key.pem` with your key file name. Never share or commit your private key.

## Run locally

No build step, no dependencies. Either open `index.html` directly in a browser, or serve the folder:

```bash
cd ssh-clients-visual
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish on GitHub Pages

1. Create a GitHub repository (e.g. `ssh-clients-visual`) and push this folder's contents to the `main` branch.
2. In the repo, go to **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
3. After a minute, your site is live at `https://<your-username>.github.io/ssh-clients-visual/`.

## Project structure

```text
ssh-clients-visual/
├── index.html      # page + the one large inline SVG diagram
├── css/
│   └── style.css   # dark navy stage, themes, responsive layout
├── js/
│   └── app.js      # 8 steps content, autoplay, navigation, theme toggle
├── .nojekyll       # serve files as-is on GitHub Pages
├── LICENSE         # MIT
└── README.md
```

## Customization

- **Steps text/commands:** edit the `STEPS` array in `js/app.js`.
- **Diagram:** edit the inline SVG in `index.html` (groups use `data-step="1..8"`; visibility is cumulative).
- **Colors/fonts:** CSS variables at the top of `css/style.css` (Bricolage Grotesque with system fallbacks; works offline).
- **Auto-play speed:** `AUTOPLAY_MS` in `js/app.js` (default 5000).
- **Branding:** footer hashtag `#BuildWithPradeep` in `index.html`.

## License

MIT — see [LICENSE](LICENSE).
