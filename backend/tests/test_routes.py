import pytest


@pytest.mark.parametrize("path", ["/api/report", "/api/report.xlsx"])
def test_invalid_dates(client, path):
    response = client.get(path, params={"start": "2026-12-10", "end": "2026-12-01"})
    assert response.status_code == 422
    assert response.json()["detail"] == "Проверьте даты периода"


def test_invalid_receipt_leaves_report_untouched(client):
    before = client.get("/api/report").json()
    response = client.post(
        "/api/entries",
        json=dict(day="2026-12-11", qty=1, product=1, price=100, commission=1),
    )
    assert response.status_code == 409
    assert client.get("/api/report").json() == before


def test_database_constraints_enabled(client):
    with client.app.state.engine.connect() as conn:
        assert conn.exec_driver_sql("PRAGMA foreign_keys").scalar() == 1


def test_independent_datasets(client):
    task = client.get("/api/report").json()
    demo = client.get("/api/report?dataset=demo").json()
    assert len(task["rows"]) == 6 and len(demo["rows"]) == 506
    assert client.get("/api/report?dataset=wrong").status_code == 422
    item = dict(day="2026-12-10", product=1, qty=2, price=10000)
    assert client.post("/api/entries?dataset=task", json=item).status_code == 201
    assert client.get("/api/report?dataset=demo").json() == demo
    assert client.post("/api/task/reset").status_code == 422
    assert len(client.get("/api/report").json()["rows"]) == 7
    assert (
        client.post("/api/task/reset", json={"confirm": "reset-task"}).status_code
        == 200
    )
    assert client.get("/api/report").json() == task
    assert client.post("/api/entries?dataset=demo", json=item).status_code == 201
    assert len(client.get("/api/report?dataset=demo").json()["rows"]) == 507
    assert client.get("/api/report").json() == task
