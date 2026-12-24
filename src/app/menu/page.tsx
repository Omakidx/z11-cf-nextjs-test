import Link from "next/link";

const items = ["Coffee", "Tea", "Carrot cake"];

export default function Menu() {
  return (
    <main>
      <h1>Menu</h1>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <Link href="/">Back</Link>
    </main>
  );
}
