# frostline

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/kef070117-prog/frostline/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/kef070117-prog/frostline/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

**Frostline** is a short-format curling game on a mountain rink. Play red against gold over three ends. Each side has four stones per end. Tied matches go to extra ends.

![Sweeping a red stone toward the house](screenshots/1-sweep.jpg)

## Play offline

Open **game/index.html** directly in a desktop browser. No server, installation or network connection is needed. Sounds start after the first input.

- Click the ice to mark the desired stopping point on clear ice. Left and right adjust your line. Up and down adjust weight. Hold Shift for bigger steps.
- Press C to reverse the handle. Changing rotation changes the path. Aim again to keep the same destination.
- Try Guard to block the center, Draw to come to rest in the house, or select an opponent's stone and press Hit for a takeout.
- Throw with Space. Release and hold Space again to sweep, or hold the sweep button. Sweeping reduces drag and curl. Save energy for small corrections near the house.
- H opens the rules. P pauses. M toggles sound.

The closest side scores once for each stone touching the house closer than the other side's best. The side that did not score has the hammer (last throw) next end. A blank preserves the hammer. The CPU starts with it.

## Simulation

This is a compact 9 m approach with a 1.83 m house, a 4 m hog line and no free guard restriction. The 120 Hz simulation uses rolling-speed loss, spin-dependent curvature, circular contacts and near-elastic impulses. Weight is nominal travel in metres. The camera follows the delivery into the fixed scoring view. The CPU simulates candidate shots against the live layout before applying a small release error. Canvas draws the rink and Web Audio synthesizes the ice and impact sounds locally.

## Competition build

Use Node 22.18 or newer. From the repository root in PowerShell run

~~~powershell
$env:MAKEFUN_OUTPUT_DIR = "out"
node main.ts
~~~

The kit copies the game and three original Chrome captures and builds out/dossier.json. The build is optional for local play.
