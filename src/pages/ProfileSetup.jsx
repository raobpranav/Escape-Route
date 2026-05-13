import { useState } from "react";

import { supabase } from "../lib/supabase";

function ProfileSetup() {
  const [name, setName] =
    useState("");

  const [age, setAge] =
    useState("");

  const [sex, setSex] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const saveProfile =
    async () => {
      if (
        !name ||
        !age ||
        !sex
      ) {
        alert(
          "Please fill all fields"
        );

        return;
      }

      setLoading(true);

      try {
        const {
          data: { user },
        } =
          await supabase.auth.getUser();

        if (!user) {
          alert(
            "User not found"
          );

          setLoading(false);

          return;
        }

        const { error } =
          await supabase
            .from("profiles")
            .upsert({
              id: user.id,
              name,
              age:
                Number(age),
              sex,
            });

        if (error) {
          console.error(error);

          alert(
            "Failed to save profile"
          );

          setLoading(false);

          return;
        }

        window.location.href =
          "/sos-setup";
      } catch (err) {
        console.error(err);

        alert(
          "Something went wrong"
        );
      }

      setLoading(false);
    };

  return (
    <div className="min-h-screen bg-[#f4f7f4] flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-6xl bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100 grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT SIDE */}
        <div className="hidden lg:flex bg-gradient-to-br from-[#56a77b] to-[#6bc497] text-white p-16 flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

          <div>
            <div className="bg-white/20 w-fit px-5 py-2 rounded-full text-sm font-bold tracking-wide mb-8 backdrop-blur-md">
              ESCAPE ROUTE
            </div>

            <h1 className="text-6xl font-black leading-tight mb-6">
              Personalize
              <br />
              Your Journey 🌱
            </h1>

            <p className="text-xl text-white/90 leading-relaxed max-w-lg">
              Set up your profile to unlock personalized wellness tracking and recovery insights.
            </p>
          </div>

          <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border border-white/10">
            <p className="text-lg text-white/90">
              “Recovery begins with one decision.”
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-8 lg:p-14 flex items-center">
          <div className="w-full max-w-md mx-auto">
            <h1 className="text-5xl font-black text-[#0a1330] mb-3">
              Profile Setup ✨
            </h1>

            <p className="text-slate-500 text-lg mb-8">
              Tell us a little about yourself.
            </p>

            <div className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-800 outline-none focus:ring-2 focus:ring-emerald-400"
              />

              <input
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) =>
                  setAge(
                    e.target.value
                  )
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-800 outline-none focus:ring-2 focus:ring-emerald-400"
              />

              <select
                value={sex}
                onChange={(e) =>
                  setSex(
                    e.target.value
                  )
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-800 outline-none focus:ring-2 focus:ring-emerald-400"
              >
                <option value="">
                  Select Sex
                </option>

                <option value="Male">
                  Male
                </option>

                <option value="Female">
                  Female
                </option>

                <option value="Other">
                  Other
                </option>
              </select>

              <button
                onClick={
                  saveProfile
                }
                disabled={loading}
                className="w-full bg-[#56a77b] hover:bg-[#4b956d] text-white py-5 rounded-2xl font-black text-xl transition-all duration-300"
              >
                {loading
                  ? "Saving..."
                  : "Continue"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileSetup;