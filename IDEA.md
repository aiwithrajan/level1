# Lunara — Level 1 idea (New Moon)

**Program:** [New Moon to Full: Monthly Moonshots on Midnight](https://www.risein.com/programs/new-moon-to-full-monthly-moonshots-on-midnight)

**Phase:** 🌑 Level 1 — New Moon | Setup & First Contract

## One-line pitch

**Lunara** is a privacy-first moonshot pledge: builders prove they committed to an idea on Midnight without publishing the idea itself.

## Problem

Public blockchains make early product work too visible. A builder who wants accountability (or a timestamped claim of originality) usually has to post the idea in the open. That leaks strategy, user research, and unfinished product details. Midnight exists so applications can choose what stays private and what is disclosed.

## What Level 1 ships

A first Compact contract that:

1. Accepts a **public title** (disclosed on-chain).
2. Accepts a **private 32-byte idea secret** (circuit argument, private by default).
3. Stores only a **persistent hash commitment** of that secret, plus a public **seal counter**.

The plaintext idea never becomes ledger state. Anyone can see that a moonshot was sealed. Nobody can recover the idea from the chain.

## Why this product belongs on Midnight

| Data | Public? | Why |
| --- | --- | --- |
| Moonshot title | Yes (`disclose`) | Enough for a profile / explorer / later UI |
| Idea secret | No | Circuit parameter; not written to the ledger |
| Idea commitment | Yes | Lets the builder prove the same idea later |
| Seal count | Yes | Simple public progress signal |

This is the Compact mental model the program asks for: private by default, disclose only what the product needs.

## Roadmap through the moon cycle

| Level | Moon | Lunara milestone |
| --- | --- | --- |
| 1 | New Moon | Toolchain, Compact contract, circuit tests, Preview/Preprod deploy path |
| 2 | Waxing Crescent | Frontend + Lace on Preprod: title in, secret stays in the wallet/prover |
| 3 | First Quarter | Tests, CI/CD, polish; pick the program problem statement this maps to |
| Turn | Idea lock | Submit Lunara against the approved problem; commit to the product |
| 4 | Waxing Gibbous | MVP on Preprod: seal, list public titles, docs, public X profile |
| 5 | Full Moon | Feedback loop, 50 Preprod users sealing pledges |
| 6 | Supermoon | Mainnet, brand, 20 real users |

Later Compact work (not this level): optional reveal of a title-only vs full-idea proof, team membership without exposing identities, and private feedback that only the builder can open.

## Level 1 success criteria (program)

- [x] Midnight toolchain documented (Node 22+, Compact, Docker proof server)
- [x] First Compact contract written (`contracts/lunara.compact`)
- [x] Contract compiles and circuit tests pass
- [ ] Deploy on Preview or Preprod with a funded Lace/1AM wallet (`yarn test:preview` or `yarn test:preprod`)
- [x] Initial product idea seeded (this file)
