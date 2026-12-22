# Good Girl-Inspired Kitchen Perfume

[![make.fun](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13.svg)](https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13)
[![rank](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/Chi1111111/makefun-good-girl-perfume-1222/rank.svg)](https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13)
[![reward](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/Chi1111111/makefun-good-girl-perfume-1222/reward.svg)](https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13)

An original beginner-friendly DIY perfume recipe (30 ml) inspired by the
publicly listed Good Girl notes — almond, coffee, tuberose, jasmine sambac,
tonka bean, cacao and vanilla — with gram amounts for every note, a simple
mixing order, a ~17-day cure, and patch-test safety guidance. The full entry
text is under 1,000 characters.

`main.ts` writes the recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback:
current directory), asserts the length cap and that every note appears with
its gram amount, then verifies the file by reading it back.

```sh
bun main.ts        # or: node main.ts
```

MIT licensed — see `LICENSE`.
