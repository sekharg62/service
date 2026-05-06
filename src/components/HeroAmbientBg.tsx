/**
 * Fills the hero section only (absolute inset-0).
 * Keeps gradients, mesh, grid, and noise cohesive—no fixed/parallax (avoids scroll/detach bugs).
 */
export function HeroAmbientBg() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0">
        <div className="nc-anim-orb-a absolute -left-[18%] top-[8%] h-[min(72vw,480px)] w-[min(72vw,480px)] rounded-full bg-linear-to-br from-emerald-400/28 via-cyan-400/14 to-transparent blur-3xl" />
        <div className="nc-anim-orb-b absolute -right-[12%] top-[22%] h-[min(65vw,420px)] w-[min(65vw,420px)] rounded-full bg-linear-to-bl from-indigo-500/24 via-violet-400/12 to-transparent blur-3xl" />
        <div className="nc-anim-glow-bottom absolute bottom-0 left-1/2 h-[min(45vh,360px)] w-[min(95vw,820px)] rounded-full bg-linear-to-t from-teal-500/18 via-cyan-500/8 to-transparent blur-3xl" />
      </div>

      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_50%_-15%,rgba(16,185,129,0.22),transparent_58%),radial-gradient(ellipse_55%_45%_at_0%_45%,rgba(34,211,238,0.14),transparent_55%),radial-gradient(ellipse_55%_45%_at_100%_38%,rgba(99,102,241,0.16),transparent_55%)]" />
        <div className="nc-anim-mesh-layer absolute inset-[-45%] opacity-[0.32] mix-blend-soft-light bg-[conic-gradient(from_200deg_at_50%_50%,rgba(16,185,129,0.16)_0deg,rgba(34,211,238,0.11)_130deg,rgba(99,102,241,0.14)_260deg,rgba(16,185,129,0.16)_360deg)] dark:opacity-[0.2]" />
      </div>

      <div className="absolute inset-0">
        {/* Square grid — clearer base lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.075)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.075)_1px,transparent_1px)] bg-size-[48px_48px] [mask-image:radial-gradient(ellipse_82%_74%_at_50%_44%,black,transparent)] opacity-[0.65] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_1px)] dark:opacity-[0.52]" />
        {/* Brighter grid + emerald tint near pointer (uses --nc-grid-x/y from HeroSectionShell) */}
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.32)_1px,transparent_1px),linear-gradient(to_bottom,rgba(5,150,105,0.2)_1px,transparent_1px)] bg-size-[48px_48px] opacity-[0.88] dark:bg-[linear-gradient(to_right,rgba(52,211,153,0.5)_1px,transparent_1px),linear-gradient(to_bottom,rgba(34,211,238,0.4)_1px,transparent_1px)] dark:opacity-[0.95] dark:mix-blend-screen"
          style={{
            maskImage:
              "radial-gradient(min(200px,30vw) circle at var(--nc-grid-x, 50%) var(--nc-grid-y, 42%), black 0%, transparent 76%)",
            WebkitMaskImage:
              "radial-gradient(min(200px,30vw) circle at var(--nc-grid-x, 50%) var(--nc-grid-y, 42%), black 0%, transparent 76%)",
          }}
        />
        {/* Soft halo at pointer for extra “lift” */}
        <div
          className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-300 dark:opacity-35 bg-[radial-gradient(min(180px,28vw)_circle_at_var(--nc-grid-x,50%)_var(--nc-grid-y,42%),rgba(16,185,129,0.16),transparent_70%)] dark:bg-[radial-gradient(min(180px,28vw)_circle_at_var(--nc-grid-x,50%)_var(--nc-grid-y,42%),rgba(34,211,238,0.14),transparent_68%)]"
          aria-hidden="true"
        />
        <div className="nc-anim-grid absolute inset-0 bg-[linear-gradient(118deg,rgba(0,0,0,0.04)_0%,transparent_40%,transparent_60%,rgba(0,0,0,0.03)_100%)] bg-size-[200%_200%] dark:bg-[linear-gradient(118deg,rgba(255,255,255,0.055)_0%,transparent_45%,transparent_55%,rgba(255,255,255,0.04)_100%)]" />
        <div
          className="nc-anim-noise-layer absolute inset-0 opacity-[0.38] mix-blend-overlay dark:opacity-[0.28]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "128px 128px",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--background)_0%,transparent_18%,transparent_72%,color-mix(in_oklab,var(--background)_94%,transparent)_100%)]" />
      </div>
    </div>
  );
}
