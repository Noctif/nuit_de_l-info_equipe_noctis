import http.server
import socketserver
import json
import os

PORT = 8000
COMPTES_FILE = os.path.join("data", "comptes.json")

class MuseeHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/api/comptes":
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            with open(COMPTES_FILE, "r", encoding="utf-8") as f:
                self.wfile.write(f.read().encode("utf-8"))
        else:
            super().do_GET()

    def do_POST(self):
        if self.path == "/api/comptes":
            length = int(self.headers.get("Content-Length", 0))
            raw = self.rfile.read(length).decode("utf-8")
            try:
                data = json.loads(raw)
                with open(COMPTES_FILE, "w", encoding="utf-8") as f:
                    json.dump(data, f, indent=2, ensure_ascii=False)
                self.send_response(200)
                self.send_header("Content-Type", "application/json")
                self.end_headers()
                self.wfile.write(b'{"status":"saved","file":"data/comptes.json"}')
            except Exception as e:
                self.send_response(400)
                self.end_headers()
                self.wfile.write(str(e).encode("utf-8"))

if __name__ == "__main__":
    print(f"Musée 2006-2046 lancé sur http://localhost:{PORT}/accueil.html")
    print("Tous les comptes créés et modifiés sont enregistrés dans : data/comptes.json")
    with socketserver.TCPServer(("", PORT), MuseeHandler) as httpd:
        httpd.serve_forever()
