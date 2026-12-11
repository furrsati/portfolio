import { CV_PDF } from "@/lib/cv";

const link =
  "hidden h-10 items-center rounded-full px-4 text-[14px] text-text-2 transition-colors hover:text-text active:bg-black/[0.04] md:inline-flex";

/** The top bar: his name, the places on the page, and his CV. */
export default function Nav() {
  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/75 pt-[env(safe-area-inset-top)] backdrop-blur-xl backdrop-saturate-150">
      <nav aria-label="Main" className="mx-auto flex h-14 max-w-[1080px] items-center justify-between px-[max(1.25rem,env(safe-area-inset-left))] md:px-8">
        <a href="#top" className="inline-flex h-10 items-center text-[16px] font-semibold tracking-[-0.015em]">
          Dani Zein
        </a>
        <div className="flex items-center gap-1">
          <a href="#now" className={link}>
            Proof of Talk
          </a>
          <a href="#work" className={link}>
            Work
          </a>
          <a href="#contact" className={link}>
            Contact
          </a>
          <a
            href={CV_PDF}
            download
            className="ml-1 inline-flex h-9 items-center rounded-full bg-text px-4 text-[14px] font-medium text-paper transition-opacity hover:opacity-90 active:opacity-80"
          >
            Download CV
          </a>
        </div>
      </nav>
    </header>
  );
}
