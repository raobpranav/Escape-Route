import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { supabase } from "../lib/supabase";

function Signup() {
  const navigate =
    useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleSignup =
    async (e) => {
      e.preventDefault();

      setLoading(true);

      setError("");

      try {
        const {
          error,
        } =
          await supabase.auth.signUp({
            email,
            password,
          });

        if (error) {
          setError(
            error.message
          );

          setLoading(false);

          return;
        }

        navigate(
          "/profile-setup"
        );
      } catch (err) {
        setError(
          "Signup failed"
        );
      }

      setLoading(false);
    };

  return (
    <div className="min-h-screen bg-[#f4f7f4] flex items-center justify-center px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full max-w-7xl bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100">
        {/* LEFT */}
        <div className="hidden lg:flex bg-gradient-to-br from-[#56a77b] to-[#6bc497] p-16 text-white flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

          <div>
            <div className="bg-white/20 w-fit px-5 py-2 rounded-full text-sm font-bold tracking-wide mb-8 backdrop-blur-md">
              ESCAPE ROUTE
            </div>

            <h1 className="text-6xl font-black leading-tight mb-6">
              Begin Your
              <br />
              Recovery Journey 🌱
            </h1>

            <p className="text-xl text-white/90 leading-relaxed max-w-lg">
              AI-powered emotional support, wellness tracking, medication reminders, grounding exercises, and recovery insights.
            </p>
          </div>

          <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border border-white/10">
            <p className="text-lg text-white/90">
              “Every small step forward matters.”
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="p-8 lg:p-14 flex items-center">
          <div className="w-full max-w-md mx-auto">
            <h1 className="text-5xl font-black text-[#0a1330] mb-3">
              Create Account ✨
            </h1>

            <p className="text-slate-500 text-lg mb-8">
              Create your account to start your recovery journey.
            </p>

            <form
              onSubmit={
                handleSignup
              }
              className="space-y-5"
            >
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-800 outline-none focus:ring-2 focus:ring-emerald-400"
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-800 outline-none focus:ring-2 focus:ring-emerald-400"
                required
              />

              {error && (
                <div className="bg-rose-100 text-rose-600 p-4 rounded-2xl font-semibold">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#56a77b] hover:bg-[#4b956d] text-white py-5 rounded-2xl font-black text-xl transition-all duration-300"
              >
                {loading
                  ? "Creating Account..."
                  : "Continue"}
              </button>
            </form>

            <p className="text-center text-slate-500 mt-8 text-lg">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#56a77b] font-black"
              >
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;