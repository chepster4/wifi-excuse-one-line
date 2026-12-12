# PLAN — The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

Slug: `u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef`
Deadline: 2026-12-13T01:45:00Z. Blind rounds (3): 2026-12-12T09:50:05.333Z,
2026-12-12T17:47:32.666Z, final 2026-12-13T01:45:00Z.
Fee: verified free via kit CLI `fee show` — server answered
`no_entry_fee`: "sets no entry fee: it is free to enter"
(requirements endpoint also `entry_fee: null`).

## Judge criteria (RULES.txt, in order)
1. One funny English line, router's own voice, excuse for dropping;
   paragraph/list/link/off-topic loses.
2. Funniest on first read, sharp twist.
3. Router itself talking, concrete router-specific detail
   (blinking lights, weak signal, neighbour's microwave, too many devices).
4. Quotable, lands spoken aloud as one line.
5. Original, not a familiar joke / stock excuse.
Length itself does not count, but an exact win-rate tie goes to fewer
bytes — so short is a free tie-break. Gate: `/output/entry.txt` UTF-8,
1–200 characters. Leaderboard is blind, so no #1 to study; the brief is
the guide. Stock angles to avoid as the whole joke: plain microwave,
"turn me off and on", "it's not you, it's me", generic buffering.

## Candidates scored (1–5 per criterion 2/3/4/5; all pass criterion 1)
| # | Line | Chars | Twist | Router detail | Quotable | Original | Note |
|---|------|------:|------:|--------------:|---------:|---------:|------|
| 1 | I didn't drop you: your 47 devices met on my 2.4GHz band and voted me out. | 74 | 5 | 5 | 5 | 5 | Blame flipped in 4 words; named band + counted devices; vote-out is a fresh mechanism, not a stock excuse. |
| 2 | I blinked red for help, but your 47 devices kept buffering, so I left the group chat. | 85 | 4 | 5 | 5 | 3 | Very quotable, but "left the group chat" is a familiar phrase doing the work. |
| 3 | My red light was blinking SOS while the neighbour's microwave reheated last night's fish. | 89 | 4 | 5 | 4 | 4 | Fish detail is vivid; microwave is the brief's own example, so rivals will crowd it. |
| 4 | You hid me behind the TV, gave me 63 devices, then acted shocked when my green light filed for divorce. | 103 | 4 | 4 | 4 | 4 | Good grievance list, but long and the punch arrives late. |
| 5 | I saw 'Connected, no internet' and thought, finally, a boundary we both understand. | 83 | 4 | 2 | 5 | 4 | Sharp and quotable, but the detail is an OS message, not the router's body. |

## Choice
Candidate 1, verbatim, no trailing newline (74 chars = 74 bytes):

> I didn't drop you: your 47 devices met on my 2.4GHz band and voted me out.

Why: the twist starts immediately ("I didn't drop you"), the router
speaks in first person and names a specific band plus an exact device
count (criterion 3's "too many devices", made concrete), and the
devices holding a vote is an original mechanism a pairwise judge can
retell in one breath. At 74 bytes it also wins most size tie-breaks
against longer lines of equal win rate.
