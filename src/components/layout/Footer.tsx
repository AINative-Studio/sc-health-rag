"use client";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)] py-4">
      <div className="max-w-5xl mx-auto px-4 space-y-2">
        <p className="text-xs text-[var(--muted-foreground)] text-center">
          This assistant provides general information only — not legal, medical, or financial advice.
          For official eligibility determinations, contact Santa Cruz County HHS at (831) 454-4100.
        </p>
        <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)]">
          <span>Santa Cruz County Health & Human Services</span>
          <span>Powered by AINative Studio</span>
        </div>
      </div>
    </footer>
  );
}
