/** One quiet line: who, where, which languages. */
export default function Footer() {
  return (
    <footer className="border-t border-line pb-[max(2.5rem,calc(env(safe-area-inset-bottom)+1.5rem))] pt-8 text-[13px] leading-relaxed text-text-3">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-1 px-[max(1.25rem,env(safe-area-inset-left))] sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>Dani Zein · AI systems engineer · Lebanon, working worldwide</p>
        <p>
          English ·{" "}
          <span lang="ar" dir="rtl">
            العربية
          </span>{" "}
          · Français
        </p>
      </div>
    </footer>
  );
}
