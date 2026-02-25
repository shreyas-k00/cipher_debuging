import React, { useState } from 'react';
import './SymmetricAsymmetric.css';

function SymmetricAsymmetric() {
  const [activeTab, setActiveTab] = useState('symmetric');
  
  // Symmetric state
  const [symAlgorithm, setSymAlgorithm] = useState('aes-256-cbc');
  const [symKeySize, setSymKeySize] = useState('256');
  const [symPassword, setSymPassword] = useState('');
  const [symGeneratedKey, setSymGeneratedKey] = useState('');
  const [symGeneratedIV, setSymGeneratedIV] = useState('');
  const [symPlaintext, setSymPlaintext] = useState('');
  const [symCiphertext, setSymCiphertext] = useState('');
  const [symKey, setSymKey] = useState('');
  const [symIV, setSymIV] = useState('');
  
  // Asymmetric state
  const [asymAlgorithm, setAsymAlgorithm] = useState('rsa');
  const [asymKeySize, setAsymKeySize] = useState('2048');
  const [asymPublicKey, setAsymPublicKey] = useState('');
  const [asymPrivateKey, setAsymPrivateKey] = useState('');
  const [asymPlaintext, setAsymPlaintext] = useState('');
  const [asymCiphertext, setAsymCiphertext] = useState('');
  const [asymDecryptKey, setAsymDecryptKey] = useState('');

  // Symmetric Functions
  const generateSymmetricKey = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/symmetric/generate-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          algorithm: symAlgorithm,
          keySize: parseInt(symKeySize),
          password: symPassword || undefined
        })
      });
      const data = await response.json();
      if (data.success) {
        setSymGeneratedKey(data.key);
        setSymGeneratedIV(data.iv);
        setSymKey(data.key);
        setSymIV(data.iv);
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      alert('Error connecting to backend: ' + error.message);
    }
  };

  const encryptSymmetric = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/symmetric/encrypt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          algorithm: symAlgorithm,
          plaintext: symPlaintext,
          key: symKey,
          iv: symIV
        })
      });
      const data = await response.json();
      if (data.success) {
        setSymCiphertext(data.ciphertext);
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      alert('Error connecting to backend: ' + error.message);
    }
  };

  const decryptSymmetric = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/symmetric/decrypt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          algorithm: symAlgorithm,
          ciphertext: symCiphertext,
          key: symKey,
          iv: symIV
        })
      });
      const data = await response.json();
      if (data.success) {
        setSymPlaintext(data.plaintext);
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      alert('Error connecting to backend: ' + error.message);
    }
  };

  // Asymmetric Functions
  const generateAsymmetricKeys = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/asymmetric/generate-keys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          algorithm: asymAlgorithm,
          keySize: parseInt(asymKeySize)
        })
      });
      const data = await response.json();
      if (data.success) {
        setAsymPublicKey(data.publicKey);
        setAsymPrivateKey(data.privateKey);
        setAsymDecryptKey(data.privateKey);
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      alert('Error connecting to backend: ' + error.message);
    }
  };

  const encryptAsymmetric = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/asymmetric/encrypt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          algorithm: asymAlgorithm,
          plaintext: asymPlaintext,
          publicKey: asymPublicKey
        })
      });
      const data = await response.json();
      if (data.success) {
        setAsymCiphertext(data.ciphertext);
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      alert('Error connecting to backend: ' + error.message);
    }
  };

  const decryptAsymmetric = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/asymmetric/decrypt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          algorithm: asymAlgorithm,
          ciphertext: asymCiphertext,
          privateKey: asymDecryptKey
        })
      });
      const data = await response.json();
      if (data.success) {
        setAsymPlaintext(data.plaintext);
      } else {
        alert('Error: ' + data.error);
      }
    } catch (error) {
      alert('Error connecting to backend: ' + error.message);
    }
  };

  return (
    <div className="cipher-container">
      <h1 className="cipher-title">Symmetric & Asymmetric Encryption</h1>
      
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'symmetric' ? 'active' : ''}`}
          onClick={() => setActiveTab('symmetric')}
        >
          Symmetric Encryption
        </button>
        <button 
          className={`tab ${activeTab === 'asymmetric' ? 'active' : ''}`}
          onClick={() => setActiveTab('asymmetric')}
        >
          Asymmetric Encryption
        </button>
      </div>

      {activeTab === 'symmetric' && (
        <div className="tab-content">
          <h2 className="section-title">Symmetric Key Generation (OpenSSL)</h2>
          
          <div className="form-group">
            <label className="section-label">Algorithm:</label>
            <select 
              className="select-input"
              value={symAlgorithm}
              onChange={(e) => setSymAlgorithm(e.target.value)}
            >
              <option value="aes-128-cbc">AES-128-CBC</option>
              <option value="aes-192-cbc">AES-192-CBC</option>
              <option value="aes-256-cbc">AES-256-CBC</option>
              <option value="aes-128-gcm">AES-128-GCM</option>
              <option value="aes-256-gcm">AES-256-GCM</option>
              <option value="des-ede3-cbc">3DES-CBC</option>
            </select>
          </div>

          <div className="form-group">
            <label className="section-label">Key Size (bits):</label>
            <select 
              className="select-input"
              value={symKeySize}
              onChange={(e) => setSymKeySize(e.target.value)}
            >
              <option value="128">128</option>
              <option value="192">192</option>
              <option value="256">256</option>
            </select>
          </div>

          <div className="form-group">
            <label className="section-label">Password (optional - for key derivation):</label>
            <input
              type="password"
              className="key-input"
              value={symPassword}
              onChange={(e) => setSymPassword(e.target.value)}
              placeholder="Leave empty for random key generation"
            />
          </div>

          <button className="btn" onClick={generateSymmetricKey}>
            Generate Symmetric Key
          </button>

          {symGeneratedKey && (
            <div className="key-display">
              <h3>Generated Key:</h3>
              <textarea className="key-output" value={symGeneratedKey} readOnly />
              <h3>Generated IV (Initialization Vector):</h3>
              <textarea className="key-output" value={symGeneratedIV} readOnly />
            </div>
          )}

          <hr className="divider" />

          <h2 className="section-title">Encrypt/Decrypt Data</h2>

          <div className="form-group">
            <label className="section-label">Plaintext:</label>
            <textarea
              className="text-input"
              value={symPlaintext}
              onChange={(e) => setSymPlaintext(e.target.value)}
              placeholder="Enter text to encrypt..."
            />
          </div>

          <div className="form-group">
            <label className="section-label">Key (hex):</label>
            <input
              type="text"
              className="key-input"
              value={symKey}
              onChange={(e) => setSymKey(e.target.value)}
              placeholder="Enter key in hex format"
            />
          </div>

          <div className="form-group">
            <label className="section-label">IV (hex):</label>
            <input
              type="text"
              className="key-input"
              value={symIV}
              onChange={(e) => setSymIV(e.target.value)}
              placeholder="Enter IV in hex format"
            />
          </div>

          <div className="button-group">
            <button className="btn" onClick={encryptSymmetric}>Encrypt</button>
            <button className="btn" onClick={decryptSymmetric}>Decrypt</button>
          </div>

          <div className="form-group">
            <label className="section-label">Ciphertext (Base64):</label>
            <textarea
              className="text-output"
              value={symCiphertext}
              onChange={(e) => setSymCiphertext(e.target.value)}
              placeholder="Encrypted text will appear here..."
            />
          </div>
        </div>
      )}

      {activeTab === 'asymmetric' && (
        <div className="tab-content">
          <h2 className="section-title">Asymmetric Key Generation (OpenSSL)</h2>
          
          <div className="form-group">
            <label className="section-label">Algorithm:</label>
            <select 
              className="select-input"
              value={asymAlgorithm}
              onChange={(e) => setAsymAlgorithm(e.target.value)}
            >
              <option value="rsa">RSA</option>
              <option value="ec">Elliptic Curve (EC)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="section-label">Key Size:</label>
            <select 
              className="select-input"
              value={asymKeySize}
              onChange={(e) => setAsymKeySize(e.target.value)}
            >
              {asymAlgorithm === 'rsa' ? (
                <>
                  <option value="1024">1024 bits</option>
                  <option value="2048">2048 bits</option>
                  <option value="3072">3072 bits</option>
                  <option value="4096">4096 bits</option>
                </>
              ) : (
                <>
                  <option value="256">secp256k1 (256 bits)</option>
                  <option value="384">secp384r1 (384 bits)</option>
                  <option value="521">secp521r1 (521 bits)</option>
                </>
              )}
            </select>
          </div>

          <button className="btn" onClick={generateAsymmetricKeys}>
            Generate Key Pair
          </button>

          {asymPublicKey && (
            <div className="key-display">
              <h3>Public Key:</h3>
              <textarea className="key-output large" value={asymPublicKey} readOnly />
              <h3>Private Key:</h3>
              <textarea className="key-output large" value={asymPrivateKey} readOnly />
            </div>
          )}

          <hr className="divider" />

          <h2 className="section-title">Encrypt/Decrypt Data</h2>

          <div className="form-group">
            <label className="section-label">Plaintext:</label>
            <textarea
              className="text-input"
              value={asymPlaintext}
              onChange={(e) => setAsymPlaintext(e.target.value)}
              placeholder="Enter text to encrypt (max 190 chars for RSA-2048)..."
            />
          </div>

          <div className="form-group">
            <label className="section-label">Public Key (for encryption):</label>
            <textarea
              className="key-input-large"
              value={asymPublicKey}
              onChange={(e) => setAsymPublicKey(e.target.value)}
              placeholder="Paste public key here..."
            />
          </div>

          <button className="btn" onClick={encryptAsymmetric}>Encrypt with Public Key</button>

          <div className="form-group">
            <label className="section-label">Ciphertext (Base64):</label>
            <textarea
              className="text-output"
              value={asymCiphertext}
              onChange={(e) => setAsymCiphertext(e.target.value)}
              placeholder="Encrypted text will appear here..."
            />
          </div>

          <div className="form-group">
            <label className="section-label">Private Key (for decryption):</label>
            <textarea
              className="key-input-large"
              value={asymDecryptKey}
              onChange={(e) => setAsymDecryptKey(e.target.value)}
              placeholder="Paste private key here..."
            />
          </div>

          <button className="btn" onClick={decryptAsymmetric}>Decrypt with Private Key</button>
        </div>
      )}
    </div>
  );
}

export default SymmetricAsymmetric;
