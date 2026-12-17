"""
Local development server for Pushkar's Portfolio.
Run this file in VS Code (Play button or `python run.py`) to start the site
and automatically open it in your default web browser.
"""

import http.server
import os
import socketserver
import webbrowser

PORT = 8000
HOST = "127.0.0.1"
URL = f"http://{HOST}:{PORT}"

# Ensure files are served from the Portfolio folder regardless of where VS Code runs from
os.chdir(os.path.dirname(os.path.abspath(__file__)))


class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True


Handler = http.server.SimpleHTTPRequestHandler

if __name__ == "__main__":
    with ReusableTCPServer((HOST, PORT), Handler) as httpd:
        print(f"Portfolio running at: {URL}")
        print("Press Ctrl+C to stop the server.")
        webbrowser.open(URL)
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")
