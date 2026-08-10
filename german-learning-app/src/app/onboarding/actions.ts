"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { generateFirstRoadmapWeek } from "@/lib/roadmap";
import { LEVELS } from "@/lib/levels";

export type OnboardingState = {
  error?: string;
};

export async function submitOnboarding(
  _prevState: OnboardingState,
  formData: FormData,
): Promise<OnboardingState> {
  const name = String(formData.get("name") ?? "").trim();
  const startingLevel = String(formData.get("startingLevel") ?? "");
  const sessionTime = String(formData.get("sessionTime") ?? "");
  const durationMin = Number(formData.get("durationMin"));

  if (!name) return { error: "Nama wajib diisi." };
  if (!LEVELS.includes(startingLevel)) return { error: "Pilih level awal." };

  const timeMatch = /^(\d{2}):(\d{2})$/.exec(sessionTime);
  if (!timeMatch) return { error: "Pilih jam sesi." };
  const sessionHour = Number(timeMatch[1]);
  const sessionMinute = Number(timeMatch[2]);

  if (!Number.isFinite(durationMin) || durationMin < 30 || durationMin > 240) {
    return { error: "Durasi sesi harus antara 30-240 menit." };
  }

  let week: Awaited<ReturnType<typeof generateFirstRoadmapWeek>>;
  try {
    week = await generateFirstRoadmapWeek({ startingLevel, durationMin });
  } catch {
    return {
      error:
        "Gagal generate roadmap dari Claude. Coba lagi sebentar lagi.",
    };
  }

  await prisma.user.create({
    data: {
      name,
      startingLevel,
      sessionHour,
      sessionMinute,
      durationMin,
      roadmapWeeks: {
        create: {
          weekNumber: 1,
          grammarTopic: week.grammarTopic,
          grammarNotes: week.grammarNotes,
          vocabTarget: week.vocabTarget,
        },
      },
    },
  });

  redirect("/");
}
