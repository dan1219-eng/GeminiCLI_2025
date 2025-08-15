const functions = require('@google-cloud/functions-framework');
const { SecretManagerServiceClient } = require('@google-cloud/secret-manager');
const { GoogleGenerativeAI } = require('@google/genai');

const secretManagerClient = new SecretManagerServiceClient();

async function getGeminiApiKey() {
  const name = 'projects/gcp-project-for-gemini/secrets/GEMINI_API_KEY/versions/latest';
  const [version] = await secretManagerClient.accessSecretVersion({
    name: name,
  });
  return version.payload.data.toString();
}

functions.http('generateTitles', async (req, res) => {
  try {
    const apiKey = await getGeminiApiKey();
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const { articleBody } = req.body;
    const prompt = `Generate three title proposals for the following article:\n\n${articleBody}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.send(text.split('\n').filter(title => title.trim() !== ''));
  } catch (error) {
    console.error(error);
    res.status(500).send('Error generating titles.');
  }
});

functions.http('rewriteArticle', async (req, res) => {
  try {
    const apiKey = await getGeminiApiKey();
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const { articleBody, style } = req.body;
    const prompt = `Rewrite the following article in a ${style} style:\n\n${articleBody}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.send(text);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error rewriting article.');
  }
});

functions.http('proofreadArticle', async (req, res) => {
  try {
    const apiKey = await getGeminiApiKey();
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const { articleBody } = req.body;
    const prompt = `Proofread the following article for basic typos and omissions and return the corrected text:\n\n${articleBody}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.send(text);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error proofreading article.');
  }
});
