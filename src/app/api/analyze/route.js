import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request) {
  try {
    const { articles, query } = await request.json();

    if (!articles || !Array.isArray(articles) || articles.length === 0) {
      return NextResponse.json({ error: 'No articles provided for analysis' }, { status: 400 });
    }

    // Prepare context for the AI
    const articlesText = articles.map((article, index) => {
      // Strip HTML tags from title and description provided by Naver Search API
      const cleanTitle = article.title.replace(/(<([^>]+)>)/ig, '').replace(/&quot;/g, '"');
      const cleanDesc = article.description.replace(/(<([^>]+)>)/ig, '').replace(/&quot;/g, '"');
      return `[Article ${index + 1}] Title: ${cleanTitle}\nSnippet: ${cleanDesc}`;
    }).join('\n\n');

    const systemPrompt = `You are an expert news analyst API. I will provide you with a list of news articles related to the query "${query}".
Your task is to analyze these articles as a whole and return a strictly formatted JSON object with no markdown fences, matching the following structure:
{
  "summary": "A concise, engaging 3-4 sentence comprehensive summary of the main events/themes across all articles.",
  "keywords": [
    {"word": "Keyword1", "importance": 9}, // Importance score 1-10
    {"word": "Keyword2", "importance": 8}
  ],
  "sentiment": {
    "label": "Positive" | "Negative" | "Neutral",
    "score": 0.8, // 0.0 to 1.0 (1.0 being very strong)
    "reasoning": "1 sentence explanation of why this sentiment was chosen based on the context."
  },
  "categories": ["Category 1", "Category 2"], // E.g. IT, Economy, Politics, Entertainment
  "trendInsights": "1-2 sentences on emerging trends or broader implications observed from the articles."
}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: articlesText }
      ],
      response_format: { type: "json_object" },
      temperature: 0.2, // Low temperature for more analytical/consistent output
    });

    const aiResponse = JSON.parse(completion.choices[0].message.content);
    return NextResponse.json(aiResponse);

  } catch (error) {
    console.error('Error in OpenAI analysis:', error);
    return NextResponse.json({ error: 'Failed to analyze news' }, { status: 500 });
  }
}
