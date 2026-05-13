import { useState } from "react";

import { supabase } from "../lib/supabase";

function SOSSetup() {
  const [contacts, setContacts] =
    useState([
      {
        name: "",
        phone: "",
      },
      {
        name: "",
        phone: "",
      },
      {
        name: "",
        phone: "",
      },
    ]);

  const [loading, setLoading] =
    useState(false);

  const handleChange = (
    index,
    field,
    value
  ) => {
    const updated =
      [...contacts];

    updated[index][field] =
      value;

    setContacts(updated);
  };

  const saveContacts =
    async () => {
      setLoading(true);

      try {
        const {
          data: { user },
          error: userError,
        } =
          await supabase.auth.getUser();

        if (
          userError ||
          !user
        ) {
          alert(
            "User not found"
          );

          setLoading(false);

          return;
        }

        for (const contact of contacts) {
          if (
            contact.name &&
            contact.phone
          ) {
            await supabase
              .from(
                "sos_contacts"
              )
              .insert({
                user_id:
                  user.id,

                contact_name:
                  contact.name,

                phone:
                  contact.phone,
              });
          }
        }

        window.location.href =
          "/dashboard";
      } catch (err) {
        console.error(err);

        alert(
          "Failed to save contacts"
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
              Trusted
              <br />
              Contacts ❤️
            </h1>

            <p className="text-xl text-white/90 leading-relaxed max-w-lg">
              Add people you trust so help is always one step away.
            </p>
          </div>

          <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border border-white/10">
            <p className="text-lg text-white/90">
              “Recovery grows stronger with support.”
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="p-8 lg:p-14 overflow-y-auto max-h-screen">
          <div className="w-full max-w-md mx-auto">
            <h1 className="text-5xl font-black text-[#0a1330] mb-3">
              SOS Contacts 📞
            </h1>

            <p className="text-slate-500 text-lg mb-8">
              Add trusted people for emergency support.
            </p>

            <div className="space-y-6">
              {contacts.map(
                (
                  contact,
                  index
                ) => (
                  <div
                    key={index}
                    className="space-y-3 bg-slate-50 p-5 rounded-3xl border border-slate-100"
                  >
                    <input
                      type="text"
                      placeholder={`Contact ${
                        index + 1
                      } Name`}
                      value={
                        contact.name
                      }
                      onChange={(e) =>
                        handleChange(
                          index,
                          "name",
                          e.target.value
                        )
                      }
                      className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-slate-800 outline-none focus:ring-2 focus:ring-emerald-400"
                    />

                    <input
                      type="text"
                      placeholder={`Contact ${
                        index + 1
                      } Phone`}
                      value={
                        contact.phone
                      }
                      onChange={(e) =>
                        handleChange(
                          index,
                          "phone",
                          e.target.value
                        )
                      }
                      className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-slate-800 outline-none focus:ring-2 focus:ring-emerald-400"
                    />
                  </div>
                )
              )}

              <button
                onClick={
                  saveContacts
                }
                disabled={loading}
                className="w-full bg-[#56a77b] hover:bg-[#4b956d] text-white py-5 rounded-2xl font-black text-xl transition-all duration-300"
              >
                {loading
                  ? "Saving..."
                  : "Finish Setup"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SOSSetup;