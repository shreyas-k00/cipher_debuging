import React, { useState } from 'react';

function VernamCipher() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [key, setKey] = useState('');

  const vernamCipher = (text, keyText) => {
    if (keyText.length !== text.length) {
      alert('Key must be the same length as the text!');
      return '';
    }

    return text.split('').map((char, i) => {
      return String.fromCharCode(char.charCodeAt(0) ^ keyText.charCodeAt(i));
    }).join('');
  };

  const handleProcess = () => {
    const result = vernamCipher(inputText, key);
    setOutputText(result);
  };

  return (
    <div className="cipher-container">
      <h1 className="cipher-title">Vernam Cipher</h1>
      
      <div className="input-section">
        <label className="section-label">Enter Text:</label>
        <textarea
          className="text-input"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Enter your text here..."
        />
      </div>

      <div className="key-input-section">
        <label className="section-label">Key (same length as text):</label>
        <input
          type="text"
          className="key-input"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Enter key..."
        />
      </div>

      <div className="button-group">
        <button className="btn" onClick={handleProcess}>Encrypt/Decrypt</button>
      </div>

      <div className="output-section">
        <label className="section-label">Result:</label>
        <textarea
          className="text-output"
          value={outputText}
          readOnly
          placeholder="Result will appear here..."
        />
      </div>
    </div>
  );
}

export default VernamCipher;
