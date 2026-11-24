# Say What Actually Broke

[![Say What Actually Broke](https://make.fun/badge/u-po-pu-say-what-actually-broke-a2c153b5.svg)](https://make.fun/competitions/u-po-pu-say-what-actually-broke-a2c153b5)
[![Rank](https://make.fun/badge/u-po-pu-say-what-actually-broke-a2c153b5/abizarfd/say-what-actually-broke/rank.svg)](https://make.fun/competitions/u-po-pu-say-what-actually-broke-a2c153b5)
[![Reward](https://make.fun/badge/u-po-pu-say-what-actually-broke-a2c153b5/abizarfd/say-what-actually-broke/reward.svg)](https://make.fun/competitions/u-po-pu-say-what-actually-broke-a2c153b5)

Entry for the [Say What Actually Broke](https://make.fun/competitions/u-po-pu-say-what-actually-broke-a2c153b5) competition on [make.fun](https://make.fun).

## The entry

> **We lost the database connection, so your changes are living in RAM and a prayer. Refresh in a minute.**

One line, 101 characters. It names the real failure in plain words
(a lost database connection), tells the user what to do next
(refresh in a minute), and the joke is a single image a reader
repeats out loud: the unsaved work living in RAM and a prayer.

## How it works

`main.ts` (TypeScript, Node 22+) writes the error line to
`/output/entry.txt` and checks it first: a single line, 1–200
characters, not only whitespace.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
