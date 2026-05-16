import { describe, expect, it } from "vitest";
import { generateMetaKey, deriveStealthSender, recoverStealth, signWithScalar, verify } from "../src/index.js";

describe("stealth round-trip", () => {
  it("recipient recovers the sender-derived pub", () => {
    for (let i = 0; i < 20; i++) {
      const meta = generateMetaKey();
      const { stealthPub, ephPub } = deriveStealthSender(meta.pub);
      const rec = recoverStealth(meta.scalar, meta.pub, ephPub);
      expect(Buffer.from(stealthPub)).toEqual(Buffer.from(rec.stealthPub));
    }
  });

  it("a different recipient cannot recover someone else's payment", () => {
    const alice = generateMetaKey();
    const bob = generateMetaKey();
    const { stealthPub, ephPub } = deriveStealthSender(alice.pub);
    const wrong = recoverStealth(bob.scalar, alice.pub, ephPub);
    expect(Buffer.from(wrong.stealthPub)).not.toEqual(Buffer.from(stealthPub));
  });

  it("signWithScalar produces verifiable signatures", () => {
    const meta = generateMetaKey();
    const { ephPub } = deriveStealthSender(meta.pub);
    const rec = recoverStealth(meta.scalar, meta.pub, ephPub);
    const msg = new TextEncoder().encode("hello");
    const sig = signWithScalar(rec.stealthScalar, rec.stealthPub, msg);
    expect(verify(sig, msg, rec.stealthPub)).toBe(true);
  });
});
