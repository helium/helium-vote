import { PublicKey } from "@solana/web3.js";
import { describe, expect, it } from "vitest";
import { acceptsProposal } from "../proposalNamespace";

const helium = PublicKey.unique();
const other = PublicKey.unique();

describe("acceptsProposal", () => {
  it("accepts any proposal when the registrar sets no namespace", () => {
    expect(
      acceptsProposal({ proposalNamespace: PublicKey.default }, { namespace: other })
    ).toBe(true);
  });

  it("accepts a proposal from the registrar's namespace", () => {
    expect(
      acceptsProposal({ proposalNamespace: helium }, { namespace: helium })
    ).toBe(true);
  });

  it("refuses a proposal from another namespace", () => {
    expect(
      acceptsProposal({ proposalNamespace: helium }, { namespace: other })
    ).toBe(false);
  });
});
