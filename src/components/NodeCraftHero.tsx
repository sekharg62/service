import type { CSSProperties, SVGProps } from "react";
import { HeroAmbientBg } from "@/components/HeroAmbientBg";
import { HeroSectionShell } from "@/components/HeroSectionShell";

const highlights = [
  {
    title: "More growth",
    description: "Digitize workflows to move faster and sell smarter.",
    bar: "from-emerald-400 via-teal-400 to-cyan-500",
    iconBg: "from-emerald-500 to-teal-600",
    glow: "bg-emerald-400/35",
  },
  {
    title: "Better experience",
    description: "Simple, modern journeys customers actually enjoy.",
    bar: "from-cyan-400 via-sky-400 to-blue-500",
    iconBg: "from-cyan-500 to-blue-600",
    glow: "bg-cyan-400/35",
  },
  {
    title: "Clear direction",
    description: "From idea → plan → build, with clean execution.",
    bar: "from-indigo-400 via-violet-400 to-fuchsia-500",
    iconBg: "from-indigo-600 to-violet-600",
    glow: "bg-violet-400/35",
  },
] as const;

function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path
        fillRule="evenodd"
        d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.2 7.25a1 1 0 0 1-1.42.003l-3.8-3.83a1 1 0 1 1 1.42-1.406l3.09 3.114 6.49-6.54a1 1 0 0 1 1.414-.005Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function UserIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  );
}

function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path
        fillRule="evenodd"
        d="M11.22 3.22a.75.75 0 0 1 1.06 0l6 6a.75.75 0 0 1 0 1.06l-6 6a.75.75 0 1 1-1.06-1.06l4.72-4.72H2.5a.75.75 0 0 1 0-1.5h13.44l-4.72-4.72a.75.75 0 0 1 0-1.06Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function NodeCraftHero() {
  return (
    <HeroSectionShell
      aria-label="NodeCraft hero"
      className="relative z-0 flex min-h-svh flex-col overflow-x-hidden pb-16 max-lg:overflow-y-auto lg:h-svh lg:max-h-svh lg:overflow-hidden lg:pb-0"
    >
      <HeroAmbientBg />

      <div className="relative z-10 mx-auto flex w-full min-h-0 max-w-6xl flex-1 flex-col px-4 pt-20 sm:px-6 sm:pt-24 lg:min-h-0 lg:flex-1 lg:justify-center lg:px-8 lg:py-6 lg:pt-8">
        <div className="nc-anim-fade-up mx-auto w-full max-w-2xl shrink-0 text-center [animation:nc-fade-up_700ms_ease-out_both]">
          <div className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-black/10 bg-white/75 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-black/82 shadow-[0_1px_0_rgba(255,255,255,0.7)_inset,0_8px_28px_rgba(0,0,0,0.06)] backdrop-blur-md dark:border-white/12 dark:bg-white/[0.08] dark:text-white/88 dark:shadow-[0_1px_0_rgba(255,255,255,0.08)_inset,0_8px_32px_rgba(0,0,0,0.35)]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            NodeCraft • Digital Services
            <span className="text-black/40 dark:text-white/35">—</span>
            Digitize • Grow • Scale
            <span
              aria-hidden="true"
              className="nc-anim-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 rotate-12 bg-linear-to-r from-transparent via-white/50 to-transparent opacity-70 [animation:nc-shimmer_2.6s_ease-in-out_infinite] dark:via-white/15"
            />
          </div>

          <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-zinc-950 sm:mt-7 sm:text-[2.75rem] sm:leading-[1.08] lg:mt-5 lg:text-[2.875rem] xl:text-5xl dark:text-white">
            <span className="block sm:inline">
              Digitize your business for{" "}
            </span>
            <span className="bg-linear-to-r from-emerald-600 via-teal-500 to-cyan-600 bg-clip-text font-semibold text-transparent dark:from-emerald-300 dark:via-teal-200 dark:to-cyan-300">
              growth.
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-pretty text-base leading-7 text-black/70 sm:mt-5 sm:text-lg sm:leading-8 lg:mt-3 lg:max-w-xl dark:text-white/70">
            NodeCraft helps you move from offline to online with a premium
            digital presence and smart systems—built for speed, clarity, and
            long-term growth.
          </p>

          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:items-center lg:mt-5">
            <div className="w-full rounded-full bg-linear-to-r from-emerald-400 via-cyan-400 to-indigo-500 p-[1.5px] shadow-[0_12px_40px_-8px_rgba(16,185,129,0.45),0_4px_16px_-4px_rgba(99,102,241,0.25)] sm:mx-0 sm:w-auto">
              <a
                href="mailto:ghoshsekhar6296@gmail.com?subject=NodeCraft%20%E2%80%94%20I%20want%20to%20share%20an%20idea&body=Hi%20NodeCraft%2C%0A%0AI%27d%20like%20to%20share%20an%20idea%3A%0A%0A-%20Business%20type%3A%0A-%20Goal%3A%0A-%20Timeline%3A%0A-%20Budget%20range%3A%0A%0AThanks!"
                className="group relative inline-flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-linear-to-b from-zinc-900 to-zinc-950 px-6 text-sm font-semibold text-white ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_20px_48px_-12px_rgba(16,185,129,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500/80 dark:from-zinc-100 dark:to-white dark:text-zinc-950 dark:ring-black/10 dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_20px_48px_-12px_rgba(16,185,129,0.25)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px rounded-full bg-linear-to-r from-emerald-500/0 via-cyan-400/20 to-indigo-500/0 opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100"
                />
                Share your idea
                <ArrowRightIcon className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
            <div className="w-full rounded-full bg-linear-to-r from-emerald-500/35 via-cyan-500/30 to-indigo-500/35 p-px shadow-[0_4px_24px_-4px_rgba(0,0,0,0.08)] dark:from-emerald-400/25 dark:via-cyan-400/20 dark:to-indigo-400/25 dark:shadow-[0_4px_28px_-6px_rgba(0,0,0,0.5)] sm:mx-0 sm:w-auto">
              <a
                href="#services"
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white/85 px-6 text-sm font-semibold text-zinc-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_40px_-12px_rgba(16,185,129,0.2),inset_0_1px_0_rgba(255,255,255,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500/70 dark:bg-zinc-950/75 dark:text-zinc-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-zinc-900/90 dark:hover:shadow-[0_12px_40px_-12px_rgba(34,211,238,0.15),inset_0_1px_0_rgba(255,255,255,0.08)]"
              >
                <span className="bg-linear-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent dark:from-emerald-300 dark:to-cyan-300">
                  See how we help
                </span>
              </a>
            </div>
          </div>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-black/65 dark:text-white/65 sm:mt-8 lg:mt-4">
            <li className="inline-flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-emerald-500" />
              Performance-first
            </li>
            <li className="inline-flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-emerald-500" />
              Clear communication
            </li>
            <li className="inline-flex items-center gap-2">
              <CheckIcon className="h-4 w-4 text-emerald-500" />
              Growth-focused delivery
            </li>
          </ul>

          <p className="mt-5 text-sm text-black/60 dark:text-white/60 sm:mt-6 lg:mt-3">
            Email:{" "}
            <a
              href="mailto:ghoshsekhar6296@gmail.com"
              className="font-medium text-black/80 underline underline-offset-4 decoration-black/20 transition-colors hover:text-black hover:decoration-black/40 dark:text-white/80 dark:decoration-white/20 dark:hover:text-white dark:hover:decoration-white/40"
            >
              ghoshsekhar6296@gmail.com
            </a>
          </p>
        </div>

        <div
          id="services"
          className="mx-auto mt-12 grid min-h-0 w-full max-w-5xl flex-shrink-0 scroll-mt-28 grid-cols-1 gap-3 sm:mt-16 sm:grid-cols-3 sm:gap-4 lg:mt-6 lg:gap-3"
        >
          {highlights.map((item, i) => (
            <div
              key={item.title}
              className="nc-card-rise group relative overflow-hidden rounded-3xl border border-black/8 bg-white/72 p-5 shadow-[0_4px_32px_-8px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.72)] ring-1 ring-black/[0.04] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-black/10 hover:bg-white/92 hover:shadow-[0_28px_60px_-18px_rgba(16,185,129,0.12),0_20px_48px_-16px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.85)] hover:ring-emerald-500/15 dark:border-white/9 dark:bg-white/[0.055] dark:shadow-[0_4px_44px_-10px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.07)] dark:ring-white/[0.06] dark:hover:border-white/14 dark:hover:bg-white/[0.09] dark:hover:shadow-[0_32px_64px_-20px_rgba(16,185,129,0.08),0_24px_56px_-16px_rgba(0,0,0,0.6)] dark:hover:ring-emerald-400/20 sm:p-6 lg:p-5"
              style={
                {
                  "--nc-delay": `${120 + i * 90}ms`,
                } as CSSProperties
              }
            >
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-linear-to-r ${item.bar} opacity-95 shadow-[0_0_20px_-2px_rgba(16,185,129,0.45)]`}
              />
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full ${item.glow} blur-3xl opacity-40 transition-opacity duration-500 group-hover:opacity-80`}
              />
              <div
                className={`pointer-events-none absolute -bottom-8 left-1/2 h-24 w-40 -translate-x-1/2 rounded-full ${item.glow} blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-55`}
              />
              <div className="relative flex items-start gap-3.5">
                <span
                  className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br ${item.iconBg} text-white shadow-[0_10px_26px_-6px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.35)] ring-2 ring-white/35 transition-[transform,box-shadow] duration-300 group-hover:scale-[1.07] group-hover:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.42)] dark:shadow-[0_10px_28px_-8px_rgba(0,0,0,0.65)] sm:h-11 sm:w-11`}
                  aria-hidden="true"
                >
                  <UserIcon className="h-5 w-5 drop-shadow-sm sm:h-[1.35rem] sm:w-[1.35rem]" />
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-white">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-white/65 lg:text-[13px] lg:leading-[1.5]">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </HeroSectionShell>
  );
}
