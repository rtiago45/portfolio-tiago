export function Footer({ text }: { text: string }) {
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="mx-auto max-w-5xl px-6 py-10 md:px-12">
        <p className="font-mono text-xs text-muted">{text}</p>
      </div>
    </footer>
  );
}
