import os
import tempfile

os.environ["DATABASE_URL"] = f"sqlite:///{tempfile.mkdtemp()}/test.db"

from fastapi.testclient import TestClient  # noqa: E402

from app.main import app  # noqa: E402


def test_vm_lifecycle():
    with TestClient(app) as client:
        created = client.post("/api/vms", json={"name": "api-server", "cpu": "epyc", "size": "small"})
        assert created.status_code == 201
        vm_id = created.json()["id"]
        assert created.json()["cpu"] == "epyc"
        unknown_cpu = {"name": "db-server", "cpu": "pentium", "size": "small"}
        assert client.post("/api/vms", json=unknown_cpu).status_code == 422
        assert client.post("/api/vms", json={"name": "api-server", "cpu": "epyc", "size": "small"}).status_code == 409
        assert client.post("/api/vms", json={"name": "X", "cpu": "epyc", "size": "small"}).status_code == 422
        assert client.patch(f"/api/vms/{vm_id}", json={"status": "running"}).json()["status"] == "running"
        assert client.delete(f"/api/vms/{vm_id}").status_code == 204
        assert client.get("/api/vms").json() == []


def test_missing_machine_returns_404():
    with TestClient(app) as client:
        assert client.patch("/api/vms/999", json={"status": "running"}).status_code == 404
        assert client.delete("/api/vms/999").status_code == 404


def test_rejects_unknown_status_and_size():
    with TestClient(app) as client:
        assert client.patch("/api/vms/1", json={"status": "paused"}).status_code == 422
        body = {"name": "api-server", "cpu": "xeon", "size": "huge"}
        assert client.post("/api/vms", json=body).status_code == 422
