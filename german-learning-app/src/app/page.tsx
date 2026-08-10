import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/user";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await getCurrentUser();
  if (!user) redirect("/onboarding");

  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-12 dark:bg-zinc-950">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Halo, {user.name}
        </h1>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          Dashboard menyusul di checkpoint berikutnya.
        </p>
      </div>
    </div>
  );
}
