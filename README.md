# cipher_debuging

# Cryptography Desktop App

A modern React-based web application for exploring various cryptographic ciphers and encryption techniques with OpenSSL integration.

## Features

- **Caesar Cipher**: Classic substitution cipher with adjustable shift
- **Vernam Cipher**: One-time pad XOR cipher
- **RailFence Cipher**: Transposition cipher with configurable rails
- **PlayFair Cipher**: Digraph substitution cipher with 5x5 matrix
- **Diffie Hellman**: Key exchange algorithm demonstration
- **Vigenere Cipher**: Polyalphabetic substitution cipher
- **Symmetric & Asymmetric Encryption**: Real OpenSSL-based encryption with key generation
  - Generate AES/3DES symmetric keys
  - Generate RSA/EC asymmetric key pairs
  - Encrypt/decrypt data with generated keys
  - Support for multiple algorithms and key sizes

## Prerequisites

- Node.js 14+ and npm
- Python 3.7+
- OpenSSL (pre-installed on most Linux/Mac systems)
- pip (Python package manager)

## Installation

```bash
cd cipher-app

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
pip install -r requirements.txt
cd ..
```

## Running the Application

### Option 1: Use the startup script (recommended)

```bash
./start-app.sh
```

### Option 2: Run servers separately

Terminal 1 (Backend):
```bash
cd cipher-app/backend
python server.py
```

Terminal 2 (Frontend):
```bash
cd cipher-app
npm start
```

The application will be available at:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`

## Building for Production

```bash
npm run build
```

## Technologies Used

- React 18
- Flask (Python backend)
- OpenSSL
- CSS3
- JavaScript ES6+

## Project Structure

```
cipher-app/
├── backend/
│   ├── server.py          # Flask API server
│   ├── requirements.txt   # Python dependencies
│   └── README.md         # Backend documentation
├── src/
│   ├── components/
│   │   ├── Sidebar.js
│   │   ├── Sidebar.css
│   │   ├── CaesarCipher.js
│   │   ├── VernamCipher.js
│   │   ├── RailFenceCipher.js
│   │   ├── PlayFairCipher.js
│   │   ├── DiffieHellman.js
│   │   ├── VigenereCipher.js
│   │   ├── SymmetricAsymmetric.js
│   │   └── SymmetricAsymmetric.css
│   ├── App.js
│   ├── App.css
│   └── index.js
├── public/
└── start-app.sh          # Startup script

```

## Usage

### Basic Ciphers
1. Select a cipher from the sidebar
2. Enter your text in the input field
3. Configure cipher parameters (key, shift, rails, etc.)
4. Click Encrypt or Decrypt button
5. View the result in the output field

### Symmetric Encryption (OpenSSL)
1. Navigate to "Symmetric & Asymmetric" from sidebar
2. Select "Symmetric Encryption" tab
3. Choose algorithm (AES-128/192/256, 3DES)
4. Click "Generate Symmetric Key" to create a random key and IV
5. Enter plaintext and use the generated key to encrypt
6. Use the same key and IV to decrypt

### Asymmetric Encryption (OpenSSL)
1. Navigate to "Symmetric & Asymmetric" from sidebar
2. Select "Asymmetric Encryption" tab
3. Choose algorithm (RSA or EC) and key size
4. Click "Generate Key Pair" to create public/private keys
5. Enter plaintext and encrypt with public key
6. Decrypt with private key

## Supported Algorithms

### Symmetric
- AES-128-CBC, AES-192-CBC, AES-256-CBC
- AES-128-GCM, AES-256-GCM
- 3DES-CBC

### Asymmetric
- RSA (1024, 2048, 3072, 4096 bits)
- Elliptic Curve (secp256k1, secp384r1, secp521r1)

## Security Notes

- This is an educational tool for learning cryptography
- Do not use for production security applications
- Keys are generated using cryptographically secure random functions
- All encryption operations use OpenSSL

## License

MIT
