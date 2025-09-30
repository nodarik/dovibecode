import Link from "next/link";

export default function Footer() {
  return (
    <footer className="h-20 border-t mt-20">
      <div className="container mx-auto h-full px-4 flex items-center justify-between text-sm">
        <p>© {new Date().getFullYear()} VibeCompare</p>
        <nav className="flex items-center gap-4">
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/privacy" className="hover:underline">Privacy</Link>
          <Link href="/terms" className="hover:underline">Terms</Link>
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}

