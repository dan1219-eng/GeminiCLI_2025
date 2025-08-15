import { useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';



function App() {
  const [value, setValue] = useState('');
  const [platforms, setPlatforms] = useState({
    Blog: false,
    X: false,
    Facebook: false,
  });
  const [styles, setStyles] = useState<{ [key: string]: 'Formal' | 'Casual' }>({
    Blog: 'Formal',
    X: 'Casual',
    Facebook: 'Casual',
  });
  const [titles, setTitles] = useState<string[]>([]);

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setPlatforms(prevPlatforms => ({
      ...prevPlatforms,
      [name]: checked,
    }));
  };

  const handleStyleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = event.target;
    setStyles(prevStyles => ({
      ...prevStyles,
      [name]: value as 'Formal' | 'Casual',
    }));
  };

  const handleGenerateTitles = async () => {
    const response = await fetch('https://us-central1-gcp-project-for-gemini.cloudfunctions.net/generateTitles', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ articleBody: value }),
    });
    const generatedTitles = await response.json();
    setTitles(generatedTitles);
  };

  const handleRewrite = async () => {
    const selectedPlatform = Object.keys(platforms).find(platform => platforms[platform as keyof typeof platforms]);
    if (selectedPlatform) {
      const style = styles[selectedPlatform];
      const response = await fetch('https://us-central1-gcp-project-for-gemini.cloudfunctions.net/rewriteArticle', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ articleBody: value, style }),
      });
      const rewrittenArticle = await response.text();
      setValue(rewrittenArticle);
    } else {
      alert('Please select a platform first.');
    }
  };

  const handleProofread = async () => {
    const response = await fetch('https://us-central1-gcp-project-for-gemini.cloudfunctions.net/proofreadArticle', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ articleBody: value }),
    });
    const proofreadArticleText = await response.text();
    setValue(proofreadArticleText);
  };

  const handlePublish = () => {
    alert('Publishing content...');
  };

  return (
    <div style={{ display: 'flex', height: '100vh', padding: '20px', backgroundColor: '#282c34', color: 'white' }}>
      <div style={{ flex: 3, marginRight: '20px' }}>
        <ReactQuill
          theme="snow"
          value={value}
          onChange={setValue}
          modules={{
            toolbar: [
              [{ 'header': [1, 2, false] }],
              ['bold', 'italic', 'underline'],
              [{'list': 'ordered'}, {'list': 'bullet'}],
              ['link', 'image'],
              ['clean']
            ],
          }}
          style={{ height: '100%', backgroundColor: 'white', color: 'black' }}
        />
      </div>
      <div style={{ flex: 1 }}>
        <h2>Settings</h2>
        <div style={{ marginTop: '20px' }}>
          <h3>Select Platforms:</h3>
          {Object.keys(platforms).map(platform => (
            <div key={platform} style={{ marginBottom: '10px' }}>
              <label>
                <input
                  type="checkbox"
                  name={platform}
                  checked={platforms[platform as keyof typeof platforms]}
                  onChange={handleCheckboxChange}
                />
                {platform}
              </label>
              {platforms[platform as keyof typeof platforms] && (
                <select
                  name={platform}
                  value={styles[platform as keyof typeof styles]}
                  onChange={handleStyleChange}
                  style={{ marginLeft: '10px', color: 'black' }}
                >
                  <option value="Formal">Formal</option>
                  <option value="Casual">Casual</option>
                </select>
              )}
            </div>
          ))}
        </div>
        <div style={{ marginTop: '20px' }}>
          <h3>Generated Titles:</h3>
          <ul>
            {titles.map((title, index) => (
              <li key={index}>{title}</li>
            ))}
          </ul>
          <button onClick={handleGenerateTitles} style={{ marginTop: '10px' }}>
            Generate Titles
          </button>
          <button onClick={handleRewrite} style={{ marginTop: '10px', marginLeft: '10px' }}>
            Rewrite
          </button>
          <button onClick={handleProofread} style={{ marginTop: '10px', marginLeft: '10px' }}>
            Proofread
          </button>
        </div>
        <button
          onClick={handlePublish}
          style={{
            marginTop: '20px',
            padding: '10px 20px',
            backgroundColor: '#61dafb',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Publish
        </button>
      </div>
    </div>
  );
}

export default App;