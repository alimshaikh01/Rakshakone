// src/components/Hero.js

function Hero() {
  return (
    <section className="bg-white py-16 px-4 text-center">
      <h2 className="text-5xl font-bold text-blue-800 mb-6">
        Stay Safe with RakshakOne
      </h2>
      <p className="text-lg text-gray-700 max-w-xl mx-auto mb-8">
        In emergencies, every second matters. RakshakOne connects you instantly
        to help — be it police, friends, or local responders.
      </p>
      <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition duration-300">
        Get Started
      </button>
    </section>
  );
}

export default Hero;