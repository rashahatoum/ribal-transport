import { getDictionary } from "@/i18n/dictionaries";

export default async function Home() {
  const dict = await getDictionary();

  return (
    <main id="main" tabIndex={-1} className="flex flex-1 items-center justify-center p-6">
      <h1 className="text-3xl font-semibold tracking-tight">{dict.home.placeholderTitle}</h1>
    </main>
  );
}
