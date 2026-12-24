import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Corner Café</h1>
      <p>Coffee and cake, open every day.</p>
      <Link href="/menu">See the menu</Link>
    </main>
  );
}
