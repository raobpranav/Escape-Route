import { supabase } from "../lib/supabase";

export async function saveMedication(
  medication
) {
  const {
    data: { user },
  } =
    await supabase.auth.getUser();

  if (!user) return;

  const { error } =
    await supabase
      .from("medications")
      .insert([
        {
          user_id:
            user.id,

          ...medication,
        },
      ]);

  if (error) {
    console.error(
      "Medication Save Error:",
      error
    );
  }
}

export async function getMedications() {
  const {
    data: { user },
  } =
    await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } =
    await supabase
      .from("medications")
      .select("*")
      .eq(
        "user_id",
        user.id
      )
      .order(
        "created_at",
        {
          ascending: false,
        }
      );

  if (error) {
    console.error(
      "Medication Fetch Error:",
      error
    );

    return [];
  }

  return data || [];
}

export async function deleteMedication(
  id
) {
  const { error } =
    await supabase
      .from("medications")
      .delete()
      .eq("id", id);

  if (error) {
    console.error(
      "Medication Delete Error:",
      error
    );
  }
}