# Lunara

🌑 **Level 1 — New Moon** project for [New Moon to Full: Monthly Moonshots on Midnight](https://www.risein.com/programs/new-moon-to-full-monthly-moonshots-on-midnight).

Privacy-preserving moonshot pledges on [Midnight](https://docs.midnight.network/). You disclose a public title. The actual idea stays private and is committed on-chain as a hash.

Read the product seed in [`IDEA.md`](./IDEA.md).

## What this repo contains

- Compact contract: [`contracts/lunara.compact`](./contracts/lunara.compact)
- Circuit tests that run without a network
- Deploy tests for local Docker devnet, Preview, and Preprod (same path as Midnight’s hello-world example)
- Wallet / proof-server wiring adapted from [`midnightntwrk/example-hello-world`](https://github.com/midnightntwrk/example-hello-world) (Apache-2.0)

## Toolchain (Level 1)

You need:

1. **Node.js 22+** (22.19+ recommended; this repo installs with `--ignore-engines` on 22.14)
2. **Yarn Classic** (`1.22.x`)
3. **Compact compiler** ([install guide](https://docs.midnight.network/getting-started/installation))
4. **Docker** (proof server + optional local node/indexer)

```bash
# Compact CLI
curl --proto '=https' --tlsv1.2 -LsSf \
  https://github.com/midnightntwrk/compact/releases/latest/download/compact-installer.sh | sh
source "$HOME/.local/bin/env"
compact update
compact --version
compact compile --version
```

```bash
yarn install --ignore-engines
yarn compile
yarn test:circuit
```

Expected circuit-test result: **3 passed**.

## Compact contract

```compact
export ledger publicTitle: Opaque<"string">;
export ledger ideaCommitment: Bytes<32>;
export ledger sealCount: Counter;

export circuit sealMoonshot(title: Opaque<"string">, ideaSecret: Bytes<32>): [] {
  publicTitle = disclose(title);
  ideaCommitment = disclose(commitIdea(ideaSecret));
  sealCount.increment(1);
}
```

Circuit arguments are private until `disclose` is used. `ideaSecret` is hashed with a domain separator (`lunara:idea:v1`) via `persistentHash` and never stored as plaintext.

Recompile after contract edits:

```bash
yarn compile
```

## Deploy on Preview or Preprod

This is the Level 1 network milestone.

1. Create a Midnight wallet (Lace Carbon or 1AM) on **Preview** or **Preprod**.
2. Fund it from the faucet:
   - Preview: https://midnight-tmnight-preview.nethermind.dev/
   - Preprod: https://midnight-tmnight-preprod.nethermind.dev/
3. Delegate tDUST in the wallet if the network requires it.
4. Copy env and set **only one** of mnemonic or seed:

```bash
cp .env.preview.example .env.preview
# or
cp .env.preprod.example .env.preprod
```

5. Start the proof server (not the full local chain):

```bash
yarn proof:up
```

6. Deploy and seal a pledge:

```bash
yarn test:preview
# or
yarn test:preprod
```

Copy the log line `Contract deployed at: …` into a Preprod/Preview explorer.

Stop the proof server with `yarn proof:down`.

Official deploy notes: [Deploy the hello world contract](https://docs.midnight.network/guides/deploy-mn-app).

## Local devnet (optional)

Docker must be running.

```bash
yarn env:up
yarn test:local
yarn env:down
```

## Scripts

| Script | Purpose |
| --- | --- |
| `yarn compile` | Compile Compact → ZKIR + TypeScript artifacts |
| `yarn test:circuit` | In-memory circuit tests (no chain) |
| `yarn test:local` | Deploy on local Docker devnet |
| `yarn test:preview` | Deploy on Preview |
| `yarn test:preprod` | Deploy on Preprod |
| `yarn proof:up` | Proof server only (remote networks) |
| `yarn env:up` | Full local node + indexer + proof server |

## License

Apache-2.0. Deploy scaffolding follows Midnight Foundation’s hello-world example.
