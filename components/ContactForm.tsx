export default function ContactForm() {
  const phoneNumber = "4108009940";
  const emailAddress = "vansworld1987@gmail.com";

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            GET IN <span className="text-red-600">TOUCH</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Contact us directly for fast service!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Contact options */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Options</h3>
              <div className="space-y-4">
                <a
                  href={`tel:${phoneNumber}`}
                  className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:bg-red-50 group"
                >
                  <div className="text-3xl">📞</div>
                  <div>
                    <p className="font-semibold text-gray-900 group-hover:text-red-600">Call Now</p>
                    <p className="text-gray-600">{phoneNumber}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${emailAddress}?subject=New Service Inquiry – Homegrown Motors LLC`}
                  className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:bg-red-50 group"
                >
                  <div className="text-3xl">✉️</div>
                  <div>
                    <p className="font-semibold text-gray-900 group-hover:text-red-600">Email Us</p>
                    <p className="text-sm text-gray-500">Click to send email</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Service area info */}
            <div className="p-6 bg-red-600 text-white rounded-lg">
              <h4 className="text-xl font-bold mb-3">Service Area</h4>
              <ul className="space-y-2">
                <li>✓ Punta Gorda</li>
                <li>✓ Port Charlotte</li>
                <li>✓ Fort Myers</li>
                <li>✓ Surrounding Southwest Florida areas</li>
              </ul>
            </div>
          </div>

          {/* Main contact buttons */}
          <div className="bg-white p-8 rounded-lg shadow-xl flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Quick Contact</h3>

            <div className="space-y-4">
              <a
                href={`tel:${phoneNumber}`}
                className="block w-full py-4 bg-red-600 text-white font-bold text-lg rounded-lg hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl text-center"
              >
                📞 Call Now
              </a>

              <a
                href={`mailto:${emailAddress}?subject=New Service Inquiry – Homegrown Motors LLC`}
                className="block w-full py-4 bg-gray-900 text-white font-bold text-lg rounded-lg hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl text-center"
              >
                ✉️ Email Us
              </a>
            </div>

            <p className="text-sm text-gray-600 text-center mt-6">
              Call or email us directly for fast service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
