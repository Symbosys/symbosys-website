"use server";

import { updateTag } from "next/cache";
import { prisma } from "@/config/prisma";
import { callbackRequest } from "../lib/validation";
import { attribution } from "../lib/attribution";

export async function requestCallback(input: unknown) {
  const parsed = callbackRequest.safeParse(input);
  if (!parsed.success) return { status: "invalid" } as const;

  const { phone, name, interest, requestId, allowAds, campaign } = parsed.data;
  const source = attribution(new URLSearchParams(campaign), allowAds);
  try {
    const status = await prisma.$transaction(async (tx) => {
      // Serialize concurrent retries across application instances for this phone.
      await tx.$queryRaw`SELECT pg_advisory_xact_lock(hashtext(${phone}))::text`;
      const now = Date.now();
      const recent = await tx.enquiry.findMany({
        where: { phone, kind: "CALLBACK", createdAt: { gte: new Date(now - 3_600_000) } },
        select: { subject: true, createdAt: true },
        orderBy: { createdAt: "desc" },
        take: 3,
      });
      if (recent.some(row => row.subject === interest && now - row.createdAt.getTime() < 600_000)) {
        return "duplicate";
      }
      if (recent.length >= 3) return "limited";

      await tx.enquiry.create({
        data: {
          name, phone, kind: "CALLBACK", requestId, subject: interest,
          message: "Requested a callback about " + interest + " from the digital solutions page.",
          ...source,
        },
        select: { id: true },
      });
      return "saved";
    });

    if (status === "saved") {
      updateTag("all-enquiries");
      updateTag("dashboard-stats");
    }
    return { status } as const;
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2002") {
      return { status: "duplicate" } as const;
    }
    console.error("Callback storage unavailable");
    return { status: "unavailable" } as const;
  }
}
