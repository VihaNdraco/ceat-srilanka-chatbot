#!/usr/bin/env python3
"""
Simple HTTP Server for CEAT Tyres Chatbot
Run this script to serve the chatbot locally
"""

import http.server
import socketserver
import os
import webbrowser
import socket
from pathlib import Path

# Configuration
PORT = 8000
HOST = 'localhost'

def get_local_ip():
    """Get the local IP address of the machine"""
    try:
        # Connect to a remote server to get local IP
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
            s.connect(("8.8.8.8", 80))
            local_ip = s.getsockname()[0]
        return local_ip
    except:
        return "Unable to determine IP"

class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Add CORS headers for local development
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

def main():
    # Change to the directory containing the HTML files
    chatbot_dir = Path(__file__).parent
    os.chdir(chatbot_dir)
    
    # Get local IP for sharing
    local_ip = get_local_ip()
    
    print(f"""
    🚗 CEAT Tyres Sri Lanka ChatBot Server
    =====================================
    
    ✅ Server starting on: http://{HOST}:{PORT}
    📱 Share URL: http://{local_ip}:{PORT}
    📍 Serving from: {chatbot_dir}
    
    🌐 Access Methods:
    • Local: http://localhost:{PORT}
    • Network: http://{local_ip}:{PORT}
    • Mobile: Connect to same WiFi, use network URL
    
    Features:
    • Interactive chatbot with CEAT knowledge base
    • Store locations and contact information
    • Product recommendations and pricing
    • Professional CEAT branding
    
    📝 Press Ctrl+C to stop the server
    """)
    
    # Create and start the server
    with socketserver.TCPServer((HOST, PORT), CustomHTTPRequestHandler) as httpd:
        try:
            print(f"✅ Server running at http://{HOST}:{PORT}")
            print(f"📱 Share this URL: http://{local_ip}:{PORT}")
            print(f"📱 Mobile access: Connect to same WiFi, use share URL")
            print("-" * 50)
            
            # Optionally open browser automatically
            # webbrowser.open(f'http://{HOST}:{PORT}')
            
            httpd.serve_forever()
            
        except KeyboardInterrupt:
            print("\n\n🛑 Server stopped by user")
            print("Thank you for using CEAT Tyres ChatBot!")

if __name__ == "__main__":
    main()