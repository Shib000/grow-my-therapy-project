'use client';

import { useState } from 'react';

const faqs = [
  {
    question: "What can I expect in our first session?",
    answer:
      "Our first session is a chance for us to get to know each other and for you to share what’s bringing you to therapy. We’ll talk about what you’ve been experiencing, your history, and what you’d like to be different. I’ll also answer any questions you have about how I work so you can decide if it feels like a good fit.",
  },
  {
    question: "Do you offer in-person or online sessions?",
    answer:
      "I offer both in-person therapy from my office in Santa Monica and secure telehealth sessions for adults located anywhere in California. Some clients prefer the grounding experience of being in the room together, while others value the flexibility of online sessions—we can discuss what works best for you.",
  },
  {
    question: "Do you accept insurance?",
    answer:
      "I am an out-of-network provider, which means I don’t bill insurance directly. Many clients use their out-of-network benefits and submit a superbill (a detailed receipt I provide) for partial reimbursement. I’m happy to walk you through the questions to ask your insurance company about your coverage.",
  },
  {
    question: "How do I know if your approach is right for me?",
    answer:
      "My work is a good fit if you’re looking for a therapist who combines practical tools with deeper, insight-oriented work—and who understands the realities of living and working in a fast-paced environment. If you’re unsure, we can use the first few sessions to get a feel for the fit and adjust our pace and focus as we go.",
  },
  {
    question: "What is EMDR and how is it used in trauma therapy?",
    answer:
      "EMDR (Eye Movement Desensitization and Reprocessing) is an evidence-based therapy for trauma and distressing experiences. We use bilateral stimulation—such as eye movements, taps, or sounds—while bringing specific memories or themes to mind. The process helps your brain reprocess these experiences so they feel less overwhelming and less present in your day-to-day life. We always move at a pace that feels safe for you.",
  },
  {
    question: "How often will we meet and for how long?",
    answer:
      "Most clients start with weekly 50-minute sessions so we can build momentum and a strong working relationship. Over time, some people move to biweekly sessions as they feel more resourced. We’ll decide together what frequency best supports your goals and nervous system.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-32 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Image column */}
          <div className="relative h-80 md:h-[420px] rounded-[3rem] overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&h=900&fit=crop"
              alt="Woman sitting peacefully, representing calm and reflection"
              className="h-full w-full object-cover"
            />
          </div>

          {/* FAQ accordion column */}
          <div>
            <div className="mb-10 text-left">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
                FAQs
              </h2>
              <p className="text-xl text-gray-600">
                Common questions about working together in therapy
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md overflow-hidden"
                >
                  <button
                    className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                  >
                    <span className="font-semibold text-lg text-gray-900 pr-4">
                      {faq.question}
                    </span>
                    <svg
                      className={`w-6 h-6 text-primary-600 flex-shrink-0 transition-transform ${
                        openIndex === index ? "rotate-180" : ""
                      }`}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openIndex === index && (
                    <div className="px-6 pb-5">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



