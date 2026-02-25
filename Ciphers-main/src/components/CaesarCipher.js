import React, { useState } from 'react';

function CaesarCipher() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [shift, setShift] = useState(3);

  const caesarCipher = (text, shiftValue, decrypt = false) => {
    if (decrypt) shiftValue = -shiftValue;
    
    return text.split('').map(char => {
      if (char.match(/[a-z]/i)) {
        const code = char.charCodeAt(0);
        const isUpperCase = code >= 65 && code <= 90;
        const base = isUpperCase ? 65 : 97;
        return String.fromCharCode(((code - base + shiftValue) % 26 + 26) % 26 + base);
      }
      return char;
    }).join('');
  };

  const handleEncrypt = () => {
    setOutputText(caesarCipher(inputText, parseInt(shift)));
  };

  const handleDecrypt = () => {
    setOutputText(caesarCipher(inputText, parseInt(shift), true));
  };

  return (
    <div className="cipher-container">
      <h1 className="cipher-title">Caesar Cipher</h1>
      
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
        <label className="section-label">Shift Key: </label>
        <input
          type="number"
          className="number-input"
          value={shift}
          onChange={(e) => setShift(e.target.value)}
          min="1"
          max="25"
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

export default CaesarCipher;
