import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 md:pt-20 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image on the left to mirror Lilac template layout */}
          <div className="order-2 md:order-1">
            <div className="relative h-96 md:h-[500px] rounded-[3rem] overflow-hidden shadow-2xl">
              <Image
                src="/images/Hero.jpg"
                alt="Woman sitting calmly in a light-filled space"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="order-1 md:order-2 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-900 mb-6 leading-tight">
              Live your life with less anxiety in Santa Monica, CA.
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
              Therapy for adults who look “put together” from the outside but
              feel overwhelmed, on edge, or stuck in cycles of overthinking.
              Together we’ll work with both your mind and nervous system so you
              can feel more grounded, present, and at ease.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                href="#contact"
                className="bg-primary-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Get in touch
              </Link>
              <Link
                href="#about"
                className="bg-white text-primary-600 px-8 py-4 rounded-full text-lg font-semibold border-2 border-primary-600 hover:bg-primary-50 transition-colors"
              >
                Meet Dr. Reynolds
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
