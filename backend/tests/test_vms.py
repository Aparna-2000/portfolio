import os
import tempfile

os.environ["DATABASE_URL"] = f"sqlite:///{tempfile.mkdtemp()}/test.db"

from fastapi.testclient import TestClient  # noqa: E402

from app.main import app  # noqa: E402


def test_vm_lifecycle():
    with TestClient(app) as client:
        created = client.post("/api/vms", json={"name": "api-server", "size": "small"})
        assert created.status_code == 201
        vm_id = created.json()["id"]
        assert client.post("/api/vms", json={"name": "api-server", "size": "small"}).status_code == 409
        assert client.post("/api/vms", json={"name": "X", "size": "small"}).status_code == 422
        assert client.patch(f"/api/vms/{vm_id}", json={"status": "running"}).json()["status"] == "running"
        assert client.delete(f"/api/vms/{vm_id}").status_code == 204
        assert client.get("/api/vms").json() == []
