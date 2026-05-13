import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders,
    });
  }

  try {
    const { content } = await req.json();

    const OPENAI_API_KEY =
      Deno.env.get("OPENAI_API_KEY");

    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${OPENAI_API_KEY}`,
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          model: "gpt-4.1-mini",

          messages: [
            {
              role: "system",
              content:
                "You are an AI emotional recovery assistant.",
            },
            {
              role: "user",
              content: `
Analyze this journal entry carefully.

Detect:
- emotional decline
- relapse risk
- anxiety
- loneliness
- harmful thinking
- stress
- emotional instability

Return ONLY valid JSON.

Journal Entry:
${content}

JSON FORMAT:
{
  "riskScore": number,
  "emotion": "",
  "summary": "",
  "triggers": [],
  "copingSuggestions": [],
  "calmingActivities": [],
  "motivationalSupport": ""
}
              `,
            },
          ],

          temperature: 0.7,
        }),
      }
    );

    const data = await response.json();
    console.log(
  "FULL OPENAI RESPONSE:",
  JSON.stringify(data)
);

    console.log("OPENAI RESPONSE:", data);


    if (
  !data.choices ||
  !data.choices.length
) {
  return new Response(
    JSON.stringify(data),
    {
      headers: {
        ...corsHeaders,
        "Content-Type":
          "application/json",
      },
      status: 500,
    }
  );
}

    const text =
      data.choices[0].message.content;

    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return new Response(cleaned, {
      headers: {
        ...corsHeaders,
        "Content-Type":
          "application/json",
      },
    });
  } catch (error) {
    console.error(error);

    return new Response(
      JSON.stringify({
        riskScore: 50,
        emotion: "Unknown",
        summary:
          "AI analysis unavailable.",
        triggers: [],
        copingSuggestions: [
          "Take deep breaths",
        ],
        calmingActivities: [
          "Meditation",
        ],
        motivationalSupport:
          "You are stronger than you think.",
      }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type":
            "application/json",
        },
      }
    );
  }
});