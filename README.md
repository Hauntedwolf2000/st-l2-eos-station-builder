# Starship Builder – Space Technology EOS (Level 2)

Standalone web app. Open `index.html` (no server or internet needed).

- Source: sheet tab "ST - YR1", Level 2 (L2ST01 to L2ST05) EoS questions Q1 to Q18, in 5 sections (4/3/4/3/4).
- Idea: you build a rocket in its launch dock, the question fills the screen, then the rocket slides in to be built. Every question is a work order. When you submit, the work order slides away, the part flies in and is bolted onto the ship, then the next work order slides in. After the 18th part the ship launches.
- Answer controls: drag a crate into a socket, flip a switch, turn a dial, or lock a radar contact.
- Assessment mode: every answer is recorded and the part is built; nothing is marked right or wrong on screen. The final report shows the score.
- The Build button stays locked until a question is answered. The Hint button shows a tip bubble.
- Voice-over: Mohitha's recorded voice (`Assets/vo`: `intro`, `s1`-`s5`, `q1`-`q18`), made with VoiceStudio. The speaker button next to each question plays it again. The sound button mutes everything.
- No scrollbars: the work order scales to fit any screen.

Folders: `css/`, `js/`, `Assets/{images,icons,audio,vo,animations}`.
