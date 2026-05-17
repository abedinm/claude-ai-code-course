import { useEffect, useMemo, useState } from 'react'
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  BrainCircuit,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  FileSearch,
  Gauge,
  GraduationCap,
  Hammer,
  Layers3,
  Lock,
  MessageSquare,
  MonitorSmartphone,
  Play,
  RefreshCcw,
  Rocket,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TerminalSquare,
  Trophy,
  WandSparkles,
  X,
} from 'lucide-react'
import heroImage from './assets/claude-course-hero.png'
import './App.css'

const STORAGE_KEY = 'claude-course-progress-v1'

const lessons = [
  {
    id: 'claude',
    title: 'Claude Command Deck',
    track: 'Claude AI',
    minutes: 8,
    icon: BrainCircuit,
    mission: 'Understand what Claude is best at and how to steer it like a thoughtful collaborator.',
    concept:
      'Anthropic describes Claude as a high-performing AI platform for language, reasoning, analysis, coding, and more. The practical skill is turning vague intent into context-rich instructions Claude can act on and you can inspect.',
    playbook: [
      'Use Claude for reasoning, writing, analysis, code explanation, brainstorming, and image/document understanding.',
      'Give task, context, source priority, constraints, and output format before asking for final work.',
      'Ask Claude to state assumptions when the problem is underspecified.',
      'Verify dates, sources, calculations, legal/medical/financial guidance, and any claim with real consequences.',
    ],
    challenge: {
      type: 'quiz',
      prompt: 'Which prompt gives Claude the best working surface?',
      options: [
        'Explain strategy.',
        'Act as a product strategist. Compare three launch options for a small education app, include risks, assumptions, a 30-day experiment, and a recommendation table.',
        'Do better.',
      ],
      answer: 1,
      explain: 'It gives Claude a role, scenario, deliverables, constraints, and a decision shape.',
    },
  },
  {
    id: 'prompting',
    title: 'Constitutional Prompt Lab',
    track: 'Claude AI',
    minutes: 11,
    icon: WandSparkles,
    mission: 'Build reusable prompts that keep Claude helpful, grounded, and easy to evaluate.',
    concept:
      'A strong Claude prompt acts like a compact brief. It names the role, goal, context, boundaries, and review criteria. For deeper work, ask Claude to think through the problem privately and show only the useful final structure.',
    playbook: [
      'Write prompts as small specs: role, task, inputs, constraints, output, and evaluation bar.',
      'Use examples when style or format matters.',
      'Ask for uncertainty labels instead of overconfident answers.',
      'Iterate by asking for a precise revision: shorter, more rigorous, more concrete, or more audience-specific.',
    ],
    challenge: {
      type: 'builder',
      prompt: 'Assemble a high-signal Claude prompt and earn a quality score.',
      fields: {
        role: 'You are a careful Claude tutor and workflow designer.',
        goal: 'Teach me one reusable Claude workflow for my weekly work.',
        context: 'I learn by doing and want a practical system I can repeat.',
        output: 'Return a 25-minute lesson, three drills, a checklist, and a final challenge.',
        guardrails: 'Be concise, flag assumptions, and avoid making up plan details.',
      },
    },
  },
  {
    id: 'artifacts',
    title: 'Artifacts & Document Arena',
    track: 'Claude AI',
    minutes: 10,
    icon: FileSearch,
    mission: 'Use Claude for documents, analysis, and visual work without losing reviewability.',
    concept:
      'Claude is useful when the task has lots of context: documents, screenshots, specifications, research notes, or code snippets. The best pattern is inspect, structure, transform, then critique.',
    playbook: [
      'Ask Claude to extract structure and uncertainties before summarizing long files.',
      'For documents, request a claim table, evidence table, and open-question list.',
      'For images, specify whether you need description, comparison, critique, or action items.',
      'For generated artifacts, review against a rubric before treating them as finished.',
    ],
    challenge: {
      type: 'sequence',
      prompt: 'Order the safest document workflow.',
      items: ['Create final artifact', 'Extract claims and evidence', 'Upload or paste source', 'Critique gaps'],
      answer: ['Upload or paste source', 'Extract claims and evidence', 'Critique gaps', 'Create final artifact'],
    },
  },
  {
    id: 'context',
    title: 'Context Window Tactics',
    track: 'Claude AI',
    minutes: 9,
    icon: Gauge,
    mission: 'Budget attention so Claude focuses on the right material.',
    concept:
      'Long context is powerful, but more text is not automatically better. You get better results by chunking, naming source priority, pruning repetition, and giving Claude a clear retrieval target.',
    playbook: [
      'Put the most important instructions near the start and final request near the end.',
      'Label source sections and tell Claude which source wins if there is a conflict.',
      'Summarize stale context before adding more.',
      'Ask for a context audit when Claude seems distracted or overly broad.',
    ],
    challenge: {
      type: 'budget',
      prompt: 'Spend your context budget on a reliable answer.',
    },
  },
  {
    id: 'code',
    title: 'Claude Code Terminal Quest',
    track: 'Claude Code',
    minutes: 14,
    icon: TerminalSquare,
    mission: 'Delegate real coding tasks while preserving control, tests, and intent.',
    concept:
      'Claude Code is Anthropic agentic coding tool that can read a codebase, edit files, run commands, and integrate with development tools across terminal, IDE, desktop, and browser surfaces.',
    playbook: [
      'Give a specific task, target area, constraints, and verification command.',
      'Use Claude Code for tests, bug fixes, multi-file changes, dependency updates, release notes, and PR prep.',
      'Keep secrets out of prompts and be deliberate with tool permissions.',
      'Use CLAUDE.md or project instructions to preserve standards, architecture notes, and repeatable commands.',
    ],
    challenge: {
      type: 'mission',
      prompt: 'Pick the best Claude Code task brief.',
      options: [
        { title: 'Too fuzzy', body: 'Make my repo awesome and fix anything weird.', score: 18 },
        {
          title: 'Operator-grade',
          body: 'Investigate failed checkout tax tests. Patch only the pricing calculation path, add a regression test for coupons plus tax, run npm test -- pricing, and summarize changed files.',
          score: 100,
        },
        { title: 'Too risky', body: 'Rewrite everything, skip tests if they are annoying, and force push.', score: 4 },
      ],
      answer: 1,
    },
  },
  {
    id: 'surfaces',
    title: 'Everywhere Coding Hub',
    track: 'Claude Code',
    minutes: 10,
    icon: Code2,
    mission: 'Choose terminal, IDE, desktop, web, or automation surfaces for the job.',
    concept:
      'Claude Code can run from terminal, VS Code, JetBrains IDEs, desktop, browser, and automation workflows. Your choice should match the work: local repo control, visual diffs, parallel cloud work, or CI review.',
    playbook: [
      'Use terminal for direct local control and command-line workflows.',
      'Use IDE extensions when inline diffs and editor context matter.',
      'Use web or desktop when you want multiple sessions, visual review, or work away from a local setup.',
      'Use MCP and integrations when Claude needs trusted external context from tools.',
    ],
    challenge: {
      type: 'match',
      prompt: 'Match the task to the best Claude Code surface.',
      pairs: [
        ['Fix a local failing test and run shell commands', 'Terminal'],
        ['Review inline diffs while editing a file', 'IDE'],
        ['Kick off a long-running repo task away from your machine', 'Web/Desktop'],
      ],
    },
  },
  {
    id: 'plans',
    title: 'Pro vs Max Strategy',
    track: 'Pro + Max',
    minutes: 9,
    icon: Layers3,
    mission: 'Pick the right Claude plan by workload, not ego.',
    concept:
      'Claude Pro is the individual paid plan for more regular access. Anthropic describes Max as higher-capacity usage with 5x or 20x more usage than Pro, priority access, and Claude Code access through one subscription.',
    playbook: [
      'Choose Pro for steady personal use when you want more capacity than free access.',
      'Choose Max 5x when you frequently hit Pro limits or work with larger coding and analysis tasks.',
      'Choose Max 20x when Claude is central to daily work across many tasks.',
      'Claude and Claude Code share usage limits on Pro and Max, so plan for both chat and coding demand.',
    ],
    challenge: {
      type: 'advisor',
      prompt: 'Tune your workload and get a plan recommendation.',
    },
  },
  {
    id: 'capstone',
    title: 'Final Boss: Claude Work OS',
    track: 'Mastery',
    minutes: 16,
    icon: Rocket,
    mission: 'Design a 7-day Claude plus Claude Code operating loop.',
    concept:
      'The goal is a working system: Claude for thinking, analysis, writing, and review; Claude Code for changes, verification, automation, and development workflow.',
    playbook: [
      'Create prompt templates for recurring thinking and writing tasks.',
      'Create Claude Code briefs for recurring engineering tasks.',
      'Save project instructions and verification commands where Claude Code can reuse them.',
      'Review usage, outcomes, and plan fit weekly.',
    ],
    challenge: {
      type: 'capstone',
      prompt: 'Build your 7-day Claude operating loop.',
    },
  },
]

const sources = [
  {
    label: 'Intro to Claude',
    url: 'https://platform.claude.com/docs/en/intro',
    note: 'Claude capabilities and current model family context.',
  },
  {
    label: 'Claude Code overview',
    url: 'https://code.claude.com/docs/en/overview',
    note: 'Claude Code surfaces, installation, and development workflows.',
  },
  {
    label: 'Using Claude Code with Pro or Max',
    url: 'https://support.claude.com/en/articles/11145838-using-claude-code-with-your-pro-or-max-plan',
    note: 'Subscription access, shared limits, login, and API-credit caveats.',
  },
  {
    label: 'What is the Max plan?',
    url: 'https://support.claude.com/en/articles/11049741-what-is-the-max-plan',
    note: 'Max 5x, Max 20x, pricing, capacity, and benefits.',
  },
]

const badgeNames = {
  claude: 'Claude Navigator',
  prompting: 'Prompt Architect',
  artifacts: 'Evidence Handler',
  context: 'Context Tactician',
  code: 'Claude Code Operator',
  surfaces: 'Surface Strategist',
  plans: 'Plan Optimizer',
  capstone: 'Claude Work OS Builder',
}

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

function App() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(loadProgress)
  const [sourcesOpen, setSourcesOpen] = useState(false)
  const activeLesson = lessons[activeIndex]
  const completed = lessons.filter((lesson) => progress[lesson.id]?.done).length
  const xp = Object.values(progress).reduce((sum, item) => sum + (item.xp || 0), 0)
  const percent = Math.round((completed / lessons.length) * 100)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  const completeLesson = (lessonId, points) => {
    setProgress((current) => ({
      ...current,
      [lessonId]: { done: true, xp: Math.max(current[lessonId]?.xp || 0, points) },
    }))
  }

  return (
    <main>
      <section className="hero">
        <img className="hero-image" src={heroImage} alt="" />
        <div className="hero-shade">
          <div className="hero-copy">
            <span className="eyebrow"><GraduationCap size={16} /> Interactive Claude Course</span>
            <h1>Master Claude AI, Claude Code, Pro, and Max.</h1>
            <p>
              A hands-on course with missions, quizzes, prompt labs, coding delegation drills,
              plan strategy, badges, XP, and progress that works across phone, tablet, and desktop.
            </p>
            <div className="actions">
              <button className="primary" onClick={() => setActiveIndex(0)}><Play size={18} /> Start course</button>
              <button className="secondary" onClick={() => setSourcesOpen(true)}><ShieldCheck size={18} /> Official sources</button>
            </div>
          </div>
          <div className="stats">
            <Stat label="Level" value={completed + 1} />
            <Stat label="XP" value={xp} />
            <Stat label="Complete" value={`${percent}%`} />
          </div>
        </div>
      </section>

      <section className="course">
        <aside className="map">
          <div className="map-head">
            <div>
              <span className="eyebrow tiny">Course Map</span>
              <h2>Eight missions</h2>
            </div>
            <button className="icon-btn" title="Reset progress" aria-label="Reset progress" onClick={() => setProgress({})}>
              <RefreshCcw size={18} />
            </button>
          </div>
          <div className="meter"><span style={{ width: `${percent}%` }} /></div>
          <div className="lesson-tabs">
            {lessons.map((lesson, index) => {
              const Icon = lesson.icon
              const done = progress[lesson.id]?.done
              return (
                <button
                  className={`lesson-tab ${index === activeIndex ? 'active' : ''} ${done ? 'done' : ''}`}
                  key={lesson.id}
                  onClick={() => setActiveIndex(index)}
                >
                  <span>{done ? <Check size={18} /> : <Icon size={18} />}</span>
                  <strong>{lesson.title}<small>{lesson.track} - {lesson.minutes} min</small></strong>
                </button>
              )
            })}
          </div>
        </aside>

        <article className="stage">
          <Lesson lesson={activeLesson} done={progress[activeLesson.id]?.done} onComplete={completeLesson} />
          <div className="nav-actions">
            <button className="secondary" disabled={activeIndex === 0} onClick={() => setActiveIndex(activeIndex - 1)}>
              <ChevronLeft size={18} /> Previous
            </button>
            <button className="primary" disabled={activeIndex === lessons.length - 1} onClick={() => setActiveIndex(activeIndex + 1)}>
              Next mission <ChevronRight size={18} />
            </button>
          </div>
        </article>
      </section>

      <section className="badges">
        <div>
          <span className="eyebrow tiny">Badges</span>
          <h2>Proof of practice</h2>
        </div>
        <div className="badge-grid">
          {lessons.map((lesson) => {
            const earned = progress[lesson.id]?.done
            return (
              <div className={`badge ${earned ? 'earned' : ''}`} key={lesson.id}>
                {earned ? <Trophy size={21} /> : <Lock size={21} />}
                <span>{badgeNames[lesson.id]}</span>
              </div>
            )
          })}
        </div>
      </section>

      {sourcesOpen && <SourcesModal onClose={() => setSourcesOpen(false)} />}
    </main>
  )
}

function Stat({ label, value }) {
  return <div className="stat"><span>{label}</span><strong>{value}</strong></div>
}

function Lesson({ lesson, done, onComplete }) {
  const Icon = lesson.icon
  return (
    <>
      <header className="lesson-head">
        <span className="big-icon"><Icon size={28} /></span>
        <div>
          <span className="eyebrow tiny">{lesson.track} - {lesson.minutes} minutes</span>
          <h2>{lesson.title}</h2>
          <p>{lesson.mission}</p>
        </div>
        {done && <span className="done-pill"><BadgeCheck size={16} /> Complete</span>}
      </header>
      <div className="learn-grid">
        <section className="panel">
          <h3><BookOpen size={18} /> Core idea</h3>
          <p>{lesson.concept}</p>
        </section>
        <section className="panel">
          <h3><Compass size={18} /> Playbook</h3>
          <div className="playbook">
            {lesson.playbook.map((item) => <p key={item}><Sparkles size={15} /> {item}</p>)}
          </div>
        </section>
      </div>
      <Challenge lesson={lesson} onComplete={onComplete} />
    </>
  )
}

function Challenge({ lesson, onComplete }) {
  const type = lesson.challenge.type
  if (type === 'quiz') return <Quiz lesson={lesson} onComplete={onComplete} />
  if (type === 'builder') return <Builder lesson={lesson} onComplete={onComplete} />
  if (type === 'sequence') return <Sequence lesson={lesson} onComplete={onComplete} />
  if (type === 'budget') return <Budget lesson={lesson} onComplete={onComplete} />
  if (type === 'mission') return <Mission lesson={lesson} onComplete={onComplete} />
  if (type === 'match') return <Match lesson={lesson} onComplete={onComplete} />
  if (type === 'advisor') return <Advisor lesson={lesson} onComplete={onComplete} />
  return <Capstone lesson={lesson} onComplete={onComplete} />
}

function ChallengeShell({ title, prompt, children }) {
  return (
    <section className="challenge">
      <span className="challenge-label"><MessageSquare size={18} /> {title}</span>
      <h3>{prompt}</h3>
      {children}
    </section>
  )
}

function Quiz({ lesson, onComplete }) {
  const [selected, setSelected] = useState(null)
  const correct = selected === lesson.challenge.answer
  return (
    <ChallengeShell title="Checkpoint" prompt={lesson.challenge.prompt}>
      <div className="options">
        {lesson.challenge.options.map((option, index) => (
          <button className={`option ${selected === index ? 'selected' : ''} ${selected !== null && index === lesson.challenge.answer ? 'correct' : ''}`} key={option} onClick={() => setSelected(index)}>
            <b>{String.fromCharCode(65 + index)}</b>{option}
          </button>
        ))}
      </div>
      {selected !== null && <Feedback good={correct}>{correct ? lesson.challenge.explain : 'Look for the answer with role, context, deliverable, and evaluation shape.'}</Feedback>}
      <Claim disabled={!correct} onClick={() => onComplete(lesson.id, 120)} />
    </ChallengeShell>
  )
}

function Builder({ lesson, onComplete }) {
  const [fields, setFields] = useState(lesson.challenge.fields)
  const score = Object.values(fields).reduce((sum, value) => sum + Math.min(20, Math.floor(value.length / 6)), 0)
  return (
    <ChallengeShell title="Prompt lab" prompt={lesson.challenge.prompt}>
      <div className="builder">
        {Object.entries(fields).map(([key, value]) => (
          <label key={key}>
            <span>{key}</span>
            <textarea value={value} onChange={(event) => setFields({ ...fields, [key]: event.target.value })} />
          </label>
        ))}
      </div>
      <div className="output">
        <Stat label="Prompt score" value={`${Math.min(100, score)}%`} />
        <pre>{Object.values(fields).join('\n')}</pre>
      </div>
      <Claim disabled={score < 55} onClick={() => onComplete(lesson.id, 150)} />
    </ChallengeShell>
  )
}

function Sequence({ lesson, onComplete }) {
  const [items, setItems] = useState(lesson.challenge.items)
  const solved = JSON.stringify(items) === JSON.stringify(lesson.challenge.answer)
  const move = (index, direction) => {
    const target = index + direction
    if (target < 0 || target >= items.length) return
    const next = [...items]
    ;[next[index], next[target]] = [next[target], next[index]]
    setItems(next)
  }
  return (
    <ChallengeShell title="Order game" prompt={lesson.challenge.prompt}>
      <div className="sorter">
        {items.map((item, index) => (
          <div className="sort-row" key={item}>
            <b>{index + 1}</b><span>{item}</span>
            <button onClick={() => move(index, -1)}>Up</button>
            <button onClick={() => move(index, 1)}>Down</button>
          </div>
        ))}
      </div>
      {solved && <Feedback good>Clean order: inspect before transforming.</Feedback>}
      <Claim disabled={!solved} onClick={() => onComplete(lesson.id, 130)} />
    </ChallengeShell>
  )
}

function Budget({ lesson, onComplete }) {
  const [points, setPoints] = useState({ instructions: 30, evidence: 35, examples: 20, noise: 15 })
  const total = Object.values(points).reduce((a, b) => a + b, 0)
  const score = points.instructions + points.evidence + points.examples - points.noise
  const good = total === 100 && score >= 70
  return (
    <ChallengeShell title="Context budget" prompt={lesson.challenge.prompt}>
      <div className="sliders">
        {Object.entries(points).map(([key, value]) => (
          <label key={key}>
            <span>{key}: {value}</span>
            <input type="range" min="0" max="70" value={value} onChange={(event) => setPoints({ ...points, [key]: Number(event.target.value) })} />
          </label>
        ))}
      </div>
      <Feedback good={good}>Budget total: {total}. Quality score: {score}. Aim for total 100 and low noise.</Feedback>
      <Claim disabled={!good} onClick={() => onComplete(lesson.id, 125)} />
    </ChallengeShell>
  )
}

function Mission({ lesson, onComplete }) {
  const [choice, setChoice] = useState(null)
  const picked = choice !== null ? lesson.challenge.options[choice] : null
  return (
    <ChallengeShell title="Delegation drill" prompt={lesson.challenge.prompt}>
      <div className="mission-grid">
        {lesson.challenge.options.map((option, index) => (
          <button className={`mission-card ${choice === index ? 'selected' : ''}`} key={option.title} onClick={() => setChoice(index)}>
            <Hammer size={22} /><strong>{option.title}</strong><p>{option.body}</p>
          </button>
        ))}
      </div>
      {picked && <Feedback good={choice === lesson.challenge.answer}>Delegation quality: {picked.score}/100</Feedback>}
      <Claim disabled={choice !== lesson.challenge.answer} onClick={() => onComplete(lesson.id, 160)} />
    </ChallengeShell>
  )
}

function Match({ lesson, onComplete }) {
  const [answers, setAnswers] = useState({})
  const choices = ['Terminal', 'IDE', 'Web/Desktop']
  const solved = lesson.challenge.pairs.every(([task, answer]) => answers[task] === answer)
  return (
    <ChallengeShell title="Surface match" prompt={lesson.challenge.prompt}>
      <div className="match-grid">
        {lesson.challenge.pairs.map(([task]) => (
          <label key={task}>
            <span>{task}</span>
            <select value={answers[task] || ''} onChange={(event) => setAnswers({ ...answers, [task]: event.target.value })}>
              <option value="">Choose surface</option>
              {choices.map((choice) => <option value={choice} key={choice}>{choice}</option>)}
            </select>
          </label>
        ))}
      </div>
      {solved && <Feedback good>Nice. Surface follows workflow, not habit.</Feedback>}
      <Claim disabled={!solved} onClick={() => onComplete(lesson.id, 135)} />
    </ChallengeShell>
  )
}

function Advisor({ lesson, onComplete }) {
  const [hours, setHours] = useState(8)
  const [coding, setCoding] = useState(2)
  const [limits, setLimits] = useState(1)
  const score = hours * 4 + coding * 18 + limits * 22
  const recommendation = score > 135 ? 'Max 20x' : score > 82 ? 'Max 5x' : score > 40 ? 'Pro' : 'Free first, then Pro'
  return (
    <ChallengeShell title="Plan advisor" prompt={lesson.challenge.prompt}>
      <div className="sliders">
        <Range label="Claude hours per week" value={hours} max={30} onChange={setHours} />
        <Range label="Claude Code intensity" value={coding} max={5} onChange={setCoding} />
        <Range label="How often limits block you" value={limits} max={5} onChange={setLimits} />
      </div>
      <div className="recommendation"><SlidersHorizontal size={22} /><div><span>Recommendation</span><strong>{recommendation}</strong><p>Confirm exact pricing, eligibility, and usage limits on Anthropic pages before buying.</p></div></div>
      <Claim onClick={() => onComplete(lesson.id, 140)} />
    </ChallengeShell>
  )
}

function Capstone({ lesson, onComplete }) {
  const [checks, setChecks] = useState({ prompts: false, docs: false, code: false, review: false })
  const complete = useMemo(() => Object.values(checks).every(Boolean), [checks])
  return (
    <ChallengeShell title="Capstone board" prompt={lesson.challenge.prompt}>
      <div className="capstone-grid">
        {[
          ['prompts', 'Create three Claude prompt templates'],
          ['docs', 'Define one document-analysis workflow'],
          ['code', 'Write one Claude Code task brief with verification'],
          ['review', 'Schedule one weekly plan and usage review'],
        ].map(([key, label]) => (
          <button className={`tile ${checks[key] ? 'checked' : ''}`} key={key} onClick={() => setChecks({ ...checks, [key]: !checks[key] })}>
            {checks[key] ? <Check size={20} /> : <Rocket size={20} />}{label}
          </button>
        ))}
      </div>
      {complete && <Feedback good>Your Claude Work OS is ready for a 7-day run.</Feedback>}
      <Claim disabled={!complete} onClick={() => onComplete(lesson.id, 200)} />
    </ChallengeShell>
  )
}

function Range({ label, value, max, onChange }) {
  return <label><span>{label}: {value}</span><input type="range" min="0" max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} /></label>
}

function Feedback({ good = false, children }) {
  return <div className={`feedback ${good ? 'good' : 'warn'}`}>{good ? <Check size={18} /> : <Gauge size={18} />}<p>{children}</p></div>
}

function Claim({ disabled = false, onClick }) {
  return <button className="claim" disabled={disabled} onClick={onClick}>Claim XP <ArrowRight size={18} /></button>
}

function SourcesModal({ onClose }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Official sources">
      <div className="modal">
        <div className="modal-head">
          <h2>Official Sources</h2>
          <button className="icon-btn" aria-label="Close sources" onClick={onClose}><X size={20} /></button>
        </div>
        <p>Course facts are anchored to official Anthropic pages checked on May 17, 2026.</p>
        <div className="sources">
          {sources.map((source) => (
            <a href={source.url} target="_blank" rel="noreferrer" key={source.url}>
              <MonitorSmartphone size={18} />
              <span><strong>{source.label}</strong><small>{source.note}</small></span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
