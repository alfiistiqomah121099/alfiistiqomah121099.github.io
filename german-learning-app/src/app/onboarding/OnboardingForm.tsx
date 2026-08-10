"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitOnboarding, type OnboardingState } from "./actions";
import { LEVELS } from "@/lib/levels";

const initialState: OnboardingState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-lg bg-emerald-600 px-4 py-3 font-medium text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Membuat roadmap minggu 1..." : "Mulai belajar"}
    </button>
  );
}

export function OnboardingForm() {
  const [state, formAction] = useActionState(submitOnboarding, initialState);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Nama
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Alfi"
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none focus:border-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="startingLevel" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Level awal
        </label>
        <select
          id="startingLevel"
          name="startingLevel"
          required
          defaultValue=""
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none focus:border-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        >
          <option value="" disabled>
            Pilih level
          </option>
          {LEVELS.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="sessionTime" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Jam sesi pilihan
        </label>
        <input
          id="sessionTime"
          name="sessionTime"
          type="time"
          required
          defaultValue="07:00"
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none focus:border-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="durationMin" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Durasi sesi (menit)
        </label>
        <input
          id="durationMin"
          name="durationMin"
          type="number"
          min={30}
          max={240}
          step={15}
          required
          defaultValue={120}
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none focus:border-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
      </div>

      {state.error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950 dark:text-red-400">
          {state.error}
        </p>
      )}

      <SubmitButton />
    </form>
  );
}
