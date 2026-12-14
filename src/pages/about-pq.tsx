import React from 'react';
import { Sparkles, Award, Users, Zap, Shield, Star, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/homedesign/Footer';

// Pocket Quest theme (same as home-pq / members-v3 / events-pq): cream canvas,
// PP Pangaia serif display with italic purple accents, Switzer body.
// Content ported from the legacy About page: creed, virtues, chronicles.
const pangaia: React.CSSProperties = { fontFamily: "'PP Pangaia', Georgia, serif" };
const switzer: React.CSSProperties = { fontFamily: "'Switzer', -apple-system, sans-serif" };

const primaryBtn =
  'inline-flex items-center gap-2 rounded-full bg-[#ecd0f6] px-7 py-3.5 text-[15px] font-semibold text-[#1b1022] shadow-[0_10px_24px_rgba(109,77,119,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f4e5f9]';

const ghostBtn =
  'inline-flex items-center gap-2 rounded-full border border-[#3e342a30] px-7 py-3.5 text-[15px] font-semibold text-[#24201f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/60';

const darkGhostBtn =
  'inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-[15px] font-semibold text-[#f4edf4] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10';

const virtues = [
  { title: 'Sorcery', desc: 'Weaving innovation from the void', Icon: Sparkles },
  { title: 'Mastery', desc: 'Pursuing the highest tier of craft', Icon: Award },
  { title: 'Alliance', desc: 'United in our quest for glory', Icon: Users },
  { title: 'Ascension', desc: 'Continuously leveling up our skills', Icon: Zap },
  { title: 'Honor', desc: 'Transparent and true to the code', Icon: Shield },
  { title: 'Legend', desc: 'Creating artifacts that stand the test of time', Icon: Star },
];

const chronicles = [
  {
    era: 'Age of Origin',
    title: 'The Awakening',
    desc: 'Emerging from the Byte Bash Blitz realm, a fellowship of developers united by a vision of greatness.',
  },
  {
    era: 'Era of Identity',
    title: 'Naming the Star',
    desc: 'We discovered our true name: Aura-7F. A guiding light with maximum hexadecimal potential.',
  },
  {
    era: 'The Expansion',
    title: 'Gathering the Guild',
    desc: 'New wizards and warriors joined our ranks, each adding their unique magic to our collective power.',
  },
  {
    era: 'Current Era',
    title: 'Eternal Quest',
    desc: 'We continue to forge legends in the digital void, spreading our light to every corner of the web.',
  },
];

/* ---------------- shared bits ---------------- */

function SectionHeading({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6d5477]">
          {eyebrow}
        </p>
        <h2 style={pangaia} className="mt-3 text-4xl font-light tracking-[-0.02em] text-[#24201f] sm:text-5xl">
          {title}
        </h2>
        {sub && <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#716a63]">{sub}</p>}
      </div>
      <div className="hidden h-px flex-1 bg-gradient-to-r from-[#c9b7a1] to-transparent sm:block" />
    </div>
  );
}

/* ---------------- page ---------------- */

export default function AboutPq() {
  return (
    <div style={switzer} className="relative min-h-screen w-full bg-[#f3f0e9] text-[#24201f]">
      {/* warm radial glow, same treatment as the members-v3 canvas */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 55% at 50% 0%, #e6ddd7 0%, transparent 60%), radial-gradient(ellipse 70% 40% at 85% 100%, #e9e2ef 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      <main className="relative z-10 mx-auto w-full max-w-[1200px] px-5 pb-24 pt-36 sm:px-8">
        {/* ------- hero ------- */}
        <section className="mt-4 grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6d5477]">
              BashClan 1 · Byte Bash Blitz
            </p>
            <h1
              style={pangaia}
              className="mt-4 text-[clamp(52px,7vw,100px)] font-light leading-[0.98] tracking-[-0.03em] text-[#24201f]"
            >
              The essence of <em className="italic text-[#6d5477]">Aura-7F</em>
            </h1>
            <p className="mt-6 max-w-[540px] text-base leading-relaxed text-[#716a63]">
              Forged in the fires of competition and united by a shared vision, we are more than
              a clan. We are a digital constellation — BashClan 1 of 4 in Byte Bash Blitz, home
              of the Bashers.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/members-v3" className={primaryBtn}>
                Meet the Clan
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
              <Link to="/events-pq" className={ghostBtn}>
                See Events
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
            </div>
          </div>

          <img
            src="/logonew.png"
            alt="Aura-7F logo"
            className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-lg"
          />
        </section>

        {/* ------- the creed ------- */}
        <section className="mt-24">
          <div className="rounded-[28px] border border-[#bca0c222] bg-white/55 px-6 py-12 text-center shadow-[0_18px_40px_rgba(109,77,119,0.10)] backdrop-blur-sm sm:px-12">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#ecd0f6]/70 text-[#6d5477]">
              <Shield className="h-5 w-5" strokeWidth={2.25} />
            </span>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6d5477]">
              The Creed
            </p>
            <blockquote
              style={pangaia}
              className="mx-auto mt-4 max-w-[720px] text-3xl font-light italic leading-snug tracking-[-0.01em] text-[#24201f] sm:text-4xl"
            >
              “Like a celestial body that burns brightest in the vast cosmos,{' '}
              <span className="text-[#6d5477]">Aura-7F</span> represents the pinnacle of energy
              in the digital universe.”
            </blockquote>
            <div className="mx-auto mt-8 h-px w-56 bg-gradient-to-r from-transparent via-[#b28dd6aa] to-transparent" />
            <p className="mx-auto mt-8 max-w-[560px] text-[15px] leading-relaxed text-[#716a63]">
              We believe that true magic happens when brilliant minds unite under a shared
              constellation. Our name is our bond: to reach the limit (7F) and shine eternally
              (Aura).
            </p>
          </div>
        </section>

        {/* ------- virtues ------- */}
        <section className="mt-24">
          <SectionHeading
            eyebrow="Clan Principles"
            title={
              <>
                Virtues of the <em className="italic text-[#6d5477]">Order</em>
              </>
            }
            sub="The ancient laws that bind our fellowship."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {virtues.map(({ title, desc, Icon }) => (
              <article
                key={title}
                className="group relative overflow-hidden rounded-3xl border border-[#bca0c222] bg-white/55 p-8 text-center shadow-[0_14px_30px_rgba(109,77,119,0.08)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#b28dd6aa] hover:shadow-[0_20px_40px_rgba(109,77,119,0.14)]"
              >
                <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#ecd0f6]/70 text-[#6d5477] transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-5 w-5" strokeWidth={2.25} />
                </span>
                <h3 style={pangaia} className="relative mt-5 text-2xl font-light uppercase tracking-[-0.01em] text-[#24201f]">
                  {title}
                </h3>
                <p className="relative mt-2.5 text-[15px] leading-relaxed text-[#716a63]">{desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ------- chronicles ------- */}
        <section className="mt-24">
          <SectionHeading
            eyebrow="Clan History"
            title={
              <>
                The <em className="italic text-[#6d5477]">Chronicles</em>
              </>
            }
            sub="From the first spark to the eternal flame."
          />
          <div className="mt-4">
            {chronicles.map((c) => (
              <article key={c.title} className="border-t border-[#3e342a1a] py-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6d5477]">
                  {c.era}
                </p>
                <h3 style={pangaia} className="mt-2 text-[28px] font-light leading-snug text-[#24201f]">
                  {c.title}
                </h3>
                <p className="mt-2 max-w-[640px] text-sm leading-relaxed text-[#5b4632]">
                  {c.desc}
                </p>
              </article>
            ))}
            <div className="border-t border-[#3e342a1a]" />
          </div>
        </section>

        {/* ------- CTA ------- */}
        <section
          className="relative mt-24 overflow-hidden rounded-[28px] px-7 py-14 text-center shadow-[0_30px_60px_rgba(23,17,29,0.35)] sm:px-12"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(115,86,108,0.35), transparent 65%), linear-gradient(135deg, #211824, #18111d)',
          }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#bba5c7]">
            Continue the quest
          </p>
          <h2 style={pangaia} className="mx-auto mt-4 max-w-[560px] text-4xl font-light leading-[1.02] tracking-[-0.02em] text-[#f4edf4] sm:text-5xl">
            Meet the <em className="italic text-[#d2b6e2]">Bashers</em>
          </h2>
          <p className="mx-auto mt-4 max-w-[480px] text-[15px] leading-relaxed text-[#bcadbf]">
            Wars, hackathons and live quizzes. Bring your build to the gates and take your seat
            among the clan.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link to="/members-v3" className={primaryBtn}>
              Meet the Clan
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
            <a
              href="https://discord.gg/TpEDzzBPf"
              target="_blank"
              rel="noreferrer"
              className={darkGhostBtn}
            >
              Join on Discord
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
