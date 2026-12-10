import React from 'react';
import { Crown, Shield, Users, Swords } from 'lucide-react';
import Footer from '../components/homedesign/Footer';
import useMembersData, { avatarFor, displayName } from '../components/membersdesign/useMembersData';

const titan: React.CSSProperties = { fontFamily: "'Titan One', cursive" };

type Variant = 'captain' | 'member' | 'legacy';

const badgeStyles: Record<Variant, string> = {
  captain:
    'border-[#7a4a21] bg-gradient-to-b from-[#ffd95e] to-[#f4b41a] text-[#5b3413] shadow-[0_3px_0_#7a4a21]',
  member:
    'border-[#7a4a21] bg-gradient-to-b from-[#9be15d] to-[#6abe30] text-[#1e3d0e] shadow-[0_3px_0_#7a4a21]',
  legacy:
    'border-[#4c2a63] bg-gradient-to-b from-[#b28dd6] to-[#8a5fb5] text-white shadow-[0_3px_0_#4c2a63]',
};

const badgeLabels: Record<Variant, string> = {
  captain: 'Captain',
  member: 'Basher',
  legacy: 'Legacy',
};

const badgeIcons: Record<Variant, React.ReactNode> = {
  captain: <Crown className="h-3.5 w-3.5" strokeWidth={2.75} />,
  member: <Swords className="h-3.5 w-3.5" strokeWidth={2.75} />,
  legacy: <Shield className="h-3.5 w-3.5" strokeWidth={2.75} />,
};

function MemberCard({ m, variant }: { m: any; variant: Variant }) {
  const isCaptain = variant === 'captain';

  return (
    <div
      className={`group relative flex flex-col items-center rounded-3xl border-[3px] bg-[linear-gradient(180deg,#ffffff_0%,#fff8ec_55%,#f6e8cb_100%)] px-4 pb-5 pt-6 text-center shadow-[0_6px_0_rgba(122,74,33,0.9),0_16px_30px_rgba(90,58,20,0.22)] transition-transform duration-300 hover:-translate-y-1.5 ${
        variant === 'legacy' ? 'border-[#4c2a63] saturate-[0.65]' : 'border-[#7a4a21]'
      }`}
    >
      {/* gloss highlight */}
      <span className="pointer-events-none absolute inset-x-4 top-2 h-1/3 rounded-full bg-white/60 blur-[3px]" aria-hidden="true" />

      {/* captain crown medallion */}
      {isCaptain && (
        <span className="absolute -top-4 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#7a4a21] bg-gradient-to-b from-[#ffe27a] to-[#f4b41a] text-[#7a4a21] shadow-[0_3px_0_#7a4a21,0_8px_16px_rgba(244,180,26,0.45)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
          <Crown className="h-5 w-5" strokeWidth={2.5} />
        </span>
      )}

      <img
        src={avatarFor(m)}
        alt={displayName(m)}
        loading="lazy"
        className={`relative rounded-full object-cover bg-[#e9dcbf] ${
          isCaptain
            ? 'h-20 w-20 border-[3px] border-[#f4b41a] shadow-[0_0_0_3px_rgba(122,74,33,0.9),0_10px_20px_rgba(90,58,20,0.3)]'
            : 'h-16 w-16 border-[3px] border-[#7a4a21] shadow-[0_0_0_3px_rgba(255,248,236,0.9),0_8px_16px_rgba(90,58,20,0.25)]'
        }`}
      />

      <h3
        style={titan}
        className={`relative mt-3 truncate text-[#4a2c14] ${isCaptain ? 'text-xl' : 'text-base'}`}
        title={displayName(m)}
      >
        {displayName(m)}
      </h3>

      <span
        className={`relative mt-2.5 inline-flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-[10px] font-black uppercase tracking-widest ${badgeStyles[variant]}`}
      >
        {badgeIcons[variant]}
        {badgeLabels[variant]}
      </span>
    </div>
  );
}

function SectionTitle({
  icon,
  title,
  subtitle,
  chipClass,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  chipClass: string;
}) {
  return (
    <div className="flex flex-col items-center text-center">
      <span
        className={`inline-flex items-center gap-2 rounded-full border-2 px-4 py-1.5 text-xs font-black uppercase tracking-widest ${chipClass}`}
      >
        {icon}
        {title}
      </span>
      {subtitle && <p className="mt-2 text-sm font-bold text-[#5b4632]">{subtitle}</p>}
    </div>
  );
}

export default function MembersCoc() {
  const { members, captains, rest, legacy, loading, error } = useMembersData();

  return (
    <div className="relative min-h-screen w-full font-sans">
      {/* ------- minimal CoC village backdrop: sky, sun, clouds, hills ------- */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[linear-gradient(180deg,#5fb8e6_0%,#9fd8f2_30%,#d8f3e3_58%,#a5dd8a_78%,#79c24f_100%)]">
        {/* sun glow */}
        <div className="absolute -top-24 right-[10%] h-56 w-56 rounded-full bg-[#fff3b0]/70 blur-2xl" />
        {/* clouds */}
        <div className="absolute left-[5%] top-28 h-9 w-36 rounded-full bg-white/80 blur-[5px]" />
        <div className="absolute left-[8%] top-24 h-12 w-20 rounded-full bg-white/80 blur-[5px]" />
        <div className="absolute right-[22%] top-40 h-8 w-28 rounded-full bg-white/60 blur-[5px]" />
        <div className="absolute right-[26%] top-36 h-11 w-16 rounded-full bg-white/60 blur-[5px]" />
        {/* rolling hills */}
        <div className="absolute bottom-[-14%] left-[-20%] h-[36%] w-[75%] rounded-[100%] bg-[#6db84a]/70" />
        <div className="absolute bottom-[-18%] right-[-18%] h-[40%] w-[80%] rounded-[100%] bg-[#5da83e]" />
      </div>


      <main className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-24 pt-36 sm:px-6">
        {/* ------- header ------- */}
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#7a4a21] bg-gradient-to-b from-[#ffd95e] to-[#f4b41a] px-4 py-1.5 text-xs font-black uppercase tracking-widest text-[#5b3413] shadow-[0_3px_0_#7a4a21]">
            <Shield className="h-3.5 w-3.5" strokeWidth={2.75} />
            Aura-7F Clan
          </span>

          <h1
            style={titan}
            className="mt-5 text-5xl tracking-wide text-white drop-shadow-[0_5px_0_rgba(91,52,19,0.85)] [-webkit-text-stroke:2px_#5b3413] sm:text-6xl"
          >
            Clan Members
          </h1>

          <span className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-[#7a4a21] bg-[#fff8ec] px-4 py-1.5 text-sm font-black text-[#5b3413] shadow-[0_3px_0_#7a4a21]">
            <Users className="h-4 w-4 text-[#7a4a21]" strokeWidth={2.75} />
            {members.length} brave bashers
          </span>
        </div>

        {loading ? (
          <div className="mt-20 flex justify-center">
            <div className="rounded-3xl border-[3px] border-[#7a4a21] bg-[#fff8ec] px-10 py-8 text-center shadow-[0_6px_0_#7a4a21]">
              <p style={titan} className="animate-pulse text-xl text-[#5b3413]">
                Loading clan…
              </p>
            </div>
          </div>
        ) : error ? (
          <div className="mt-20 flex justify-center">
            <div className="max-w-md rounded-3xl border-[3px] border-[#7a4a21] bg-[#fff8ec] px-8 py-7 text-center shadow-[0_6px_0_#7a4a21]">
              <p style={titan} className="text-lg text-[#8a2f1b]">
                Could not load members
              </p>
              <p className="mt-2 text-sm font-semibold text-[#7a5b3d]">{error}</p>
            </div>
          </div>
        ) : (
          <>
            {/* ------- captains ------- */}
            {captains.length > 0 && (
              <section className="mt-16">
                <SectionTitle
                  icon={<Crown className="h-4 w-4" strokeWidth={2.75} />}
                  title="Captains"
                  subtitle="Leading the raids, every single day"
                  chipClass="border-[#7a4a21] bg-gradient-to-b from-[#ffd95e] to-[#f4b41a] text-[#5b3413] shadow-[0_3px_0_#7a4a21]"
                />
                <div className="mt-10 grid grid-cols-2 gap-5 sm:gap-6 md:grid-cols-3 xl:grid-cols-4">
                  {captains.map((m: any) => (
                    <MemberCard key={m.id} m={m} variant="captain" />
                  ))}
                </div>
              </section>
            )}

            {/* ------- bashers ------- */}
            {rest.length > 0 && (
              <section className="mt-20">
                <SectionTitle
                  icon={<Swords className="h-4 w-4" strokeWidth={2.75} />}
                  title="Bashers"
                  subtitle="The heart of the clan"
                  chipClass="border-[#2c5a16] bg-gradient-to-b from-[#9be15d] to-[#6abe30] text-[#1e3d0e] shadow-[0_3px_0_#2c5a16]"
                />
                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
                  {rest.map((m: any) => (
                    <MemberCard key={m.id} m={m} variant="member" />
                  ))}
                </div>
              </section>
            )}

            {/* ------- legacy ------- */}
            {legacy.length > 0 && (
              <section className="mt-20">
                <SectionTitle
                  icon={<Shield className="h-4 w-4" strokeWidth={2.75} />}
                  title="Legacy Bashers"
                  subtitle="Legends who built this clan"
                  chipClass="border-[#4c2a63] bg-gradient-to-b from-[#b28dd6] to-[#8a5fb5] text-white shadow-[0_3px_0_#4c2a63]"
                />
                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
                  {legacy.map((m: any) => (
                    <MemberCard key={m.id} m={m} variant="legacy" />
                  ))}
                </div>
              </section>
            )}

            {members.length === 0 && (
              <div className="mt-20 flex justify-center">
                <div className="rounded-3xl border-[3px] border-[#7a4a21] bg-[#fff8ec] px-10 py-8 text-center shadow-[0_6px_0_#7a4a21]">
                  <p style={titan} className="text-lg text-[#5b3413]">
                    No members yet
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#7a5b3d]">
                    The village is quiet… for now.
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
