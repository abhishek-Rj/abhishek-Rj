import { site } from "@/lib/content";

export default function Home() {
  return (
    <main className="col">
      <p className="headline">{site.home.headline}</p>
    </main>
  );
}
