import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-16">
      <h1 className="text-3xl font-bold text-zinc-900">About</h1>
      <p className="mt-4 text-zinc-600">
        This is a placeholder About page for the <code>{locale}</code> locale.
      </p>
    </main>
  );
}

