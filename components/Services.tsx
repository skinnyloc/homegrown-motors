const services = [
  {
    id: 'oil-change',
    name: 'Oil Change',
    icon: '🛢️',
    description: 'Full synthetic or conventional oil change service',
  },
  {
    id: 'brake-pads',
    name: 'Brake Pads',
    icon: '🔧',
    description: 'Quality brake pad replacement',
  },
  {
    id: 'brakes-rotors',
    name: 'Brakes & Rotors',
    icon: '⚙️',
    description: 'Complete brake system service',
  },
  {
    id: 'diagnostics',
    name: 'Diagnostics',
    icon: '🔍',
    description: 'Computer diagnostics and troubleshooting',
  },
  {
    id: 'roadside',
    name: 'Roadside Assistance',
    icon: '🚗',
    description: 'Emergency roadside help when you need it',
  },
  {
    id: 'custom',
    name: 'Custom Repairs',
    icon: '✨',
    description: 'Custom repairs available — contact us with your issue',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
            OUR <span className="text-red-600">SERVICES</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional mobile mechanic services brought directly to you.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="p-6 rounded-xl bg-gray-50 text-gray-900 shadow-lg"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-2">{service.name}</h3>
              <p className="text-sm text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
