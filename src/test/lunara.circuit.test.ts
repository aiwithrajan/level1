import { describe, it, expect, beforeEach } from 'vitest';
import {
  createConstructorContext,
  createCircuitContext,
  sampleContractAddress,
} from '@midnight-ntwrk/compact-runtime';
import { Contract, ledger } from '../../contracts/index.js';

function ideaSecretFromLabel(label: string): Uint8Array {
  const secret = new Uint8Array(32);
  const bytes = new TextEncoder().encode(label);
  secret.set(bytes.slice(0, 32));
  return secret;
}

function isZeroBytes(value: Uint8Array): boolean {
  return value.every((byte) => byte === 0);
}

describe('Lunara Compact circuits (Level 1)', () => {
  const coinPublicKey = '01'.repeat(32);
  const contractAddress = sampleContractAddress();
  const contract = new Contract({});

  let ctx: ReturnType<typeof createCircuitContext>;

  beforeEach(() => {
    const initial = contract.initialState(
      createConstructorContext({}, coinPublicKey),
    );
    ctx = createCircuitContext(
      contractAddress,
      coinPublicKey,
      initial.currentContractState,
      initial.currentPrivateState,
    );
  });

  it('starts with an empty public title, zero commitment, and seal count 0', () => {
    const state = ledger(ctx.currentQueryContext.state);
    expect(state.publicTitle).toEqual('');
    expect(isZeroBytes(state.ideaCommitment)).toBe(true);
    expect(state.sealCount).toBe(0n);
  });

  it('seals a public title and a private idea commitment without storing the secret', () => {
    const title = 'Lunara: private moonshot pledges';
    const secret = ideaSecretFromLabel('keep-this-idea-private');

    const sealed = contract.impureCircuits.sealMoonshot(ctx, title, secret);
    ctx = sealed.context;

    const state = ledger(ctx.currentQueryContext.state);
    expect(state.publicTitle).toEqual(title);
    expect(isZeroBytes(state.ideaCommitment)).toBe(false);
    expect(state.sealCount).toBe(1n);
    expect(state.ideaCommitment).not.toEqual(secret);

    const count = contract.impureCircuits.readSealCount(ctx);
    expect(count.result).toBe(1n);
  });

  it('produces a different commitment when the private secret changes', () => {
    const title = 'Lunara';
    const first = contract.impureCircuits.sealMoonshot(
      ctx,
      title,
      ideaSecretFromLabel('idea-a'),
    );
    const firstCommitment = ledger(first.context.currentQueryContext.state)
      .ideaCommitment;

    const initial = contract.initialState(
      createConstructorContext({}, coinPublicKey),
    );
    const freshCtx = createCircuitContext(
      contractAddress,
      coinPublicKey,
      initial.currentContractState,
      initial.currentPrivateState,
    );
    const second = contract.impureCircuits.sealMoonshot(
      freshCtx,
      title,
      ideaSecretFromLabel('idea-b'),
    );
    const secondCommitment = ledger(second.context.currentQueryContext.state)
      .ideaCommitment;

    expect(Buffer.from(firstCommitment).toString('hex')).not.toEqual(
      Buffer.from(secondCommitment).toString('hex'),
    );
  });
});
