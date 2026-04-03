import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeNewsImage(base64Image: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      {
        parts: [
          {
            text: "Hãy phân tích hình ảnh tin tức này (đặc biệt là báo chí Việt Nam). Trích xuất các thông tin sau dưới dạng JSON: tiêu đề chính (headline), ngày tháng (date), tóm tắt nội dung (summary), các chuyên mục chính (categories), và các từ khóa quan trọng (keywords). Trả về bằng tiếng Việt.",
          },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image.split(",")[1],
            },
          },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          headline: { type: Type.STRING },
          date: { type: Type.STRING },
          summary: { type: Type.STRING },
          categories: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          keywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["headline", "summary"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
}
