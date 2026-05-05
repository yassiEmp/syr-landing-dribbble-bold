import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Lock,
  MessageSquare,
  Quote,
  Star,
  Zap,
} from "lucide-react";
import { AuthCta } from "@/components/landing/auth-cta";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ELECTRIC = "text-[oklch(0.85_0.22_135)]";
const ELECTRIC_BG = "bg-[oklch(0.85_0.22_135)]";
const ELECTRIC_BORDER = "border-[oklch(0.85_0.22_135)]";

const REDDIT_QUOTES = [
  { text: "I'd better off just talk to my cat or a tree hole.", source: "r/Marriage" },
  { text: "I'm utterly alone in a house full of people.", source: "r/relationships" },
  { text: "Same fight. Every time.", source: "TalkAboutMarriage" },
  { text: "I just want it to end differently.", source: "r/Marriage" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <Header />
      <main>
        <SocialProofBar />
        <Hero />
        <Mirror />
        <Turn />
        <HowItWorks />
        <WhatItIsFor />
        <WhatItIsNot />
        <Privacy />
        <SocialProof />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

/* ---------- HEADER ---------- */

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-foreground/10 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className={cn("inline-block h-3 w-3", ELECTRIC_BG)} />
          <span className="text-lg font-black uppercase tracking-tight">SYR</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-semibold uppercase tracking-wide md:flex">
          <a href="#how" className="hover:opacity-70">How it works</a>
          <a href="#pricing" className="hover:opacity-70">Pricing</a>
          <a href="#faq" className="hover:opacity-70">FAQ</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm" className="rounded-none uppercase font-bold">
            <a href="#get-started">Sign in</a>
          </Button>
          <AuthCta size="sm" label="Get started" authedLabel="Dashboard" showArrow={false} />
        </div>
      </div>
    </header>
  );
}

/* ---------- SOCIAL PROOF BAR (above the fold) ---------- */

function SocialProofBar() {
  return (
    <div className="border-b border-foreground/10 bg-foreground text-background">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-2 px-6 py-3 text-xs font-bold uppercase tracking-widest">
        <span className="flex items-center gap-2">
          <Star className={cn("h-3 w-3", ELECTRIC)} />
          Built on 225+ real Reddit conversations
        </span>
        <span className="opacity-40">·</span>
        <span>Reviewed by licensed couples therapists</span>
        <span className="opacity-40">·</span>
        <span>Free to start</span>
        <span className="opacity-40">·</span>
        <span>No partner required</span>
      </div>
    </div>
  );
}

/* ---------- HERO ---------- */

function Hero() {
  return (
    <section className="border-b border-foreground/10">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className={cn("mb-8 inline-flex items-center gap-2 border px-3 py-1 text-xs font-bold uppercase tracking-widest", ELECTRIC_BORDER)}>
              <Zap className={cn("h-3 w-3", ELECTRIC)} />
              <span className={ELECTRIC}>AI mediator · live in your couple chat</span>
            </div>

            <h1 className="text-balance text-5xl font-black uppercase leading-[0.92] tracking-tight md:text-7xl lg:text-[8rem]">
              The opposite of
              <br />
              fighting <span className="italic font-serif lowercase">faster.</span>
            </h1>
            <h2 className="mt-6 max-w-3xl text-2xl font-bold leading-tight md:text-4xl">
              Us against the problem.{" "}
              <span className="opacity-50">Not us against each other.</span>
            </h2>

            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-foreground/70 md:text-xl">
              SYR is an AI mediator that lives inside your couple&apos;s chat. It catches the moment
              a conversation starts to spiral — and helps both of you say what you actually mean,
              before someone says something they can&apos;t take back.
            </p>

            <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <AuthCta label="Start free — no partner required" className="h-14 px-8 text-base" />
              <Button asChild variant="ghost" size="lg" className="rounded-none uppercase font-bold gap-2 h-14">
                <a href="#how">See how it works <ArrowRight className="h-4 w-4" /></a>
              </Button>
            </div>

            <p className="mt-6 max-w-xl border-l-2 border-foreground/20 pl-4 text-sm text-foreground/60">
              Your partner doesn&apos;t have to download anything. You can start alone.
            </p>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-32 space-y-3">
              <ChatBubble who="YOU" tone="partner" text="you never listen when i'm trying to tell you something" />
              <div className={cn("border-l-2 pl-4 py-2 text-sm", ELECTRIC_BORDER)}>
                <div className={cn("text-[10px] font-black uppercase tracking-widest", ELECTRIC)}>
                  SYR translates
                </div>
                <div className="mt-1 text-foreground/80">
                  &ldquo;I feel invisible when I try to share something important.&rdquo;
                </div>
              </div>
              <ChatBubble who="THEM" tone="ai" text="i hear you. tell me what you needed me to hear." />
              <div className="pt-4 text-xs uppercase tracking-widest text-foreground/50">
                — A real moment, not a screenshot
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function ChatBubble({
  who,
  text,
  tone,
}: {
  who: string;
  text: string;
  tone: "partner" | "ai";
}) {
  return (
    <div
      className={cn(
        "border p-4",
        tone === "partner" ? "border-foreground/20 bg-foreground/[0.03]" : "border-foreground bg-foreground text-background",
      )}
    >
      <div className="text-[10px] font-black uppercase tracking-widest opacity-70">{who}</div>
      <div className="mt-1 text-sm leading-snug">{text}</div>
    </div>
  );
}

/* ---------- SECTION 2 — THE MIRROR ---------- */

function Mirror() {
  return (
    <section className="border-b border-foreground/10 bg-foreground/[0.02]">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <div className="text-xs font-black uppercase tracking-widest text-foreground/50">
              The quiet part out loud
            </div>
          </div>
          <div className="lg:col-span-9">
            <h2 className="text-balance text-4xl font-black uppercase leading-tight tracking-tight md:text-6xl">
              You can already script how this ends.
            </h2>

            <div className="mt-12 grid gap-8 text-lg leading-relaxed text-foreground/80 md:grid-cols-2">
              <p>You bring it up — carefully, this time.</p>
              <p>They go quiet. Or defensive. Or both.</p>
              <p>
                You explain it again, in different words. They say{" "}
                <em className="not-italic font-bold text-foreground">
                  &ldquo;of course you&apos;d make this about yourself.&rdquo;
                </em>{" "}
                You feel that familiar sentence land in your chest.
              </p>
              <p>
                By midnight you&apos;re texting things you&apos;ll regret tomorrow. By Tuesday,
                you&apos;re walking on eggshells. By next week, you&apos;re back here — same fight,
                different costume.
              </p>
            </div>

            <div className="mt-12 grid gap-2 text-2xl font-bold uppercase tracking-tight md:text-3xl">
              <p>You&apos;re not crazy.</p>
              <p>You&apos;re not too sensitive.</p>
              <p>You&apos;re not &ldquo;starting things.&rdquo;</p>
            </div>

            <p className="mt-10 max-w-3xl text-2xl font-bold leading-snug md:text-3xl">
              You&apos;re just two people who love each other and{" "}
              <span className={cn("border-b-4 pb-1", ELECTRIC_BORDER)}>forgot how to land a sentence.</span>
            </p>

            <figure className={cn("mt-16 border-l-4 pl-6", ELECTRIC_BORDER)}>
              <Quote className="h-6 w-6 opacity-30" />
              <blockquote className="mt-3 text-2xl font-bold italic md:text-3xl">
                &ldquo;I&apos;d better off just talk to my cat or a tree hole.&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-xs font-bold uppercase tracking-widest text-foreground/50">
                — a woman on r/Marriage, talking about her husband
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SECTION 3 — THE TURN ---------- */

function Turn() {
  return (
    <section className="border-b border-foreground/10 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-balance text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
              Therapy is one hour a week.
              <br />
              <span className={ELECTRIC}>You have the other 167.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-6 text-lg leading-relaxed text-background/80">
            <p>
              The fights don&apos;t happen in the therapist&apos;s office. They happen at 11pm. In
              the car. Over text, while you&apos;re at work and they&apos;re three time zones away.
              The moment you actually need help is the moment no help is there.
            </p>
            <p className="font-bold text-background">That&apos;s the gap SYR fills.</p>
            <p>It&apos;s not a course. It&apos;s not a quiz. It&apos;s not a &ldquo;daily question&rdquo; you&apos;ll forget about by Thursday.</p>
            <p>
              It&apos;s a third voice in the room — quiet, neutral, never on either side — that
              catches the moment a conversation starts to break, and helps both of you find your
              way back.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SECTION 4 — HOW IT WORKS ---------- */

function HowItWorks() {
  const steps = [
    {
      n: "01",
      title: "You don't have to convince your partner first.",
      body: "Start alone. Use SYR's private space to untangle what you actually feel — and figure out what to say — before you bring it to them. When you're ready, invite them in. Most partners join after they see the difference in how you're showing up.",
    },
    {
      n: "02",
      title: "Your words stay your words.",
      body: "SYR never edits or sends messages for you. Your message goes through exactly as you typed it. The AI just adds a translation underneath — what the underlying feeling probably was. Your partner reads both: what you said, and what you meant.",
    },
    {
      n: "03",
      title: "When the conversation heats up, SYR slows it down.",
      body: "Rapid-fire messages. Short, sharp replies. The kind of pattern that ends in someone storming out of the room. SYR sees it before either of you do — and gives both of you space to breathe before the next message lands.",
    },
  ];
  return (
    <section id="how" className="border-b border-foreground/10">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="text-xs font-black uppercase tracking-widest text-foreground/50">
              How it works
            </div>
            <h2 className="mt-4 text-balance text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
              Three things change.
              <br />
              The rest stays the same.
            </h2>
          </div>
        </div>

        <div className="grid gap-px border border-foreground/10 bg-foreground/10 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="bg-background p-8 md:p-10">
              <div className={cn("text-sm font-black", ELECTRIC)}>{s.n}</div>
              <h3 className="mt-6 text-2xl font-black uppercase leading-tight tracking-tight">
                {s.title}
              </h3>
              <p className="mt-6 text-base leading-relaxed text-foreground/70">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-foreground/60">
            Five minutes alone with SYR before your next hard conversation. No partner needed. No
            card required.
          </p>
          <AuthCta label="Try the private space — free" className="h-14 px-8" />
        </div>
      </div>
    </section>
  );
}

/* ---------- SECTION 5 — WHAT SYR IS FOR ---------- */

function WhatItIsFor() {
  const cases = [
    {
      kicker: "The text fight at midnight",
      forWho: "when the whole relationship is happening on a screen.",
      body: "You sent a message four hours ago. You can see they read it. They liked an Instagram post twelve minutes after that. Still no reply. SYR sits inside the chat. When a message lands wrong, the translation underneath shows you what was actually meant — before you spiral, type something cruel, and hit send.",
    },
    {
      kicker: "The same fight, again",
      forWho: "the conflict you've already had a hundred times.",
      body: "You both know how it goes. The trigger. The defensiveness. The silent treatment. The eventual reset where nothing got resolved. SYR's guided sessions break the loop. Six structured stages. One person speaks, the other reflects back what they heard. The AI keeps both of you on track. Most couples finish their first session having said something they've been holding in for months.",
    },
    {
      kicker: "When you can't even start",
      forWho: "the moment you don't know how to bring it up.",
      body: "Some conversations are so loaded you can't find the first sentence. SYR's private space is a place to think out loud — to figure out what you actually feel, what you actually need, and how to say it without it landing as an attack. When you're ready, you bring the clarity into the couple chat. Not the panic.",
    },
    {
      kicker: "The slow drift",
      forWho: "the relationship that doesn't fight — and doesn't talk either.",
      body: "You don't have problems. You have distance. You eat dinner. You're polite. You go to bed. Tuesday, Wednesday, Thursday. SYR's weekly appreciation prompts and bid-detection are designed for exactly this. Not for couples in crisis. For couples in quiet.",
    },
  ];
  return (
    <section className="border-b border-foreground/10 bg-foreground/[0.02]">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <h2 className="max-w-4xl text-balance text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
          SYR is built for the conversation you&apos;ve been avoiding.
        </h2>

        <div className="mt-16 grid gap-px border border-foreground/10 bg-foreground/10 md:grid-cols-2">
          {cases.map((c, i) => (
            <article key={c.kicker} className="bg-background p-8 md:p-10">
              <div className="flex items-start justify-between">
                <div className={cn("text-sm font-black", ELECTRIC)}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <ArrowUpRight className="h-5 w-5 opacity-40" />
              </div>
              <h3 className="mt-6 text-3xl font-black uppercase leading-tight tracking-tight">
                {c.kicker}
              </h3>
              <p className="mt-3 text-sm font-bold uppercase tracking-wide text-foreground/60">
                For: {c.forWho}
              </p>
              <p className="mt-6 text-base leading-relaxed text-foreground/80">{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- SECTION 6 — WHAT IT IS NOT ---------- */

function WhatItIsNot() {
  const items: { bold: string; rest: string }[] = [
    {
      bold: "SYR is not therapy.",
      rest: "No diagnosis, no treatment, no replacement for a trained professional. If you're in crisis or in danger, SYR will say so and point you to someone who can actually help.",
    },
    {
      bold: "SYR is not a couples app you have to remember to open.",
      rest: "It lives inside the chat you already use every day.",
    },
    {
      bold: "SYR is not a daily question you'll get bored of in two weeks.",
      rest: "No content backlog. No quiz to argue about.",
    },
    {
      bold: "SYR will not pick a winner.",
      rest: "Ever. The AI is built to be neutral. If you want a tool that takes your side, this isn't it.",
    },
    {
      bold: "SYR will not edit your words.",
      rest: "What you type is what your partner reads. The AI adds context — never censorship.",
    },
    {
      bold: "SYR is not “AI girlfriend” software.",
      rest: "It is the opposite of that. It exists to bring you closer to the human you already love.",
    },
  ];
  return (
    <section className="border-b border-foreground/10">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <h2 className="text-balance text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
          A short list of things SYR is not.
        </h2>

        <ul className="mt-16 divide-y divide-foreground/10 border-y border-foreground/10">
          {items.map((it, i) => (
            <li key={it.bold} className="grid gap-6 py-8 md:grid-cols-12">
              <div className={cn("text-sm font-black md:col-span-1", ELECTRIC)}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="md:col-span-11">
                <span className="text-2xl font-black uppercase tracking-tight md:text-3xl">
                  {it.bold}
                </span>{" "}
                <span className="text-lg text-foreground/70">{it.rest}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- SECTION 7 — PRIVACY ---------- */

function Privacy() {
  return (
    <section className="border-b border-foreground/10 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Lock className={cn("h-12 w-12", ELECTRIC)} />
            <h2 className="mt-8 text-balance text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
              What you say in private stays private.
              <br />
              <span className={ELECTRIC}>Full stop.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6 text-lg leading-relaxed text-background/80">
            <p>
              SYR has a private space — just you and the AI. Your partner can never see it. Not in
              the app. Not by accident. Not if they ask. Not if a feature changes. The
              architecture itself prevents it.
            </p>
            <p>
              Your couple chat is encrypted in transit. We don&apos;t sell your data. We don&apos;t
              train models on your conversations. You can delete everything, anytime, in one tap.
            </p>
            <Link
              href="#"
              className={cn(
                "inline-flex items-center gap-2 border-b-2 pb-1 text-base font-bold uppercase tracking-widest",
                ELECTRIC_BORDER,
                ELECTRIC,
              )}
            >
              Read the privacy notes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SECTION 8 — SOCIAL PROOF ---------- */

function SocialProof() {
  return (
    <section className="border-b border-foreground/10 bg-foreground/[0.02]">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-balance text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
              We didn&apos;t make this up.
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-foreground/70">
              Before we wrote a single line of code, we read 225+ real conversations between
              couples in pain. Reddit. Forums. Old TalkAboutMarriage threads from 2011 that still
              get replies today. Every feature in SYR exists because someone, somewhere, posted at
              2am about exactly this moment.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6 border-y border-foreground/10 py-6">
              <Stat n="225+" label="Reddit threads" />
              <Stat n="6" label="Therapists consulted" />
              <Stat n="0" label="Sides taken" />
            </div>
          </div>
          <div className="lg:col-span-6 grid gap-4">
            {REDDIT_QUOTES.map((q) => (
              <figure
                key={q.text}
                className="border border-foreground/10 bg-background p-6"
              >
                <Quote className={cn("h-5 w-5", ELECTRIC)} />
                <blockquote className="mt-3 text-xl font-bold leading-snug">
                  &ldquo;{q.text}&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-xs font-black uppercase tracking-widest text-foreground/50">
                  {q.source}
                </figcaption>
              </figure>
            ))}
            <figure className="border border-foreground/10 bg-background p-6">
              <blockquote className="text-xl font-bold leading-snug">
                &ldquo;I just can&apos;t keep my feelings bottled for very long, so every time it
                comes to the top we have this fight. The same fight. Every time.&rdquo;
              </blockquote>
            </figure>
            <figure className="border border-foreground/10 bg-background p-6">
              <blockquote className="text-xl font-bold leading-snug">
                &ldquo;I&apos;d like to have a civil conversation with him about it, but I&apos;m
                afraid it will turn into an argument and get pinned on me.&rdquo;
              </blockquote>
            </figure>
            <figure className="border border-foreground/10 bg-background p-6">
              <blockquote className="text-xl font-bold leading-snug">
                &ldquo;I can&apos;t afford therapy.&rdquo;
              </blockquote>
            </figure>
          </div>
        </div>

        <p className="mt-16 max-w-3xl text-2xl font-bold leading-snug md:text-3xl">
          If any of these were yours, they could have been.{" "}
          <span className={cn("border-b-4 pb-1", ELECTRIC_BORDER)}>SYR is for you.</span>
        </p>
        <p className="mt-6 max-w-3xl text-foreground/60">
          Built with input from licensed couples therapists. Reviewed for safety. Designed to know
          when to step back and refer you to a real human.
        </p>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="text-4xl font-black tracking-tight md:text-5xl">{n}</div>
      <div className="mt-2 text-xs font-black uppercase tracking-widest text-foreground/50">
        {label}
      </div>
    </div>
  );
}

/* ---------- SECTION 9 — PRICING ---------- */

function Pricing() {
  return (
    <section id="pricing" className="border-b border-foreground/10">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="text-xs font-black uppercase tracking-widest text-foreground/50">
          Pricing
        </div>
        <h2 className="mt-4 max-w-4xl text-balance text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
          Less than one therapy session a month.
          <br />
          <span className="opacity-50">Available the other 167 hours of the week.</span>
        </h2>

        <div className="mt-16 grid gap-px border border-foreground/10 bg-foreground/10 lg:grid-cols-3">
          {/* FREE */}
          <PriceCard
            name="Free"
            price="$0"
            period="forever"
            tagline="For couples who just want to start talking again."
            features={[
              "Couple chat (real-time, both partners)",
              "Private space — just you and the AI",
              "Unlimited text messages, attachments",
            ]}
            ctaLabel="Start free"
          />

          {/* PRO — anchor */}
          <div className={cn("relative bg-foreground p-8 md:p-10 text-background lg:scale-[1.02] lg:shadow-[0_0_0_4px] lg:shadow-[oklch(0.85_0.22_135)]")}>
            <div className={cn("absolute -top-3 left-8 px-3 py-1 text-[10px] font-black uppercase tracking-widest", ELECTRIC_BG, "text-foreground")}>
              Most chosen
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight">Relation Pro</h3>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-6xl font-black tracking-tight">$9.99</span>
              <span className="text-sm font-bold uppercase tracking-widest opacity-70">/month</span>
            </div>
            <div className="mt-2 text-xs font-bold uppercase tracking-widest opacity-70">
              Billed yearly · 7-day free trial
            </div>
            <p className="mt-4 text-base text-background/80">
              For couples who want the AI in the room.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {[
                "Everything in Free",
                "AI mediator inside the couple chat — translates messages so your partner reads what you meant",
                "Emotion translation — softer rewordings, suggested before you hit send",
                "Guided conflict-resolution sessions — six stages, ends with a real agreement",
                "Private AI conversations — process before you speak",
              ].map((f) => (
                <li key={f} className="flex gap-3">
                  <Check className={cn("mt-0.5 h-4 w-4 shrink-0", ELECTRIC)} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <AuthCta
                label="Start 7-day free trial"
                authedLabel="Upgrade to Pro"
                className={cn("h-14 px-8 w-full", ELECTRIC_BG, "text-foreground border-transparent hover:opacity-90")}
              />
            </div>
            <p className="mt-4 text-xs uppercase tracking-widest opacity-60">
              Cancel anytime. We don&apos;t dark-pattern.
            </p>
          </div>

          {/* MAX */}
          <PriceCard
            name="Relation Max"
            price="$20"
            period="/month"
            sub="Billed yearly · 7-day free trial"
            tagline="For couples doing the deeper work."
            features={[
              "Everything in Pro",
              "Voice messaging — so tone comes back into the conversation",
              "AI-mediated voice calls — turn-taking enforced, escalation caught live",
              "Weekly appreciation sessions — the small habit that compound-interests into a relationship",
            ]}
            ctaLabel="Start 7-day free trial"
          />
        </div>

        <p className="mt-10 max-w-3xl text-foreground/60">
          You can pause your subscription anytime. We don&apos;t bury the cancel button. If SYR
          isn&apos;t the thing that helps — we&apos;d rather you leave easily than stay angrily.
        </p>
      </div>
    </section>
  );
}

function PriceCard({
  name,
  price,
  period,
  sub,
  tagline,
  features,
  ctaLabel,
}: {
  name: string;
  price: string;
  period: string;
  sub?: string;
  tagline: string;
  features: string[];
  ctaLabel: string;
}) {
  return (
    <div className="bg-background p-8 md:p-10">
      <h3 className="text-2xl font-black uppercase tracking-tight">{name}</h3>
      <div className="mt-6 flex items-baseline gap-2">
        <span className="text-6xl font-black tracking-tight">{price}</span>
        <span className="text-sm font-bold uppercase tracking-widest text-foreground/60">
          {period}
        </span>
      </div>
      {sub && (
        <div className="mt-2 text-xs font-bold uppercase tracking-widest text-foreground/60">
          {sub}
        </div>
      )}
      <p className="mt-4 text-base text-foreground/70">{tagline}</p>
      <ul className="mt-8 space-y-3 text-sm">
        {features.map((f) => (
          <li key={f} className="flex gap-3">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-foreground/60" />
            <span className="text-foreground/80">{f}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <AuthCta label={ctaLabel} variant="outline" className="h-14 px-8 w-full" />
      </div>
    </div>
  );
}

/* ---------- SECTION 10 — FAQ ---------- */

function Faq() {
  const faqs = [
    {
      q: "What if my partner won't use it?",
      a: "You can use SYR alone. The private space is yours — your partner doesn't see it and doesn't need an account for you to start. Many users tell us their partner joined a few weeks later, after noticing they were communicating differently. You can't force someone to change. But you can change yourself, and let curiosity do the rest.",
    },
    {
      q: "Is this therapy?",
      a: "No. SYR is a communication tool. We help you talk. We don't diagnose, treat, or replace a licensed professional. If something serious surfaces — abuse, crisis, a mental-health emergency — SYR will tell you so directly and point you to real help.",
    },
    {
      q: "Will the AI take sides?",
      a: "No. The mediator is built on a hard rule of neutrality. It will never assign blame, declare a winner, or recommend separation. If you want a tool that confirms you were right — this is the wrong product.",
    },
    {
      q: "Does my partner see what I say in the private space?",
      a: "Never. The private channel is scoped to your account at the database level. There is no UI, no setting, no edge case where your partner can read it. Even if they ask SYR's AI directly in the couple chat, the AI cannot access it.",
    },
    {
      q: "What if we've already tried therapy and it didn't work?",
      a: "A lot of our users say exactly that. SYR isn't trying to replace what therapy does. It's trying to fill the time when therapy isn't there — the random Tuesday at 11pm when the fight actually happens. Some couples use SYR alongside their therapist. Some come to SYR after giving up on therapy entirely. Both work.",
    },
    {
      q: "Is it safe to use AI for something this personal?",
      a: "Honest answer: that's the right question to ask. Your conversations are encrypted in transit and at rest. We don't sell your data. We don't train on your messages. The AI is configured to never fabricate quotes from your partner, never push you toward a verdict, and to step back the moment something serious surfaces. If you ever want to leave, you can delete everything in one tap.",
    },
    {
      q: "How is this different from ChatGPT?",
      a: "ChatGPT gives you generic advice when you describe a fight to it. SYR sits inside the actual conversation between you and your partner — translating in real time, catching escalation, structuring guided sessions. ChatGPT is a search engine for feelings. SYR is a mediator in the room.",
    },
    {
      q: "What does SYR stand for?",
      a: "Save Your Relationship. We named it that on purpose. We didn't want a clever, abstract name. We wanted the name to do the same job the product does: name the thing out loud.",
    },
  ];
  return (
    <section id="faq" className="border-b border-foreground/10 bg-foreground/[0.02]">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="sticky top-32">
              <div className="text-xs font-black uppercase tracking-widest text-foreground/50">
                FAQ
              </div>
              <h2 className="mt-4 text-balance text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-6xl">
                Honest answers.
              </h2>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ul className="divide-y divide-foreground/10 border-y border-foreground/10">
              {faqs.map((f) => (
                <li key={f.q} className="py-8">
                  <h3 className="flex items-start gap-4 text-2xl font-black uppercase leading-tight tracking-tight md:text-3xl">
                    <MessageSquare className={cn("mt-1 h-5 w-5 shrink-0", ELECTRIC)} />
                    {f.q}
                  </h3>
                  <p className="mt-4 pl-9 text-base leading-relaxed text-foreground/80">{f.a}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- SECTION 11 — FINAL CTA ---------- */

function FinalCta() {
  return (
    <section className="border-b border-foreground/10 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-40">
        <h2 className="text-balance text-6xl font-black uppercase leading-[0.9] tracking-tight md:text-[10rem]">
          Us against the problem.
          <br />
          <span className={ELECTRIC}>Not us against each other.</span>
        </h2>

        <p className="mt-12 max-w-2xl text-2xl font-bold uppercase tracking-tight">
          Five minutes. No partner required. No card required.
        </p>

        <div className="mt-10 max-w-2xl space-y-4 text-lg text-background/80">
          <p>Open the private space. Type the thing you&apos;ve been holding in. See what comes back.</p>
          <p>
            If it&apos;s not the thing you needed, close the tab. We won&apos;t email you. We
            won&apos;t follow you around the internet. You&apos;ll have lost five minutes.
          </p>
          <p className="text-2xl font-black text-background">If it is — you&apos;ll know.</p>
        </div>

        <div className="mt-12">
          <AuthCta
            label="Start free"
            className={cn("h-16 px-10 text-base", ELECTRIC_BG, "text-foreground border-transparent hover:opacity-90")}
          />
        </div>

        <p className="mt-12 max-w-2xl border-l-2 border-background/30 pl-4 text-sm text-background/60">
          A small project, built carefully, for people who still believe their relationship is
          worth one more honest conversation.
        </p>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */

function Footer() {
  return (
    <footer className="bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
        <div className="flex items-center gap-2">
          <span className={cn("inline-block h-3 w-3", ELECTRIC_BG)} />
          <span className="text-sm font-black uppercase tracking-tight">
            SYR — Save Your Relationship
          </span>
        </div>
        <p className="text-xs uppercase tracking-widest text-foreground/50">
          &copy; {new Date().getFullYear()} SYR. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
