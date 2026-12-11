import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, ArrowRight, CalendarDays } from 'lucide-react';
import Footer from '../components/homedesign/Footer';
import useEventsData, { eventCategory } from '../components/eventsdesign/useEventsData';
import type { Event } from '../lib/supabase';

// Pocket Quest theme (same as home-pq / members-v3): cream canvas, PP Pangaia
// serif display with italic purple accents, Switzer body. Flat layout —
// no card containers, just content with hairline dividers.
const pangaia: React.CSSProperties = { fontFamily: "'PP Pangaia', Georgia, serif" };
const switzer: React.CSSProperties = { fontFamily: "'Switzer', -apple-system, sans-serif" };

function fmtDateParts(dateStr: string): { day: string; month: string; year: string } {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return { day: '—', month: '', year: '' };
  return {
    day: d.getDate().toString().padStart(2, '0'),
    month: d.toLocaleString('en-US', { month: 'short' }),
    year: d.getFullYear().toString(),
  };
}

const fmtShort = (dateStr: string) => {
  const { day, month } = fmtDateParts(dateStr);
  return month ? `${month} ${day}` : '';
};

const attendingText = (e: Event) => {
  const a = e.attendees?.trim();
  if (!a) return '';
  return /^\d+$/.test(a) ? `${a} attending` : a;
};

const blackBtn =
  'inline-flex items-center gap-2 rounded-full bg-[#1c1917] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(28,25,23,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-black';

type Variant = 'live' | 'upcoming' | 'past';

const eyebrowColor: Record<Variant, string> = {
  live: 'text-red-600',
  upcoming: 'text-[#a97b00]',
  past: 'text-[#6b7f6b]',
};

/* ---------------- featured (flat, no container) ---------------- */

function FeaturedEvent({ e }: { e: Event }) {
  const isLive = e.status === 'live';
  const range = fmtShort(e.date).toUpperCase();
  const going = attendingText(e);

  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#6d54771f] bg-white/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#6d5477]">
          {isLive ? (
            <>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
              </span>
              Live now • {range}
            </>
          ) : (
            <>Next clan siege • {range}</>
          )}
        </span>

        <h2 style={pangaia} className="mt-5 text-4xl font-light leading-[1.05] tracking-[-0.01em] text-[#24201f] sm:text-5xl">
          {e.title}
        </h2>
        <p className="mt-4 max-w-[480px] text-[15px] leading-relaxed text-[#5b4632]">{e.description}</p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#5b4632]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-[#6d5477]" strokeWidth={2.5} />
            {fmtShort(e.date)}
            {e.time ? ` • ${e.time}` : ''}
          </span>
          {e.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#6d5477]" strokeWidth={2.5} />
              {e.location}
            </span>
          )}
          {going && (
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 text-[#6d5477]" strokeWidth={2.5} />
              {going}
            </span>
          )}
        </div>

        <Link to={`/registration-design/${e.id}`} className={`${blackBtn} mt-7`}>
          {isLive ? 'Join the Siege' : 'Register for Siege'}
          <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
        </Link>
      </div>

      <div className="overflow-hidden rounded-[24px]">
        {e.image_url ? (
          <img src={e.image_url} alt={e.title} className="h-full min-h-[260px] w-full object-cover" />
        ) : (
          <div className="flex h-full min-h-[260px] items-center justify-center bg-[linear-gradient(135deg,#2b2440,#57406b)]">
            <CalendarDays className="h-16 w-16 text-white/30" strokeWidth={1.25} />
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- chronicle rows (flat, hairline separated) ---------------- */

function ChronicleRow({ e, variant, flip }: { e: Event; variant: Variant; flip?: boolean }) {
  const short = fmtShort(e.date).toUpperCase();
  const eyebrow =
    variant === 'live'
      ? `Live now • ${short}`
      : variant === 'past'
        ? `Completed • ${short}`
        : `${eventCategory(e)} • ${short}`;

  const rightText = variant === 'past' ? e.rating?.trim() || '' : attendingText(e);

  // Past events: picture shows plain (no card container), compact sizing.
  if (variant === 'past') {
    return (
      <article className={`group flex flex-col gap-6 border-t border-[#3e342a1a] py-10 sm:flex-row sm:items-center sm:gap-10 ${flip ? 'sm:flex-row-reverse' : ''}`}>
        {e.image_url && (
          <img
            src={e.image_url}
            alt={e.title}
            loading="lazy"
            className="w-full shrink-0 sm:w-[340px]"
          />
        )}
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6b7f6b]">
            {eyebrow}
          </p>
          <h3 style={pangaia} className="mt-1 truncate text-[22px] font-light leading-snug text-[#24201f]">
            {e.title}
          </h3>
          <p className="mt-1 line-clamp-2 max-w-[640px] text-sm leading-relaxed text-[#5b4632]">
            {e.description}
          </p>
          <div className="mt-4 flex items-center gap-4">
            <span className={`${blackBtn} cursor-default`}>
              Read Recap
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </span>
            {rightText && <span className="text-[13px] font-medium text-[#8a7e74]">{rightText}</span>}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className={`group flex flex-col gap-6 border-t border-[#3e342a1a] py-10 sm:flex-row sm:items-center sm:gap-10 ${flip ? 'sm:flex-row-reverse' : ''}`}>
      <div className="h-40 shrink-0 overflow-hidden rounded-2xl bg-[#e6ddd7] sm:h-44 sm:w-[260px]">
        {e.image_url ? (
          <img
            src={e.image_url}
            alt={e.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,#e9d8f5,#d9ecf7)]">
            <CalendarDays className="h-10 w-10 text-[#6d5477]/40" strokeWidth={1.5} />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1 pt-1">
        <p className={`text-[10px] font-bold uppercase tracking-[0.16em] ${eyebrowColor[variant]}`}>
          {eyebrow}
        </p>
        <h3 style={pangaia} className="mt-2 text-[28px] font-light leading-snug text-[#24201f]">
          {e.title}
        </h3>
        <p className="mt-2 line-clamp-2 max-w-[560px] text-sm leading-relaxed text-[#5b4632]">
          {e.description}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3">
          {variant === 'past' ? (
            <span className={`${blackBtn} cursor-default`}>
              Read Recap
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </span>
          ) : (
            <Link to={`/registration-design/${e.id}`} className={blackBtn}>
              {variant === 'live' ? 'Join now' : 'Details & RSVP'}
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
          )}
          {rightText && <span className="text-[13px] font-medium text-[#8a7e74]">{rightText}</span>}
        </div>
      </div>
    </article>
  );
}

/* ---------------- page ---------------- */

export default function EventsPq() {
  const { loading, live, upcoming, past } = useEventsData();

  const sortedUpcoming = useMemo(
    () => [...upcoming].sort((a, b) => a.date.localeCompare(b.date)),
    [upcoming],
  );

  const featured = live[0] ?? sortedUpcoming[0] ?? null;

  const gridEvents = useMemo(() => {
    const items: { e: Event; variant: Variant }[] = [];
    live.forEach((e) => {
      if (e !== featured) items.push({ e, variant: 'live' });
    });
    sortedUpcoming.forEach((e) => {
      if (e !== featured) items.push({ e, variant: 'upcoming' });
    });
    past.forEach((e) => items.push({ e, variant: 'past' }));
    return items;
  }, [live, sortedUpcoming, past, featured]);

  // Year-by-year grouping (newest first) with alternating picture sides.
  const groupedEvents = useMemo(() => {
    const withFlip = gridEvents.map((it, i) => ({ ...it, flip: i % 2 === 1 }));
    const map = new Map<string, typeof withFlip>();
    withFlip.forEach((it) => {
      const y = fmtDateParts(it.e.date).year || '—';
      const arr = map.get(y) ?? [];
      arr.push(it);
      map.set(y, arr);
    });
    return Array.from(map.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [gridEvents]);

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
        <section className="mt-4 grid items-center gap-10 lg:grid-cols-[0.9fr_1.3fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a7e74]">
              Featured Clan Event
            </p>
            <h1
              style={pangaia}
              className="mt-4 text-[clamp(52px,7.5vw,96px)] font-light leading-[0.98] tracking-[-0.03em] text-[#24201f]"
            >
              Aura <em className="italic text-[#6d5477]">Events</em>
            </h1>
            <p className="mt-5 max-w-[520px] text-lg leading-relaxed text-[#5b4632]">
              Explore upcoming siege hackathons, tech workshops, and clan wars.
            </p>
          </div>
          <img
            src="https://raw.githubusercontent.com/Aura7f/website-resources/refs/heads/main/aura-events.webp"
            alt="Aura Events"
            className="mx-auto w-full max-w-md sm:max-w-lg lg:max-w-none"
          />
        </section>

        {loading ? (
          <div className="mt-14 space-y-10">
            <div className="grid animate-pulse items-center gap-10 md:grid-cols-2">
              <div>
                <div className="h-4 w-44 rounded-full bg-[#e6ddd7]" />
                <div className="mt-6 h-10 w-3/4 rounded-full bg-[#e6ddd7]" />
                <div className="mt-4 h-4 w-full rounded-full bg-[#e6ddd7]" />
                <div className="mt-8 h-10 w-44 rounded-full bg-[#e6ddd7]" />
              </div>
              <div className="h-64 rounded-[24px] bg-[#e6ddd7]" />
            </div>
            {[0, 1].map((i) => (
              <div key={i} className="grid animate-pulse items-center gap-6 border-t border-[#3e342a1a] py-8 sm:grid-cols-[260px_1fr]">
                <div className="h-40 rounded-2xl bg-[#e6ddd7]" />
                <div className="space-y-3">
                  <div className="h-4 w-1/3 rounded-full bg-[#e6ddd7]" />
                  <div className="h-7 w-2/3 rounded-full bg-[#e6ddd7]" />
                  <div className="h-4 w-full rounded-full bg-[#e6ddd7]" />
                </div>
              </div>
            ))}
          </div>
        ) : !featured && gridEvents.length === 0 ? (
          <div className="mt-24 text-center">
            <CalendarDays className="mx-auto h-10 w-10 text-[#6d5477]/50" strokeWidth={1.5} />
            <p style={pangaia} className="mt-4 text-3xl font-light text-[#24201f]">
              The board rests
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#716a63]">
              No quests here yet — new adventures are being charted. Check back soon, brave
              basher.
            </p>
          </div>
        ) : (
          <>
            {/* ------- featured event (flat) ------- */}
            {featured && (
              <section className="mt-14">
                <FeaturedEvent e={featured} />
              </section>
            )}

            {/* ------- chronicles (flat rows) ------- */}
            <section className="mt-20">
              <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#24201f]">
                Upcoming &amp; Recent Chronicles
              </h2>

              <div className="mt-4">
                {gridEvents.length > 0 ? (
                  groupedEvents.map(([year, items], gi) => (
                    <div key={year} className={gi > 0 ? 'mt-16' : ''}>
                      <div className="flex items-end gap-4 pt-2">
                        <h3 style={pangaia} className="text-4xl font-light leading-none text-[#24201f]">
                          {year}
                        </h3>
                        <span className="pb-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#8a7e74]">
                          {items.length} {items.length === 1 ? 'quest' : 'quests'}
                        </span>
                        <div className="mb-1.5 h-px flex-1 bg-gradient-to-r from-[#c9b7a1] to-transparent" />
                      </div>
                      {items.map((it) => (
                        <ChronicleRow key={it.e.id} e={it.e} variant={it.variant} flip={it.flip} />
                      ))}
                    </div>
                  ))
                ) : (
                  <p className="border-t border-[#3e342a1a] py-10 text-sm font-medium text-[#716a63]">
                    No chronicles in this realm yet.
                  </p>
                )}
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
