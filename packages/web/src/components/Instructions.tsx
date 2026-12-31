import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'How do I control the snake on desktop and mobile?',
    answer: 'On desktop, use the Arrow keys or W, A, S, D to steer. Use the Spacebar to pause or resume, and Enter to start or restart. On mobile and touch devices, use either the on-screen arrow pad or swipe in any direction on the game board.'
  },
  {
    question: 'What are the differences between the game modes?',
    answer: 'Classic Mode ends if you hit the arena walls or your own tail. Endless Mode lets you pass through the walls and come back in on the opposite side. Time Challenge gives you a 60-second timer and adds 3 seconds for each food you eat. Obstacles Mode places fixed blocks across the board.'
  },
  {
    question: 'How are points and score multipliers calculated?',
    answer: 'Normal red apples award 10 base points. Bonus golden fruits award 25 points. Special purple gems award 50 points. Difficulty multipliers scale your points: Easy (1.0×), Normal (1.25×), Hard (1.5×), and Expert (2.0×).'
  },
  {
    question: 'Does this game store my personal data or require an account?',
    answer: 'You never need an account. High scores, personal bests and preferences are saved in your browser’s local storage on your own device.'
  },
  {
    question: 'Can I play this Snake Game completely offline?',
    answer: 'Yes. Once the page has loaded, the game keeps running without a connection because everything it needs is already in your browser.'
  }
];

const CONTROLS = [
  { action: 'Steer', keys: 'Arrow keys or W, A, S, D' },
  { action: 'Pause or resume', keys: 'Spacebar or Esc' },
  { action: 'Start or restart', keys: 'Enter' },
  { action: 'On a phone', keys: 'Swipe the board, or use the arrow pad' }
];

const FOODS = [
  { name: 'Apple', points: '+10', note: 'Always one on the board.', dot: 'bg-red-500' },
  { name: 'Golden fruit', points: '+25', note: 'Stays for 7 seconds.', dot: 'bg-amber-500' },
  { name: 'Purple gem', points: '+50', note: 'Rare, and gone after 5 seconds.', dot: 'bg-purple-500' }
];

export const Instructions: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-14">
      <section>
        <h2 className="font-heading text-2xl font-bold">How to Play Snake Game Online</h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted">
          Steer the snake to the food. Every bite makes you longer and easier to trap, so plan your turns early.
          There are four game modes, and each one plays differently.
        </p>

        <div className="mt-6 grid gap-10 md:grid-cols-2">
          <div>
            <h3 className="font-heading font-semibold">Controls</h3>
            <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
              {CONTROLS.map(({ action, keys }) => (
                <div key={action} className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">{action}</dt>
                  <dd className="text-right font-medium">{keys}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="font-heading font-semibold">Food</h3>
            <ul className="mt-3 divide-y divide-line border-y border-line text-sm">
              {FOODS.map(({ name, points, note, dot }) => (
                <li key={name} className="flex items-center gap-3 py-3">
                  <span className={`h-3 w-3 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
                  <span className="flex-1">
                    <span className="font-medium">{name}</span> <span className="text-muted">{note}</span>
                  </span>
                  <span className="font-semibold tabular-nums">{points}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-heading text-2xl font-bold">Frequently Asked Questions</h2>
        <div className="mt-4 divide-y divide-line border-y border-line">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left font-medium hover:text-accent"
                  >
                    {faq.question}
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-5 leading-relaxed text-muted">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
