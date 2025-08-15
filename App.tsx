import { useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

function App() {
  const [value, setValue] = useState('');

  return (
    <div style={{ height: '100vh', padding: '20px' }}>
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
        style={{ height: 'calc(100% - 42px)' }}
      />
    </div>
  );
}

export default App;