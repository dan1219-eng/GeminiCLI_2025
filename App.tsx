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
  const [styles, setStyles] = useState({
    Blog: 'Formal',
    X: 'Casual',
    Facebook: 'Casual',
  });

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
      [name]: value,
    }));
  };

  return (
    <div style={{ height: '100vh', padding: '20px', color: 'white' }}>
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
        style={{ height: 'calc(100% - 150px)' }}
      />
      <div style={{ marginTop: '20px' }}>
        <h2>Select Platforms:</h2>
        {Object.keys(platforms).map(platform => (
          <div key={platform}>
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
    </div>
  );
}

export default App;