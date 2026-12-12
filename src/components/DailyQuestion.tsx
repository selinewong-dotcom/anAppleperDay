import { useEffect, useState } from 'react';
import { dailySlot, sectionNames } from '../utils/calendar';
import { QuestionMaterials, Materials } from './QuestionMaterials';
import { ContextDiagram } from './ContextDiagram';
import { soundFX } from '../utils/audio';

interface Question extends Materials {
  id: string;
  stem: string;
  passageId: string | null;
  choices: { id: string; text: string }[];
  correctChoiceId: string;
  explanation: string;
  choiceExplanations: Record<string, string>;
}
interface Passage extends Materials { id: string; title: string; text: string }
interface Bank { questions: Question[]; passages: Passage[] }

const bankPath = import.meta.env.BASE_URL + 'openmcat/';
const sourceUrl = 'https://github.com/Zushah/OpenMCAT/tree/9891dc0c3e4ce60d9f0842480f7855bd3f3e7fc2/src/data/bank';

export function DailyQuestion({ day }: { day: number }) {
  const { section, index } = dailySlot(day);
  const [bank, setBank] = useState<Bank | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [selected, setSelected] = useState('');
  const storageKey = 'fp_daily_' + day;
  const [answer, setAnswer] = useState(() => {
    try { return localStorage.getItem(storageKey) ?? ''; } catch { return ''; }
  });
  useEffect(() => {
    const controller = new AbortController();
    setFailed(false);
    fetch(bankPath + section + '.json', { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw Error('Question bank unavailable');
        return response.json() as Promise<Bank>;
      }).then(data => { if (!controller.signal.aborted) setBank(data); })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [section, attempt]);

  const question = bank?.questions[index];
  const passage = bank?.passages.find(p => p.id === question?.passageId);
  const date = new Date(day * 86_400_000);
  const dateLabel = date.toLocaleDateString('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' });

  return <article className="daily-card w-full max-w-2xl rounded-xl border border-slate-800 bg-navy-900/95 p-4 sm:p-6 shadow-2xl">
    <header className="flex flex-wrap items-center justify-between gap-2 text-xs mb-4">
      <span className="daily-date">{dateLabel} · Daily MCAT</span>
      <span className="text-slate-400">{sectionNames[section]}</span>
    </header>
    {failed ? <div role="alert">Couldn’t load today’s question. <button className="underline" onClick={() => setAttempt(attempt + 1)}>Retry</button></div>
      : !question ? <p role="status">Loading today’s question…</p> : <>
        {passage && <details className="daily-passage" open>
          <summary>{passage.title}</summary>
          <p className="whitespace-pre-line">{passage.text}</p>
          <QuestionMaterials material={passage} />
        </details>}
        <h1 id="daily-stem" className="text-base sm:text-lg font-medium leading-relaxed mb-3">{question.stem}</h1>
        <ContextDiagram section={section} id={question.id} />
        <QuestionMaterials material={question} />
        <form onSubmit={event => {
          event.preventDefault();
          if (answer || !selected) return;
          try { localStorage.setItem(storageKey, selected); } catch { /* Keep the answer in memory. */ }
          setAnswer(selected);
          if (selected === question.correctChoiceId) soundFX.playSuccess();
          else soundFX.playMiss();
        }}>
          <fieldset disabled={!!answer} aria-labelledby="daily-stem" className="grid gap-2">
            {question.choices.map(choice => <label key={choice.id} className="daily-choice"
              data-selected={(answer || selected) === choice.id}
              data-correct={!!answer && question.correctChoiceId === choice.id}>
              <input type="radio" name="daily-answer" value={choice.id} checked={(answer || selected) === choice.id}
                onChange={() => setSelected(choice.id)} />
              <span className="choice-letter">{choice.id}</span><span>{choice.text}</span>
            </label>)}
          </fieldset>
          {answer ? <section role="status" className="mt-4 border-t border-slate-700 pt-4 text-sm">
            <strong className="text-retro-lime">{answer === question.correctChoiceId ? 'Correct.' : 'Correct answer: ' + question.correctChoiceId + '.'}</strong>
            <p className="my-2 leading-relaxed">{question.explanation}</p>
            {answer !== question.correctChoiceId && <p className="text-slate-400">Your answer ({answer}): {question.choiceExplanations[answer]}</p>}
          </section> : <button disabled={!selected} className="daily-submit">Check answer →</button>}
        </form>
      </>}
    <footer className="mt-5 pt-3 border-t border-slate-800 flex flex-wrap justify-between gap-2 text-[11px] text-slate-400">
      <span>AI practice · <a href={sourceUrl}>OpenMCAT</a> · <a href={bankPath + 'LICENSE.txt'}>AGPL-3.0</a></span>
      <span>Next question at 00:00 UTC</span>
    </footer>
  </article>;
}
