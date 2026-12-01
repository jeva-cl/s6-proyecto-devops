from app import app

def test_health():
    cliente = app.test_client()
    respuesta = cliente.get("/health")

    assert respuesta.status_code == 200
    assert respuesta.json == {"status": "ok"}

def test_documentos():
    cliente = app.test_client()
    respuesta = cliente.get("/api/documentos")

    assert respuesta.status_code == 200
    assert len(respuesta.json) == 3
    assert "nombre" in respuesta.json[0]
    assert "categoria" in respuesta.json[0]