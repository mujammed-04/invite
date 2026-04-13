/* eslint-disable @next/next/no-img-element */
import Music from "./Music";
// Placeholder hero photograph — replace /public/hero.jpg later and the <img src> below.
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80&auto=format&fit=crop";

const HER_NAME = "Айғаным";

// Reservation details
const DETAILS = {
  date: "Завтра, 14 апреля",
  time: "19:30 — 21:30",
  place: "Ami · ул. Кабанбай батыра, 79, Алматы",
  dress: "Всё, в чём ты чувствуешь себя собой",
};

const RESERVATION = "#304179";

// Twinkling stars — positioned deliberately
const STARS = [
  { top: "8%",  left: "12%", size: 2,   delay: "0s"   },
  { top: "14%", left: "78%", size: 3,   delay: "0.6s" },
  { top: "22%", left: "45%", size: 1.5, delay: "1.2s" },
  { top: "38%", left: "88%", size: 2,   delay: "0.3s" },
  { top: "52%", left: "6%",  size: 2.5, delay: "1.8s" },
  { top: "68%", left: "72%", size: 1.5, delay: "0.9s" },
  { top: "80%", left: "28%", size: 2,   delay: "2.2s" },
  { top: "90%", left: "92%", size: 1.5, delay: "1.5s" },
  { top: "30%", left: "22%", size: 1.5, delay: "2.5s" },
  { top: "60%", left: "50%", size: 1,   delay: "0.4s" },
];

export default function Home() {
  return (
    <main className="relative z-10 overflow-hidden">
      <Music src="/mot-murashkami.mp3" />

      {/* ========== Starfield ========== */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="star absolute rounded-full bg-[color:var(--gold-bright)]"
            style={{
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: s.delay,
              boxShadow: "0 0 6px rgba(228,195,122,0.9)",
            }}
          />
        ))}
      </div>

      {/* ========== HERO ========== */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
        {/* Moon — her name means "my moon" */}
        <div
          aria-hidden
          className="float-slow rise absolute right-[-8%] top-[6%] hidden md:block"
          style={{ animationDelay: "0.1s" }}
        >
          <svg width="420" height="420" viewBox="0 0 420 420" fill="none">
            <defs>
              <radialGradient id="moonGrad" cx="35%" cy="35%" r="70%">
                <stop offset="0%"   stopColor="#f6e6b8" />
                <stop offset="45%"  stopColor="#d8b56a" />
                <stop offset="85%"  stopColor="#5a3d1d" />
                <stop offset="100%" stopColor="#2a1c0c" />
              </radialGradient>
              <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%"   stopColor="rgba(228,195,122,0.35)" />
                <stop offset="70%"  stopColor="rgba(228,195,122,0.05)" />
                <stop offset="100%" stopColor="rgba(228,195,122,0)" />
              </radialGradient>
            </defs>
            <circle cx="210" cy="210" r="210" fill="url(#moonHalo)" />
            <circle cx="210" cy="210" r="130" fill="url(#moonGrad)" />
            <circle cx="175" cy="175" r="10" fill="rgba(60,40,20,0.25)" />
            <circle cx="240" cy="220" r="7"  fill="rgba(60,40,20,0.20)" />
            <circle cx="200" cy="260" r="13" fill="rgba(60,40,20,0.22)" />
            <circle cx="260" cy="165" r="5"  fill="rgba(60,40,20,0.25)" />
          </svg>
        </div>

        {/* Ornament */}
        <div className="rise relative z-10 mb-12 flex items-center gap-5" style={{ animationDelay: "0.2s" }}>
          <span className="h-px w-16 bg-[color:var(--gold)] opacity-60" />
          <span className="display text-[0.72rem] tracking-[0.55em] text-[color:var(--gold-bright)]">
            ПРИГЛАШЕНИЕ
          </span>
          <span className="h-px w-16 bg-[color:var(--gold)] opacity-60" />
        </div>

        {/* Overline */}
        <p
          className="rise serif-italic relative z-10 mb-2 text-lg text-[color:var(--ivory-dim)]"
          style={{ animationDelay: "0.45s" }}
        >
          ужин, для
        </p>

        {/* Her name */}
        <h1
          className="rise script relative z-10 text-[clamp(5rem,15vw,11rem)] leading-[0.9] text-[color:var(--ivory)]"
          style={{
            animationDelay: "0.7s",
            textShadow: "0 0 40px rgba(228,195,122,0.15)",
          }}
        >
          {HER_NAME}
        </h1>

        {/* Meaning of the name */}
        <p
          className="rise display relative z-10 mt-10 text-[0.7rem] tracking-[0.5em] text-[color:var(--muted)]"
          style={{ animationDelay: "1.0s" }}
        >
          &mdash;&nbsp;&nbsp;МОЯ&nbsp;ЛУНА&nbsp;&nbsp;&mdash;
        </p>

        {/* Scroll cue */}
        <div
          className="rise absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
          style={{ animationDelay: "1.4s" }}
        >
          <div className="flex flex-col items-center gap-3 text-[color:var(--ivory-dim)]">
            <span className="display text-[0.65rem] tracking-[0.45em]">ДАЛЕЕ</span>
            <span className="h-16 w-px bg-gradient-to-b from-[color:var(--gold)] to-transparent" />
          </div>
        </div>
      </section>

      {/* ========== DETAILS ========== */}
      <section className="relative mx-auto max-w-6xl px-6 py-28 md:py-40">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-24">
          {/* Framed image */}
          <div className="relative mx-auto w-full max-w-md">
            <div
              className="absolute -inset-3 rounded-[2px]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(201,162,74,0.45), rgba(201,162,74,0.05) 40%, rgba(201,162,74,0) 60%, rgba(201,162,74,0.45))",
              }}
              aria-hidden
            />
            <div className="relative overflow-hidden">
              <img
                src={HERO_IMAGE}
                alt="Тихий вечер"
                className="block aspect-[4/5] w-full object-cover"
                style={{ filter: "sepia(0.15) contrast(1.02)" }}
              />
              <div className="pointer-events-none absolute inset-2 border border-[color:var(--gold)]/30" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color:var(--ink)]/60 via-transparent to-transparent" />
            </div>
            <p className="script mt-6 text-center text-3xl text-[color:var(--gold-bright)]">
              только для тебя
            </p>
          </div>

          {/* Details card */}
          <div className="flex flex-col justify-center">
            <p className="display text-[0.7rem] tracking-[0.5em] text-[color:var(--gold-bright)]">
              ВЕЧЕР
            </p>
            <div className="mt-4 h-px w-24 bg-[color:var(--gold)] opacity-60" />

            <h2 className="display mt-10 text-4xl leading-tight text-[color:var(--ivory)] md:text-5xl">
              Я накрою на стол,
              <br />
              <span className="serif-italic text-[color:var(--ivory-dim)]">
                а ты просто приходи.
              </span>
            </h2>

            <dl className="mt-12 space-y-7">
              <Detail label="КОГДА"    primary={DETAILS.date}  secondary={DETAILS.time} />
              <Detail label="ГДЕ"      primary="Ami" secondary="ул. Кабанбай батыра, 79 · Алматы" />
              <Detail label="СТОЛИК"   primary="В тихом уголке" secondary="с хорошим видом" />
              <Detail label="ДРЕСС-КОД" primary={DETAILS.dress} />
            </dl>

            <p className="display mt-8 text-[0.65rem] tracking-[0.4em] text-(--muted)">
              БРОНЬ&nbsp;{RESERVATION}&nbsp;·&nbsp;ДВА&nbsp;ГОСТЯ
            </p>

            <div className="mt-14 flex flex-wrap items-center gap-6">
              <a href="#rsvp" className="btn-rsvp">
                Сказать&nbsp;«да»
                <span aria-hidden>→</span>
              </a>
              <a
                href="https://2gis.kz/almaty/search/Ami%20Кабанбай%20батыра%2079"
                target="_blank"
                rel="noopener noreferrer"
                className="serif-italic text-(--ivory-dim) underline decoration-(--gold)/40 underline-offset-4 hover:text-(--gold-bright)"
              >
                открыть на карте →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========== NOTE ========== */}
      <section className="relative mx-auto max-w-3xl px-6 py-24 text-center">
        <div className="hairline mx-auto mb-16 w-full max-w-md" />

        <p className="display text-[0.7rem] tracking-[0.5em] text-[color:var(--gold-bright)]">
          НЕСКОЛЬКО&nbsp;СЛОВ
        </p>

        <blockquote className="mt-10 text-balance text-2xl leading-relaxed text-[color:var(--ivory)] md:text-3xl">
          <span className="script text-5xl leading-none text-[color:var(--gold-bright)]">«</span>
          <span className="serif-italic">
            У неба одна луна на всех,
            <br className="hidden md:block" /> но мне повезло — я нашёл свою.
            Приходи на ужин, <span className="not-italic">{HER_NAME}</span>. Пусть вечер
            будет медленным, пусть свечи не спешат. Я всю неделю ждал,
            когда снова увижу, как ты смеёшься через стол.
          </span>
          <span className="script text-5xl leading-none text-[color:var(--gold-bright)]">»</span>
        </blockquote>

        <p className="script mt-12 text-4xl text-[color:var(--gold-bright)]">
          &mdash; твой
        </p>

        <div className="hairline mx-auto mt-16 w-full max-w-md" />
      </section>

      {/* ========== RSVP ========== */}
      <section
        id="rsvp"
        className="relative mx-auto flex max-w-3xl flex-col items-center px-6 py-28 text-center"
      >
        <p className="display text-[0.7rem] tracking-[0.5em] text-[color:var(--gold-bright)]">
          О&nbsp;Т&nbsp;В&nbsp;Е&nbsp;Т
        </p>

        <h3 className="display mt-6 text-4xl leading-tight text-[color:var(--ivory)] md:text-6xl">
          Будешь&nbsp;ли&nbsp;ты
          <br />
          <span className="script text-6xl text-[color:var(--gold-bright)] md:text-8xl">
            моей гостьей
          </span>
          &nbsp;?
        </h3>

        <div className="mt-14 flex flex-col items-center gap-5">
          <span className="serif-italic text-lg text-[color:var(--ivory-dim)]">
            просто скажи мне «да»
          </span>
        </div>

        {/* Envelope monogram */}
        <div className="mt-28 flex flex-col items-center gap-4">
          <svg width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden>
            <circle cx="23" cy="23" r="22" stroke="var(--gold)" strokeOpacity="0.6" />
            <path
              d="M14 20 L23 27 L32 20 M14 20 V32 H32 V20 M14 20 L23 14 L32 20"
              stroke="var(--gold-bright)"
              strokeWidth="1"
              fill="none"
            />
          </svg>
          <p className="display text-[0.65rem] tracking-[0.5em] text-[color:var(--muted)]">
            ЗАПЕЧАТАНО&nbsp;·&nbsp;С&nbsp;ЛЮБОВЬЮ
          </p>
        </div>
      </section>

      <footer className="relative pb-10 text-center">
        <p className="display text-[0.6rem] tracking-[0.45em] text-[color:var(--muted)]">
          ПРИГЛАШЕНИЕ&nbsp;ДЛЯ&nbsp;{HER_NAME.toUpperCase()}
        </p>
      </footer>
    </main>
  );
}

function Detail({
  label,
  primary,
  secondary,
}: {
  label: string;
  primary: string;
  secondary?: string;
}) {
  return (
    <div className="grid grid-cols-[7rem_1fr] items-baseline gap-6 border-b border-[color:var(--gold)]/15 pb-6">
      <dt className="display text-[0.65rem] tracking-[0.4em] text-[color:var(--gold-bright)]">
        {label}
      </dt>
      <dd>
        <p className="text-xl text-[color:var(--ivory)] md:text-2xl">{primary}</p>
        {secondary ? (
          <p className="serif-italic mt-1 text-[color:var(--ivory-dim)]">{secondary}</p>
        ) : null}
      </dd>
    </div>
  );
}
