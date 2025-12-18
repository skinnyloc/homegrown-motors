export default function Hero() {
  const phoneNumber = "4108009940";

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-red-50 to-red-100 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-red-600 opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-red-700 opacity-5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Main heading */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-6 tracking-tight">
          HOMEGROWN
          <span className="block text-red-600 mt-2">MOTORS LLC</span>
        </h1>

        {/* Tagline */}
        <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-700 mb-8 max-w-4xl mx-auto">
          Mobile Mechanic & Roadside Assistance
        </p>
        <p className="text-lg sm:text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Serving Southwest Florida • Punta Gorda • Port Charlotte • Fort Myers
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href={`tel:${phoneNumber}`}
            className="w-full sm:w-auto px-8 py-4 bg-red-600 text-white text-lg font-bold rounded-lg hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            📞 Call Now
          </a>
          <a
            href="mailto:vansworld1987@gmail.com?subject=New Service Inquiry – Homegrown Motors LLC"
            className="w-full sm:w-auto px-8 py-4 bg-white text-red-600 text-lg font-bold rounded-lg border-2 border-red-600 hover:bg-red-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            💬 Message Me
          </a>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 text-gray-700">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🔧</span>
            <span className="font-semibold">Professional Service</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">⚡</span>
            <span className="font-semibold">Fast Response</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">✅</span>
            <span className="font-semibold">Licensed & Insured</span>
          </div>
        </div>
      </div>
    </section>
  );
}
