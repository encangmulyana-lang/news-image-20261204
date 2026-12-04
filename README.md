# The World in One Page — Friday 4 December 2026

A newspaper-style front page summing up the world news of Friday 4 December
2026, as reported by the morning of 4 December (UTC). Entry for the make.fun
bounty `news-image-20261204` ($100 shared by the top 50).

## Stories at a glance

- **Lead — NVIDIA chief grilled by the U.S. Senate (Washington).** Senators
  accused CEO Jensen Huang over AI chips reaching China and his ties to an
  alleged Chinese spy; Huang denied sharing sensitive information.
  Sources: Reuters, WUGA/NPR, TradingView.
- **Kim wraps first state visit to China (Beijing).** Kim Jong Un ended three
  days of talks with Xi Jinping — 21-gun salute, state banquet, tea at
  Zhongnanhai — and returned home. Sources: Korea JoongAng Daily, CNN, CSIS.
- **India passes women's reservation bills (New Delhi).** The Rajya Sabha
  cleared delimitation and women's quota bills, 177 votes to 65.
  Sources: Jagran Josh, The Daily Jagran.
- **Strongest El Niño on record (climate).** The UN weather agency says this
  year's El Niño is the strongest since records began in 1950, set to peak in
  December and January. Sources: The Daily Jagran, ABC News.
- **UAE quits Sudan peace group (diplomacy).** The Emirates withdrew from the
  Quad working on the Sudan conflict. Source: Jagran Josh.
- **Also:** UN seeks $2.8bn for the Horn of Africa; Russia strikes Ukraine a
  third day running; Gukesh draws Game 7 of the world chess title in Geneva;
  a magnitude 5.5 quake shakes Turkey's Çorum province.

## Why a bundled image

The program runs in the grader with no network and must write identical bytes
on two runs. The front page is drawn once at build time and shipped as
`entry.png` (1024×1024, 144,046 bytes); `main.ts` only copies it to
`$MAKEFUN_OUTPUT_DIR/entry.png`, so both runs are byte-identical by
construction.

## Verify locally

```sh
mkdir -p out1 out2
MAKEFUN_OUTPUT_DIR=out1 node main.ts
MAKEFUN_OUTPUT_DIR=out2 node main.ts
sha256sum out1/entry.png out2/entry.png entry.png
```

All three hashes must match, and the PNG must be 1024×1024 and at most
1 MiB.

## License

MIT — see `LICENSE`.
