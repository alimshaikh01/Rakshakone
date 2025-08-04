function Features() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-blue-50 p-6 rounded-lg shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-blue-800 mb-2">Instant SOS</h3>
            <p className="text-gray-700">Send immediate help alerts with your real-time location to nearby authorities and trusted contacts.</p>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-blue-800 mb-2">Police Connectivity</h3>
            <p className="text-gray-700">Connect directly to local police stations and officials without delay during critical moments.</p>
          </div>
          <div className="bg-blue-50 p-6 rounded-lg shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-blue-800 mb-2">Live Tracking</h3>
            <p className="text-gray-700">Share your live location securely with selected contacts until you feel safe.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;  