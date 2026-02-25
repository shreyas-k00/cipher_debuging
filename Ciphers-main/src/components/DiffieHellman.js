import React, { useState } from 'react';

function DiffieHellman() {
  const [prime, setPrime] = useState(23);
  const [generator, setGenerator] = useState(5);
  const [alicePrivate, setAlicePrivate] = useState(6);
  const [bobPrivate, setBobPrivate] = useState(15);
  const [results, setResults] = useState('');

  const modPow = (base, exponent, modulus) => {
    if (modulus === 1) return 0;
    let result = 1;
    base = base % modulus;
    while (exponent > 0) {
      if (exponent % 2 === 1) {
        result = (result * base) % modulus;
      }
      exponent = Math.floor(exponent / 2);
      base = (base * base) % modulus;
    }
    return result;
  };

  const handleCalculate = () => {
    const p = parseInt(prime);
    const g = parseInt(generator);
    const a = parseInt(alicePrivate);
    const b = parseInt(bobPrivate);

    // Public keys
    const A = modPow(g, a, p);
    const B = modPow(g, b, p);

    // Shared secrets
    const aliceShared = modPow(B, a, p);
    const bobShared = modPow(A, b, p);

    const result = `Public Parameters:
  Prime (p) = ${p}
  Generator (g) = ${g}

Alice:
  Private Key = ${a}
  Public Key = ${A}
  Shared Secret = ${aliceShared}

Bob:
  Private Key = ${b}
  Public Key = ${B}
  Shared Secret = ${bobShared}

Keys Match: ${aliceShared === bobShared ? 'YES ✓' : 'NO ✗'}`;

    setResults(result);
  };

  return (
    <div className="cipher-container">
      <h1 className="cipher-title">Diffie Hellman Key Exchange</h1>
      
      <div className="param-grid">
        <label className="param-label">Prime (p):</label>
        <input
          type="number"
          className="key-input"
          value={prime}
          onChange={(e) => setPrime(e.target.value)}
        />

        <label className="param-label">Generator (g):</label>
        <input
          type="number"
          className="key-input"
          value={generator}
          onChange={(e) => setGenerator(e.target.value)}
        />

        <label className="param-label">Alice's Private Key:</label>
        <input
          type="number"
          className="key-input"
          value={alicePrivate}
          onChange={(e) => setAlicePrivate(e.target.value)}
        />

        <label className="param-label">Bob's Private Key:</label>
        <input
          type="number"
          className="key-input"
          value={bobPrivate}
          onChange={(e) => setBobPrivate(e.target.value)}
        />
      </div>

      <div className="button-group">
        <button className="btn" onClick={handleCalculate}>Calculate Shared Secret</button>
      </div>

      {results && (
        <div className="results-box">
          {results}
        </div>
      )}
    </div>
  );
}

export default DiffieHellman;
