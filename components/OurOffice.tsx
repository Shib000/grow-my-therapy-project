import Image from "next/image";

export default function OurOffice() {
  return (
    <section id="office" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            A Calm Space for Healing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            My Santa Monica office is a quiet, light-filled space designed to
            feel grounding, private, and supportive from the moment you arrive.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/office1.jpeg"
              alt="Therapy office in Santa Monica with natural light and calm decor"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/office2.jpeg"
              alt="Comfortable seating area for in-person therapy sessions"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 md:p-12 shadow-lg">
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                Located in Santa Monica, just a short walk from the ocean, the
                office is intentionally simple and uncluttered, with natural
                light, soft textures, and warm, neutral tones. Many clients
                share that the space itself helps them exhale a bit when they
                walk in.
              </p>
              <p>
                The environment is designed to support the work we do
                together—quiet, private, and grounding. Whether you’re meeting
                in person or joining virtually, the focus is on creating a sense
                of safety so your nervous system can begin to settle.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div>
                  <h3 className="font-serif font-semibold text-xl text-gray-900 mb-2">
                    In-Person Sessions
                  </h3>
                  <p className="text-gray-600">
                    Meet in person in my Santa Monica office, a calm and private
                    space designed to support deeper therapeutic work.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-xl text-gray-900 mb-2">
                    Privacy & Safety
                  </h3>
                  <p className="text-gray-600">
                    Your confidentiality and comfort are top priorities. The
                    office is sound-buffered and appointments are scheduled to
                    protect your privacy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
