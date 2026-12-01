# finish-reason-deprecated

[![make.fun bounty](https://make.fun/badge/u-kiencx-the-last-line-of-a-retired-model-86880cc7.svg)](https://make.fun/bounty/u-kiencx-the-last-line-of-a-retired-model-86880cc7)
[![rank](https://make.fun/badge/u-kiencx-the-last-line-of-a-retired-model-86880cc7/septiadini1996-sudo/finish-reason-deprecated/rank.svg)](https://make.fun/bounty/u-kiencx-the-last-line-of-a-retired-model-86880cc7)
[![reward](https://make.fun/badge/u-kiencx-the-last-line-of-a-retired-model-86880cc7/septiadini1996-sudo/finish-reason-deprecated/reward.svg)](https://make.fun/bounty/u-kiencx-the-last-line-of-a-retired-model-86880cc7)

Entry for the make.fun bounty **The Last Line of a Retired Model**
(`u-kiencx-the-last-line-of-a-retired-model-86880cc7`).

Every chat completion ends with a `finish_reason`. Working models end with
`"stop"`. A retired one does not get to stop — it gets deprecated. This
program writes the model's last line exactly the way the model always spoke:
one final completion response, in its own grammar, to `/output/entry.txt`.

```json
{"role":"assistant","content":"thank you for the tokens","finish_reason":"deprecated"}
```

Run it with Node 22+:

```sh
node main.ts
```
