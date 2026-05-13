import {
  useEffect,
  useState,
} from "react";

import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import PremiumCard from "../components/PremiumCard";
import Sidebar from "../components/Sidebar";

import { getJournals } from "../services/journalService";

import {
  saveMedication,
  getMedications,
  deleteMedication,
} from "../services/medicationService";

import { supabase } from "../lib/supabase";

import {
  useNavigate,
} from "react-router-dom";

function Dashboard() {
  const navigate =
    useNavigate();

  const [journals, setJournals] =
    useState([]);

  const [profile, setProfile] =
    useState(null);

  const [averageRisk, setAverageRisk] =
    useState(0);

  const [status, setStatus] =
    useState("No Data Yet");

  /* GROUNDING */
  const [exerciseOpen, setExerciseOpen] =
    useState(false);

  const [timer, setTimer] =
    useState(120);

  const [phase, setPhase] =
    useState("Breathe In");

  const [phaseTime, setPhaseTime] =
    useState(5);

  /* MEDICATION */
  const [
    medicineName,
    setMedicineName,
  ] = useState("");

  const [dosage, setDosage] =
    useState("");

  const [notes, setNotes] =
    useState("");

  const [
    medicineTime,
    setMedicineTime,
  ] = useState("");

  const [
    medications,
    setMedications,
  ] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  /* EXACT TIME REMINDER */
  useEffect(() => {
    const interval =
      setInterval(() => {
        const now =
          new Date();

        const currentTime = `${String(
          now.getHours()
        ).padStart(
          2,
          "0"
        )}:${String(
          now.getMinutes()
        ).padStart(
          2,
          "0"
        )}`;

        medications.forEach(
          (med) => {
            const [
              hour,
              minute,
            ] =
              med.medicine_time.split(
                ":"
              );

            const reminderTime = `${String(
              parseInt(hour)
            ).padStart(
              2,
              "0"
            )}:${String(
              parseInt(minute)
            ).padStart(
              2,
              "0"
            )}`;

            if (
              currentTime ===
              reminderTime
            ) {
              alert(
                `💊 Time to take ${med.medicine_name}`
              );
            }
          }
        );
      }, 60000);

    return () =>
      clearInterval(
        interval
      );
  }, [medications]);

  /* BREATHING */
  useEffect(() => {
    if (!exerciseOpen)
      return;

    let current =
      phase;

    const interval =
      setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(
              interval
            );

            setExerciseOpen(
              false
            );

            return 0;
          }

          return prev - 1;
        });

        setPhaseTime(
          (prev) => {
            if (prev <= 1) {
              if (
                current ===
                "Breathe In"
              ) {
                current =
                  "Hold";

                setPhase(
                  "Hold"
                );

                return 3;
              }

              if (
                current ===
                "Hold"
              ) {
                current =
                  "Breathe Out";

                setPhase(
                  "Breathe Out"
                );

                return 5;
              }

              current =
                "Breathe In";

              setPhase(
                "Breathe In"
              );

              return 5;
            }

            return prev - 1;
          }
        );
      }, 1000);

    return () =>
      clearInterval(
        interval
      );
  }, [exerciseOpen]);

  const startExercise =
    (minutes) => {
      setTimer(
        minutes * 60
      );

      setPhase(
        "Breathe In"
      );

      setPhaseTime(5);

      setExerciseOpen(true);
    };

  const handleSaveMedication =
    async () => {
      if (
        !medicineName ||
        !medicineTime
      )
        return;

      await saveMedication({
        medicine_name:
          medicineName,

        dosage,

        notes,

        medicine_time:
          medicineTime,
      });

      setMedicineName("");
      setDosage("");
      setNotes("");
      setMedicineTime("");

      loadData();
    };

  const handleDeleteMedication =
    async (id) => {
      const confirmDelete =
        window.confirm(
          "Delete this medication reminder?"
        );

      if (!confirmDelete)
        return;

      await deleteMedication(id);

      loadData();
    };

  const loadData = async () => {
    const data =
      await getJournals();

    setJournals(data);

    const meds =
      await getMedications();

    setMedications(meds);

    const {
      data: { user },
    } =
      await supabase.auth.getUser();

    if (user) {
      const {
        data: profileData,
      } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      setProfile(profileData);
    }

    if (data.length > 0) {
      const avg =
        data.reduce(
          (sum, item) =>
            sum +
            (item.risk_score ||
              0),
          0
        ) / data.length;

      const normalizedRisk =
        Math.min(
          avg * 10,
          100
        );

      const wellness =
        Math.max(
          100 -
            normalizedRisk,
          0
        );

      setAverageRisk(
        Math.round(
          wellness
        )
      );

      if (
        normalizedRisk >= 65
      ) {
        setStatus(
          "Needs Support"
        );
      } else if (
        normalizedRisk >= 35
      ) {
        setStatus(
          "Monitor Closely"
        );
      } else {
        setStatus(
          "Stable"
        );
      }
    } else {
      setAverageRisk(0);

      setStatus(
        "No Data Yet"
      );
    }
  };

  const chartData = journals
    .slice()
    .reverse()
    .map(
      (
        journal,
        index
      ) => ({
        day: `Day ${
          index + 1
        }`,
        score:
          Math.max(
            100 -
              (journal.risk_score ||
                0) *
                10,
            0
          ),
      })
    );

  return (
    <div className="flex bg-[#f4f7f4] min-h-screen">
      <Sidebar />

      <div className="ml-[280px] flex-1 p-6 lg:p-8">
        {/* HEADER */}
        <div className="mb-10">
          <p className="text-slate-400 text-lg mb-2">
            Welcome back,
            {" "}
            <span className="font-bold text-slate-700">
              {profile?.name ||
                "User"}
            </span>
          </p>

          <h1 className="text-4xl lg:text-6xl font-black text-[#0a1330]">
            Your Recovery Dashboard 🌱
          </h1>
        </div>

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
          {/* WELLNESS */}
          <PremiumCard className="min-h-[260px] flex flex-col justify-between">
            <div>
              <p className="text-slate-400 font-bold uppercase mb-6 text-lg">
                Wellness Score
              </p>

              <div className="flex items-end gap-3">
                <h1 className="text-7xl font-black text-[#0a1330]">
                  {averageRisk}
                </h1>

                <span className="text-slate-400 text-3xl font-bold mb-2">
                  /100
                </span>
              </div>
            </div>

            <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden mt-8">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{
                  width: `${averageRisk}%`,
                }}
              />
            </div>
          </PremiumCard>

          {/* STATUS */}
          <PremiumCard className="min-h-[260px]">
            <p className="text-slate-400 font-bold uppercase mb-8 text-lg">
              Emotional Status
            </p>

            <div className="flex items-center gap-5">
              <div className="text-6xl">
                {status ===
                "Stable"
                  ? "😊"
                  : status ===
                    "Monitor Closely"
                  ? "😟"
                  : status ===
                    "Needs Support"
                  ? "⚠️"
                  : "📝"}
              </div>

              <div>
                <h2 className="text-4xl font-black text-[#0a1330]">
                  {status}
                </h2>

                <p className="text-slate-400 mt-3 text-lg">
                  AI monitored emotional trend
                </p>
              </div>
            </div>
          </PremiumCard>

          {/* STREAK */}
          <div className="bg-[#56a77b] rounded-[2rem] p-8 text-white shadow-lg min-h-[260px] flex flex-col justify-between">
            <div>
              <p className="uppercase font-bold tracking-wide mb-5 text-lg">
                Recovery Streak
              </p>

              <div className="flex items-center gap-5 mb-6">
                <div className="text-6xl">
                  🔥
                </div>

                <div>
                  <h2 className="text-5xl font-black">
                    {
                      Math.min(
                        journals.length,
                        7
                      )
                    }
                    /7
                  </h2>

                  <p className="text-white/80 mt-2">
                    Daily journaling streak
                  </p>
                </div>
              </div>

              <div className="flex gap-2 mb-6">
                {[...Array(7)].map(
                  (
                    _,
                    index
                  ) => (
                    <div
                      key={
                        index
                      }
                      className={`h-3 flex-1 rounded-full ${
                        index <
                        Math.min(
                          journals.length,
                          7
                        )
                          ? "bg-white"
                          : "bg-white/30"
                      }`}
                    />
                  )
                )}
              </div>
            </div>

            <button
              onClick={() =>
                navigate(
                  "/journal"
                )
              }
              className="bg-white text-[#0a1330] py-4 rounded-2xl font-black text-xl"
            >
              Daily Check-In
            </button>
          </div>
        </div>

        {/* GRAPH + EXERCISE */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
          {/* GRAPH */}
          <PremiumCard className="xl:col-span-2">
            <h2 className="text-3xl font-black text-[#0a1330] mb-8">
              Recovery Progress
            </h2>

            <div className="h-[340px]">
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <AreaChart
                  data={chartData}
                >
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="score"
                    stroke="#56a77b"
                    fill="#b7ebc8"
                    strokeWidth={4}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </PremiumCard>

          {/* EXERCISE */}
          <PremiumCard className="flex flex-col items-center text-center min-h-[340px]">
            <div className="w-28 h-28 rounded-full bg-emerald-100 flex items-center justify-center text-6xl mb-6 animate-pulse">
              🌱
            </div>

            <h2 className="text-3xl font-black text-[#0a1330] mb-6">
              Grounding Exercise
            </h2>

            {!exerciseOpen ? (
              <div className="space-y-3 w-full">
                {[2, 5, 10].map(
                  (
                    min
                  ) => (
                    <button
                      key={
                        min
                      }
                      onClick={() =>
                        startExercise(
                          min
                        )
                      }
                      className="w-full bg-emerald-500 text-white py-3 rounded-2xl font-black"
                    >
                      {min} Minutes
                    </button>
                  )
                )}
              </div>
            ) : (
              <div className="w-full flex flex-col items-center">
                <div className="w-56 h-56 rounded-full bg-gradient-to-r from-emerald-300 to-cyan-300 shadow-2xl animate-pulse flex flex-col items-center justify-center text-[#0a1330]">
                  <h2 className="text-3xl font-black">
                    {phase}
                  </h2>

                  <p className="text-6xl font-black mt-3">
                    {phaseTime}
                  </p>
                </div>

                <p className="mt-6 text-3xl font-black text-slate-700">
                  {Math.floor(
                    timer / 60
                  )}
                  :
                  {String(
                    timer % 60
                  ).padStart(
                    2,
                    "0"
                  )}
                </p>

                <button
                  onClick={() => {
                    setExerciseOpen(
                      false
                    );

                    setTimer(0);
                  }}
                  className="mt-5 bg-rose-500 text-white px-6 py-3 rounded-2xl font-black"
                >
                  Stop Exercise
                </button>
              </div>
            )}
          </PremiumCard>
        </div>

        {/* MEDICATION */}
        <PremiumCard className="mb-8">
          <h2 className="text-3xl font-black text-[#0a1330] mb-8">
            Medication Reminder 💊
          </h2>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <div className="space-y-5">
              <input
                type="text"
                placeholder="Medicine Name"
                value={
                  medicineName
                }
                onChange={(e) =>
                  setMedicineName(
                    e.target.value
                  )
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-800"
              />

              <input
                type="text"
                placeholder="Dosage"
                value={dosage}
                onChange={(e) =>
                  setDosage(
                    e.target.value
                  )
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-800"
              />

              <textarea
                placeholder="Prescription Notes"
                value={notes}
                onChange={(e) =>
                  setNotes(
                    e.target.value
                  )
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-800"
              />

              <input
                type="time"
                value={
                  medicineTime
                }
                onChange={(e) =>
                  setMedicineTime(
                    e.target.value
                  )
                }
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 text-slate-800"
              />

              <button
                onClick={
                  handleSaveMedication
                }
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-2xl font-black"
              >
                Save Reminder
              </button>
            </div>

            <div className="space-y-4">
              {medications.length ===
              0 ? (
                <div className="bg-slate-50 rounded-2xl p-8 text-center">
                  <p className="text-slate-500">
                    No medications added yet.
                  </p>
                </div>
              ) : (
                medications.map(
                  (med) => (
                    <div
                      key={
                        med.id
                      }
                      className="bg-slate-50 rounded-2xl p-5 border border-slate-100"
                    >
                      <div className="flex justify-between items-start gap-4 mb-4">
                        <div>
                          <h3 className="text-2xl font-black text-[#0a1330]">
                            {
                              med.medicine_name
                            }
                          </h3>

                          <p className="text-slate-600 mt-2">
                            Dosage:
                            {" "}
                            {
                              med.dosage
                            }
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-3">
                          <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-bold">
                            {
                              med.medicine_time
                            }
                          </div>

                          <button
                            onClick={() =>
                              handleDeleteMedication(
                                med.id
                              )
                            }
                            className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-xl font-bold"
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      <p className="text-slate-500">
                        {
                          med.notes
                        }
                      </p>
                    </div>
                  )
                )
              )}
            </div>
          </div>
        </PremiumCard>

        {/* JOURNALS */}
        <PremiumCard>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-black text-[#0a1330]">
              Recent Journal Entries
            </h2>
          </div>

          {journals.length ===
          0 ? (
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-10 text-center">
              <p className="text-2xl font-bold text-slate-500">
                No journal entries yet 📝
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {journals
                .slice(0, 3)
                .map(
                  (
                    journal
                  ) => (
                    <div
                      key={
                        journal.id
                      }
                      className="bg-slate-50 border border-slate-100 rounded-2xl p-6"
                    >
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <h3 className="text-2xl font-black text-[#0a1330]">
                            {
                              journal.title
                            }
                          </h3>

                          <p className="text-slate-500 mt-1">
                            {
                              journal.mood
                            }
                          </p>
                        </div>

                        <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-bold">
                          Risk:
                          {" "}
                          {Math.min(
                            (
                              journal.risk_score ||
                              0
                            ) * 10,
                            100
                          )}
                        </div>
                      </div>

                      <p className="text-slate-700 whitespace-pre-wrap">
                        {
                          journal.content
                        }
                      </p>
                    </div>
                  )
                )}
            </div>
          )}
        </PremiumCard>
      </div>
    </div>
  );
}

export default Dashboard;