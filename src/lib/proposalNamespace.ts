import { PublicKey } from "@solana/web3.js";

// Whether a registrar takes votes on a proposal. A registrar with a
// proposal namespace refuses proposals from any other namespace
// (ProposalNamespaceNotAllowed).
export const acceptsProposal = (
  registrar: { proposalNamespace: PublicKey },
  proposal: { namespace: PublicKey }
): boolean =>
  registrar.proposalNamespace.equals(PublicKey.default) ||
  registrar.proposalNamespace.equals(proposal.namespace);
