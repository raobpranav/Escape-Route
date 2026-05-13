import {
  LayoutDashboard,
  BookOpen,
  MessageCircle,
  Shield,
  LogOut,
  X,
} from "lucide-react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  useEffect,
  useState,
} from "react";

import { supabase } from "../lib/supabase";

function Sidebar() {
  const location =
    useLocation();

  const [showSOS, setShowSOS] =
    useState(false);

  const [contacts, setContacts] =
    useState([]);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts =
    async () => {
      const {
        data: { user },
      } =
        await supabase.auth.getUser();

      if (!user) return;

      const { data } =
        await supabase
          .from(
            "sos_contacts"
          )
          .select("*")
          .eq(
            "user_id",
            user.id
          );

      setContacts(
        data || []
      );
    };

  const navClass = (
    path
  ) =>
    `rounded-2xl px-5 py-5 flex items-center gap-4 transition-all duration-300 ${
      location.pathname ===
      path
        ? "bg-white/10"
        : "hover:bg-white/10"
    }`;

  return (
    <>
      <div className="w-[280px] bg-[#081312] text-white min-h-screen p-7 flex flex-col justify-between fixed left-0 top-0">
        <div>
          <div className="flex items-center gap-4 mb-16">
            <div className="w-12 h-12 rounded-2xl bg-emerald-400 flex items-center justify-center">
              <div className="w-5 h-5 bg-white rounded-full" />
            </div>

            <h1 className="text-3xl font-black">
              ESCAPE ROUTE
            </h1>
          </div>

          <div className="space-y-4">
            <Link to="/dashboard">
              <div
                className={navClass(
                  "/dashboard"
                )}
              >
                <LayoutDashboard />

                <span className="font-semibold text-lg">
                  Dashboard
                </span>
              </div>
            </Link>

            <Link to="/journal">
              <div
                className={navClass(
                  "/journal"
                )}
              >
                <BookOpen />

                <span className="font-semibold text-lg">
                  Journal Logs
                </span>
              </div>
            </Link>

            <Link to="/chat">
              <div
                className={navClass(
                  "/chat"
                )}
              >
                <MessageCircle />

                <span className="font-semibold text-lg">
                  AI Chat
                </span>
              </div>
            </Link>

            <div
              onClick={() =>
                setShowSOS(
                  true
                )
              }
              className="rounded-2xl px-5 py-5 flex items-center gap-4 hover:bg-white/10 transition-all duration-300 cursor-pointer"
            >
              <Shield />

              <span className="font-semibold text-lg">
                Trusted Contacts
              </span>
            </div>
          </div>
        </div>

        <div>
          <div className="bg-[#101d1b] border border-white/10 rounded-3xl p-5 mb-8">
            <p className="text-emerald-400 font-bold mb-2">
              ● MISTRAL LOCAL ACTIVE
            </p>

            <p className="text-slate-300 text-sm">
              Ollama Engine: Online
            </p>
          </div>

          <Link to="/">
            <div className="flex items-center gap-4 text-slate-300 hover:text-white transition-all duration-300">
              <LogOut />

              <span className="font-semibold text-lg">
                Logout
              </span>
            </div>
          </Link>
        </div>
      </div>

      {/* SOS MODAL */}
      {showSOS && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-[2rem] p-10 w-full max-w-2xl shadow-2xl relative">
            <button
              onClick={() =>
                setShowSOS(
                  false
                )
              }
              className="absolute top-6 right-6 text-slate-500 hover:text-black transition-all duration-300"
            >
              <X size={32} />
            </button>

            <h2 className="text-4xl font-black text-slate-900 mb-8">
              Trusted SOS Contacts ❤️
            </h2>

            {contacts.length ===
            0 ? (
              <div className="bg-slate-50 rounded-2xl p-8 text-center">
                <p className="text-slate-500 text-lg">
                  No trusted contacts added yet.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {contacts.map(
                  (
                    contact,
                    index
                  ) => (
                    <div
                      key={index}
                      className="bg-slate-50 border border-slate-100 rounded-2xl p-6"
                    >
                      <h3 className="text-2xl font-black text-slate-900 mb-2">
                        {
                          contact.contact_name
                        }
                      </h3>

                      <p className="text-slate-600 text-lg">
                        {
                          contact.phone
                        }
                      </p>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;