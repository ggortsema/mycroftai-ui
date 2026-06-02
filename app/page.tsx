import Image from "next/image";

const navItems = [
  { label: "Focus", href: "#focus" },
  { label: "StyxCD", href: "#styxcd" },
  { label: "Principles", href: "#principles" },
  { label: "Contact", href: "#contact" }
];

const capabilities = [
  "Platform engineering",
  "CI/CD modernization",
  "Deployment orchestration",
  "Cloud infrastructure automation",
  "Observability and reliability",
  "Workflow orchestration and intelligent tooling"
];

const principles = [
  {
    title: "Operational reality first",
    body:
      "Architectures should be understandable, observable, recoverable, and useful to the teams that operate them."
  },
  {
    title: "Automation with accountability",
    body:
      "Good platforms reduce friction without hiding ownership, approval paths, rollback behavior, or production risk."
  },
  {
    title: "AI as engineering leverage",
    body:
      "AI-assisted workflows are most valuable when paired with clear constraints, human review, and practical delivery judgment."
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090b0f] text-[#f5f3ee]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.10),transparent_32%),radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.06),transparent_24%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-white/15" />

        <header className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03]">
              <Image
                src="/mycroftai-logo-transparent.png"
                alt="MycroftAI logo"
                width={36}
                height={36}
                className="h-8 w-8 object-contain"
                priority
              />
            </div>
            <span className="text-sm font-semibold tracking-[0.28em] text-white">
              MYCROFTAI
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-white/65 md:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
        </header>

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-16 lg:px-8 lg:pb-32 lg:pt-24">
          <div className="max-w-5xl">
            <div className="mb-8 inline-flex rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/62">
              Independent platform engineering and orchestration consulting
            </div>

            <h1 className="max-w-5xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
              Developer systems built for speed, clarity, and operational control.
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-white/68">
              MycroftAI focuses on platform engineering, deployment automation,
              cloud infrastructure, observability, and AI-assisted workflows for teams
              that need practical systems rather than hype.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="rounded-full bg-[#f5f3ee] px-6 py-3 text-center text-sm font-semibold text-[#090b0f] transition hover:bg-white"
              >
                Contact MycroftAI
              </a>
              <a
                href="#styxcd"
                className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/5"
              >
                View current work
              </a>
            </div>
          </div>

          <div className="mt-18 grid gap-4 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability) => (
              <div
                key={capability}
                className="rounded-2xl border border-white/10 bg-white/[0.035] px-5 py-4 text-sm text-white/72"
              >
                {capability}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="focus" className="border-y border-white/10 bg-white/[0.025]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-white/42">
              Focus
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Useful platform work for complex delivery environments.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-white/66">
            <p>
              MycroftAI is oriented around the kind of engineering work that helps
              product teams move: CI/CD systems, infrastructure automation, workflow
              orchestration, reliability, and developer experience.
            </p>
            <p>
              The emphasis is on grounded technical execution: making systems easier
              to ship, observe, operate, and evolve.
            </p>
          </div>
        </div>
      </section>

      <section id="styxcd" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-white/42">
              Current Build
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              StyxCD: YAML-driven orchestration for deployment workflows.
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/65">
              StyxCD is an active platform engineering project exploring how
              application definitions, infrastructure plans, build stages, and
              observability signals can be orchestrated through explicit workflows.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-5">
            <div className="rounded-2xl border border-white/10 bg-black/45 p-6 font-mono text-sm text-white/72">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4 text-white/40">
                <span>workflow.yaml</span>
                <span>cloud_workflow</span>
              </div>
              <pre className="overflow-x-auto leading-7">
{`release:
  name: johnny-platform-release
workflow: cloud_workflow

applications:
  spring:
    - name: styxcd-orchestrator
      build:
        type: gradle

infrastructure:
  target: ecs-fargate

observability:
  logs: structured-json
  backend: loki`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      <section id="principles" className="border-y border-white/10 bg-[#f5f3ee] text-[#090b0f]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-black/45">
            Principles
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {principles.map((principle) => (
              <article key={principle.title} className="rounded-3xl border border-black/10 bg-white p-7">
                <h3 className="text-xl font-semibold">{principle.title}</h3>
                <p className="mt-4 leading-7 text-black/62">{principle.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 md:p-12">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-white/42">
              Contact
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Platform engineering, consulting, and architecture conversations.
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/65">
              For contract, consulting, or engineering leadership conversations,
              reach out directly.
            </p>
            <a
              href="mailto:grant.gortsema@mycroftai.org"
              className="mt-8 inline-flex rounded-full bg-[#f5f3ee] px-6 py-3 text-sm font-semibold text-[#090b0f] transition hover:bg-white"
            >
              grant.gortsema@mycroftai.org
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/38">
        © {new Date().getFullYear()} MycroftAI LLC. Platform engineering and orchestration consulting.
      </footer>
    </main>
  );
}
