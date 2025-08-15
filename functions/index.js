const functions = require('@google-cloud/functions-framework');
const { SecretManagerServiceClient } = require('@google-cloud/secret-manager');

const secretManagerClient = new SecretManagerServiceClient();

async function getGeminiApiKey() {
  const name = 'projects/gcp-project-for-gemini/secrets/GEMINI_API_KEY/versions/latest';
  const [version] = await secretManagerClient.accessSecretVersion({
    name: name,
  });
  return version.payload.data.toString();
}

functions.http('helloWorld', async (req, res) => {
  try {
    const apiKey = await getGeminiApiKey();
    res.send(`Hello, World! The API key is ${apiKey ? 'retrieved' : 'not retrieved'}.`);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error retrieving API key.');
  }
});
