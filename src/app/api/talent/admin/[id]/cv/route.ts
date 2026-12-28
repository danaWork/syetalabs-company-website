import { signedIn } from "@/lib/talent/api";
import { cvResponse } from "@/lib/talent/profile";

type Ctx = { params: Promise<{ id: string }> };

export const GET = signedIn<Ctx>("admin", async (_req, { params }) => cvResponse("p.id", (await params).id));
