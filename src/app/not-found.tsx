import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">404</p>
      <h1>Страница не найдена</h1>
      <Link className="button button--gold" href="/">На главную</Link>
    </main>
  );
}
