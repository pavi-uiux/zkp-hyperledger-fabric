const snarkjs = require('snarkjs');
const fs = require('fs');

async function main() {
  const verification_key = JSON.parse(fs.readFileSync('./verification_key.json'));
  const proof = JSON.parse(fs.readFileSync('../../proof.json'));
  const publicSignals = JSON.parse(fs.readFileSync('../../public.json'));

  const res = await snarkjs.groth16.verify(verification_key, publicSignals, proof);
  console.log(res ? "✅ Proof verified successfully!" : "❌ Invalid proof!");
}

main();
