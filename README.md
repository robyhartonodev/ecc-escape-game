# Right in His Eyes

An escape game for the ECCYF fellowship at the ECC Convocation 2026
(theme: *Steps on our journey of faith – Step Two: Challenges and Obstacles*).

Teams climb four steps, one per king (Asa, Jehoshaphat, Hezekiah, Josiah).
Each step has one puzzle and one trap choice. Every step gives a piece of an eye.
The last door opens with the years each king reigned and shows 1 Kings 15:11.
The game is in English and Chinese. One phone per team, plus a Bible (paper or app):
every king's puzzle needs it.

## Running the session (50 minutes)

| Time  | What happens |
|-------|--------------|
| 0–5   | Opening prayer |
| 5–7   | Each team opens the link on one phone, types a team name, taps **Start the climb** |
| 7–43  | Play (36 minutes on the in-game clock) |
| 43–50 | Reflection: the end screen lists each team's traps and three questions |

- A trap adds 1 minute to the team's time. Every trap is a choice the king really made.
- A wrong code or a wrong prayer adds 30 seconds. Each rubble stone that hides only dust adds 5 seconds.
- Every puzzle has three hints that open by themselves. The third one is the answer, so no team
  gets stuck for long. A team can open a hint early for 1 minute.

  | Puzzle | Hint 1 | Hint 2 | Answer |
  |--------|--------|--------|--------|
  | Asa | 3:00 | 5:00 | 6:30 |
  | Jehoshaphat | 2:30 | 4:00 | 5:30 |
  | Hezekiah | 3:00 | 5:00 | 6:30 |
  | Josiah | 3:00 | 5:00 | 6:30 |
  | Last door | 1:00 | 2:00 | 2:30 |

  Even a team that waits for every answer finishes in about 34 minutes of real time.
  The added minutes count against their score, not against the session.
- The clock keeps running if a team goes over 36 minutes.
- The facilitator's answer key is in `ANSWERS.md` (kept out of git, so it is not published).
- Progress is saved on the phone, so a reload or a locked screen loses nothing.
- **Restart game** at the bottom of the page clears the phone for the next team.

## Publishing on GitHub Pages

1. Create a new **public** repository on GitHub, for example `ecc-escape-game`.
2. Upload everything in this folder (`index.html`, `css/`, `js/`, `README.md`),
   or push it with git:
   ```
   git init
   git add .
   git commit -m "Escape game for ECC Convocation 2026"
   git branch -M main
   git remote add origin https://github.com/<your-account>/ecc-escape-game.git
   git push -u origin main
   ```
3. In the repository, open **Settings → Pages**. Under *Build and deployment*, choose
   **Deploy from a branch**, pick branch `main` and folder `/ (root)`, then save.
4. After a minute the game is live at `https://<your-account>.github.io/ecc-escape-game/`.
   Turn that link into a QR code to show on the projector.

No build step is needed; it is plain HTML, CSS and JavaScript.

## Trying it locally

Open a terminal in this folder and run:
```
python -m http.server 8000
```
Then visit http://localhost:8000.

## Editing the text

All wording (both languages), Bible references, answers and hints are in
`js/content.js` (including each puzzle's hint times, `hintAt`, in minutes). Penalties and the 36-minute clock are at the
top of `js/game.js`.

Note: the answers are in `js/content.js`, so anyone who opens the page source can
find them. For a fellowship game played on phones this is usually fine.
