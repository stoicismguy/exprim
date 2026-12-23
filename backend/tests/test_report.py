def test_totals(client):
    data = client.get("/api/report").json()
    g = data["groups"]["total"]["all"]
    assert [g[k] for k in ["revenue", "cost", "fees", "profit", "margin"]] == [
        690000,
        400000,
        129000,
        161000,
        23.33,
    ]
    assert data["value"] == 280000
    assert [x["price"] for x in data["rows"][2]["parts"]] == [80000, 100000]


def test_period(client):
    d = client.get("/api/report?start=2026-12-06&end=2026-12-06").json()
    assert (
        len(d["rows"]) == 1 and d["rows"][0]["cost"] == 100000 and d["value"] == 400000
    )


def test_backdate(client):
    item = dict(day="2026-12-04", product=1, qty=2, price=200000, market="WB")
    assert client.post("/api/entries", json=item).status_code == 409
    assert len(client.get("/api/report").json()["rows"]) == 6
    assert (
        client.post(
            "/api/entries", json=dict(day="2026-11-30", product=1, qty=1, price=50000)
        ).status_code
        == 201
    )
    assert client.get("/api/report").json()["rows"][2]["cost"] == 130000
    assert client.post("/api/entries", json=item).status_code == 201
    assert client.get("/api/report").json()["value"] == 180000


def test_filters(client):
    d = client.get("/api/report", params={"market": "WB", "product": "Товар А"}).json()
    assert d["groups"]["total"]["all"]["cost"] == 100000
    assert d["value"] == 100000
    assert len(d["rows"]) == 3


def test_demo(client):
    from sqlalchemy.orm import Session

    from app.scripts.demo import populate

    with Session(client.app.state.engine) as db:
        data = populate(db)
        assert len(data["rows"]) == 506
        assert all(r["left"] > 0 for r in data["stock"])
        assert data["rows"][-6:] == client.get("/api/report").json()["rows"]


def test_export(client):
    from io import BytesIO

    from openpyxl import load_workbook

    for params, profit, count in [
        ({}, 1610, 6),
        ({"market": "WB", "start": "2026-12-06"}, 200, 1),
        ({"end": "2020-01-01"}, 0, 0),
    ]:
        response = client.get("/api/report.xlsx", params=params)
        book = load_workbook(BytesIO(response.content))
        assert len(book.sheetnames) == 6
        assert book["Сводка"]["B9"].value == profit
        assert book["Журнал"].max_row == count + 1
        assert (
            sum(c.value or 0 for c in book["FIFO"]["H"][1:])
            == book["Сводка"]["B7"].value
        )


def test_comparison(client):
    a = client.get("/api/report?start=2026-12-06&end=2026-12-06&market=WB").json()[
        "analytics"
    ]
    assert a["previous"]["value"] == 500000
    assert a["products"]["Товар А"]["unit"] == 20000
    assert a["products"]["Товар Б"]["coverage"] is None
    a = client.get("/api/report").json()["analytics"]
    assert "previous" not in a
    assert a["products"]["Товар Б"]["coverage"] == 10.5
    assert a["products"]["Товар Б"]["unit"] == 38000
