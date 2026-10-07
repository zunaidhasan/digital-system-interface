import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-black bg-white">
      <div className="flex flex-col gap-6 px-4 py-8 md:flex-row md:items-end md:justify-between md:px-6">
        <div>
          <p className="text-lg font-bold tracking-[-0.03em]">ZUNAID HASAN</p>
          <p className="label mt-1 opacity-60">
            AI ENGINEER
            <br />
            FULL-STACK DEVELOPER
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-x-10 gap-y-3">
          <span className="label opacity-60">© 2026</span>
          <span className="label">
            SYS_STATUS: <span aria-hidden>●</span> ONLINE
          </span>
          <a
            href="#top"
            className="label flex items-center gap-1 transition-opacity duration-150 hover:opacity-50"
          >
            BACK TO TOP <ArrowUpRight aria-hidden size={13} strokeWidth={2} />
          </a>
        </div>
      </div>
    </footer>
  );
}
