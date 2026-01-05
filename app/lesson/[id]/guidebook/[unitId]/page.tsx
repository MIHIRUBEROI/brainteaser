"use client";

import { useParams, useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";

// Helper function to render text with bold markdown
const renderTextWithBold = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-bold">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};

export default function GuidebookPage() {
  const params = useParams();
  const router = useRouter();
  const lessonId = params.id as string;
  const unitId = parseInt(params.unitId as string);

  const getUnitContent = () => {
    if (unitId === 1) {
      return {
        title: "Basic Probability",
        color: "from-blue-400 to-cyan-400",
        sections: [
          {
            type: "concept",
            number: 1,
            title: "What is Probability?",
            content: "Probability measures **how likely an event is**.\n\nIt always lies between **0 and 1**:",
            bullets: [
              "0 = impossible",
              "1 = guaranteed",
              "0.5 = equally likely to happen or not"
            ]
          },
          {
            type: "concept",
            number: 2,
            title: "Outcomes & Sample Spaces",
            content: "A **sample space** is the set of all possible outcomes.",
            examples: [
              { label: "Coin flip", value: "{Heads, Tails}" },
              { label: "Die roll", value: "{1, 2, 3, 4, 5, 6}" }
            ],
            formula: "If outcomes are **equally likely**:",
            formulaText: "P(event) = # of favorable outcomes ÷ total # of outcomes",
            example: { label: "Rolling a 3 on a fair die", value: "P(3) = 1/6" }
          },
          {
            type: "concept",
            number: 3,
            title: "'More likely' vs 'Less likely'",
            content: "Events with **more favorable outcomes** are more likely.",
            example: {
              label: "Rolling an even number",
              details: "Outcomes = {2, 4, 6}",
              value: "P(even) = 3/6 = 1/2",
              note: "This is **more likely** than rolling a 6 (1 outcome out of 6)"
            }
          },
          {
            type: "concept",
            number: 4,
            title: "Complement Rule",
            content: "Sometimes it's easier to find the probability that something **doesn't happen**.",
            formulaText: "P(not A) = 1 - P(A)",
            examples: [
              { label: "If P(rain) = 0.3", value: "then P(no rain) = 0.7" },
              { label: "If chance of success = 80%", value: "chance of failure = 20%" }
            ],
            note: "Complements are especially useful for 'none', 'not', and 'at least one' questions."
          },
          {
            type: "concept",
            number: 5,
            title: "'At Least One' Intuition",
            content: "'At least one' means one or more is okay.\n\n**Easier method:**",
            formulaText: "P(at least one) = 1 - P(none)",
            example: {
              label: "Two coin flips — probability of at least one head",
              value: "1 - P(TT) = 1 - 1/4 = 3/4"
            }
          },
          {
            type: "concept",
            number: 6,
            title: "Independence (Intuition Only)",
            content: "Two events are **independent** if one does not affect the other.",
            bullets: [
              "Examples of **independent** events: two separate coin flips, rolling two dice",
              "Example of **dependent** events: drawing cards without replacement"
            ],
            note: "You don't need formulas — just ask: 'Does this event change the probabilities of the next one?' If yes → dependent. If no → independent."
          }
        ]
      };
    }

    if (unitId === 2) {
      return {
        title: "Conditional Probability & Bayes",
        color: "from-pink-400 to-pink-500",
        sections: [
          {
            type: "concept",
            number: 1,
            title: "What is Conditional Probability?",
            content: "**Conditional probability** is the probability of an event occurring **given** that another event has already occurred.\n\nNotation: **P(A|B)** means 'probability of A given B'",
            example: {
              label: "You draw a card and it's red. What's P(heart | red)?",
              details: "Red cards = {26 cards: 13 hearts, 13 diamonds}",
              value: "P(heart | red) = 13/26 = 1/2"
            }
          },
          {
            type: "concept",
            number: 2,
            title: "Restricting the Sample Space",
            content: "When you know B occurred, you **ignore outcomes where B didn't happen**.\n\nOnly consider outcomes where B is true, then check how many satisfy A.",
            example: {
              label: "Roll a die. Given it's even, what's P(2)?",
              details: "Sample space restricted to {2, 4, 6}",
              value: "P(2 | even) = 1/3 (not 1/6!)"
            }
          },
          {
            type: "concept",
            number: 3,
            title: "Dependence Without Replacement",
            content: "When you draw/pick without replacing, **later probabilities depend on earlier outcomes**.",
            example: {
              label: "Bag has 3 red, 7 blue. Draw 2 without replacement.",
              details: "First draw: P(red) = 3/10\nSecond draw given first was red: P(red) = 2/9",
              value: "The composition changed! This is dependence.",
              note: "**With replacement** the probabilities stay the same (independence)"
            }
          },
          {
            type: "concept",
            number: 4,
            title: "Bayes' Theorem",
            content: "Bayes' theorem lets us **reverse conditional probabilities**.\n\nIt answers: 'If I know P(B|A), what is P(A|B)?'",
            formulaText: "P(A|B) = P(B|A) × P(A) / P(B)",
            note: "Often we know P(effect|cause) but want P(cause|effect). Bayes helps us flip it!"
          },
          {
            type: "concept",
            number: 5,
            title: "Base Rates Matter",
            content: "The **base rate** (prior probability) dramatically affects the outcome.\n\nEven with accurate tests, **rare events stay unlikely**.",
            example: {
              label: "Disease test: 95% accurate, 1% of people have disease",
              details: "Most people are healthy (99%)",
              value: "If you test positive, you only have ~16% chance of having it!",
              note: "**Low base rate** means most positives are false alarms"
            }
          }
        ]
      };
    }

    if (unitId === 3) {
      return {
        title: "Dependence vs Independence",
        color: "from-green-400 to-green-500",
        sections: [
          {
            type: "concept",
            number: 1,
            title: "What is Independence?",
            content: "Two events are **independent** if the occurrence of one does **not affect** the probability of the other.",
            bullets: [
              "Flipping two coins: outcome of first flip doesn't change probability of second",
              "Rolling two dice: what you roll on die 1 has no effect on die 2",
              "Drawing cards **with replacement**: putting the card back resets probabilities"
            ],
            formulaText: "P(A and B) = P(A) × P(B)  [only when independent!]"
          },
          {
            type: "concept",
            number: 2,
            title: "What is Dependence?",
            content: "Two events are **dependent** if the occurrence of one **changes** the probability of the other.",
            bullets: [
              "Drawing cards **without replacement**: first draw changes what's left in deck",
              "Weather: if it rained yesterday, today's rain is more likely",
              "Basketball: if player made last shot, next shot might be more/less likely (hot hand)"
            ],
            example: {
              label: "Drawing 2 cards without replacement",
              details: "Deck has 52 cards, 13 are hearts",
              value: "P(1st heart) = 13/52, but P(2nd heart | 1st was heart) = 12/51",
              note: "The probability **changed** because we didn't replace the first card"
            }
          },
          {
            type: "concept",
            number: 3,
            title: "Testing for Independence",
            content: "How do you know if events are independent?\n\n**Ask:** Does knowing event A happened change P(B)?",
            bullets: [
              "If **yes** → they're dependent",
              "If **no** → they're independent"
            ],
            example: {
              label: "Are 'rolling a 6' and 'rolling an even number' independent on one die?",
              details: "P(even) = 1/2 normally\nP(even | rolled a 6) = 1 (certainty!)",
              value: "They are DEPENDENT because knowing one changes the other"
            }
          },
          {
            type: "concept",
            number: 4,
            title: "Multiplication Rule",
            content: "For **independent** events, multiply probabilities directly.\n\nFor **dependent** events, use conditional probability.",
            formulaText: "Independent: P(A and B) = P(A) × P(B)\nDependent: P(A and B) = P(A) × P(B|A)",
            example: {
              label: "What's the probability of flipping 3 heads in a row?",
              details: "Each flip is independent",
              value: "P(HHH) = (1/2) × (1/2) × (1/2) = 1/8"
            }
          }
        ]
      };
    }

    // Mental Math and Numerical Intuition (Lesson 2)
    if (lessonId === "2") {
      if (unitId === 1) {
        return {
          title: "Basic Mental Arithmetic",
          color: "from-purple-400 to-purple-500",
          sections: [
            {
              type: "concept",
              number: 1,
              title: "Multiplication by 11",
              content: "To multiply any two-digit number by 11, **add the digits and put the result in the middle**.",
              examples: [
                { label: "34 × 11", value: "3 + 4 = 7 → 374" },
                { label: "52 × 11", value: "5 + 2 = 7 → 572" }
              ],
              example: {
                label: "With Carrying: 67 × 11",
                details: "6 + 7 = 13 (≥ 10, so carry the 1)",
                value: "(6+1)(3)7 → 737",
                note: "When the sum ≥ 10, add the tens digit to the first digit"
              }
            },
            {
              type: "concept",
              number: 2,
              title: "Multiplication by 25",
              content: "Since **25 = 100/4**, divide by 4 then multiply by 100.",
              formulaText: "n × 25 = (n ÷ 4) × 100",
              examples: [
                { label: "16 × 25", value: "16 ÷ 4 = 4 → 4 × 100 = 400" },
                { label: "36 × 25", value: "36 ÷ 4 = 9 → 9 × 100 = 900" }
              ]
            },
            {
              type: "concept",
              number: 3,
              title: "Multiplication by 99",
              content: "To multiply by 99, **multiply by 100 and subtract the original number**.",
              formulaText: "n × 99 = n × 100 - n",
              examples: [
                { label: "42 × 99", value: "4200 - 42 = 4,158" },
                { label: "73 × 99", value: "7300 - 73 = 7,227" },
                { label: "85 × 99", value: "8500 - 85 = 8,415" }
              ]
            },
            {
              type: "concept",
              number: 4,
              title: "Multiplication by 50",
              content: "Since **50 = 100/2**, multiply by 100 then divide by 2.",
              formulaText: "n × 50 = (n × 100) ÷ 2",
              example: {
                label: "28 × 50",
                details: "28 × 100 = 2,800",
                value: "2,800 ÷ 2 = 1,400"
              }
            },
            {
              type: "concept",
              number: 5,
              title: "Divisibility Rules",
              content: "Quick checks to see if a number divides evenly:",
              bullets: [
                "**By 2**: Last digit is even",
                "**By 3**: Sum of digits is divisible by 3 (234: 2+3+4=9, divisible by 3 ✓)",
                "**By 4**: Last two digits divisible by 4 (456: last two = 56, 56÷4=14 ✓)",
                "**By 5**: Last digit is 0 or 5 (2,345: ends in 5 ✓)",
                "**By 6**: Divisible by both 2 AND 3 (must be even AND sum of digits divisible by 3)",
                "**By 9**: Sum of digits is divisible by 9 (753: 7+5+3=15, not divisible by 9 ✗)"
              ]
            },
            {
              type: "concept",
              number: 6,
              title: "Smart Addition: Grouping to Round Numbers",
              content: "Look for pairs that add to **10, 100, or 1000** to make mental math easier.",
              example: {
                label: "450 + 370 + 550",
                details: "Notice 450 + 550 = 1000",
                value: "(450 + 550) + 370 = 1000 + 370 = 1,370"
              }
            },
            {
              type: "concept",
              number: 7,
              title: "Smart Addition: Compensation Method",
              content: "When adding, **round one number up to a nice number**, then adjust.",
              example: {
                label: "87 + 96",
                details: "96 is close to 100. Add 100 first.",
                value: "87 + 100 = 187, then subtract 4 → 183"
              },
              note: "Think: 'How far is this number from a round number?'"
            },
            {
              type: "concept",
              number: 8,
              title: "Subtraction from Powers of 10",
              content: "To subtract from 1000, 10000, etc., use the **complement method**.",
              formulaText: "1000 - n = (999 - n) + 1",
              example: {
                label: "1000 - 347",
                details: "Think: 999 - 347 = 652",
                value: "Then add 1 → 653"
              },
              note: "For each digit in 999: 9-3=6, 9-4=5, 9-7=2 → 652, then +1 → 653"
            },
            {
              type: "concept",
              number: 9,
              title: "Division Shortcuts",
              content: "Memorize **multiplication facts backwards** for division.",
              examples: [
                { label: "72 ÷ 8", value: "Think: 8 × 9 = 72 → answer is 9" },
                { label: "144 ÷ 12", value: "Think: 12 × 12 = 144 → answer is 12" },
                { label: "120 ÷ 15", value: "Think: 15 × 8 = 120 → answer is 8" }
              ]
            },
            {
              type: "concept",
              number: 10,
              title: "Breaking Down Multiplication (Distributive Property)",
              content: "Break one number into easier parts, multiply each, then add.",
              formulaText: "a × (b + c) = a×b + a×c",
              examples: [
                { label: "15 × 12", value: "15×10 + 15×2 = 150 + 30 = 180" },
                { label: "24 × 15", value: "24×10 + 24×5 = 240 + 120 = 360" }
              ],
              note: "Choose easy-to-multiply numbers like 10, 5, 2"
            }
          ]
        };
      }

      if (unitId === 2) {
        return {
          title: "Fractions & Percentages",
          color: "from-orange-400 to-orange-500",
          sections: [
            {
              type: "concept",
              number: 1,
              title: "Common Fraction Conversions",
              content: "Memorize these key fractions:",
              examples: [
                { label: "1/2", value: "0.5 = 50%" },
                { label: "1/3", value: "0.333... = 33.3%" },
                { label: "1/4", value: "0.25 = 25%" },
                { label: "1/5", value: "0.2 = 20%" },
                { label: "1/6", value: "0.1666... = 16.7%" },
                { label: "1/8", value: "0.125 = 12.5%" },
                { label: "1/9", value: "0.111... = 11.1%" }
              ]
            },
            {
              type: "concept",
              number: 2,
              title: "Quick Percentage Calculations",
              content: "**Finding X% of Y:**\n\n- **10%** → divide by 10\n- **5%** → divide by 20 (or find 10% then halve)\n- **1%** → divide by 100",
              example: {
                label: "15% of 80",
                details: "10% of 80 = 8\n5% of 80 = 4",
                value: "15% = 8 + 4 = 12"
              }
            },
            {
              type: "concept",
              number: 3,
              title: "Percentage Increase/Decrease",
              content: "To find the new value after a percentage change:",
              formulaText: "New = Original × (1 + rate) for increase\nNew = Original × (1 - rate) for decrease",
              example: {
                label: "Increase 60 by 20%",
                details: "20% = 0.2",
                value: "60 × 1.2 = 72"
              }
            },
            {
              type: "concept",
              number: 4,
              title: "Comparing Fractions",
              content: "**Cross-multiply** to compare which is larger:\n\nFor a/b vs c/d, compare a×d to b×c",
              example: {
                label: "Is 3/7 > 5/12?",
                details: "3×12 = 36 vs 7×5 = 35",
                value: "Since 36 > 35, yes 3/7 > 5/12"
              }
            }
          ]
        };
      }

      if (unitId === 3) {
        return {
          title: "Estimation & Approximation",
          color: "from-teal-400 to-teal-500",
          sections: [
            {
              type: "concept",
              number: 1,
              title: "Strategic Rounding",
              content: "**Round to make calculations easier:**\n\n- Round to nearest 10, 100, or power of 10\n- Round one number up, one down to balance\n- Keep track of whether you're over or under",
              example: {
                label: "Estimate 48 × 23",
                details: "Round: 50 × 20",
                value: "= 1000 (actual: 1104, ~10% off)"
              }
            },
            {
              type: "concept",
              number: 2,
              title: "Order of Magnitude",
              content: "Focus on **powers of 10** first, then refine.",
              example: {
                label: "Estimate 3,847 × 29",
                details: "~4,000 × 30",
                value: "~120,000 (actual: 111,563)"
              },
              note: "In trading, being right about the magnitude matters more than exact precision"
            },
            {
              type: "concept",
              number: 3,
              title: "Fermi Estimation",
              content: "Break complex problems into **smaller, estimable parts**.",
              example: {
                label: "How many piano tuners in NYC?",
                details: "~8M people → ~2M households → ~200K pianos\n→ Tuned yearly → each tuner does ~1000/year",
                value: "~200 piano tuners"
              }
            },
            {
              type: "concept",
              number: 4,
              title: "Checking Your Work",
              content: "Use estimation to **verify calculations**:",
              bullets: [
                "Does the order of magnitude make sense?",
                "Is the sign (positive/negative) correct?",
                "Did I move the decimal point correctly?",
                "Is the answer reasonable in context?"
              ]
            }
          ]
        };
      }

      if (unitId === 4) {
        return {
          title: "Advanced Calculations",
          color: "from-red-400 to-red-500",
          sections: [
            {
              type: "concept",
              number: 1,
              title: "Squares 1-20",
              content: "Memorize these perfect squares:",
              examples: [
                { label: "11² = 121", value: "16² = 256" },
                { label: "12² = 144", value: "17² = 289" },
                { label: "13² = 169", value: "18² = 324" },
                { label: "14² = 196", value: "19² = 361" },
                { label: "15² = 225", value: "20² = 400" }
              ],
              note: "Pattern: to square (n+1), add n + (n+1) to n²"
            },
            {
              type: "concept",
              number: 2,
              title: "Quick Square Estimation",
              content: "To square numbers near a known square:\n\n**Use (a + b)² = a² + 2ab + b²**",
              example: {
                label: "Estimate 23²",
                details: "23 = 20 + 3\n20² = 400, 2(20)(3) = 120, 3² = 9",
                value: "400 + 120 + 9 = 529"
              }
            },
            {
              type: "concept",
              number: 3,
              title: "Exponent Rules",
              content: "Key rules for quick calculations:",
              formulaText: "aᵐ × aⁿ = aᵐ⁺ⁿ\naᵐ ÷ aⁿ = aᵐ⁻ⁿ\n(aᵐ)ⁿ = aᵐⁿ\na⁰ = 1\na⁻ⁿ = 1/aⁿ"
            },
            {
              type: "concept",
              number: 4,
              title: "Compound Growth",
              content: "For quick compound interest estimation:",
              formulaText: "Rule of 72: Years to double ≈ 72/rate%",
              example: {
                label: "How long to double at 8% annual interest?",
                value: "72 ÷ 8 = 9 years"
              },
              note: "This rule works reasonably well for rates between 6-10%"
            }
          ]
        };
      }
    }

    return null;
  };

  const content = getUnitContent();

  if (!content) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-600">Guidebook not available</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 ml-64">
        {/* Header */}
        <div className={`bg-gradient-to-r ${content.color} px-8 py-6`}>
        <div className="text-white mb-1">
          <span className="text-xs font-bold">SECTION 1, UNIT {unitId}</span>
        </div>
        <h1 className="text-4xl font-bold text-white">{content.title}</h1>
        <p className="text-white text-lg mt-2 opacity-90">Explore key concepts for this unit</p>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {content.sections.map((section, idx) => (
          <div key={idx} className="mb-12">
            {section.type === "concept" && (
              <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 font-bold flex items-center justify-center flex-shrink-0">
                    {section.number}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900">{section.title}</h3>
                  </div>
                </div>

                {section.content && (
                  <div className="text-gray-700 mb-4 whitespace-pre-line leading-relaxed">
                    {renderTextWithBold(section.content)}
                  </div>
                )}

                {section.bullets && (
                  <ul className="space-y-2 mb-4">
                    {section.bullets.map((bullet, i) => (
                      <li key={i} className="text-gray-700 flex gap-2">
                        <span className="text-blue-500 flex-shrink-0 leading-relaxed">•</span>
                        <span className="leading-relaxed">{renderTextWithBold(bullet)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.examples && (
                  <div className="bg-gray-50 p-4 rounded-lg mb-4">
                    <div className="font-bold text-gray-700 mb-2">Examples:</div>
                    {section.examples.map((ex, i) => (
                      <div key={i} className="text-gray-600 mb-1">
                        {ex.label} → <span className="font-mono text-sm">{ex.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {section.formula && (
                  <div className="text-gray-700 font-semibold mb-2">{renderTextWithBold(section.formula)}</div>
                )}

                {section.formulaText && (
                  <div className="bg-blue-50 p-4 rounded-lg mb-4 border-l-4 border-blue-400">
                    <code className="text-blue-900 font-semibold">{section.formulaText}</code>
                  </div>
                )}

                {section.example && !section.examples && (
                  <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                    <div className="font-bold text-green-900 mb-1">Example:</div>
                    {typeof section.example === 'object' && 'details' in section.example ? (
                      <>
                        <div className="text-gray-700">{section.example.label}</div>
                        {section.example.details && <div className="text-gray-600 text-sm mt-1">{section.example.details}</div>}
                        <div className="font-mono text-sm text-green-900 mt-2">{section.example.value}</div>
                        {section.example.note && <div className="text-gray-600 text-sm mt-2">{renderTextWithBold(section.example.note)}</div>}
                      </>
                    ) : (
                      <>
                        <div className="text-gray-700">{section.example.label}</div>
                        <div className="font-mono text-sm text-green-900 mt-1">{section.example.value}</div>
                      </>
                    )}
                  </div>
                )}

                {section.note && (
                  <div className="text-gray-600 text-sm mt-4 italic">{renderTextWithBold(section.note)}</div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}
