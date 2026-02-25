# Cipher App - Complete Usage Guide

## Quick Start

1. **Start both servers:**
   ```bash
   cd cipher-app
   ./start-app.sh
   ```

2. **Open your browser:**
   - Navigate to `http://localhost:3000`

## Features Overview

### 1. Caesar Cipher
Classic substitution cipher that shifts letters by a fixed number.

**How to use:**
- Enter your text
- Set the shift value (1-25)
- Click Encrypt or Decrypt

**Example:**
- Text: "HELLO"
- Shift: 3
- Encrypted: "KHOOR"

### 2. Vernam Cipher (One-Time Pad)
XOR-based cipher using a key of the same length as the message.

**How to use:**
- Enter your text
- Enter a key (must be same length as text)
- Click Encrypt/Decrypt (same operation)

**Example:**
- Text: "SECRET"
- Key: "RANDOM"
- Result: Binary XOR of each character

### 3. RailFence Cipher
Transposition cipher that writes text in a zigzag pattern.

**How to use:**
- Enter your text
- Set number of rails (2-10)
- Click Encrypt or Decrypt

**Example:**
- Text: "HELLO WORLD"
- Rails: 3
- Pattern creates zigzag across 3 rows

### 4. PlayFair Cipher
Digraph substitution using a 5×5 matrix.

**How to use:**
- Enter your text
- Enter a keyword
- Click Encrypt or Decrypt

**Notes:**
- J is replaced with I
- Text is processed in pairs
- Padding added if needed

### 5. Diffie-Hellman Key Exchange
Demonstrates secure key exchange over insecure channel.

**How to use:**
- Set prime number (p)
- Set generator (g)
- Set Alice's private key
- Set Bob's private key
- Click Calculate

**Result:**
- Shows public keys
- Shows shared secret
- Verifies both parties get same secret

### 6. Vigenere Cipher
Polyalphabetic substitution using a keyword.

**How to use:**
- Enter your text
- Enter a keyword
- Click Encrypt or Decrypt

**Example:**
- Text: "HELLO"
- Key: "KEY"
- Each letter shifted by corresponding key letter

### 7. Symmetric & Asymmetric Encryption (OpenSSL)

#### Symmetric Encryption Tab

**Generate Keys:**
1. Select algorithm (AES-128/192/256, 3DES)
2. Choose key size (128/192/256 bits)
3. Optionally enter password for key derivation
4. Click "Generate Symmetric Key"
5. Key and IV are displayed in hex format

**Encrypt Data:**
1. Enter plaintext
2. Use generated key and IV (or paste your own)
3. Click "Encrypt"
4. Ciphertext appears in Base64 format

**Decrypt Data:**
1. Paste ciphertext (Base64)
2. Enter the same key and IV used for encryption
3. Click "Decrypt"
4. Original plaintext is recovered

**Supported Algorithms:**
- AES-128-CBC: Fast, 128-bit key
- AES-192-CBC: Medium, 192-bit key
- AES-256-CBC: Most secure, 256-bit key
- AES-128-GCM: Authenticated encryption
- AES-256-GCM: Authenticated encryption, most secure
- 3DES-CBC: Legacy, triple DES

#### Asymmetric Encryption Tab

**Generate Key Pair:**
1. Select algorithm (RSA or EC)
2. Choose key size:
   - RSA: 1024, 2048, 3072, 4096 bits
   - EC: secp256k1, secp384r1, secp521r1
3. Click "Generate Key Pair"
4. Public and private keys displayed in PEM format

**Encrypt Data:**
1. Enter plaintext (max ~190 chars for RSA-2048)
2. Public key is auto-filled from generation
3. Click "Encrypt with Public Key"
4. Ciphertext appears in Base64 format

**Decrypt Data:**
1. Ciphertext is auto-filled from encryption
2. Private key is auto-filled from generation
3. Click "Decrypt with Private Key"
4. Original plaintext is recovered

**Key Size Recommendations:**
- RSA-2048: Standard for most applications
- RSA-3072: High security
- RSA-4096: Maximum security (slower)
- EC-256: Equivalent to RSA-3072, faster
- EC-384: Equivalent to RSA-7680
- EC-521: Maximum EC security

## Technical Details

### OpenSSL Integration

The app uses OpenSSL command-line tools for cryptographic operations:

**Symmetric Encryption:**
```bash
openssl enc -aes-256-cbc -in plaintext.txt -out encrypted.bin -K <key> -iv <iv>
```

**Asymmetric Key Generation:**
```bash
# RSA
openssl genrsa -out private.pem 2048
openssl rsa -in private.pem -pubout -out public.pem

# Elliptic Curve
openssl ecparam -name secp256k1 -genkey -out private.pem
openssl ec -in private.pem -pubout -out public.pem
```

**Asymmetric Encryption:**
```bash
openssl rsautl -encrypt -pubin -inkey public.pem -in plaintext.txt -out encrypted.bin
openssl rsautl -decrypt -inkey private.pem -in encrypted.bin -out decrypted.txt
```

### Security Considerations

1. **Key Storage**: Never store private keys in plaintext
2. **Key Length**: Use at least 2048-bit RSA or 256-bit EC
3. **Random Keys**: Always use cryptographically secure random generation
4. **IV Uniqueness**: Never reuse IV with the same key
5. **Padding**: Be aware of padding oracle attacks
6. **Educational Use**: This tool is for learning, not production

### API Endpoints

All endpoints return JSON with `success` boolean and data or `error` message.

**Symmetric:**
- POST `/api/symmetric/generate-key`
- POST `/api/symmetric/encrypt`
- POST `/api/symmetric/decrypt`

**Asymmetric:**
- POST `/api/asymmetric/generate-keys`
- POST `/api/asymmetric/encrypt`
- POST `/api/asymmetric/decrypt`

## Troubleshooting

### Backend not connecting
- Ensure Flask server is running on port 5000
- Check for CORS errors in browser console
- Verify OpenSSL is installed: `openssl version`

### Encryption fails
- Check key format (hex for symmetric, PEM for asymmetric)
- Verify key length matches algorithm
- Ensure IV is correct length (16 bytes hex = 32 characters)

### Decryption fails
- Use exact same key and IV as encryption
- Verify ciphertext is valid Base64
- Check algorithm matches encryption algorithm

### Key generation fails
- Ensure OpenSSL is installed and in PATH
- Check Python has write permissions for temp files
- Verify algorithm and key size are supported

## Examples

### Complete Symmetric Workflow
1. Generate AES-256 key → Get key + IV
2. Encrypt "Hello World" → Get Base64 ciphertext
3. Decrypt ciphertext → Recover "Hello World"

### Complete Asymmetric Workflow
1. Generate RSA-2048 keys → Get public + private PEM
2. Encrypt "Secret" with public key → Get Base64 ciphertext
3. Decrypt with private key → Recover "Secret"

### Hybrid Encryption (Best Practice)
1. Generate RSA keys for key exchange
2. Generate AES key for data encryption
3. Encrypt data with AES (fast)
4. Encrypt AES key with RSA (secure exchange)
5. Transmit encrypted AES key + encrypted data
6. Recipient decrypts AES key with RSA private key
7. Recipient decrypts data with AES key

## Performance Notes

- Symmetric encryption: Very fast, suitable for large data
- Asymmetric encryption: Slower, limited message size
- RSA-4096: ~10x slower than RSA-2048
- EC: Faster than RSA with equivalent security
- Use hybrid approach for best performance + security

## Additional Resources

- [OpenSSL Documentation](https://www.openssl.org/docs/)
- [AES Specification](https://csrc.nist.gov/publications/detail/fips/197/final)
- [RSA Cryptography](https://en.wikipedia.org/wiki/RSA_(cryptosystem))
- [Elliptic Curve Cryptography](https://en.wikipedia.org/wiki/Elliptic-curve_cryptography)
