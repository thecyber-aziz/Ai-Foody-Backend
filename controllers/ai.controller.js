export const aiFoodSearch = async (req, res) => {
  try {
    const { prompt } = req.body;

    console.log("🍽️ AI Food Prompt:", prompt);

    // 🔥 TEMP STATIC RESPONSE (Later replace with OpenAI / Gemini)
    res.json({
      suggestions: [
        {
          name: "Chicken Biryani",
          calories: 480,
          fat: 18,
          protein: 26,
        },
        {
          name: "Grilled Paneer Salad",
          calories: 320,
          fat: 14,
          protein: 20,
        },
        {
          name: "Oats with Fruits",
          calories: 250,
          fat: 6,
          protein: 9,
        },
      ],
    });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ message: "AI food search failed" });
  }
};
