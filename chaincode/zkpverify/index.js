'use strict';

const { Contract } = require('fabric-shim');

class ZKPVerify extends Contract {

  async InitLedger(ctx) {
    console.info('=== Ledger initialized ===');
    return 'Ledger initialized';
  }

  async storeProof(ctx, proofId, proofValue) {
    await ctx.stub.putState(proofId, Buffer.from(proofValue));
    console.info(`Proof ${proofId} stored successfully`);
    return `Proof ${proofId} stored`;
  }

  async getProof(ctx, proofId) {
    const proof = await ctx.stub.getState(proofId);
    if (!proof || proof.length === 0) {
      throw new Error(`Proof ${proofId} not found`);
    }
    return proof.toString();
  }
}

module.exports = ZKPVerify;
