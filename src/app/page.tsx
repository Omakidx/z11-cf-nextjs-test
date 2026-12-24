import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Corner Café</h1>
      <p>Coffee and cake, open every day from 8 to 18.</p>
      <Link href="/menu">See the menu</Link>
    </main>
  );
}
