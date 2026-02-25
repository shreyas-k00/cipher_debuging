# Cipher App Backend

Flask backend server that provides OpenSSL-based cryptographic operations.

## Prerequisites

- Python 3.7+
- OpenSSL (usually pre-installed on Linux/Mac)
- pip

## Installation

```bash
cd cipher-app/backend
pip install -r requirements.txt
```

## Running the Server

```bash
python server.py
```

The server will start on `http://localhost:5000`

## API Endpoints

### Symmetric Encryption

#### Generate Key
- **POST** `/api/symmetric/generate-key`
- Body: `{ "algorithm": "aes-256-cbc", "keySize": 256, "password": "optional" }`
- Returns: `{ "success": true, "key": "hex", "iv": "hex" }`

#### Encrypt
- **POST** `/api/symmetric/encrypt`
- Body: `{ "algorithm": "aes-256-cbc", "plaintext": "text", "key": "hex", "iv": "hex" }`
- Returns: `{ "success": true, "ciphertext": "base64" }`

#### Decrypt
- **POST** `/api/symmetric/decrypt`
- Body: `{ "algorithm": "aes-256-cbc", "ciphertext": "base64", "key": "hex", "iv": "hex" }`
- Returns: `{ "success": true, "plaintext": "text" }`

### Asymmetric Encryption

#### Generate Keys
- **POST** `/api/asymmetric/generate-keys`
- Body: `{ "algorithm": "rsa", "keySize": 2048 }`
- Returns: `{ "success": true, "publicKey": "pem", "privateKey": "pem" }`

#### Encrypt
- **POST** `/api/asymmetric/encrypt`
- Body: `{ "algorithm": "rsa", "plaintext": "text", "publicKey": "pem" }`
- Returns: `{ "success": true, "ciphertext": "base64" }`

#### Decrypt
- **POST** `/api/asymmetric/decrypt`
- Body: `{ "algorithm": "rsa", "ciphertext": "base64", "privateKey": "pem" }`
- Returns: `{ "success": true, "plaintext": "text" }`

## Supported Algorithms

### Symmetric
- AES-128-CBC
- AES-192-CBC
- AES-256-CBC
- AES-128-GCM
- AES-256-GCM
- 3DES-CBC

### Asymmetric
- RSA (1024, 2048, 3072, 4096 bits)
- Elliptic Curve (secp256k1, secp384r1, secp521r1)
