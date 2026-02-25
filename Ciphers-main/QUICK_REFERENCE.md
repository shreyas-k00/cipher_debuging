# Quick Reference Card

## Starting the Application

```bash
cd cipher-app
./start-app.sh
```

Or manually:
```bash
# Terminal 1
cd cipher-app/backend && python server.py

# Terminal 2
cd cipher-app && npm start
```

Access at: **http://localhost:3000**

## Symmetric Encryption Cheat Sheet

### Generate Key
1. Select algorithm (AES-256-CBC recommended)
2. Click "Generate Symmetric Key"
3. Copy key and IV (both in hex)

### Encrypt
1. Enter plaintext
2. Paste key and IV
3. Click "Encrypt"
4. Copy ciphertext (Base64)

### Decrypt
1. Paste ciphertext
2. Paste same key and IV
3. Click "Decrypt"
4. View plaintext

### Algorithm Selection
| Algorithm | Key Size | Speed | Security | Use Case |
|-----------|----------|-------|----------|----------|
| AES-128-CBC | 128 bits | Fast | Good | General use |
| AES-256-CBC | 256 bits | Fast | Best | High security |
| AES-256-GCM | 256 bits | Fast | Best + Auth | Modern apps |
| 3DES-CBC | 168 bits | Slow | Legacy | Compatibility |

## Asymmetric Encryption Cheat Sheet

### Generate Keys
1. Select RSA (recommended) or EC
2. Choose key size (2048 for RSA recommended)
3. Click "Generate Key Pair"
4. Save both keys (PEM format)

### Encrypt
1. Enter plaintext (max ~190 chars for RSA-2048)
2. Use public key
3. Click "Encrypt with Public Key"
4. Copy ciphertext (Base64)

### Decrypt
1. Paste ciphertext
2. Use private key
3. Click "Decrypt with Private Key"
4. View plaintext

### Key Size Selection
| Algorithm | Key Size | Security Level | Speed | Use Case |
|-----------|----------|----------------|-------|----------|
| RSA-2048 | 2048 bits | Standard | Medium | General use |
| RSA-3072 | 3072 bits | High | Slow | High security |
| RSA-4096 | 4096 bits | Maximum | Very Slow | Max security |
| EC-256 | 256 bits | ≈ RSA-3072 | Fast | Modern apps |
| EC-384 | 384 bits | ≈ RSA-7680 | Fast | High security |

## Common Operations

### Symmetric Encryption (AES-256)
```
1. Generate → Get key + IV
2. Encrypt "Hello" → Get ciphertext
3. Decrypt ciphertext → Get "Hello"
```

### Asymmetric Encryption (RSA-2048)
```
1. Generate → Get public + private keys
2. Encrypt "Secret" with public → Get ciphertext
3. Decrypt with private → Get "Secret"
```

### Hybrid Encryption (Best Practice)
```
1. Generate RSA keys
2. Generate AES key
3. Encrypt data with AES (fast)
4. Encrypt AES key with RSA (secure)
5. Send: encrypted AES key + encrypted data
```

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend not connecting | Check Flask is running on port 5000 |
| Encryption fails | Verify key format (hex/PEM) |
| Decryption fails | Use exact same key/IV as encryption |
| Key generation fails | Ensure OpenSSL is installed |
| CORS error | Check backend CORS is enabled |

## Format Reference

### Key Formats
- **Symmetric Key**: Hex string (e.g., `a1b2c3d4...`)
- **IV**: Hex string, 32 chars (16 bytes)
- **Public Key**: PEM format, starts with `-----BEGIN PUBLIC KEY-----`
- **Private Key**: PEM format, starts with `-----BEGIN PRIVATE KEY-----` or `-----BEGIN RSA PRIVATE KEY-----`
- **Ciphertext**: Base64 string

### Example Formats

**Symmetric Key (256-bit hex):**
```
0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
```

**IV (128-bit hex):**
```
0123456789abcdef0123456789abcdef
```

**Public Key (RSA PEM):**
```
-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...
-----END PUBLIC KEY-----
```

**Ciphertext (Base64):**
```
U2FsdGVkX1+vupppZksvRf5pq5g5XjFRlipRkwB0K1Y=
```

## API Quick Reference

### Symmetric
```bash
# Generate Key
curl -X POST http://localhost:5000/api/symmetric/generate-key \
  -H "Content-Type: application/json" \
  -d '{"algorithm":"aes-256-cbc","keySize":256}'

# Encrypt
curl -X POST http://localhost:5000/api/symmetric/encrypt \
  -H "Content-Type: application/json" \
  -d '{"algorithm":"aes-256-cbc","plaintext":"Hello","key":"...","iv":"..."}'

# Decrypt
curl -X POST http://localhost:5000/api/symmetric/decrypt \
  -H "Content-Type: application/json" \
  -d '{"algorithm":"aes-256-cbc","ciphertext":"...","key":"...","iv":"..."}'
```

### Asymmetric
```bash
# Generate Keys
curl -X POST http://localhost:5000/api/asymmetric/generate-keys \
  -H "Content-Type: application/json" \
  -d '{"algorithm":"rsa","keySize":2048}'

# Encrypt
curl -X POST http://localhost:5000/api/asymmetric/encrypt \
  -H "Content-Type: application/json" \
  -d '{"algorithm":"rsa","plaintext":"Secret","publicKey":"..."}'

# Decrypt
curl -X POST http://localhost:5000/api/asymmetric/decrypt \
  -H "Content-Type: application/json" \
  -d '{"algorithm":"rsa","ciphertext":"...","privateKey":"..."}'
```

## Security Best Practices

✓ Use AES-256 for symmetric encryption
✓ Use RSA-2048 or higher for asymmetric
✓ Never reuse IV with same key
✓ Store private keys securely
✓ Use hybrid encryption for large data
✓ Generate keys with cryptographic RNG
✓ Use authenticated encryption (GCM) when possible

✗ Don't use weak algorithms (DES, RC4)
✗ Don't use small key sizes (<2048 for RSA)
✗ Don't store keys in plaintext
✗ Don't share private keys
✗ Don't use this for production without hardening

## Keyboard Shortcuts

- **Ctrl+A**: Select all text in input
- **Ctrl+C**: Copy selected text
- **Ctrl+V**: Paste text
- **Tab**: Navigate between fields
- **Enter**: Submit form (in some fields)

## Tips & Tricks

1. **Copy Keys**: Click in key field, Ctrl+A, Ctrl+C
2. **Test Quickly**: Use default values, just click buttons
3. **Save Keys**: Copy to text file for later use
4. **Large Text**: Symmetric only, asymmetric has size limits
5. **Reuse Keys**: Same key+IV can encrypt multiple messages
6. **Key Strength**: Longer keys = more secure but slower

## Common Use Cases

### Encrypt a Message
1. Go to Symmetric tab
2. Generate key
3. Type message
4. Encrypt
5. Share ciphertext + key securely

### Secure Key Exchange
1. Go to Asymmetric tab
2. Generate RSA keys
3. Share public key openly
4. Receive encrypted message
5. Decrypt with private key

### File Encryption (Manual)
1. Copy file content
2. Paste in plaintext
3. Encrypt with AES-256
4. Save ciphertext
5. Decrypt when needed

## Support

- Check USAGE_GUIDE.md for detailed instructions
- Check IMPLEMENTATION_SUMMARY.md for technical details
- Test API with: `python backend/test_api.py`
- Check browser console for errors
- Check Flask logs for backend errors
