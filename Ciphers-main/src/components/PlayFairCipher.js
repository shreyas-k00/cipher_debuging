import React, { useState } from 'react';

function PlayFairCipher() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [key, setKey] = useState('');

  const createMatrix = (keyText) => {
    keyText = keyText.toUpperCase().replace(/J/g, 'I');
    const matrix = [];
    const used = new Set();

    const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ'; // No J
    const combined = keyText + alphabet;

    for (let char of combined) {
      if (!used.has(char) && char.match(/[A-Z]/)) {
        matrix.push(char);
        used.add(char);
      }
    }

    const result = [];
    for (let i = 0; i < 25; i += 5) {
      result.push(matrix.slice(i, i + 5));
    }
    return result;
  };

  const findPosition = (matrix, char) => {
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 5; j++) {
        if (matrix[i][j] === char) {
          return [i, j];
        }
      }
    }
    return null;
  };

  const playfairEncrypt = (text, keyText) => {
    const matrix = createMatrix(keyText);
    text = text.toUpperCase().replace(/J/g, 'I').replace(/\s/g, '');

    // Create digraphs
    const digraphs = [];
    let i = 0;
    while (i < text.length) {
      let a = text[i];
      let b = i + 1 < text.length ? text[i + 1] : 'X';
      
      if (a === b) {
        digraphs.push(a + 'X');
        i += 1;
      } else {
        digraphs.push(a + b);
        i += 2;
      }
    }

    let result = '';
    for (let digraph of digraphs) {
      const [r1, c1] = findPosition(matrix, digraph[0]);
      const [r2, c2] = findPosition(matrix, digraph[1]);

      if (r1 === r2) {
        // Same row
        result += matrix[r1][(c1 + 1) % 5] + matrix[r2][(c2 + 1) % 5];
      } else if (c1 === c2) {
        // Same column
        result += matrix[(r1 + 1) % 5][c1] + matrix[(r2 + 1) % 5][c2];
      } else {
        // Rectangle
        result += matrix[r1][c2] + matrix[r2][c1];
      }
    }

    return result;
  };

  const playfairDecrypt = (text, keyText) => {
    const matrix = createMatrix(keyText);
    text = text.toUpperCase().replace(/\s/g, '');

    let result = '';
    for (let i = 0; i < text.length; i += 2) {
      const [r1, c1] = findPosition(matrix, text[i]);
      const [r2, c2] = findPosition(matrix, text[i + 1]);

      if (r1 === r2) {
        // Same row
        result += matrix[r1][(c1 - 1 + 5) % 5] + matrix[r2][(c2 - 1 + 5) % 5];
      } else if (c1 === c2) {
        // Same column
        result += matrix[(r1 - 1 + 5) % 5][c1] + matrix[(r2 - 1 + 5) % 5][c2];
      } else {
        // Rectangle
        result += matrix[r1][c2] + matrix[r2][c1];
      }
    }

    return result;
  };

  const handleEncrypt = () => {
    if (!key) {
      alert('Please enter a key!');
      return;
    }
    setOutputText(playfairEncrypt(inputText, key));
  };

  const handleDecrypt = () => {
    if (!key) {
      alert('Please enter a key!');
      return;
    }
    setOutputText(playfairDecrypt(inputText, key));
  };

  return (
    <div className="cipher-container">
      <h1 className="cipher-title">PlayFair Cipher</h1>
      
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

export default PlayFairCipher;
