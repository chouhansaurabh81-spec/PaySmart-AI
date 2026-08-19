import { Link } from "react-router-dom";

import {
  FaArrowTrendUp,
  FaArrowTrendDown,
  FaWallet,
  FaShieldHalved,
  FaChartPie,
  FaCheck,
} from "react-icons/fa6";

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50"
    >

      {/* Background Decorations */}

      <div className="absolute -top-32 -right-32 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" />

      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl" />


      <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-20 lg:py-28">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">


          {/* =====================================
              LEFT CONTENT
          ===================================== */}

          <div>

            {/* Badge */}

            <div className="inline-flex items-center gap-2 bg-white border border-blue-100 shadow-sm rounded-full px-4 py-2 text-sm font-semibold text-blue-600">

              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />

              Smart • Secure • AI Powered

            </div>


            {/* Heading */}

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold text-slate-900 leading-tight mt-6">

              Take Control
              <br />

              of Your{" "}

              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Finances.
              </span>

            </h1>


            {/* Description */}

            <p className="text-lg md:text-xl text-slate-600 leading-8 mt-6 max-w-xl">

              Manage your income, expenses, bills and
              transactions in one powerful platform.
              Get smarter insights and make better
              financial decisions with PaySmart AI.

            </p>


            {/* Buttons */}

            <div className="flex flex-col sm:flex-row gap-4 mt-8">

              <Link
                to="/register"
                className="inline-flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-7 py-3.5 rounded-xl font-semibold shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5"
              >
                Get Started
              </Link>


              <a
                href="#features"
                className="inline-flex items-center justify-center border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-7 py-3.5 rounded-xl font-semibold transition"
              >
                Explore Features
              </a>

            </div>


            {/* Trust Points */}

            <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8 text-sm text-slate-500">

              <div className="flex items-center gap-2">

                <FaCheck className="text-green-500" />

                Secure

              </div>

              <div className="flex items-center gap-2">

                <FaCheck className="text-green-500" />

                Easy to use

              </div>

              <div className="flex items-center gap-2">

                <FaCheck className="text-green-500" />

                Smart analytics

              </div>

            </div>

          </div>


          {/* =====================================
              RIGHT DASHBOARD VISUAL
          ===================================== */}

          <div className="relative">

            {/* Main Card */}

            <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 p-5 md:p-7">

              {/* Top */}

              <div className="flex items-center justify-between mb-6">

                <div>

                  <p className="text-sm text-slate-500">
                    Total Balance
                  </p>

                  <h2 className="text-3xl font-bold text-slate-900 mt-1">
                    ₹84,250
                  </h2>

                  <p className="text-sm text-green-600 font-semibold mt-1">
                    +12.8% this month
                  </p>

                </div>


                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">

                  <FaWallet className="text-xl" />

                </div>

              </div>


              {/* Mini Cards */}

              <div className="grid grid-cols-2 gap-4">

                {/* Income */}

                <div className="bg-green-50 rounded-2xl p-4">

                  <div className="flex items-center justify-between">

                    <p className="text-sm text-slate-500">
                      Income
                    </p>

                    <div className="bg-green-100 text-green-600 p-2 rounded-lg">

                      <FaArrowTrendUp />

                    </div>

                  </div>

                  <p className="text-xl font-bold text-slate-800 mt-3">
                    ₹52,800
                  </p>

                  <p className="text-xs text-green-600 mt-1">
                    +8.4%
                  </p>

                </div>


                {/* Expense */}

                <div className="bg-red-50 rounded-2xl p-4">

                  <div className="flex items-center justify-between">

                    <p className="text-sm text-slate-500">
                      Expenses
                    </p>

                    <div className="bg-red-100 text-red-600 p-2 rounded-lg">

                      <FaArrowTrendDown />

                    </div>

                  </div>

                  <p className="text-xl font-bold text-slate-800 mt-3">
                    ₹31,450
                  </p>

                  <p className="text-xs text-red-600 mt-1">
                    -3.2%
                  </p>

                </div>

              </div>


              {/* Chart */}

              <div className="mt-6">

                <div className="flex items-center justify-between mb-4">

                  <div>

                    <h3 className="font-bold text-slate-800">
                      Financial Overview
                    </h3>

                    <p className="text-xs text-slate-400">
                      Income vs expenses
                    </p>

                  </div>

                  <FaChartPie className="text-blue-500 text-xl" />

                </div>


                {/* Fake Chart */}

                <div className="h-36 flex items-end gap-2">

                  <div className="flex-1 bg-blue-100 rounded-t-lg h-[35%]" />
                  <div className="flex-1 bg-blue-200 rounded-t-lg h-[50%]" />
                  <div className="flex-1 bg-blue-300 rounded-t-lg h-[42%]" />
                  <div className="flex-1 bg-blue-400 rounded-t-lg h-[65%]" />
                  <div className="flex-1 bg-blue-500 rounded-t-lg h-[75%]" />
                  <div className="flex-1 bg-indigo-500 rounded-t-lg h-[90%]" />
                  <div className="flex-1 bg-indigo-600 rounded-t-lg h-[78%]" />

                </div>

                <div className="flex justify-between text-xs text-slate-400 mt-2">

                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>

                </div>

              </div>


              {/* Bottom */}

              <div className="mt-6 flex items-center justify-between bg-slate-50 rounded-2xl p-4">

                <div className="flex items-center gap-3">

                  <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">

                    <FaShieldHalved />

                  </div>

                  <div>

                    <p className="font-semibold text-slate-800 text-sm">
                      Financial Health
                    </p>

                    <p className="text-xs text-slate-500">
                      Looking good
                    </p>

                  </div>

                </div>

                <span className="text-green-600 font-bold">
                  86%
                </span>

              </div>

            </div>


            {/* Floating Income Card */}

            <div className="absolute -left-5 top-20 hidden md:block bg-white rounded-2xl shadow-xl border border-slate-100 p-4">

              <div className="flex items-center gap-3">

                <div className="bg-green-100 text-green-600 p-3 rounded-xl">

                  <FaArrowTrendUp />

                </div>

                <div>

                  <p className="text-xs text-slate-400">
                    Income
                  </p>

                  <p className="font-bold text-slate-800">
                    +₹8,450
                  </p>

                </div>

              </div>

            </div>


            {/* Floating AI Card */}

            <div className="absolute -right-5 bottom-20 hidden md:block bg-white rounded-2xl shadow-xl border border-slate-100 p-4">

              <p className="text-xs text-blue-600 font-semibold">
                🤖 AI Insight
              </p>

              <p className="text-sm font-semibold text-slate-700 mt-1">
                Your spending is under control.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;