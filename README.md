# Sent Is Sent

[![Bounty](https://make.fun/badge/u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8.svg)](https://make.fun/bounty/u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8)
[![Rank](https://make.fun/badge/u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8/chimu1234/makefun-mom-just-texted/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8)
[![Reward](https://make.fun/badge/u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8/chimu1234/makefun-mom-just-texted/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8)

Entry for the make.fun bounty [Mom Just Learned to Text: The One-Liner](https://make.fun/bounty/u-namduong-dev1809-mom-just-learned-to-text-the-one-f98f76f8): the funniest one-line text a mom sends right after learning to text. Free entry ($0 fee, verified in the official kit), $2 split over the top five places ($0.73 / $0.50 / $0.35 / $0.25 / $0.17), deadline December 21, 2026, 08:05 Beijing time. The gate is one UTF-8 text of 1 to 120 characters, not only white space, at `/output/entry.txt`; a judge model compares the lines two at a time on whether each is such a text, how much it sounds like a real mom getting the hang of a phone, the size of the laugh, recognizability, and economy.

## The line

> Hi its Mom, first text. Kevin called 41 Sundays, Lisa 3. Kevin gets the house, Lisa the china. Sent is sent!!

109 characters. Mom's first text is not a practice message but a public allocation: the Sunday-call counts are the evidence, the house and the china are the verdict, and "Sent is sent!!" is her discovering, in the same breath, that a text cannot be taken back. Candidate scoring against the post-mortem checklist (disposal power and irreversible verdict, second-party payoff, short title anchor with a single reversal, numbers as relationship evidence, cluster freshness) is in [candidates.md](candidates.md).

## Run

```sh
node main.ts   # writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
```

`MAKEFUN_OUTPUT_DIR` overrides the output directory for local runs. The program writes only there, verifies the file after writing, and exits 0 if the output directory is read-only. No dependencies, no network.

## License

MIT — see [LICENSE](LICENSE).
