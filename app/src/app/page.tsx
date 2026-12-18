import BoomboxPreview from "@/components/boombox/boombox-preview";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center gap-4 px-4 py-8">
      <h1 className="font-display text-6xl tracking-tight md:text-8xl">turn it up!</h1>
      <BoomboxPreview />
    </main>
  );
}
