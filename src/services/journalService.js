import { supabase } from "../lib/supabase";

export async function getJournals() {
  const {
    data: { user },
  } =
    await supabase.auth.getUser();

  console.log(
    "Fetching journals for:",
    user?.email
  );

  if (!user) return [];

  const { data, error } =
    await supabase
      .from("journals")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", {
        ascending: true,
      });

  if (error) {
    console.error(
      "Journal fetch error:",
      error
    );

    return [];
  }

  console.log(
    "Fetched journals:",
    data
  );

  return data;
}