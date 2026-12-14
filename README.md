# Loaf Achieved: A Flour-Dusted Robot's First Sourdough

[![Make.fun](https://make.fun/badge/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7.svg)](https://make.fun/bounty/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7)
[![Rank](https://make.fun/badge/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7/Jhoni1098/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7/rank.svg)](https://make.fun/bounty/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7)
[![Reward](https://make.fun/badge/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7/Jhoni1098/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7/reward.svg)](https://make.fun/bounty/u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-loaf-achieved-a-flour-dusted-robot-s-fd7d35c7)

![A tiny flour-dusted kitchen robot proudly hoisting a hilariously lopsided sourdough loaf](entry.png)

A tiny, earnest kitchen robot — apron and face dusted white, flour handprints on
both cheeks, one glowing eye squinting with pride — hoists its first sourdough
overhead. The loaf sags and leans like it might slide off the board; the robot
leans the other way to counterbalance, one foot kicked up in triumph. A tipped
flour bag, flour footprints and a puff of dust in warm window light tell the
story of the fight it clearly lost on the way here.

## How it runs

`main.ts` (Node stdlib only) validates the shipped `entry.png` from its own
bytes — PNG signature, IHDR dimensions (1024×1024), IEND trailer, and the
1 MiB gate — then copies it to `/output/entry.png` (or `$OUTPUT_PATH`) and
verifies the copy is byte-identical by sha256.

```sh
node main.ts
```
