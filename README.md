# Cutest Kitten Picture Showdown

[![make.fun](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![rank](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/jehan771/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/rank.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)
[![reward](https://make.fun/badge/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/jehan771/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115/reward.svg)](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115)

Entry for the [Cutest Kitten Picture Showdown](https://make.fun/bounty/u-rainaaprilia-cutest-kitten-picture-showdown-f4a97115) on make.fun.

## The picture

A fluffy orange kitten with huge sparkling amber eyes, both eyes fully
visible, gazing up in wonder with one tiny paw raised — pink toe beans
showing — at a small butterfly hovering beside its nose. A tiny red
ribbon bow around its neck, warm morning sunlight by a window, soft
cream and blush-pink background. The kitten fills most of the frame, so
the cuteness lands in the first second. No text in the image.

The picture was generated fresh for this entry in this build session
(four variants were made and judged against the judge's five criteria;
this one scored best: both eyes unobstructed, the freshest little
moment, the cleanest composition) and is bundled in this repo as
`entry.png` (PNG, 896×896, 1,011,059 bytes — inside the gate of
≤1 MiB and ≤1024×1024).

## How it works

`main.ts` copies the bundled `entry.png` verbatim to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output/entry.png`). It uses
no network at runtime, so the run is fully deterministic: two runs
produce byte-identical output. The output directory itself is never
removed, moved or chmodded — only the entry file inside it is written.

## Run it

```sh
node main.ts
# or, with a custom output dir:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Requires Node 22.18+ (the grader runs Node 22.23.4).

## License

MIT — see [LICENSE](LICENSE).
