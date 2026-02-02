import Image from 'next/image';

const services = [
  {
    title: "Anxiety & Panic",
    description:
      "Support for persistent worry, racing thoughts, and panic that shows up in your body. We’ll use CBT, mindfulness, and nervous-system-informed tools to help you feel calmer and more in control.",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&h=700&fit=crop", // woman sitting at table looking thoughtful
  },
  {
    title: "Trauma & EMDR Therapy",
    description:
      "Paced, trauma-informed work for single-incident and complex trauma. Using EMDR and other approaches, we’ll focus on safety, stabilization, and helping your nervous system feel more regulated day to day.",
    image:
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=700&h=700&fit=crop",
  },
  {
    title: "Burnout & Perfectionism",
    description:
      "Therapy for high-achieving professionals, creatives, and entrepreneurs who feel exhausted, checked out, or like they’ve been pushing through stress for years. Together we’ll create more sustainable ways of living and working.",
    image:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=700&h=700&fit=crop", // woman working at laptop, burnout theme
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            My Specialties
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Focused, evidence-based therapy for adults navigating anxiety, trauma, and burnout in Santa Monica and across California.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="relative h-64">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-serif font-semibold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



