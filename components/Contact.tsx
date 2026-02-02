import Link from 'next/link';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-primary-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
          Get started today.
        </h2>
        <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
          Ready to take the first step toward feeling less overwhelmed and more like yourself again?
          Reach out to schedule a consultation and we’ll explore whether working together feels like
          a good fit.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link
            href="mailto:contact@drmayareynolds.com"
            className="bg-white text-primary-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-50 transition-colors shadow-lg"
          >
            Email Dr. Reynolds
          </Link>
          <Link
            href="tel:+13105550143"
            className="bg-primary-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary-800 transition-colors border-2 border-white"
          >
            Call (310) 555-0143
          </Link>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-left">
          <h3 className="font-serif font-semibold text-2xl text-white mb-4">Office Information</h3>
          <div className="space-y-2 text-primary-100">
            <p className="flex items-center">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              123th Street 45 W, Santa Monica, CA 90401
            </p>
            <p className="flex items-center">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              By appointment, Monday – Friday with limited evening availability
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}



