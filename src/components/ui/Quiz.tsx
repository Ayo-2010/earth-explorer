import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Check, Lightbulb, RotateCcw, Trophy, X } from 'lucide-react'
import type { Question, Quiz as QuizData } from '@/data/quizzes'
import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'

function QuizFigure({ figure }: { figure: string }) {
  if (figure === 'spheres') {
    return (
      <svg viewBox="0 0 320 180" className="w-full" role="img" aria-label="Diagram of Earth with four labelled arrows: A atmosphere, B ocean, C land, D living organisms">
        <defs>
          <radialGradient id="q-earth" cx="35%" cy="30%">
            <stop offset="0%" stopColor="#4f7a5e" />
            <stop offset="65%" stopColor="#2c5a63" />
            <stop offset="100%" stopColor="#0d2a2a" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="92" r="54" fill="url(#q-earth)" stroke="#9dc7d8" strokeOpacity="0.4" />
        <ellipse cx="160" cy="92" rx="78" ry="78" fill="none" stroke="#9dc7d8" strokeOpacity="0.18" strokeDasharray="2 4" />
        <g fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#1b2420" letterSpacing="1">
          <path d="M160 34 L160 14 L110 14" stroke="#1b2420" strokeOpacity="0.4" fill="none" />
          <text x="66" y="12">A</text>
          <path d="M214 92 L254 92" stroke="#1b2420" strokeOpacity="0.4" fill="none" />
          <text x="262" y="95">B</text>
          <path d="M186 132 L210 160 L262 160" stroke="#1b2420" strokeOpacity="0.4" fill="none" />
          <text x="270" y="163">C</text>
          <path d="M134 132 L110 160 L58 160" stroke="#1b2420" strokeOpacity="0.4" fill="none" />
          <text x="44" y="163">D</text>
        </g>
      </svg>
    )
  }
  if (figure === 'rocks') {
    const rocks = [
      { label: 'A', fill: '#b9a58c', pattern: 'speckle' },
      { label: 'B', fill: '#3c3f3c', pattern: 'fine' },
      { label: 'C', fill: '#ded6c6', pattern: 'vein' },
      { label: 'D', fill: '#c9a878', pattern: 'layer' },
    ]
    return (
      <svg viewBox="0 0 340 150" className="w-full" role="img" aria-label="Four rock specimens labelled A to D">
        {rocks.map((r, i) => (
          <g key={r.label} transform={`translate(${14 + i * 82}, 22)`}>
            <rect width="68" height="68" rx="4" fill={r.fill} stroke="#1b2420" strokeOpacity="0.25" />
            {r.pattern === 'speckle' &&
              Array.from({ length: 22 }).map((_, j) => (
                <circle
                  key={j}
                  cx={8 + ((j * 23) % 54)}
                  cy={8 + ((j * 37) % 54)}
                  r={j % 3 === 0 ? 2.2 : 1.2}
                  fill={j % 2 ? '#6f5f4d' : '#e8e0d2'}
                  opacity="0.8"
                />
              ))}
            {r.pattern === 'fine' &&
              Array.from({ length: 26 }).map((_, j) => (
                <circle key={j} cx={6 + ((j * 17) % 56)} cy={6 + ((j * 29) % 56)} r="0.9" fill="#6d736e" />
              ))}
            {r.pattern === 'vein' && (
              <path d="M4 50 Q20 30 34 44 T64 20" stroke="#a89a82" strokeWidth="1.4" fill="none" opacity="0.7" />
            )}
            {r.pattern === 'layer' && (
              <>
                <path d="M0 26 H68 M0 44 H68" stroke="#a98a63" strokeWidth="1.6" opacity="0.6" />
              </>
            )}
            <text x="34" y="88" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#1b2420">
              {r.label}
            </text>
          </g>
        ))}
      </svg>
    )
  }
  if (figure === 'profile') {
    return (
      <svg viewBox="0 0 320 200" className="w-full" role="img" aria-label="Soil profile with a dark organic layer, brown topsoil, pale leached layer and subsoil">
        <rect x="20" y="16" width="280" height="168" fill="#f4f0e7" stroke="#1b2420" strokeOpacity="0.2" />
        <rect x="20" y="16" width="280" height="20" fill="#2c1e15" />
        <rect x="20" y="36" width="280" height="44" fill="#3f2b1d" />
        <rect x="20" y="80" width="280" height="30" fill="#9b8262" />
        <rect x="20" y="110" width="280" height="42" fill="#6b4327" />
        <rect x="20" y="152" width="280" height="32" fill="#4a4a44" />
        {Array.from({ length: 26 }).map((_, i) => (
          <circle key={i} cx={30 + ((i * 41) % 250)} cy={44 + ((i * 29) % 36)} r={i % 4 === 0 ? 2 : 1} fill="#c9b79d" opacity="0.5" />
        ))}
        <path d="M160 16 V72 M160 72 L146 96 M160 60 L178 88" stroke="#82966A" strokeWidth="1.4" fill="none" opacity="0.85" />
        <g stroke="#1b2420" strokeOpacity="0.3" fill="none">
          <path d="M300 16 H310 M300 80 H310 M300 110 H310 M300 152 H310" />
        </g>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 340 200" className="w-full" role="img" aria-label="Contour map with four marked locations: A on a hill, B in a valley, C on a steep slope and D on a gentle plain">
      <rect width="340" height="200" fill="#f4f0e7" />
      <g fill="none" stroke="#76543A" strokeOpacity="0.55" strokeWidth="1">
        <path d="M100 150 C80 120 96 78 132 70 C170 60 206 84 204 116 C202 148 164 168 132 160 C112 155 106 160 100 150Z" />
        <path d="M112 140 C98 118 110 88 136 82 C164 76 190 94 188 118 C186 142 158 156 134 150 C120 146 116 148 112 140Z" />
        <path d="M124 130 C116 116 124 98 140 94 C158 90 174 102 172 118 C170 134 152 142 138 138 C130 135 128 136 124 130Z" />
        <path d="M136 120 C132 112 136 104 146 102 C156 100 162 108 160 116 C158 124 148 128 142 126 C138 124 138 123 136 120Z" />
        <path d="M40 40 C90 20 150 30 190 50 C230 70 280 60 310 40" strokeOpacity="0.3" />
        <path d="M30 70 C80 50 140 60 180 80 C220 100 270 90 310 70" strokeOpacity="0.3" />
        <path d="M28 100 C78 80 138 90 178 110 C218 130 268 120 312 100" strokeOpacity="0.3" />
      </g>
      <path d="M40 190 C90 160 120 168 150 150 C180 132 220 140 250 120" stroke="#315F79" strokeWidth="2" fill="none" opacity="0.5" />
      <g fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#102A24">
        <circle cx="148" cy="112" r="9" fill="#102A24" />
        <text x="148" y="115" textAnchor="middle" fill="#F4F0E7">A</text>
        <circle cx="218" cy="146" r="9" fill="#102A24" />
        <text x="218" y="149" textAnchor="middle" fill="#F4F0E7">B</text>
        <circle cx="72" cy="70" r="9" fill="#102A24" />
        <text x="72" y="73" textAnchor="middle" fill="#F4F0E7">C</text>
        <circle cx="282" cy="168" r="9" fill="#102A24" />
        <text x="282" y="171" textAnchor="middle" fill="#F4F0E7">D</text>
      </g>
    </svg>
  )
}

function isCorrect(q: Question, picked: unknown) {
  if (q.type === 'mcq' || q.type === 'identify') return picked === q.answer
  if (q.type === 'truefalse') return picked === q.answer
  if (q.type === 'match') {
    const arr = picked as string[] | null
    if (!arr) return false
    return q.pairs.every((p, i) => arr[i] === p.right)
  }
  return false
}

export function Quiz({ quiz, tone = 'light' }: { quiz: QuizData; tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  const [current, setCurrent] = useState(0)
  const [picked, setPicked] = useState<unknown>(null)
  const [checked, setChecked] = useState(false)
  const [results, setResults] = useState<boolean[]>([])
  const [finished, setFinished] = useState(false)
  const [matchPicks, setMatchPicks] = useState<string[]>([])
  const [best, setBest] = useState<number | null>(null)

  const q = quiz.questions[current]
  const total = quiz.questions.length
  const score = results.filter(Boolean).length

  const storageKey = `ee-quiz-${quiz.id}`

  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey)
      if (stored) setBest(Number(stored))
    } catch {
      /* ignore */
    }
  }, [storageKey])

  const rightOptions = useMemo(() => {
    if (!q || q.type !== 'match') return []
    return [...q.pairs.map((p) => p.right)].sort()
  }, [q])

  useEffect(() => {
    if (q?.type === 'match') setMatchPicks(Array(q.pairs.length).fill(''))
  }, [q])

  function choose(value: unknown) {
    if (checked) return
    setPicked(value)
  }

  function check() {
    if (checked || !q) return
    let value = picked
    if (q.type === 'match') value = matchPicks
    if (value === null || (q.type === 'match' && matchPicks.some((v) => !v))) return
    const ok = isCorrect(q, value)
    setChecked(true)
    setResults((r) => {
      const next = [...r]
      next[current] = ok
      return next
    })
  }

  function next() {
    if (current + 1 >= total) {
      const finalScore = results.filter(Boolean).length
      setFinished(true)
      try {
        const prev = Number(localStorage.getItem(storageKey) ?? 0)
        if (finalScore > prev) localStorage.setItem(storageKey, String(finalScore))
        setBest(Math.max(prev, finalScore))
      } catch {
        /* ignore */
      }
      return
    }
    setCurrent((c) => c + 1)
    setPicked(null)
    setChecked(false)
  }

  function restart() {
    setCurrent(0)
    setPicked(null)
    setChecked(false)
    setResults([])
    setFinished(false)
  }

  const correctNow = checked && q ? isCorrect(q, q.type === 'match' ? matchPicks : picked) : false

  return (
    <Reveal
      className={cn(
        'relative border',
        dark ? 'on-dark border-cream/15 bg-forest-deep text-cream' : 'border-ink/15 bg-white/55 text-ink',
      )}
    >
      <div
        className={cn(
          'flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 sm:px-7',
          dark ? 'border-cream/15' : 'border-ink/12',
        )}
      >
        <div className="flex items-baseline gap-3">
          <span className={cn('label', dark ? 'text-sand' : 'text-soil')}>{quiz.kicker}</span>
          <span className={cn('label', dark ? 'text-cream/35' : 'text-ink/35')}>Knowledge check</span>
        </div>
        <div className="flex items-center gap-3">
          {best !== null && (
            <span className={cn('label', dark ? 'text-cream/40' : 'text-ink/40')}>
              Best {best}/{total}
            </span>
          )}
          <span className={cn('label', dark ? 'text-cream/60' : 'text-ink/55')}>
            {finished ? 'Complete' : `${current + 1} / ${total}`}
          </span>
        </div>
      </div>

      {!finished ? (
        <div className="px-5 py-6 sm:px-7 sm:py-8">
          <div className={cn('mb-6 flex gap-1.5', dark ? 'bg-cream/10' : 'bg-ink/10')} aria-hidden>
            {quiz.questions.map((_, i) => (
              <span
                key={i}
                className={cn(
                  'h-[3px] flex-1 transition-colors duration-500',
                  results[i] === true
                    ? 'bg-forest-green'
                    : results[i] === false
                      ? 'bg-soil'
                      : i === current
                        ? dark
                          ? 'bg-sand'
                          : 'bg-forest'
                        : dark
                          ? 'bg-cream/15'
                          : 'bg-ink/15',
                )}
              />
            ))}
          </div>

          <h4 className="max-w-2xl text-[22px] leading-snug sm:text-[28px]">{q.prompt}</h4>

          {q.type === 'identify' && (
            <div className={cn('mt-5 border p-3 sm:p-4', dark ? 'border-cream/15 bg-cream/5' : 'border-ink/12 bg-cream')}>
              <QuizFigure figure={q.figure} />
            </div>
          )}

          <div className="mt-6">
            {q.type === 'match' ? (
              <div className="grid gap-2.5">
                {q.pairs.map((pair, i) => (
                  <div
                    key={pair.left}
                    className={cn(
                      'flex flex-col gap-2 border px-4 py-3 sm:flex-row sm:items-center sm:justify-between',
                      dark ? 'border-cream/15' : 'border-ink/15',
                    )}
                  >
                    <span className="text-[14px] font-medium">{pair.left}</span>
                    <select
                      aria-label={`Match for ${pair.left}`}
                      value={matchPicks[i] ?? ''}
                      disabled={checked}
                      onChange={(e) => {
                        const nextPicks = [...matchPicks]
                        nextPicks[i] = e.target.value
                        setMatchPicks(nextPicks)
                      }}
                      className={cn(
                        'w-full border px-2.5 py-2 font-body text-[13px] outline-none sm:w-[62%]',
                        dark ? 'border-cream/25 bg-forest text-cream' : 'border-ink/20 bg-white text-ink',
                        checked &&
                          (matchPicks[i] === pair.right
                            ? 'border-forest-green'
                            : 'border-soil'),
                      )}
                    >
                      <option value="">Select…</option>
                      {rightOptions.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid gap-2.5">
                {(q.type === 'truefalse' ? ['True', 'False'] : q.options).map((opt, i) => {
                  const value = q.type === 'truefalse' ? i === 0 : i
                  const selected = picked === value
                  const correct = q.type === 'truefalse' ? (i === 0) === q.answer : i === q.answer
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => choose(value)}
                      disabled={checked}
                      aria-pressed={selected}
                      className={cn(
                        'group flex w-full items-center gap-4 border px-4 py-3.5 text-left transition-all duration-300',
                        dark
                          ? 'border-cream/15 hover:border-cream/40'
                          : 'border-ink/15 hover:border-ink/35',
                        selected && !checked && (dark ? 'border-sand bg-sand/10' : 'border-forest bg-forest/5'),
                        checked && correct && 'border-forest-green bg-forest-green/10',
                        checked && selected && !correct && 'border-soil bg-soil/10',
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[10px]',
                          dark ? 'border-cream/25 text-cream/60' : 'border-ink/25 text-ink/55',
                          selected && !checked && (dark ? 'border-sand text-sand' : 'border-forest text-forest'),
                          checked && correct && 'border-forest-green bg-forest-green text-cream',
                          checked && selected && !correct && 'border-soil bg-soil text-cream',
                        )}
                      >
                        {checked && correct ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : checked && selected && !correct ? (
                          <X className="h-3.5 w-3.5" />
                        ) : (
                          String.fromCharCode(65 + i)
                        )}
                      </span>
                      <span className="text-[14px] leading-snug">{opt}</span>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {checked && (
            <div
              role="status"
              aria-live="polite"
              className={cn(
                'mt-5 flex gap-3 border p-4 text-[13px] leading-relaxed',
                correctNow
                  ? dark
                    ? 'border-forest-green/60 bg-forest-green/15 text-cream/85'
                    : 'border-forest-green/40 bg-forest-green/10 text-ink/80'
                  : dark
                    ? 'border-soil/60 bg-soil/15 text-cream/85'
                    : 'border-soil/40 bg-soil/10 text-ink/80',
              )}
            >
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 opacity-70" aria-hidden />
              <div>
                <div className={cn('label mb-1.5', dark ? 'text-cream/50' : 'text-ink/45')}>
                  {correctNow ? 'Correct' : 'Not quite'}
                </div>
                {q.explain}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className={cn('label', dark ? 'text-cream/35' : 'text-ink/40')}>
              Score {score} / {total}
            </div>
            {!checked ? (
              <button
                type="button"
                onClick={check}
                disabled={
                  q.type === 'match' ? matchPicks.some((v) => !v) : picked === null
                }
                className={cn('btn btn-sm', dark ? 'btn-cream' : 'btn-primary', 'disabled:cursor-not-allowed disabled:opacity-40')}
              >
                Check answer <Check className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button type="button" onClick={next} className={cn('btn btn-sm', dark ? 'btn-cream' : 'btn-primary')}>
                {current + 1 >= total ? 'See results' : 'Next question'} <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="px-5 py-10 text-center sm:px-7 sm:py-14">
          <div
            className={cn(
              'mx-auto flex h-14 w-14 items-center justify-center rounded-full border',
              dark ? 'border-sand/40 text-sand' : 'border-forest/30 text-forest',
            )}
          >
            <Trophy className="h-6 w-6" />
          </div>
          <div className={cn('label mt-5', dark ? 'text-sand' : 'text-soil')}>{quiz.title}</div>
          <div className="mt-2 font-display text-[44px] leading-none">
            {score}
            <span className={cn('text-[24px]', dark ? 'text-cream/40' : 'text-ink/40')}>/{total}</span>
          </div>
          <p className={cn('mx-auto mt-4 max-w-md text-[14px] leading-relaxed', dark ? 'text-cream/60' : 'text-ink/60')}>
            {score === total
              ? 'Excellent — you have a firm grasp of this section. Try explaining the answer to someone else to make it stick.'
              : score >= total - 1
                ? 'Strong work. Revisit the explanation for the one that caught you out, then retry.'
                : 'A good start. Scroll back through the section, study the diagrams, and try again — the explanations are the important part.'}
          </p>
          <button type="button" onClick={restart} className={cn('btn btn-sm mt-6', dark ? 'btn-cream' : 'btn-primary')}>
            <RotateCcw className="h-3.5 w-3.5" /> Try again
          </button>
        </div>
      )}
    </Reveal>
  )
}
