import React, { useState } from 'react';

function RailFenceCipher() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [rails, setRails] = useState(3);

  const railFenceEncrypt = (text, numRails) => {
    text = text.replace(/\s/g, '');
    const fence = Array.from({ length: numRails }, () => []);
    let rail = 0;
    let direction = 1;

    for (let char of text) {
      fence[rail].push(char);
      rail += direction;
      if (rail === 0 || rail === numRails - 1) {
        direction = -direction;
      }
    }

    return fence.flat().join('');
  };

  const railFenceDecrypt = (text, numRails) => {
    text = text.replace(/\s/g, '');
    const fence = Array.from({ length: numRails }, () => Array(text.length).fill(null));
    let rail = 0;
    let direction = 1;

    // Mark positions
    for (let i = 0; i < text.length; i++) {
      fence[rail][i] = '';
      rail += direction;
      if (rail === 0 || rail === numRails - 1) {
        direction = -direction;
      }
    }

    // Fill characters
    let index = 0;
    for (let i = 0; i < numRails; i++) {
      for (let j = 0; j < text.length; j++) {
        if (fence[i][j] === '') {
          fence[i][j] = text[index++];
        }
      }
    }

    // Read zigzag
    let result = '';
    rail = 0;
    direction = 1;
    for (let i = 0; i < text.length; i++) {
      result += fence[rail][i];
      rail += direction;
      if (rail === 0 || rail === numRails - 1) {
        direction = -direction;
      }
    }

    return result;
  };

  const handleEncrypt = () => {
    setOutputText(railFenceEncrypt(inputText, parseInt(rails)));
  };

  const handleDecrypt = () => {
    setOutputText(railFenceDecrypt(inputText, parseInt(rails)));
  };

  return (
    <div className="cipher-container">
      <h1 className="cipher-title">RailFence Cipher</h1>
      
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
        <label className="section-label">Number of Rails: </label>
        <input
          type="number"
          className="number-input"
          value={rails}
          onChange={(e) => setRails(e.target.value)}
          min="2"
          max="10"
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

export default RailFenceCipher;
