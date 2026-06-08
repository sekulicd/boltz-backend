import { secp256k1 } from '@noble/curves/secp256k1.js';
import { sha256 } from '@noble/hashes/sha2.js';
import { randomBytes } from 'crypto';
import type ArkClient from '../../../lib/chain/ArkClient';

const randomPublicKey = () =>
  Buffer.from(secp256k1.getPublicKey(randomBytes(32), true));

export const createVHtlc = async (
  arkClient: ArkClient,
  refundDelay: number = 20,
  claimPublicKey?: Buffer,
  refundPublicKey?: Buffer,
) => {
  const preimage = randomBytes(32);
  const externalRefundPublicKey =
    claimPublicKey === undefined && refundPublicKey === undefined
      ? randomPublicKey()
      : refundPublicKey;

  const { vHtlc, timeouts } = await arkClient.createVHtlc(
    Buffer.from(sha256(preimage)),
    refundDelay,
    claimPublicKey,
    externalRefundPublicKey,
  );

  return {
    vHtlc,
    timeouts,
    preimage,
  };
};
