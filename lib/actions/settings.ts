"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { defaultSiteSettings } from "@/lib/settings";

const settingsSchema = z.object({
  siteName: z.string().min(1),
  seoTitle: z.string().min(1),
  seoDescription: z.string().min(1),
  ogImage: z.string().min(1),
  heroKicker: z.string().min(1),
  heroTitle: z.string().min(1),
  heroSubtitle: z.string().min(1),
  heroVideo: z.string().min(1),
  heroPoster: z.string().min(1),
  primaryButtonText: z.string().min(1),
  secondaryButtonText: z.string().min(1),
  contactPhone: z.string().min(1),
  contactEmail: z.string().email(),
  contactAddress: z.string().min(1),
  wechatText: z.string().min(1),
  aboutIntro: z.string().min(1)
});

export async function updateSettingsAction(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");

  const data = settingsSchema.parse(Object.fromEntries(formData));

  await prisma.siteSetting.upsert({
    where: { id: "site" },
    update: data,
    create: { ...defaultSiteSettings, ...data }
  });

  revalidatePath("/");
  revalidatePath("/contact");
  revalidatePath("/admin/settings");
  redirect("/admin/settings");
}
