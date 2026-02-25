from flask import Flask, request, jsonify
from flask_cors import CORS
import subprocess
import os
import tempfile
import base64
import secrets

app = Flask(__name__)
CORS(app)

# Symmetric Encryption Routes
@app.route('/api/symmetric/generate-key', methods=['POST'])
def generate_symmetric_key():
    try:
        data = request.json
        algorithm = data.get('algorithm', 'aes-256-cbc')
        key_size = data.get('keySize', 256)
        password = data.get('password')
        
        # Generate random key
        key_bytes = key_size // 8
        key = secrets.token_hex(key_bytes)
        
        # Generate IV (16 bytes for AES)
        iv = secrets.token_hex(16)
        
        return jsonify({
            'success': True,
            'key': key,
            'iv': iv,
            'algorithm': algorithm
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

@app.route('/api/symmetric/encrypt', methods=['POST'])
def encrypt_symmetric():
    try:
        data = request.json
        algorithm = data.get('algorithm', 'aes-256-cbc')
        plaintext = data.get('plaintext', '')
        key = data.get('key', '')
        iv = data.get('iv', '')
        
        # Create temporary files
        with tempfile.NamedTemporaryFile(mode='w', delete=False, suffix='.txt') as f:
            f.write(plaintext)
            input_file = f.name
        
        output_file = tempfile.mktemp(suffix='.enc')
        
        try:
            # OpenSSL encryption command
            cmd = [
                'openssl', 'enc',
                f'-{algorithm}',
                '-in', input_file,
                '-out', output_file,
                '-K', key,
                '-iv', iv
            ]
            
            result = subprocess.run(cmd, capture_output=True, text=True)
            
            if result.returncode != 0:
                raise Exception(result.stderr)
            
            # Read encrypted data and encode to base64
            with open(output_file, 'rb') as f:
                encrypted_data = f.read()
                ciphertext = base64.b64encode(encrypted_data).decode('utf-8')
            
            return jsonify({
                'success': True,
                'ciphertext': ciphertext
            })
        finally:
            # Cleanup
            if os.path.exists(input_file):
                os.remove(input_file)
            if os.path.exists(output_file):
                os.remove(output_file)
                
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

@app.route('/api/symmetric/decrypt', methods=['POST'])
def decrypt_symmetric():
    try:
        data = request.json
        algorithm = data.get('algorithm', 'aes-256-cbc')
        ciphertext = data.get('ciphertext', '')
        key = data.get('key', '')
        iv = data.get('iv', '')
        
        # Decode base64 ciphertext
        encrypted_data = base64.b64decode(ciphertext)
        
        # Create temporary files
        with tempfile.NamedTemporaryFile(mode='wb', delete=False, suffix='.enc') as f:
            f.write(encrypted_data)
            input_file = f.name
        
        output_file = tempfile.mktemp(suffix='.txt')
        
        try:
            # OpenSSL decryption command
            cmd = [
                'openssl', 'enc',
                f'-{algorithm}',
                '-d',
                '-in', input_file,
                '-out', output_file,
                '-K', key,
                '-iv', iv
            ]
            
            result = subprocess.run(cmd, capture_output=True, text=True)
            
            if result.returncode != 0:
                raise Exception(result.stderr)
            
            # Read decrypted data
            with open(output_file, 'r') as f:
                plaintext = f.read()
            
            return jsonify({
                'success': True,
                'plaintext': plaintext
            })
        finally:
            # Cleanup
            if os.path.exists(input_file):
                os.remove(input_file)
            if os.path.exists(output_file):
                os.remove(output_file)
                
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

# Asymmetric Encryption Routes
@app.route('/api/asymmetric/generate-keys', methods=['POST'])
def generate_asymmetric_keys():
    try:
        data = request.json
        algorithm = data.get('algorithm', 'rsa')
        key_size = data.get('keySize', 2048)
        
        private_key_file = tempfile.mktemp(suffix='.pem')
        public_key_file = tempfile.mktemp(suffix='.pem')
        
        try:
            if algorithm == 'rsa':
                # Generate RSA private key
                cmd = ['openssl', 'genrsa', '-out', private_key_file, str(key_size)]
                subprocess.run(cmd, capture_output=True, check=True)
                
                # Extract public key
                cmd = ['openssl', 'rsa', '-in', private_key_file, '-pubout', '-out', public_key_file]
                subprocess.run(cmd, capture_output=True, check=True)
                
            elif algorithm == 'ec':
                # Map key sizes to curve names
                curve_map = {
                    256: 'secp256k1',
                    384: 'secp384r1',
                    521: 'secp521r1'
                }
                curve = curve_map.get(int(key_size), 'secp256k1')
                
                # Generate EC private key
                cmd = ['openssl', 'ecparam', '-name', curve, '-genkey', '-out', private_key_file]
                subprocess.run(cmd, capture_output=True, check=True)
                
                # Extract public key
                cmd = ['openssl', 'ec', '-in', private_key_file, '-pubout', '-out', public_key_file]
                subprocess.run(cmd, capture_output=True, check=True)
            
            # Read keys
            with open(private_key_file, 'r') as f:
                private_key = f.read()
            
            with open(public_key_file, 'r') as f:
                public_key = f.read()
            
            return jsonify({
                'success': True,
                'privateKey': private_key,
                'publicKey': public_key,
                'algorithm': algorithm,
                'keySize': key_size
            })
        finally:
            # Cleanup
            if os.path.exists(private_key_file):
                os.remove(private_key_file)
            if os.path.exists(public_key_file):
                os.remove(public_key_file)
                
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

@app.route('/api/asymmetric/encrypt', methods=['POST'])
def encrypt_asymmetric():
    try:
        data = request.json
        algorithm = data.get('algorithm', 'rsa')
        plaintext = data.get('plaintext', '')
        public_key = data.get('publicKey', '')
        
        # Create temporary files
        with tempfile.NamedTemporaryFile(mode='w', delete=False, suffix='.txt') as f:
            f.write(plaintext)
            input_file = f.name
        
        with tempfile.NamedTemporaryFile(mode='w', delete=False, suffix='.pem') as f:
            f.write(public_key)
            key_file = f.name
        
        output_file = tempfile.mktemp(suffix='.enc')
        
        try:
            if algorithm == 'rsa':
                # RSA encryption
                cmd = [
                    'openssl', 'rsautl',
                    '-encrypt',
                    '-pubin',
                    '-inkey', key_file,
                    '-in', input_file,
                    '-out', output_file
                ]
            else:
                # For EC, we'll use a different approach (ECIES-like)
                return jsonify({'success': False, 'error': 'EC encryption not directly supported via OpenSSL CLI. Use RSA for encryption.'})
            
            result = subprocess.run(cmd, capture_output=True, text=True)
            
            if result.returncode != 0:
                raise Exception(result.stderr)
            
            # Read encrypted data and encode to base64
            with open(output_file, 'rb') as f:
                encrypted_data = f.read()
                ciphertext = base64.b64encode(encrypted_data).decode('utf-8')
            
            return jsonify({
                'success': True,
                'ciphertext': ciphertext
            })
        finally:
            # Cleanup
            if os.path.exists(input_file):
                os.remove(input_file)
            if os.path.exists(key_file):
                os.remove(key_file)
            if os.path.exists(output_file):
                os.remove(output_file)
                
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

@app.route('/api/asymmetric/decrypt', methods=['POST'])
def decrypt_asymmetric():
    try:
        data = request.json
        algorithm = data.get('algorithm', 'rsa')
        ciphertext = data.get('ciphertext', '')
        private_key = data.get('privateKey', '')
        
        # Decode base64 ciphertext
        encrypted_data = base64.b64decode(ciphertext)
        
        # Create temporary files
        with tempfile.NamedTemporaryFile(mode='wb', delete=False, suffix='.enc') as f:
            f.write(encrypted_data)
            input_file = f.name
        
        with tempfile.NamedTemporaryFile(mode='w', delete=False, suffix='.pem') as f:
            f.write(private_key)
            key_file = f.name
        
        output_file = tempfile.mktemp(suffix='.txt')
        
        try:
            if algorithm == 'rsa':
                # RSA decryption
                cmd = [
                    'openssl', 'rsautl',
                    '-decrypt',
                    '-inkey', key_file,
                    '-in', input_file,
                    '-out', output_file
                ]
            else:
                return jsonify({'success': False, 'error': 'EC decryption not directly supported via OpenSSL CLI. Use RSA for encryption.'})
            
            result = subprocess.run(cmd, capture_output=True, text=True)
            
            if result.returncode != 0:
                raise Exception(result.stderr)
            
            # Read decrypted data
            with open(output_file, 'r') as f:
                plaintext = f.read()
            
            return jsonify({
                'success': True,
                'plaintext': plaintext
            })
        finally:
            # Cleanup
            if os.path.exists(input_file):
                os.remove(input_file)
            if os.path.exists(key_file):
                os.remove(key_file)
            if os.path.exists(output_file):
                os.remove(output_file)
                
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
