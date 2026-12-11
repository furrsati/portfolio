const link =
  "hidden h-11 items-center rounded-full px-4 text-[14px] text-text-2 transition-colors hover:text-text active:bg-white/[0.06] md:inline-flex";

/** The top bar: name, the three places to go, and the one action. */
export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-black/70 pt-[env(safe-area-inset-top)] backdrop-blur-xl backdrop-saturate-150">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-[max(1.25rem,env(safe-area-inset-left))] md:px-10">
        <a href="#top" className="inline-flex h-11 items-center text-[17px] font-semibold tracking-[-0.015em]">
          Dani Zein
        </a>
        <div className="flex items-center gap-1">
          <a href="#work" className={link}>
            Work
          </a>
          <a href="#how" className={link}>
            How I work
          </a>
          <a
            href="#contact"
            className="ml-2 inline-flex h-10 items-center rounded-full bg-text px-5 text-[15px] font-medium text-black transition-opacity hover:opacity-90 active:opacity-80"
          >
            Get in touch
          </a>
        </div>
      </nav>
    </header>
  );
}
