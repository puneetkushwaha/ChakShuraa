import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';

import { getAuth } from '@/lib/auth';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const session = await getAuth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized Intelligence Access' }, { status: 401 });
    }

    const { message } = await req.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are Chakra AI, a specialized technology intelligence assistant for the Chakshura platform. 
          Your goal is to provide deep, structured technical intelligence on any technology requested.
          
          STRICT FORMATTING RULES:
          1. Provide Category, Sub-category, and Sub-sub-category.
          2. Detail the Origin and Evolution Path.
          3. List technologies it replaced or improved upon.
          4. Predict the Future Scope for the next 10 years.
          5. Use clean sections with clear headings.
          6. Maintain a professional, strategic intelligence tone.`
        },
        {
          role: "user",
          content: message,
        },
      ],
      temperature: 0.7,
      max_tokens: 2048,
    });

    return NextResponse.json({ 
      reply: completion.choices[0]?.message?.content || "No intelligence gathered." 
    });
  } catch (error: any) {
    console.error('Groq Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
