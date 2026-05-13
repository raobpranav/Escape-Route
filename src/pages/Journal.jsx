import { useEffect, useState } from "react";

import {
  analyzeJournal,
} from "../services/openai";

import { supabase } from "../lib/supabase";

import Sidebar from "../components/Sidebar";

function Journal() {
  const [title, setTitle] =
    useState("");

  const [mood, setMood] =
    useState("Neutral");

  const [content, setContent] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [listening, setListening] =
    useState(false);

  const [recognition, setRecognition] =
    useState(null);

  const [analysis, setAnalysis] =
    useState(null);

  const [journals, setJournals] =
    useState([]);

  useEffect(() => {
    fetchJournals();
  }, []);

  const fetchJournals =
    async () => {
      const {
        data,
        error,
      } = await supabase
        .from("journals")
        .select("*")
        .order("created_at", {
          ascending: false,
        });

      if (!error) {
        setJournals(data);
      }
    };

  const startVoiceRecognition =
    async () => {
      try {
        const SpeechRecognition =
          window.SpeechRecognition ||
          window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
          alert(
            "Speech Recognition not supported."
          );

          return;
        }

        await navigator.mediaDevices.getUserMedia(
          {
            audio: true,
          }
        );

        const recognitionInstance =
          new SpeechRecognition();

        recognitionInstance.continuous =
          true;

        recognitionInstance.interimResults =
          true;

        recognitionInstance.lang =
          "en-US";

        recognitionInstance.onstart =
          () => {
            setListening(true);
          };

        recognitionInstance.onresult =
          (event) => {
            let transcript = "";

            for (
              let i = 0;
              i <
              event.results.length;
              i++
            ) {
              transcript +=
                event.results[i][0]
                  .transcript + " ";
            }

            setContent(
              transcript
            );
          };

        recognitionInstance.onerror =
          () => {
            alert(
              "Voice recognition error."
            );

            setListening(false);
          };

        recognitionInstance.onend =
          () => {
            setListening(false);
          };

        recognitionInstance.start();

        setRecognition(
          recognitionInstance
        );
      } catch {
        alert(
          "Microphone permission denied."
        );
      }
    };

  const stopVoiceRecognition =
    () => {
      if (recognition) {
        recognition.stop();

        setListening(false);
      }
    };

  const analyze =
    async () => {
      if (
        !content.trim()
      ) {
        alert(
          "Please write something first."
        );

        return;
      }

      setLoading(true);

      try {
        const result =
          await analyzeJournal(
            content
          );

        setAnalysis(result);

        const {
          data: { user },
        } =
          await supabase.auth.getUser();

        await supabase
          .from("journals")
          .insert([
            {
              user_id:
                user.id,

              title,

              mood,

              content,

              risk_score:
                result.riskScore,

              emotion:
                result.emotion,

              ai_summary:
                result.summary,

              coping_suggestions:
                result.copingSuggestions,

              calming_activities:
                result.calmingActivities,

              triggers:
                result.triggers,
            },
          ]);

        await fetchJournals();

        alert(
          "Journal analyzed successfully 🌱"
        );
      } catch {
        alert(
          "AI analysis failed."
        );
      }

      setLoading(false);
    };

  const deleteJournal =
    async (id) => {
      await supabase
        .from("journals")
        .delete()
        .eq("id", id);

      fetchJournals();
    };

  return (
    <div className="flex bg-[#f4f7f4] min-h-screen">
      <Sidebar />

      <div className="ml-[280px] flex-1 p-10">
        {/* HEADER */}
        <div className="mb-10">
          <p className="text-slate-500 text-xl mb-3">
            Recovery Reflection
          </p>

          <h1 className="text-5xl font-black text-slate-900">
            Emotional Journal ✍️
          </h1>
        </div>

        {/* INPUT CARD */}
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8 mb-10">
          <input
            type="text"
            placeholder="Journal Title"
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
            className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-100 outline-none text-lg mb-5 text-slate-800 placeholder:text-slate-400"
          />

          <select
            value={mood}
            onChange={(e) =>
              setMood(
                e.target.value
              )
            }
            className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-100 outline-none text-lg mb-5 text-slate-800"
          >
            <option>
              Happy
            </option>

            <option>
              Sad
            </option>

            <option>
              Anxious
            </option>

            <option>
              Angry
            </option>

            <option>
              Neutral
            </option>
          </select>

          <textarea
            placeholder="Write your thoughts..."
            value={content}
            onChange={(e) =>
              setContent(
                e.target.value
              )
            }
            rows="10"
            className="w-full p-6 rounded-[2rem] bg-slate-50 border border-slate-100 outline-none text-lg leading-relaxed resize-none text-slate-800 placeholder:text-slate-400"
          />

          <div className="flex gap-5 mt-8 flex-wrap">
            <button
              onClick={
                analyze
              }
              disabled={
                loading
              }
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-5 rounded-2xl font-black text-lg transition-all duration-300 hover:scale-105 shadow-lg"
            >
              {loading
                ? "Analyzing..."
                : "Analyze & Save"}
            </button>

            {!listening ? (
              <button
                onClick={
                  startVoiceRecognition
                }
                className="bg-slate-900 hover:bg-black text-white px-8 py-5 rounded-2xl font-black text-lg transition-all duration-300 hover:scale-105 shadow-lg"
              >
                🎤 Start Voice Journal
              </button>
            ) : (
              <button
                onClick={
                  stopVoiceRecognition
                }
                className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-5 rounded-2xl font-black text-lg transition-all duration-300 hover:scale-105 shadow-lg"
              >
                ⏹ Stop Recording
              </button>
            )}
          </div>
        </div>

        {/* AI ANALYSIS */}
        {analysis && (
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8 mb-10">
            <h2 className="text-4xl font-black text-slate-900 mb-8">
              Wellness Insight 🌱
            </h2>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              <div className="bg-slate-50 rounded-2xl p-6">
                <p className="text-slate-500 font-bold uppercase mb-3">
                  Risk Score
                </p>

                <h3 className="text-5xl font-black text-slate-900">
                  {
                    analysis.riskScore
                  }
                </h3>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6">
                <p className="text-slate-500 font-bold uppercase mb-3">
                  Emotion
                </p>

                <h3 className="text-4xl font-black text-emerald-600">
                  {
                    analysis.emotion
                  }
                </h3>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6">
                <p className="text-slate-500 font-bold uppercase mb-3">
                  Status
                </p>

                <h3 className="text-3xl font-black text-slate-900">
                  {analysis.riskScore >
                  50
                    ? "Needs Support"
                    : "Stable"}
                </h3>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 mb-8">
              <h3 className="text-2xl font-black text-slate-900 mb-4">
                AI Summary
              </h3>

              <p className="text-slate-700 text-lg leading-relaxed whitespace-pre-wrap">
                {analysis.summary}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-slate-50 rounded-2xl p-6">
                <h3 className="text-2xl font-black text-slate-900 mb-5">
                  Coping Suggestions
                </h3>

                <div className="space-y-4">
                  {analysis.copingSuggestions?.map(
                    (
                      item,
                      index
                    ) => (
                      <div
                        key={
                          index
                        }
                        className="bg-emerald-100 text-emerald-700 px-5 py-4 rounded-2xl font-semibold"
                      >
                        {item}
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6">
                <h3 className="text-2xl font-black text-slate-900 mb-5">
                  Calming Activities
                </h3>

                <div className="space-y-4">
                  {analysis.calmingActivities?.map(
                    (
                      item,
                      index
                    ) => (
                      <div
                        key={
                          index
                        }
                        className="bg-sky-100 text-sky-700 px-5 py-4 rounded-2xl font-semibold"
                      >
                        {item}
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PREVIOUS JOURNALS */}
        <div>
          <h2 className="text-4xl font-black text-slate-900 mb-8">
            Previous Journals
          </h2>

          <div className="space-y-6">
            {journals.map(
              (
                journal
              ) => (
                <div
                  key={
                    journal.id
                  }
                  className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8"
                >
                  <div className="flex justify-between items-start gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4 flex-wrap">
                        <h3 className="text-3xl font-black text-slate-900">
                          {
                            journal.title
                          }
                        </h3>

                        <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-bold text-sm">
                          {
                            journal.mood
                          }
                        </div>
                      </div>

                      <p className="text-slate-700 text-lg leading-relaxed whitespace-pre-wrap mb-6">
                        {
                          journal.content
                        }
                      </p>

                      <div className="flex gap-5 flex-wrap">
                        <div className="bg-slate-50 text-slate-700 px-5 py-3 rounded-2xl">
                          <span className="font-bold">
                            Emotion:
                          </span>
                          {" "}
                          {
                            journal.emotion
                          }
                        </div>

                        <div className="bg-slate-50 text-slate-700 px-5 py-3 rounded-2xl">
                          <span className="font-bold">
                            Risk:
                          </span>
                          {" "}
                          {
                            journal.risk_score
                          }
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() =>
                        deleteJournal(
                          journal.id
                        )
                      }
                      className="bg-rose-500 hover:bg-rose-600 text-white px-5 py-3 rounded-2xl font-bold transition-all duration-300 hover:scale-105"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Journal;