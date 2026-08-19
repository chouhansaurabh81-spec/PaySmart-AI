import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Features from "../components/Features/Features";

function Home() {
  return (
    <div className="bg-white">

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <section id="home">
        <Hero />
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20">
        <Features />
      </section>

      {/* =====================================
          PRICING
      ===================================== */}

      <section
        id="pricing"
        className="scroll-mt-20 bg-slate-50 py-20 px-6"
      >
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">

            <p className="text-blue-600 font-semibold">
              SIMPLE PRICING
            </p>

            <h2 className="text-4xl font-bold text-slate-800 mt-2">
              Choose the right plan for you
            </h2>

            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
              Start managing your finances with PaySmart AI.
              No complicated plans, just powerful financial tools.
            </p>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Free */}

            <div className="bg-white rounded-2xl p-8 shadow-md border border-slate-200">

              <h3 className="text-2xl font-bold text-slate-800">
                Starter
              </h3>

              <p className="text-slate-500 mt-2">
                Perfect for getting started.
              </p>

              <div className="my-6">

                <span className="text-4xl font-bold text-slate-800">
                  ₹0
                </span>

                <span className="text-slate-500">
                  /month
                </span>

              </div>

              <ul className="space-y-3 text-slate-600">

                <li>✓ Income tracking</li>
                <li>✓ Expense tracking</li>
                <li>✓ Bill management</li>
                <li>✓ Transaction history</li>

              </ul>

              <a
                href="/register"
                className="block text-center mt-8 border border-blue-600 text-blue-600 hover:bg-blue-50 py-3 rounded-xl font-semibold"
              >
                Get Started
              </a>

            </div>


            {/* Popular */}

            <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-8 shadow-xl scale-105">

              <span className="absolute top-5 right-5 bg-white text-blue-600 text-xs font-bold px-3 py-1 rounded-full">
                POPULAR
              </span>

              <h3 className="text-2xl font-bold">
                Smart
              </h3>

              <p className="text-blue-100 mt-2">
                For users who want smarter insights.
              </p>

              <div className="my-6">

                <span className="text-4xl font-bold">
                  ₹99
                </span>

                <span className="text-blue-100">
                  /month
                </span>

              </div>

              <ul className="space-y-3 text-blue-50">

                <li>✓ Everything in Starter</li>
                <li>✓ Analytics dashboard</li>
                <li>✓ AI financial insights</li>
                <li>✓ Monthly trends</li>
                <li>✓ Advanced reports</li>

              </ul>

              <a
                href="/register"
                className="block text-center mt-8 bg-white text-blue-600 hover:bg-blue-50 py-3 rounded-xl font-semibold"
              >
                Start Smart
              </a>

            </div>


            {/* Premium */}

            <div className="bg-white rounded-2xl p-8 shadow-md border border-slate-200">

              <h3 className="text-2xl font-bold text-slate-800">
                Premium
              </h3>

              <p className="text-slate-500 mt-2">
                Complete financial management.
              </p>

              <div className="my-6">

                <span className="text-4xl font-bold text-slate-800">
                  ₹199
                </span>

                <span className="text-slate-500">
                  /month
                </span>

              </div>

              <ul className="space-y-3 text-slate-600">

                <li>✓ Everything in Smart</li>
                <li>✓ Advanced analytics</li>
                <li>✓ AI recommendations</li>
                <li>✓ Priority support</li>

              </ul>

              <a
                href="/register"
                className="block text-center mt-8 bg-slate-800 hover:bg-slate-900 text-white py-3 rounded-xl font-semibold"
              >
                Go Premium
              </a>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================
          ABOUT
      ===================================== */}

      <section
        id="about"
        className="scroll-mt-20 py-20 px-6"
      >

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div>

            <p className="text-blue-600 font-semibold">
              ABOUT PAYSMART AI
            </p>

            <h2 className="text-4xl font-bold text-slate-800 mt-3">
              Your personal financial companion
            </h2>

            <p className="text-slate-600 mt-6 leading-8">
              PaySmart AI is designed to make personal finance
              management simple and convenient. Track your
              income, expenses, bills and transactions from
              one centralized platform.
            </p>

            <p className="text-slate-600 mt-4 leading-8">
              With analytics and AI-powered insights, you can
              understand your spending habits and make better
              financial decisions.
            </p>

            <div className="grid grid-cols-2 gap-5 mt-8">

              <div className="bg-blue-50 rounded-xl p-5">

                <p className="text-3xl font-bold text-blue-600">
                  24/7
                </p>

                <p className="text-slate-600 mt-1">
                  Financial tracking
                </p>

              </div>

              <div className="bg-green-50 rounded-xl p-5">

                <p className="text-3xl font-bold text-green-600">
                  AI
                </p>

                <p className="text-slate-600 mt-1">
                  Smart insights
                </p>

              </div>

            </div>

          </div>


          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-10 text-white shadow-xl">

            <h3 className="text-3xl font-bold">
              Everything in one place
            </h3>

            <div className="mt-8 space-y-5">

              <div className="bg-white/10 rounded-xl p-4">
                💰 Track your income
              </div>

              <div className="bg-white/10 rounded-xl p-4">
                📉 Monitor your expenses
              </div>

              <div className="bg-white/10 rounded-xl p-4">
                🧾 Manage your bills
              </div>

              <div className="bg-white/10 rounded-xl p-4">
                📊 Analyze your finances
              </div>

              <div className="bg-white/10 rounded-xl p-4">
                🤖 Get AI-powered insights
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
          CONTACT
      ===================================== */}

      <section
        id="contact"
        className="scroll-mt-20 bg-slate-50 py-20 px-6"
      >

        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">

            <p className="text-blue-600 font-semibold">
              CONTACT US
            </p>

            <h2 className="text-4xl font-bold text-slate-800 mt-2">
              Have a question?
            </h2>

            <p className="text-slate-500 mt-4">
              We'd love to hear from you.
            </p>

          </div>


          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8">

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you! Your message has been received.");
              }}
              className="space-y-5"
            >

              <div>

                <label className="block font-semibold text-slate-700 mb-2">
                  Name
                </label>

                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full border border-slate-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />

              </div>


              <div>

                <label className="block font-semibold text-slate-700 mb-2">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full border border-slate-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />

              </div>


              <div>

                <label className="block font-semibold text-slate-700 mb-2">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full border border-slate-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />

              </div>


              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </section>


      {/* =====================================
          FOOTER
      ===================================== */}

      <footer className="bg-slate-900 text-white py-10 px-6">

        <div className="max-w-6xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <div>

              <h2 className="text-2xl font-bold">
                PaySmart AI
              </h2>

              <p className="text-slate-400 mt-3 leading-7">
                Smart and simple personal finance management
                powered by analytics and AI.
              </p>

            </div>


            <div>

              <h3 className="font-bold text-lg">
                Quick Links
              </h3>

              <div className="flex flex-col gap-2 mt-4 text-slate-400">

                <a href="#home" className="hover:text-white">
                  Home
                </a>

                <a href="#features" className="hover:text-white">
                  Features
                </a>

                <a href="#pricing" className="hover:text-white">
                  Pricing
                </a>

                <a href="#about" className="hover:text-white">
                  About
                </a>

                <a href="#contact" className="hover:text-white">
                  Contact
                </a>

              </div>

            </div>


            <div>

              <h3 className="font-bold text-lg">
                Get Started
              </h3>

              <p className="text-slate-400 mt-3">
                Start managing your finances today.
              </p>

              <a
                href="/register"
                className="inline-block mt-5 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold"
              >
                Create Account
              </a>

            </div>

          </div>


          <div className="border-t border-slate-700 mt-8 pt-6 text-center text-slate-500 text-sm">

            © 2026 PaySmart AI. All rights reserved.

          </div>

        </div>

      </footer>

    </div>
  );
}

export default Home;