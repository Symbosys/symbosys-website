import { z } from "zod";
import { products } from "../data/products";
import { services } from "../data/services";

export const unsure = "Not sure yet";
const options = new Set<string>([unsure]);
for (const group of [...services, ...products]) {
  for (const [label] of group.entries) options.add(label);
}

export const callbackFields = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80)
    .regex(/^[\p{L}\p{M} .'’-]+$/u, "Enter a name using letters.").regex(/\p{L}/u, "Please enter your name."),
  phone: z.string().max(22).transform(value => value.replace(/[\s()-]/g, ""))
    .refine(value => /^(?:(?:\+?91)|0)?[6-9]\d{9}$/.test(value), "Enter a valid 10-digit Indian mobile number.")
    .transform(value => "+91" + value.slice(-10)),
  interest: z.string().refine(value => options.has(value), "Select a service or “Not sure yet”."),
});

export const callbackRequest = callbackFields.extend({
  requestId: z.string().uuid(),
  website: z.literal(""),
  allowAds: z.boolean(),
  campaign: z.string().max(6000),
});
