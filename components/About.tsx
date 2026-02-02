import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-32 bg-gradient-to-br from-primary-50 to-secondary-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/images/maya.png"
              alt="Female therapist representing Dr. Maya Reynolds, PsyD"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
              Hi, I'm Dr. Maya Reynolds.
            </h2>
            <div className="space-y-4 text-lg text-gray-700 leading-relaxed mb-8">
              <p>
                I’m a licensed clinical psychologist based in Santa Monica,
                California, working with adults who feel overwhelmed by anxiety,
                stress, or the lingering impact of past experiences. Many of my
                clients are thoughtful, high-achieving people who look “fine” on
                the outside, but feel exhausted, tense, or constantly braced for
                something to go wrong.
              </p>
              <p>
                My work often focuses on anxiety, panic, trauma, and burnout. I
                take a warm, collaborative, and grounded approach to
                therapy—structured enough to feel supportive, while still
                leaving room for reflection and depth. I integrate CBT, EMDR,
                mindfulness-based practices, and body-oriented techniques so we
                can address both the emotional and physiological sides of what
                you’re experiencing.
              </p>
              <p>
                I offer in-person sessions from my quiet, light-filled office in
                Santa Monica as well as secure telehealth for adults located
                anywhere in California. My goal is not just symptom relief, but
                helping you develop insight, resilience, and a stronger
                relationship with yourself over time.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 mb-8">
              <span className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold">
                Licensed Clinical Psychologist (California)
              </span>
              <span className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold">
                EMDR Trained
              </span>
              <span className="bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-semibold">
                Trauma-Informed & Nervous-System-Informed
              </span>
            </div>
            <Link
              href="#contact"
              className="inline-block bg-primary-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-700 transition-colors"
            >
              Schedule a consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
