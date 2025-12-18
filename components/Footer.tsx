export default function Footer() {
  const currentYear = new Date().getFullYear();
  const phoneNumber = "4108009940";
  const emailAddress = "vansworld1987@gmail.com";

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Company info */}
          <div>
            <h3 className="text-2xl font-black mb-4">
              HOMEGROWN <span className="text-red-600">MOTORS LLC</span>
            </h3>
            <p className="text-gray-400">
              Professional mobile mechanic and roadside assistance serving Southwest Florida.
            </p>
          </div>

          {/* Service area */}
          <div>
            <h4 className="text-lg font-bold mb-4">Service Area</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Punta Gorda</li>
              <li>Port Charlotte</li>
              <li>Fort Myers</li>
              <li>Surrounding Areas</li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-400">
              <p>
                <a href={`tel:${phoneNumber}`} className="hover:text-red-600 transition-colors">
                  📞 {phoneNumber}
                </a>
              </p>
              <p>
                <a href={`mailto:${emailAddress}`} className="hover:text-red-600 transition-colors">
                  ✉️ Email Us
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>
            &copy; {currentYear} Homegrown Motors LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
