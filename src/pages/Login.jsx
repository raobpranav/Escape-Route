import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleLogin =
    async (e) => {
      e.preventDefault();

      setLoading(true);
      setError("");

      const { error } =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }

      navigate("/dashboard");
    };

  return (
    <div className="min-h-screen bg-[#f4f7f4] flex items-center justify-center px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full max-w-7xl bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100">
        {/* LEFT */}
        <div className="bg-gradient-to-br from-[#56a77b] to-[#6bc497] p-12 lg:p-16 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

          <div>
            <div className="bg-white/20 w-fit px-5 py-2 rounded-full text-sm font-bold tracking-wide mb-8 backdrop-blur-md">
              ESCAPE ROUTE
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
              Your Recovery,
              <br />
              Reimagined 🌱
            </h1>

            <p className="text-xl text-white/90 leading-relaxed max-w-xl">
              AI-powered emotional wellness, journaling, recovery insights,
              grounding exercises, medication reminders, and trusted support.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-10">
            <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border border-white/10">
              <h2 className="text-4xl font-black mb-2">
                AI
              </h2>

              <p className="text-white/80">
                Emotional risk analysis & wellness tracking
              </p>
            </div>

            <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border border-white/10">
              <h2 className="text-4xl font-black mb-2">
                24/7
              </h2>

              <p className="text-white/80">
                Support system for your recovery journey
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="p-10 lg:p-16 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            <h1 className="text-5xl font-black text-[#0a1330] mb-3">
              Welcome Back 👋
            </h1>

            <p className="text-slate-500 text-lg mb-10">
              Continue your recovery journey safely and privately.
            </p>

            <form
              onSubmit={handleLogin}
              className="space-y-5"
            >
              <div>
                <label className="block text-slate-600 font-bold mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-800 outline-none focus:ring-2 focus:ring-emerald-400"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-600 font-bold mb-2">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-800 outline-none focus:ring-2 focus:ring-emerald-400"
                  required
                />
              </div>

              {error && (
                <div className="bg-rose-100 text-rose-600 p-4 rounded-2xl font-semibold">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#56a77b] hover:bg-[#4b956d] text-white py-5 rounded-2xl font-black text-xl transition-all duration-300 hover:scale-[1.02]"
              >
                {loading
                  ? "Signing In..."
                  : "Login"}
              </button>
            </form>

            <p className="text-center text-slate-500 mt-8 text-lg">
              Don’t have an account? {" "}
              <Link
                to="/signup"
                className="text-[#56a77b] font-black"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
