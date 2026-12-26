import React, { useEffect, useState } from 'react';
import { Star, Zap, Clock, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/homedesign/Footer';

// Pocket Quest theme (same as members-v3 preview): cream canvas, PP Pangaia
// serif display with italic purple accents, Switzer body, lavender pills.
// Only the strongest NewHome sections, kept minimal.
const pangaia: React.CSSProperties = { fontFamily: "'PP Pangaia', Georgia, serif" };
const switzer: React.CSSProperties = { fontFamily: "'Switzer', -apple-system, sans-serif" };

const LEGACY_START_DATE = new Date('2025-09-08T00:00:00');

/* ---------------- shared bits ---------------- */

const primaryBtn =
  'inline-flex items-center gap-2 rounded-full bg-[#ecd0f6] px-7 py-3.5 text-[15px] font-semibold text-[#1b1022] shadow-[0_10px_24px_rgba(109,77,119,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f4e5f9]';

const ghostBtn =
  'inline-flex items-center gap-2 rounded-full border border-[#3e342a30] px-7 py-3.5 text-[15px] font-semibold text-[#24201f] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/60';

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

function LegacyCounter() {
  const calc = () => {
    const diff = Date.now() - LEGACY_START_DATE.getTime();
    const seconds = Math.floor((diff / 1000) % 60);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const daysTotal = Math.floor(diff / (1000 * 60 * 60 * 24));
    return {
      years: Math.floor(daysTotal / 365),
      months: Math.floor((daysTotal % 365) / 30),
      days: Math.floor((daysTotal % 365) % 30),
      hours,
      minutes,
      seconds,
    };
  };

  const [t, setT] = useState(calc);

  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { value: t.years, label: 'Years' },
    { value: t.months, label: 'Months' },
    { value: t.days, label: 'Days' },
    { value: t.hours, label: 'Hours' },
    { value: t.minutes, label: 'Minutes' },
    { value: t.seconds, label: 'Seconds', pulse: true },
  ];

  return (
    <div className="rounded-[28px] border border-[#bca0c222] bg-white/55 px-6 py-10 text-center shadow-[0_18px_40px_rgba(109,77,119,0.10)] backdrop-blur-sm sm:px-10">
      <span className="inline-flex items-center gap-2 rounded-full border border-[#b28dd655] bg-[#ecd0f6]/50 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6d5477]">
        <Clock className="h-3.5 w-3.5" strokeWidth={2.5} />
        The Eternal Pulse
      </span>
      <h3 style={pangaia} className="mt-4 text-4xl font-light tracking-[-0.02em] text-[#24201f]">
        Legacy <em className="italic text-[#6d5477]">Stone</em>
      </h3>
      <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a7e74]">
        Time elapsed since the ignition of the first spark
      </p>
      <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-3 md:grid-cols-6">
        {units.map((u) => (
          <div key={u.label}>
            <p
              style={pangaia}
              className={`text-4xl font-light tabular-nums text-[#24201f] ${u.pulse ? 'animate-pulse' : ''}`}
            >
              {u.value.toString().padStart(2, '0')}
            </p>
            <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a7e74]">
              {u.label}
            </p>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-8 h-px w-56 bg-gradient-to-r from-transparent via-[#b28dd6aa] to-transparent" />
    </div>
  );
}

/* ---------------- page ---------------- */

export default function HomePq() {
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


      <main className="relative z-10 w-full px-5 pb-24 pt-36 sm:px-10 lg:px-16">
        {/* ------- hero ------- */}
        <section className="mt-4 grid items-end gap-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6d5477]">
              Welcome to the village
            </p>
            <h1
              style={pangaia}
              className="mt-4 text-[clamp(52px,7vw,100px)] font-light leading-[0.98] tracking-[-0.03em] text-[#24201f]"
            >
              Seven virtues. One <em className="italic text-[#6d5477]">legend</em>.
            </h1>
            <p className="mt-6 max-w-[540px] text-base leading-relaxed text-[#716a63]">
              A clan of dedicated raiders and strategists. We climb the leaderboards together,
              one war win at a time.
            </p>
            <p className="mt-4 text-[13px] font-medium text-[#5e4a67]">
              New here? The captains save new bashers a seat — always.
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

          {/* village illustration — image only, blends into the cream canvas */}
          <img
            src="/landing.png"
            alt="Aura-7F pocket village"
            className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-xl"
          />
        </section>


        {/* ------- meaning of Aura & 7F ------- */}
        <section className="mt-24">
          <SectionHeading
            eyebrow="Clan Identity"
            title={
              <>
                Aura <em className="italic text-[#6d5477]">&</em> 7F
              </>
            }
            sub="The radiant energy and the pinnacle of hexadecimal potential — the two halves of our name."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <article className="group relative overflow-hidden rounded-3xl border border-[#bca0c222] bg-white/55 p-8 shadow-[0_14px_30px_rgba(109,77,119,0.08)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#b28dd6aa] hover:shadow-[0_20px_40px_rgba(109,77,119,0.14)]">
              <Star className="absolute -right-6 -top-6 h-28 w-28 rotate-12 text-[#6d5477]/10 transition-transform duration-500 group-hover:rotate-45" strokeWidth={1.5} />
              <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#ecd0f6]/70 text-[#6d5477] transition-transform duration-300 group-hover:scale-110">
                <Star className="h-5 w-5" strokeWidth={2.25} />
              </span>
              <h3 style={pangaia} className="relative mt-5 text-3xl font-light text-[#24201f]">
                Aura
              </h3>
              <p className="relative mt-2.5 text-[15px] leading-relaxed text-[#716a63]">
                The radiant energy that emanates from our collective mastery, illuminating the
                digital void with maximum positive energy.
              </p>
            </article>

            <article className="group relative overflow-hidden rounded-3xl border border-[#bca0c222] bg-white/55 p-8 shadow-[0_14px_30px_rgba(109,77,119,0.08)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#b28dd6aa] hover:shadow-[0_20px_40px_rgba(109,77,119,0.14)]">
              <Zap className="absolute -right-6 -top-6 h-28 w-28 -rotate-12 text-[#6d5477]/10 transition-transform duration-500 group-hover:-rotate-45" strokeWidth={1.5} />
              <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#ecd0f6]/70 text-[#6d5477] transition-transform duration-300 group-hover:scale-110">
                <Zap className="h-5 w-5" strokeWidth={2.25} />
              </span>
              <h3 style={pangaia} className="relative mt-5 text-3xl font-light text-[#24201f]">
                7F
              </h3>
              <p className="relative mt-2.5 text-[15px] leading-relaxed text-[#716a63]">
                The pinnacle of hexadecimal energy. A sacred symbol representing the absolute
                limit of positive potential and craft — sevenfold, always.
              </p>
            </article>
          </div>
        </section>


        {/* ------- legacy stone timer ------- */}
        <section className="mt-24">
          <LegacyCounter />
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
            Party invite
          </p>
          <h2 style={pangaia} className="mx-auto mt-4 max-w-[560px] text-4xl font-light leading-[1.02] tracking-[-0.02em] text-[#f4edf4] sm:text-5xl">
            Heed the call to <em className="italic text-[#d2b6e2]">adventure</em>
          </h2>
          <p className="mx-auto mt-4 max-w-[480px] text-[15px] leading-relaxed text-[#bcadbf]">
            The portal is open. Join our ranks to forge new realities and attain eternal glory
            in the archives of the web.
          </p>
          <a
            href="https://discord.gg/TpEDzzBPf"
            target="_blank"
            rel="noreferrer"
            className={`${primaryBtn} mt-8`}
          >
            Let the Journey Begin
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}
