/// <reference types="vite/client" />
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Camera, Gift, Flower2, LockKeyhole, Mail, X } from 'lucide-react';
import { birthdayConfig, dailyNotes, getCountdown, indiaDateKey, isBirthdayMode } from './birthday';
import Island3D from './components/Island3D';
import LovePortrait from './components/LovePortrait';

type Scene = 'invite' | 'heart' | 'world' | 'garden' | 'album' | 'arcade' | 'gifts' | 'letter' | 'portrait';

const photoModules = import.meta.glob('./assets/photos/*', {
  eager: true,
  import: 'default'
}) as Record<string, string>;

const albumPhotos = Object.keys(photoModules)
  .filter((path) => !path.endsWith('.txt') && !path.endsWith('.gitkeep'))
  .sort()
  .map((path) => photoModules[path]);

const notes = [
  'I love the way you smile without realising it.',
  'Your little habits are some of my favourite things.',
  'You make ordinary days feel special.',
  'I hope you never forget how special you are.',
  'You have a way of making everything feel lighter.',
  'Even your smallest stories are my favourite to hear.',
  'The world feels softer with you in it.',
  'You deserve every lovely thing life can bring.',
  'I hope you see yourself through my eyes, just once.',
  'You are somebody’s favourite part of the day. Mine.'
];

const softEase = [0.22, 1, 0.36, 1] as const;

const sceneMotion = {
  initial: { opacity: 0, y: 16, filter: 'blur(4px)' },
  animate: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.72, ease: softEase }
  },
  exit: {
    opacity: 0,
    y: -12,
    filter: 'blur(3px)',
    transition: { duration: 0.48, ease: softEase }
  }
};

function useClock() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return { now, birthday: isBirthdayMode(now) };
}

function Countdown({ now }: { now: number }) {
  const c = getCountdown(now);
  return (
    <div className="countdown">
      <div className="count-head">
        <span>✳ A LITTLE WAIT ✳</span>
        <span>DECEMBER 2026</span>
      </div>
      <div className="digits">
        {[
          ['DAYS', c.days],
          ['HOURS', c.hours],
          ['MINUTES', c.minutes],
          ['SECONDS', c.seconds]
        ].map(([k, v]) => (
          <div key={String(k)}>
            <b>{String(v).padStart(2, '0')}</b>
            <small>{k}</small>
          </div>
        ))}
      </div>
      <p>{dailyNotes[indiaDateKey(new Date(now))] || 'A little closer to your day, every second.'}</p>
      <div className="count-foot">♡　UNTIL YOUR LITTLE DAY　♡</div>
    </div>
  );
}

function Btn({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button className="paper-btn" onClick={onClick}>
      {children}
    </button>
  );
}

function Envelope({ open }: { open: () => void }) {
  const [opened, setOpened] = useState(false);

  return (
    <div
      className="envelope-stage"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        marginTop: opened ? '1.75rem' : '0',
        transition: 'margin-top 0.75s cubic-bezier(0.22, 1, 0.36, 1)'
      }}
    >
      <motion.button
        type="button"
        className={'envelope-wrap ' + (opened ? 'opening' : '')}
        onClick={() => {
          if (!opened) {
            setOpened(true);
          } else {
            open();
          }
        }}
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, ease: softEase }}
      >
        <div className="envelope" style={{ overflow: 'visible' }}>
          <div
            className="letter-peek"
            style={
              opened
                ? {
                    zIndex: 5,
                    transform: 'translateY(-58px)',
                    transition:
                      'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.35s, z-index 0s 0.35s, box-shadow 0.85s ease 0.35s',
                    boxShadow: '0 10px 25px rgba(70, 40, 45, 0.14)'
                  }
                : undefined
            }
          >
            Dear Bubu,
            <br />
            <i>there’s a little world inside…</i>
          </div>
          <div
            className="flap"
            style={
              opened
                ? {
                    zIndex: 1,
                    transition: 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), z-index 0s 0.35s'
                  }
                : undefined
            }
          />
          <div className="seal">♡</div>
          <div className="ribbon" />
          <div className="bow" aria-hidden="true">
            <i />
            <i />
            <b />
          </div>
          <span className="envelope-sparkle sparkle-one">✦</span>
          <span className="envelope-sparkle sparkle-two">✧</span>
        </div>
        <small>{opened ? 'TAP AGAIN TO STEP INSIDE ♡' : 'TAP TO OPEN YOUR LETTER'}</small>
      </motion.button>

      {opened && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.65, ease: softEase }}
        >
          <Btn onClick={open}>
            Step inside your world <ArrowRight size={16} />
          </Btn>
        </motion.div>
      )}
    </div>
  );
}

function HeartScene({ done }: { done: () => void }) {
  const [split, setSplit] = useState(false);
  return (
    <div className="heart-scene">
      <div
        className={'heart-art ' + (split ? 'split' : '')}
        onClick={() => setSplit(true)}
        role="button"
        tabIndex={0}
        aria-label="Pierce and open the heart"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setSplit(true);
          }
        }}
      >
        <span className="heart-glow" />
        <span className="heart-half left">♥</span>
        <span className="heart-half right">♥</span>
        <i aria-hidden="true">➶</i>
        <span className="heart-spark spark-a">✦</span>
        <span className="heart-spark spark-b">✧</span>
      </div>
      {split ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.75, ease: softEase }}
        >
          <p className="eyebrow">THIS LITTLE WORLD IS FOR</p>
          <h1 className="shreya">BUBU ♡</h1>
          <p>A tiny universe, made with lots of love.</p>
          <Btn onClick={done}>
            Enter your little world <ArrowRight size={16} />
          </Btn>
        </motion.div>
      ) : (
        <p className="hand">Tap the heart ♡</p>
      )}
    </div>
  );
}

function Room({
  back,
  eyebrow,
  title,
  children
}: {
  back: () => void;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="room">
      <button className="back" onClick={back}>
        <ArrowLeft size={15} /> Back to the island
      </button>
      <small className="eyebrow">{eyebrow}</small>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Garden({ back }: { back: () => void }) {
  const [opened, setOpened] = useState<number[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  const blooms = ['🌷', '🌸', '🌼', '🌺', '🪻', '🌻', '🌹', '💐', '🏵️', '🌷'];

  return (
    <Room back={back} eyebrow="A GARDEN FULL OF LITTLE THOUGHTS" title="Things I adore about you">
      <p className="intro">Pick a flower. There’s a little note hiding inside each one.</p>
      <div className="garden-progress" aria-live="polite">
        <span>
          {opened.length} OF {notes.length} FLOWERS BLOOMED
        </span>
        <div>
          <i style={{ width: (opened.length / notes.length) * 100 + '%' }} />
        </div>
      </div>
      <div className="flowers">
        {notes.map((_, i) => (
          <motion.button
            className={'flower-card ' + (opened.includes(i) ? 'bloomed' : '')}
            key={i}
            type="button"
            aria-pressed={sel === i}
            aria-label={`Open flower ${i + 1}`}
            onClick={() => {
              setSel(i);
              setOpened((a) => (a.includes(i) ? a : [...a, i]));
            }}
            whileTap={{ scale: 0.94, rotate: i % 2 ? 2.5 : -2.5 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          >
            <span aria-hidden="true">{blooms[i]}</span>
            <small>{opened.includes(i) ? 'BLOOMED' : 'PICK ME'}</small>
            <i aria-hidden="true" />
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {sel !== null && (
          <motion.div
            className="note garden-note"
            key={sel}
            initial={{ opacity: 0, y: 14, rotate: -1, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.45, ease: softEase }}
            aria-live="polite"
          >
            <button onClick={() => setSel(null)} aria-label="Close flower note">
              <X size={15} />
            </button>
            <small>✿ FLOWER {sel + 1} · A LITTLE NOTE FOR YOU</small>
            <p>{notes[sel]}</p>
            <div className="note-nav">
              <button disabled={sel === 0} onClick={() => setSel((v) => (v === null ? null : Math.max(0, v - 1)))}>
                ← PREVIOUS
              </button>
              <button
                disabled={sel === notes.length - 1}
                onClick={() => setSel((v) => (v === null ? null : Math.min(notes.length - 1, v + 1)))}
              >
                NEXT FLOWER →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {opened.length === notes.length && (
        <motion.h3
          className="hand garden-finale"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: softEase }}
        >
          You made every little flower bloom. Just like you make my world a little more beautiful. ♡
        </motion.h3>
      )}
    </Room>
  );
}

function Album({ back }: { back: () => void }) {
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const [touchX, setTouchX] = useState<number | null>(null);
  const totalPhotos = albumPhotos.length || birthdayConfig.photoCount;
  const maxPage = Math.max(0, Math.ceil(totalPhotos / 4) - 1);

  const changePage = (direction: number) => setPage((p) => Math.max(0, Math.min(maxPage, p + direction)));
  const swipeStart = (e: React.TouchEvent) => setTouchX(e.changedTouches[0].clientX);
  const swipeEnd = (e: React.TouchEvent) => {
    if (touchX === null) return;
    const delta = e.changedTouches[0].clientX - touchX;
    if (Math.abs(delta) > 45) changePage(delta < 0 ? 1 : -1);
    setTouchX(null);
  };

  return (
    <Room back={back} eyebrow="PAGES FROM OUR LITTLE STORY" title="The memory room">
      <p className="intro">Little frames, holding the moments we want to keep.</p>
      <div className="album" onTouchStart={swipeStart} onTouchEnd={swipeEnd}>
        <small>OUR LITTLE ALBUM · VOL. 01</small>
        <AnimatePresence mode="wait">
          <motion.div
            className="polaroids"
            key={page}
            initial={{ opacity: 0, x: page === 0 ? 10 : 22, rotateY: page === 0 ? 0 : 4 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            exit={{ opacity: 0, x: -16, rotateY: -3 }}
            transition={{ duration: 0.55, ease: softEase }}
          >
            {Array.from({ length: 4 }, (_, j) => {
              const idx = page * 4 + j;
              if (idx >= totalPhotos) return null;
              const src = albumPhotos[idx];
              return (
                <motion.button
                  className="polaroid"
                  key={idx}
                  onClick={() => setZoom(idx)}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.3, ease: softEase }}
                  aria-label={'Open photo ' + (idx + 1)}
                >
                  <span className="photo-window">
                    {src && <img src={src} alt="" loading="lazy" />}
                    <i className="photo-placeholder">
                      <Camera />
                    </i>
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        </AnimatePresence>
        <div className="pager">
          <button disabled={!page} onClick={() => changePage(-1)}>
            ‹ Previous
          </button>
          <span>
            PAGE {page + 1} / {maxPage + 1} · SWIPE TO TURN
          </span>
          <button disabled={page === maxPage} onClick={() => changePage(1)}>
            Next ›
          </button>
        </div>
      </div>
      {zoom !== null && (
        <div className="modal" onClick={() => setZoom(null)}>
          <button className="modal-close" onClick={() => setZoom(null)} aria-label="Close photo">
            <X />
          </button>
          <button
            className="modal-prev"
            onClick={(e) => {
              e.stopPropagation();
              setZoom((n) => (n === 0 ? totalPhotos - 1 : (n || 0) - 1));
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>
          {albumPhotos[zoom] && <img src={albumPhotos[zoom]} alt="" onClick={(e) => e.stopPropagation()} />}
          <button
            className="modal-next"
            onClick={(e) => {
              e.stopPropagation();
              setZoom((n) => (n === totalPhotos - 1 ? 0 : (n || 0) + 1));
            }}
            aria-label="Next photo"
          >
            ›
          </button>
          <p>
            PHOTO {zoom + 1} / {totalPhotos}
          </p>
        </div>
      )}
    </Room>
  );
}

const quizQuestions = [
  {
    q: 'What makes an ordinary day feel special?',
    a: ['A perfect plan', 'A little time together', 'Expensive surprises'],
    correct: 1,
    why: 'The smallest moments can become the best memories. ♡'
  },
  {
    q: 'Choose a tiny superpower for this little world.',
    a: ['Pause a happy moment', 'Find every hidden flower', 'Make every gift sparkle'],
    correct: 0,
    why: 'Some moments deserve to last a little longer.'
  },
  {
    q: 'What should always come with a surprise?',
    a: ['A little mystery', 'A receipt', 'A user manual'],
    correct: 0,
    why: 'A little mystery makes it magical. ✨'
  },
  {
    q: 'What is the most important thing in this universe?',
    a: ['The island', 'The presents', 'The person it was made for'],
    correct: 2,
    why: 'Exactly. This whole universe is yours, Bubu. ♡'
  }
];

function Arcade({ back }: { back: () => void }) {
  const [game, setGame] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [running, setRunning] = useState(false);
  const [round, setRound] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [qScore, setQScore] = useState(0);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    if (game !== 'catch' || !running) return;
    const timer = window.setTimeout(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [game, running, timeLeft]);

  useEffect(() => {
    if (game === 'catch' && timeLeft === 0) setRunning(false);
  }, [game, timeLeft]);

  const startCatch = () => {
    setScore(0);
    setTimeLeft(20);
    setRound(0);
    setRunning(true);
  };

  const chooseGame = (id: string) => {
    setGame(id);
    setPick(null);
    setQIndex(0);
    setQScore(0);
    setAnswered(false);
    if (id === 'catch') startCatch();
  };

  return (
    <Room back={back} eyebrow="THE TINIEST FUN FAIR" title="Love arcade">
      {!game ? (
        <div className="games">
          {[
            ['catch', '♡', 'Heart catcher', 'Catch as many as you can in 20 seconds.'],
            ['gift', '🎁', 'Pick a gift', 'Three boxes. One little surprise at a time.'],
            ['quiz', '✿', 'A tiny quiz', 'Four playful questions about this little universe.']
          ].map((a) => (
            <button key={a[0]} onClick={() => chooseGame(a[0])}>
              <b>{a[1]}</b>
              <strong>{a[2]}</strong>
              <small>{a[3]}</small>
              <span>PLAY A LITTLE ↗</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="game">
          <button
            onClick={() => {
              setGame('');
              setRunning(false);
            }}
          >
            ← All games
          </button>
          {game === 'catch' ? (
            <>
              <h3>Heart catcher</h3>
              <p>Tap the floating hearts before the timer runs out!</p>
              <div className="catch-stats">
                <b>♡ {score} caught</b>
                <b>00:{String(timeLeft).padStart(2, '0')}</b>
              </div>
              <div className={'catch ' + (!running ? 'is-over' : '')}>
                {running ? (
                  Array.from({ length: 12 }, (_, i) => (
                    <button
                      key={i + '-' + round}
                      style={{ left: ((i * 37 + round * 19) % 88) + '%', top: ((i * 23 + round * 31) % 76) + '%' }}
                      onClick={() => {
                        setScore((v) => v + 1);
                        setRound((v) => v + 1);
                      }}
                      aria-label="Catch heart"
                    >
                      ♥
                    </button>
                  ))
                ) : (
                  <div className="catch-result">
                    <strong>{timeLeft === 0 ? 'Time is up!' : 'Ready when you are?'}</strong>
                    <span>
                      {timeLeft === 0 ? 'You caught ' + score + ' little hearts.' : 'You have 20 seconds. Ready?'}
                    </span>
                    <button onClick={startCatch}>{timeLeft === 0 ? 'Play again' : 'Start game'}</button>
                  </div>
                )}
              </div>
              <p className="hand">
                {timeLeft === 0 ? 'Every heart was caught with love. ♡' : 'Keep tapping — you’ve got this!'}
              </p>
            </>
          ) : game === 'gift' ? (
            <>
              <h3>Pick a gift</h3>
              <p>Choose one little box. Every gift has a different note.</p>
              <div className="gift-picks">
                {[0, 1, 2].map((i) => (
                  <button
                    className={pick === i ? 'chosen' : ''}
                    key={i}
                    onClick={() => setPick(i)}
                    aria-label={'Gift box ' + (i + 1)}
                  >
                    {pick === i ? '🎀' : '🎁'}
                  </button>
                ))}
              </div>
              {pick !== null && (
                <div className="gift-reveal">
                  <small>YOU FOUND A LITTLE SOMETHING</small>
                  <p>
                    {
                      [
                        'A pocketful of sunshine for the cloudy days. ☀️',
                        'A hug, saved safely for whenever you need one. ♡',
                        'One hundred imaginary roses, just because. 🌹'
                      ][pick]
                    }
                  </p>
                  <button onClick={() => setPick(null)}>Choose another gift</button>
                </div>
              )}
            </>
          ) : (
            <>
              <h3>A tiny quiz</h3>
              <div className="quiz-progress">
                <span>
                  QUESTION {Math.min(qIndex + 1, quizQuestions.length)} OF {quizQuestions.length}
                </span>
                <span>{qScore} LITTLE POINTS</span>
              </div>
              <div className="quiz-track">
                <i style={{ width: ((qIndex + (answered ? 1 : 0)) / quizQuestions.length) * 100 + '%' }} />
              </div>
              {qIndex < quizQuestions.length ? (
                <>
                  <p className="quiz-question">{quizQuestions[qIndex].q}</p>
                  {!answered &&
                    quizQuestions[qIndex].a.map((v, i) => (
                      <button
                        className="answer"
                        key={v}
                        onClick={() => {
                          setPick(i);
                          setAnswered(true);
                          if (i === quizQuestions[qIndex].correct) setQScore((n) => n + 1);
                        }}
                      >
                        {v}
                      </button>
                    ))}
                  {answered && (
                    <div className="quiz-feedback">
                      <p>
                        {pick === quizQuestions[qIndex].correct ? 'That’s right! ♡' : 'A lovely guess!'}{' '}
                        {quizQuestions[qIndex].why}
                      </p>
                      <button
                        onClick={() => {
                          setQIndex((n) => n + 1);
                          setAnswered(false);
                          setPick(null);
                        }}
                      >
                        {qIndex === quizQuestions.length - 1 ? 'See my result' : 'Next question →'}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="quiz-feedback">
                  <h2>
                    {qScore} / {quizQuestions.length} ♡
                  </h2>
                  <p>
                    {qScore === 4
                      ? 'Perfect score! You found all the little clues.'
                      : 'The best part is that you made it to the end.'}
                  </p>
                  <button
                    onClick={() => {
                      setQIndex(0);
                      setQScore(0);
                      setAnswered(false);
                      setPick(null);
                    }}
                  >
                    Play again
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </Room>
  );
}

function Gifts({ back, birthday, now }: { back: () => void; birthday: boolean; now: number }) {
  const [active, setActive] = useState<number | null>(null);
  const [lockedHint, setLockedHint] = useState(false);
  const copy = [
    'You are a rare kind of lovely. Never forget that. ♡',
    'Some moments are small when they happen, but precious when remembered.',
    'If I could put one thing in your pocket, it would be a reminder that you are loved.',
    'HAPPY BIRTHDAY, BUBU! ♡ May today be full of beautiful surprises.'
  ];
  const gifts = ['Tiny pink box', 'Lavender box', 'Heart box', 'Golden ribbon box'];

  return (
    <Room back={back} eyebrow="SOME THINGS ARE BETTER UNWRAPPED" title="The secret room">
      <p className="intro">
        {birthday
          ? 'Your birthday has arrived. Every little box is ready.'
          : 'Three little boxes are ready now. The golden one is waiting for December 21.'}
      </p>
      <div className="gift-grid">
        {gifts.map((x, i) => {
          const locked = i === 3 && !birthday;
          return (
            <button
              className={locked ? 'gift-locked' : ''}
              key={x}
              type="button"
              aria-disabled={locked}
              aria-label={locked ? x + ', locked until your birthday' : x + ', open gift'}
              onClick={() => {
                if (locked) {
                  setLockedHint(true);
                  setActive(null);
                  return;
                }
                setLockedHint(false);
                setActive(i);
              }}
            >
              <b>{locked ? <LockKeyhole size={31} /> : i === 3 ? '🎀' : '🎁'}</b>
              <strong>{x}</strong>
              <small>{locked ? 'LOCKED · DEC 21' : i === 3 ? 'OPEN YOUR BIRTHDAY GIFT' : 'TAP TO OPEN'}</small>
            </button>
          );
        })}
      </div>
      {lockedHint && !birthday && (
        <motion.div
          className="note locked-note"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: softEase }}
        >
          <small>NOT QUITE YET ♡</small>
          <p>The golden ribbon has one rule: it opens at midnight on December 21, India time.</p>
          <button className="paper-btn" onClick={() => setLockedHint(false)}>
            Got it
          </button>
        </motion.div>
      )}
      {active !== null && (
        <motion.div
          className="note gift-note"
          key={active}
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, ease: softEase }}
        >
          <button onClick={() => setActive(null)} aria-label="Close gift note">
            <X size={15} />
          </button>
          <small>{active === 3 ? 'YOUR BIRTHDAY GIFT' : 'A LITTLE SURPRISE'}</small>
          <p>{copy[active]}</p>
        </motion.div>
      )}
      {!birthday && (
        <div className="locked">
          <LockKeyhole />
          <p>A little more patience, birthday girl. The golden ribbon is waiting for your day.</p>
          <Countdown now={now} />
        </div>
      )}
    </Room>
  );
}

function Letter({ back, birthday, now }: { back: () => void; birthday: boolean; now: number }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="room final">
      <button className="back" onClick={back}>
        <ArrowLeft size={15} /> Back to the island
      </button>
      <div className="gift-art">♡</div>
      <small className="eyebrow">{birthday ? 'THE DAY IS FINALLY HERE' : 'A LITTLE NOTE BEFORE THE BIG DAY'}</small>
      <h2>{birthday ? 'Happy birthday, Bubu!' : 'A little letter for you'}</h2>
      <p className="intro">
        {birthday
          ? 'Today, the world gets another reason to smile. And I get another reason to feel lucky.'
          : 'A few words, folded up with love.'}
      </p>
      <Btn onClick={() => setOpen(!open)}>
        <Mail size={17} />
        {open ? 'Fold the letter' : 'Open your letter'}
      </Btn>
      {open && (
        <motion.div
          className="letter"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: softEase }}
        >
          <p>
            {birthday
              ? 'Happy birthday, my favourite person. ♡\n\nI hope today gives you a hundred reasons to smile. You are loved, appreciated and thought about in a thousand tiny ways.\n\nWith all my love.'
              : 'Happy almost birthday, my favourite person. ♡\n\nI wish I could wrap all the little moments that make you happy and put them inside this box.\n\nI hope this little world reminds you that you are loved, appreciated and thought about in a thousand tiny ways.\n\nDon’t open the biggest surprise just yet. I still have something special planned.\n\nWith all my love.'}
          </p>
        </motion.div>
      )}
      {!birthday && <Countdown now={now} />}
    </section>
  );
}

export default function App() {
  const { now, birthday } = useClock();
  const [s, setS] = useState<Scene>('invite');
  const [visited, setVisited] = useState<string[]>([]);
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      localStorage.removeItem('shreya-invited');
      localStorage.removeItem('shreya-bloomed-flowers');
      localStorage.removeItem('shreya-birthday-seen');
    } catch {
      /* Ignore storage restrictions */
    }
    if (window.location.hash) {
      window.history.replaceState({ scene: 'invite' }, '', window.location.pathname + window.location.search);
    }
  }, []);

  useEffect(() => {
    if (birthday) {
      setShow(true);
    }
  }, [birthday]);

  const go = (v: Scene) => {
    setS(v);
    setVisited((a) => (a.includes(v) ? a : [...a, v]));
    window.history.pushState({ scene: v }, '', '#' + v);
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  };

  useEffect(() => {
    const pop = () => {
      const h = window.location.hash.slice(1) as Scene;
      const valid: Scene[] = ['invite', 'heart', 'world', 'garden', 'album', 'arcade', 'gifts', 'letter', 'portrait'];
      setS(valid.includes(h) ? h : 'invite');
    };
    window.addEventListener('popstate', pop);
    window.addEventListener('hashchange', pop);
    return () => {
      window.removeEventListener('popstate', pop);
      window.removeEventListener('hashchange', pop);
    };
  }, []);

  return (
    <main className="app">
      <div className="grain" />
      <header>
        <span>♡　A LITTLE WORLD</span>
        <small>MADE WITH LOVE</small>
        <span>✧</span>
      </header>
      <AnimatePresence mode="wait">
        {s === 'invite' ? (
          <motion.section className="hero" key="invite" {...sceneMotion}>
            <small className="eyebrow">A LETTER HAS ARRIVED</small>
            <h1>
              Someone made
              <br />a little world <em>for you.</em>
            </h1>
            <p className="intro">A universe of little things, made with lots of love.</p>
            <Envelope open={() => go('heart')} />
            <p className="stamp">A LITTLE SURPRISE FOR BUBU　✳　OPEN WHENEVER YOU’RE READY</p>
          </motion.section>
        ) : s === 'heart' ? (
          <motion.section className="hero" key="heart" {...sceneMotion}>
            <HeartScene done={() => go('world')} />
          </motion.section>
        ) : s === 'world' ? (
          <motion.section className="hero world" key="world" {...sceneMotion}>
            <small className="eyebrow">A PLACE THAT EXISTS JUST FOR YOU</small>
            <h1>
              Welcome to your
              <br />
              <em>little universe.</em>
            </h1>
            <p className="intro">Four tiny places. A thousand little feelings.</p>
            <Island3D onNavigate={go} />
            <div className="destinations">
              {[
                ['garden', '🌷', 'LOVE GARDEN', 'A few little things I adore'],
                ['album', '📷', 'MEMORY ROOM', 'Our little moments, kept safe'],
                ['arcade', '✧', 'LOVE ARCADE', 'A little play before the big day'],
                ['gifts', '🎁', 'SECRET GIFT ROOM', 'A few things waiting for you'],
                ['portrait', '♥', '7,200 LOVE WORDS', 'A portrait written in many languages']
              ].map((a) => (
                <button key={a[0]} onClick={() => go(a[0] as Scene)}>
                  <b>{a[1]}</b>
                  <strong>{a[2]}</strong>
                  <small>{a[3]}</small>
                  <ArrowRight size={15} />
                </button>
              ))}
            </div>
            <div className="world-foot">
              <span>{visited.length} little places explored</span>
              <button onClick={() => go('letter')}>
                A letter for you <Mail size={15} />
              </button>
            </div>
          </motion.section>
        ) : s === 'portrait' ? (
          <motion.div key="portrait" {...sceneMotion}>
            <LovePortrait defaultPhoto={albumPhotos[0]} back={() => go('world')} />
          </motion.div>
        ) : s === 'garden' ? (
          <motion.div key="garden" {...sceneMotion}>
            <Garden back={() => go('world')} />
          </motion.div>
        ) : s === 'album' ? (
          <motion.div key="album" {...sceneMotion}>
            <Album back={() => go('world')} />
          </motion.div>
        ) : s === 'arcade' ? (
          <motion.div key="arcade" {...sceneMotion}>
            <Arcade back={() => go('world')} />
          </motion.div>
        ) : s === 'gifts' ? (
          <motion.div key="gifts" {...sceneMotion}>
            <Gifts back={() => go('world')} birthday={birthday} now={now} />
          </motion.div>
        ) : (
          <motion.div key="letter" {...sceneMotion}>
            <Letter back={() => go('world')} birthday={birthday} now={now} />
          </motion.div>
        )}
      </AnimatePresence>
      <footer>MADE WITH A LITTLE EXTRA LOVE　✿　FOR BUBU, ALWAYS</footer>
      {show && (
        <motion.div
          className="birthday"
          role="dialog"
          aria-modal="true"
          aria-labelledby="birthday-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, ease: softEase }}
        >
          <div aria-hidden="true">✦　✧　♡　✳　✦</div>
          <small>THE WAIT IS OVER</small>
          <h1 id="birthday-title">
            HAPPY BIRTHDAY,
            <br />
            <em>BUBU!</em> 💗
          </h1>
          <p>
            Today, the world gets another reason to smile.
            <br />
            And I get another reason to feel lucky.
          </p>
          <Btn onClick={() => setShow(false)}>Enter your birthday world ♡</Btn>
        </motion.div>
      )}
    </main>
  );
}
 
