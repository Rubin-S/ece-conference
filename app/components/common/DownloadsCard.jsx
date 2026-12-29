import { Award, ExternalLink, Receipt } from "lucide-react";
import MotionReveal from "./MotionReveal";
import { siteContent } from "../../content/siteContent";

const ITEM_ICONS = {
  "presenter-certificate": Award,
  receipt: Receipt,
};

export default function DownloadsCard({ className = "", delay = 0 }) {
  const { downloads } = siteContent;

  if (!downloads?.items?.length) {
    return null;
  }

  return (
    <MotionReveal
      as="article"
      id="downloads"
      className={`scroll-mt-28 rounded-[2rem] border border-primary-500/30 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(246,251,253,0.95)_100%)] p-6 shadow-soft md:p-8 ${className}`}
      delay={delay}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-divider/70 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-2.5 w-2.5 rounded-full bg-primary-500 shadow-[0_0_8px_rgba(40,184,226,0.8)]" />
          <span className="inline-flex items-center rounded-full border border-primary-500/40 bg-primary-500/10 px-3 py-0.5 text-[0.72rem] font-semibold uppercase tracking-wider text-primary-700">
            {downloads.tag}
          </span>
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-primary-700/80">
          Available Now
        </span>
      </div>

      <div className="mt-5">
        <h2 className="text-[1.18rem] font-semibold tracking-[-0.02em] text-light-pt md:text-[1.35rem]">
          {downloads.title}
        </h2>
        <p className="mt-2 max-w-3xl text-[0.95rem] leading-7 text-light-st">
          {downloads.text}
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {downloads.items.map((item) => {
            const Icon = ITEM_ICONS[item.id] || ExternalLink;

            return (
              <div
                key={item.id}
                className="flex h-full flex-col justify-between gap-5 rounded-[1.4rem] border border-light-divider/80 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary-400/30 bg-primary-500/10 text-primary-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold tracking-[-0.01em] text-light-pt">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-light-st">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-primary-500 bg-primary-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-sm transition-all duration-200 ease-smooth hover:border-primary-600 hover:bg-primary-600"
                  >
                    <span>{item.linkLabel}</span>
                    <ExternalLink
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </MotionReveal>
  );
}
