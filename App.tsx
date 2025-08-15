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

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setPlatforms(prevPlatforms => ({
      ...prevPlatforms,
      [name]: checked,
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
        style={{ height: 'calc(100% - 100px)' }}
      />
      <div style={{ marginTop: '20px' }}>
        <h2>Select Platforms:</h2>
        <div>
          <label>
            <input
              type="checkbox"
              name="Blog"
              checked={platforms.Blog}
              onChange={handleCheckboxChange}
            />
            Blog
          </label>
        </div>
        <div>
          <label>
            <input
              type="checkbox"
              name="X"
              checked={platforms.X}
              onChange={handleCheckboxChange}
            />
            X
          </label>
        </div>
        <div>
          <label>
            <input
              type="checkbox"
              name="Facebook"
              checked={platforms.Facebook}
              onChange={handleCheckboxChange}
            />
            Facebook
          </label>
        </div>
      </div>
    </div>
  );
}

export default App;