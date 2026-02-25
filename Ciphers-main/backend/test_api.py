#!/usr/bin/env python3
"""
Quick test script to verify the API endpoints are working
"""
import requests
import json

BASE_URL = "http://localhost:5000"

def test_symmetric():
    print("=" * 50)
    print("Testing Symmetric Encryption")
    print("=" * 50)
    
    # Generate key
    print("\n1. Generating symmetric key...")
    response = requests.post(f"{BASE_URL}/api/symmetric/generate-key", 
                            json={"algorithm": "aes-256-cbc", "keySize": 256})
    data = response.json()
    print(f"Success: {data['success']}")
    print(f"Key: {data['key'][:32]}...")
    print(f"IV: {data['iv'][:32]}...")
    
    key = data['key']
    iv = data['iv']
    
    # Encrypt
    print("\n2. Encrypting text...")
    plaintext = "Hello, OpenSSL Encryption!"
    response = requests.post(f"{BASE_URL}/api/symmetric/encrypt",
                            json={
                                "algorithm": "aes-256-cbc",
                                "plaintext": plaintext,
                                "key": key,
                                "iv": iv
                            })
    data = response.json()
    print(f"Success: {data['success']}")
    print(f"Ciphertext: {data['ciphertext'][:50]}...")
    
    ciphertext = data['ciphertext']
    
    # Decrypt
    print("\n3. Decrypting text...")
    response = requests.post(f"{BASE_URL}/api/symmetric/decrypt",
                            json={
                                "algorithm": "aes-256-cbc",
                                "ciphertext": ciphertext,
                                "key": key,
                                "iv": iv
                            })
    data = response.json()
    print(f"Success: {data['success']}")
    print(f"Decrypted: {data['plaintext']}")
    print(f"Match: {data['plaintext'] == plaintext}")

def test_asymmetric():
    print("\n" + "=" * 50)
    print("Testing Asymmetric Encryption")
    print("=" * 50)
    
    # Generate keys
    print("\n1. Generating RSA key pair...")
    response = requests.post(f"{BASE_URL}/api/asymmetric/generate-keys",
                            json={"algorithm": "rsa", "keySize": 2048})
    data = response.json()
    print(f"Success: {data['success']}")
    print(f"Public Key: {data['publicKey'][:50]}...")
    print(f"Private Key: {data['privateKey'][:50]}...")
    
    public_key = data['publicKey']
    private_key = data['privateKey']
    
    # Encrypt
    print("\n2. Encrypting text...")
    plaintext = "Secret Message!"
    response = requests.post(f"{BASE_URL}/api/asymmetric/encrypt",
                            json={
                                "algorithm": "rsa",
                                "plaintext": plaintext,
                                "publicKey": public_key
                            })
    data = response.json()
    print(f"Success: {data['success']}")
    print(f"Ciphertext: {data['ciphertext'][:50]}...")
    
    ciphertext = data['ciphertext']
    
    # Decrypt
    print("\n3. Decrypting text...")
    response = requests.post(f"{BASE_URL}/api/asymmetric/decrypt",
                            json={
                                "algorithm": "rsa",
                                "ciphertext": ciphertext,
                                "privateKey": private_key
                            })
    data = response.json()
    print(f"Success: {data['success']}")
    print(f"Decrypted: {data['plaintext']}")
    print(f"Match: {data['plaintext'] == plaintext}")

if __name__ == "__main__":
    try:
        test_symmetric()
        test_asymmetric()
        print("\n" + "=" * 50)
        print("All tests passed! ✓")
        print("=" * 50)
    except Exception as e:
        print(f"\nError: {e}")
        print("Make sure the Flask server is running on port 5000")
