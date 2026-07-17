const API_KEY = import.meta.env.VITE_HF_API_KEY;

export async function generateRecipe(ingredients) {
  const prompt = `
You are an assistant that receives a list of ingredients that a user has and suggests a pure vegetarian recipe they could make with some or all of those ingredients. 
You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, 
but try not to include too many extra ingredients. At the end, provide a YouTube search query for the recipe.
Format your response in markdown to make it easier to render to a web page

${ingredients}

Include:

Recipe Name

Ingredients

Steps

Cooking Time

Serving

Tips

`;

  const response = await fetch(
    "https://router.huggingface.co/v1/chat/completions",
    {
      method: "POST",

      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        model: "Qwen/Qwen2.5-72B-Instruct",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
        max_tokens: 1000,
      }),
    },
  );

  const data = await response.json();

  return data.choices[0].message.content;
}
