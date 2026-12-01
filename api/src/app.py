from flask import Flask, jsonify

app = Flask(__name__)

documentos = [
    {"nombre": "Manual de procedimientos", "categoria": "Administración"},
    {"nombre": "Reglamento interno", "categoria": "Normativa"},
    {"nombre": "Formulario de solicitud", "categoria": "Formularios"}
]

@app.route("/health")
def health():
    return jsonify({"status": "ok"}), 200

@app.route("/api/documentos")
def obtener_documentos():
    return jsonify(documentos), 200

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)