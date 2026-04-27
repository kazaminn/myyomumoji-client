import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-main bg-surface px-5 py-4">
      <nav className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted">
        <Link to="/about" className="hover:text-body">
          使い方
        </Link>
        <span aria-hidden="true">·</span>
        <Link to="/privacy" className="hover:text-body">
          プライバシーポリシー
        </Link>
      </nav>
    </footer>
  );
}
