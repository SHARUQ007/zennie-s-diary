export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border/60 py-6 text-center text-sm text-muted">
      <span className="inline-flex items-center gap-2">
        Made with love by Sharuq for Zennie
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4 text-ink/80"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 21s-6-4.35-9-8.7C1.2 9.2 2.3 6.5 5 6.1c1.6-.2 3 .6 4 1.9 1-1.3 2.4-2.1 4-1.9 2.7.4 3.8 3.1 2 6.2-3 4.35-9 8.7-9 8.7Z" />
        </svg>
      </span>
    </footer>
  );
}
