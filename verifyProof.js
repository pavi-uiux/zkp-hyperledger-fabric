const snarkjs = require("snarkjs");
const fs = require("fs");

async function main() {
  const vKey = JSON.parse(fs.readFileSync("verification_key.json"));
  const publicSignals = JSON.parse(fs.readFileSync("public.json"));
  const proof = JSON.parse(fs.readFileSync("proof.json"));

  const res = await snarkjs.groth16.verify(vKey, publicSignals, proof);
  if (res === true) {
    console.log("✅ Proof is valid!");
  } else {
    console.log("❌ Invalid proof!");
  }
}

main();
