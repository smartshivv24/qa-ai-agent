async function listModels() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    throw new Error("Set GEMINI_API_KEY in your environment before running this script.");
  }

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models",
    {
      headers: { "x-goog-api-key": apiKey }
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini API request failed (HTTP ${response.status}).`);
  }

  const data = await response.json();
  if (!Array.isArray(data.models)) {
    throw new Error("Gemini API returned an unexpected response.");
  }

  data.models.forEach(model => {
    console.log(model.name);
  });
}

listModels().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
