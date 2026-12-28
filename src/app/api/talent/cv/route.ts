import { signedIn } from "@/lib/talent/api";
import { cvResponse } from "@/lib/talent/profile";

export const GET = signedIn("member", async (_req, _ctx, email) => cvResponse("p.email", email));
