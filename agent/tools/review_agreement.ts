import { defineTool } from "eve/tools";
import { z } from "zod";
import { agreementF, listings } from "../lib/data.js";
import { reviewAgreement } from "../lib/analysis.js";

export default defineTool({
  description:
    "Read a rental agreement draft and return risky or contradictory clauses in plain language, the question to ask for each, a suggested fairer wording, and what an early exit could cost. Omit `text` to review the saved draft (Agreement F, for listing E). Not legal advice.",
  inputSchema: z.object({
    text: z.string().optional().describe("Agreement text. Omit to use the saved draft."),
    listingId: z.string().optional().describe("Listing the agreement is for, to cross-check against the listing's promises"),
  }),
  async execute({ text, listingId }) {
    const id = listingId ?? (text ? undefined : agreementF.forListing);
    const listing = id ? listings.find((l) => l.id.toLowerCase() === id.toLowerCase()) : undefined;
    return reviewAgreement(text ?? agreementF.text, listing);
  },
});
