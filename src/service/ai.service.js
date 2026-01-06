const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateCaption(base64ImageFile) {
  try {
    const contents = [
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: base64ImageFile,
        },
      },
      { text: "Caption this image." },
    ];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        systemInstruction: `
          You are an expert in generating captions for images.
          Generate only 1 caption.
          Caption should be a Sentence , attractive and fun.
          You can use emojis and hashtags.
        `,
      },
    });

 
    let caption = null;

  
    if (response && Array.isArray(response.output)) {
      for (const out of response.output) {
        if (Array.isArray(out.content)) {
          for (const c of out.content) {
            if (c && typeof c.text === 'string' && c.text.trim()) {
              caption = c.text.trim();
              break;
            }
          }
        }
        if (caption) break;
      }
    }

    if (!caption && response && Array.isArray(response.candidates)) {
      const cand = response.candidates[0];
      if (cand && Array.isArray(cand.content)) {
        for (const c of cand.content) {
          if (c && typeof c.text === 'string' && c.text.trim()) {
            caption = c.text.trim();
            break;
          }
        }
      }
    }

    if (!caption && response) {
      if (response?.response && typeof response.response === 'string') caption = response.response;
      else if (response?.response && typeof response.response.text === 'string') caption = response.response.text;
      else if (typeof response?.text === 'string') caption = response.text;
    }

   
    if (!caption) caption = '🔥 Awesome vibes!';

    return caption;
  } catch (err) {
    console.error("Error in generateCaption:", err);
    return "🔥 Awesome vibes!";
  }
}

module.exports = { generateCaption };


