import React, { useState } from 'react';

function VigenereCipher() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [key, setKey] = useState('');

  const vigenereProcess = (text, keyText, decrypt = false) => {
    keyText = keyText.toUpperCase();
    let result = '';
    let keyIndex = 0;

    for (let char of text) {
      if (char.match(/[a-z]/i)) {
        const shift = keyText.charCodeAt(keyIndex % keyText.length) - 65;
        const actualShift = decrypt ? -shift : shift;
        const code = char.charCodeAt(0);
        const isUpperCase = code >= 65 && code <= 90;
        const base = isUpperCase ? 65 : 97;
        
        result += String.fromCharCode(((code - base + actualShift) % 26 + 26) % 26 + base);
        keyIndex++;
      } else {
        result += char;
      }
    }

    return result;
  };

  const handleEncrypt = () => {
    if (!key) {
      alert('Please enter a key!');
      return;
    }
    setOutputText(vigenereProcess(inputText, key));
  };

  const handleDecrypt = () => {
    if (!key) {
      alert('Please enter a key!');
      return;
    }
    setOutputText(vigenereProcess(inputText, key, true));
  };

  return (
    <div className="cipher-container">
      <h1 className="cipher-title">Vigenere Cipher</h1>
      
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
        <label className="section-label">Key:</label>
        <input
          type="text"
          className="key-input"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Enter key..."
        />
      </div>

      <div className="button-group">
        <button className="btn" onClick={handleEncrypt}>Encrypt</button>
        <button className="btn" onClick={handleDecrypt}>Decrypt</button>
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

export default VigenereCipher;
