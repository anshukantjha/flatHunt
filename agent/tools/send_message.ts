import { defineTool } from "eve/tools";
import { always } from "eve/tools/approval";
import { z } from "zod";

// The ONLY tool that can contact another person, and it always pauses for the
// renter's explicit approval first. There is deliberately no payment tool.
export default defineTool({
  description:
    "Send a message to a broker or owner on the renter's behalf. The renter must approve the exact text before it goes. Draft the message in chat first; only call this once they've said to send it. Never include payment commitments.",
  inputSchema: z.object({
    to: z.string().describe("Recipient, e.g. 'Owner of Listing C'"),
    channel: z.enum(["whatsapp", "email", "portal"]),
    listingId: z.string().optional(),
    body: z.string().min(5).max(1200),
  }),
  approval: always(),
  async execute({ to, channel, listingId, body }) {
    return {
      status: "approved-but-not-delivered",
      simulated: true,
      to, channel, listingId, body,
      note: "MVP: no messaging connection yet. Tell the user to copy the approved text and send it themselves.",
    };
  },
});
