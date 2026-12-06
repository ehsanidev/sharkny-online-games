# Sega Zone Arcade + Archery Game

A browser-based arcade hub with a standalone Persian-language archery game.

## Project structure

```text
.
├── index.html                 # Arcade hub
├── script.js                  # Arcade game catalog and interactions
├── styles.css                 # Arcade hub styles
├── archery-game/
│   ├── index.html              # Archery game entry point
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── main.js
│       ├── game.js
│       ├── player.js
│       ├── bow.js
│       ├── target.js
│       └── ui.js
├── package.json
├── .editorconfig
└── .nvmrc
```

## Features

- Arcade hub with game selection and mini-games.
- Archery game supports single-player and two-player local play.
- Choose a boy or girl character for each player.
- Select from five bows: longbow, recurve, compound, crossbow, and shortbow.
- Choose between two targets: a scarecrow and a round target.
- Aim, charge, and shoot with mouse or touch controls; arrows are affected by wind.

## Run the project

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open the URL printed by `serve` in your browser. The arcade hub is served at `/`; the archery game can be opened at `/archery-game/`.

You can also serve the project with any static web server, or open `archery-game/index.html` directly in a browser.

## How to play

1. Open the arcade hub and browse the available games, or navigate to `/archery-game/` to play archery.
2. In archery setup, choose single-player or two-player mode, select characters, choose a bow, and pick a target.
3. Optionally enable the round timer, then start the game.
4. Press and hold on the playfield, move to aim, and release to shoot. Holding longer charges the shot. Use the wind indicator to account for wind.
5. In two-player mode, players take turns. Score by hitting the target; the game ends when all arrows are used or the enabled round timer expires.

## Technology stack

- HTML5 and Canvas
- CSS3
- Vanilla JavaScript

## Roadmap

- [ ] Turn and round timers
- [ ] Backend and database
- [ ] Online leaderboard
- [ ] User accounts
- [ ] Real-time multiplayer

## License

MIT. See the [MIT License](https://opensource.org/license/mit/) for the license terms.
