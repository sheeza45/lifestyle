"use client";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-900 via-black to-green-900 text-white px-6 py-10">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-green-400 mb-3">
          Healthy Lifestyle Guide
        </h1>
        <p className="text-lg text-gray-300 italic">
          Simple steps to live a better life
        </p>
        <p className="text-md text-yellow-400 mt-3 font-semibold">
          ✨ Created by Sheeza Fatima ✨
        </p>
      </header>

      {/* Introduction */}
      <section className="mb-16 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-4 text-green-400">
          Introduction
        </h2>
        <p className="text-gray-300 leading-relaxed">
          A healthy lifestyle means making choices that improve your physical,
          mental, and emotional well-being. It involves eating nutritious food,
          exercising regularly, managing stress, and maintaining a positive
          mindset. This project gives you easy-to-follow tips for a healthier
          and happier life.
        </p>
      </section>

      {/* Benefits */}
      <section className="bg-green-900/40 p-6 rounded-xl shadow-lg mb-12">
        <h3 className="text-2xl font-bold mb-4 text-yellow-400">Benefits of Healthy Living</h3>
        <ul className="list-disc pl-6 space-y-2 text-gray-300">
          <li>Boosts energy levels</li>
          <li>Improves mental health</li>
          <li>Reduces the risk of diseases</li>
          <li>Helps maintain a healthy weight</li>
          <li>Promotes better sleep</li>
        </ul>
      </section>

      {/* Daily Routine */}
      <section className="grid md:grid-cols-2 gap-10 mb-16">
        <div className="bg-green-900/40 p-6 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold mb-3 text-yellow-400">
            Morning Routine
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-300">
            <li>Wake up early</li>
            <li>Drink a glass of water</li>
            <li>Do 15 minutes of exercise</li>
            <li>Eat a healthy breakfast</li>
          </ul>
        </div>

        <div className="bg-green-900/40 p-6 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold mb-3 text-yellow-400">
            Evening Routine
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-300">
            <li>Take a short walk after dinner</li>
            <li>Avoid heavy meals late at night</li>
            <li>Practice gratitude or meditation</li>
            <li>Sleep on time (7–8 hours)</li>
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-400 border-t border-gray-700 pt-6">
        <p>© 2025 Healthy Lifestyle Project | Created by Sheeza Fatima</p>
      </footer>
    </div>
  );
}
