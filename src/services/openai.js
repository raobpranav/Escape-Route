export async function analyzeJournal(
  content
) {
  try {
    console.log(
      "Sending journal..."
    );

    const response =
      await fetch(
        "http://localhost:3001/analyze",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            text: content,
          }),
        }
      );

    console.log(
      "Response status:",
      response.status
    );

    const data =
      await response.json();

    console.log(
      "AI DATA:",
      data
    );

    return data;
  } catch (error) {
    console.error(
      "FRONTEND ERROR:",
      error
    );

    return {
      emotion:
        "Unknown",

      riskScore: 0,

      summary:
        "Local AI unavailable.",

      copingSuggestions:
        [
          "Take deep breaths",
        ],

      calmingActivities:
        [
          "Go for a walk",
        ],
    };
  }
}