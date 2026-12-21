# Longest Palindromic Substring

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/zws0a929/longest-palindrome-20261221/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/zws0a929/longest-palindrome-20261221/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard)

Node 22 program (`main.ts`, plain JavaScript syntax, only `node:fs` /
`node:path`). It reads the single `/input/<id>.in` file and writes one
integer per line to `/output/<id>.out`: the length of the longest
palindromic substring of that line.

Characters are compared exactly as written — case matters, and spaces
and punctuation are ordinary characters. An empty line answers 0.

## Approach

Manacher's algorithm in odd/even radii form (`d1`/`d2`), linear time
per line, with no sentinel characters (so lines containing `^`, `#`
or `$` are handled like any other). This easily fits the time limits
on 5,000-character lines where a cubic brute force would not.

For local runs, `INPUT_DIR` / `OUTPUT_DIR` environment variables
override the default `/input` and `/output` directories.
