export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <a href="#home" className="flex items-center gap-2" aria-label="Axinite Solutions home">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-600 text-lg font-bold text-white">A</span>
          <span className="text-lg font-bold tracking-tight">AXINITE<span className="text-green-600">.</span></span>
        </a>
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#features" className="text-sm hover:text-primary">Features</a>
          <a href="#coexistence" className="text-sm hover:text-primary">WhatsApp Coexistence</a>
          <a href="#use-cases" className="text-sm hover:text-primary">Solutions</a>
          <a href="#faq" className="text-sm hover:text-primary">FAQ</a>
          <a href="#contact" className="text-sm hover:text-primary">Contact</a>
          <a href="/privacy-policy" className="text-sm hover:text-primary">Privacy Policy</a>
        </nav>
        <a href="#contact" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Talk to us</a>
      </div>
    </header>
  );
}
