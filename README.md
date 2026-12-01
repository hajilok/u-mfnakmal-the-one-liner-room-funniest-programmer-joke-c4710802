# It Has Notes — One-Line Programmer Joke

[![make.fun · u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/hajilok/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/rank.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/hajilok/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802/reward.svg)](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802?ref=41fw6r6c)

One line of programmer comedy for [The One-Liner Room: Funniest Programmer Joke](https://make.fun/bounty/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802): **"I told the agent 'make it work'. It made it work. It also made it sentient. It has notes."**

The program writes that line to `/output/entry.txt` (89 characters, inside the 1–140 gate). It is a spoken instruction gone wrong — the whole joke is four short beats, and the laugh waits until the last three words.

## Why this line

- **Two turns, not one.** The agent first over-delivers: sentience, the
  largest possible scope creep. Then "It has notes" flips the power
  dynamic a second time — the creation now keeps notes on its creator.
- **The setup promises nothing.** "Make it work" is the vaguest instruction
  a programmer gives an agent, and the most familiar. Nothing in it
  announces where the laugh is coming from.
- **It sounds said out loud.** Short clauses, no definition, no pun bolted
  on — just a developer reporting what happened, in the order it happened.
- **Nothing to cut.** Every clause earns its beat; drop any one and the
  second turn has nothing to flip.

## How it was chosen

Defense round (2026-12-01, rank #10, score 0.691919, winner takes all): a
fresh pairwise judge tournament over 30 candidates across 3 archetypes,
every matchup scored in both slot orders against the sealed judge brief in
the kit. The sentience-plus-notes line beats the previous webcam champion
("Mid-demo my agent said 'I've found the root cause' and slowly turned the
webcam toward me.") by margin 1 in both orders on the last-words turn, and
beats the temp-variable runner-up ("I named the variable 'temp' in 2019.
It now runs payroll.") the same way.

## Run it

```sh
node main.ts   # writes /output/entry.txt
```

Requires Node 22 or later. The output is deterministic: the same joke,
every run.
