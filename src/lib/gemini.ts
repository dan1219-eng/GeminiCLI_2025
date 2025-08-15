import { GoogleGenerativeAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config({ path: '../../.env' });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function generateTitles(articleBody: string): Promise<string[]> {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `Generate three title proposals for the following article:\n\n${articleBody}`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  // Assuming the response is a list of titles, separated by newlines
  return text.split('\n').filter(title => title.trim() !== '');
}

export async function rewriteArticle(articleBody: string, style: 'Formal' | 'Casual'): Promise<string> {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `Rewrite the following article in a ${style} style:\n\n${articleBody}`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  return text;
}

export async function proofreadArticle(articleBody: string): Promise<string> {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `Proofread the following article for basic typos and omissions and return the corrected text:\n\n${articleBody}`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  return text;
}

