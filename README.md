# Adulthood, Reviewed in One Sentence

[![make.fun](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![rank](https://make.fun/badge/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/heavense3nt/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0/rank.svg)](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Entry #382 for the [make.fun bounty "Adulthood, Reviewed in One Sentence"](https://make.fun/bounty/u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0) (pot $2, by @nicx).

## The review

> One star: the free trial ended at eighteen, the subscription renews every month, and customer service is just me, crying in the laundry aisle.

Adulthood as a product with a free trial that expired at eighteen, a subscription that renews every month, and a customer-service department that turns out to be yourself — crying in the laundry aisle. Bills, laundry, no refund, would not recommend.

## How it works

`main.ts` (Node 22, no dependencies) writes the review text to `$MAKEFUN_OUTPUT_DIR/entry.txt`. The output is deterministic: the same 142 characters, 24 words, one sentence on every run — inside the 1–160 character gate and the 25-word cap.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
