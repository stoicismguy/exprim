"""Populate a separate demo database once."""

from datetime import date, timedelta
from random import Random

from app.repositories.catalog import add_product
from app.repositories.entries import counts
from app.schemas.entries import EntryCreate
from app.services.entries import insert
from app.services.fifo import report


def populate(db):
    if counts(db) != (3, 3):
        raise ValueError("Ожидалась исходная база с шестью операциями")
    for i, name in enumerate(["Товар В", "Товар Г", "Товар Д"], 3):
        add_product(db, i, name)
    rng = Random(513)
    balances = {p: 0 for p in range(1, 6)}
    for i in range(500):
        p = rng.choice([1, 1, 2, 2, 3, 4, 5])
        base = [0, 950, 600, 1540, 420, 810][p]
        fields = dict(day=date(2026, 12, 8) + timedelta(days=i // 32), product=p)
        qty = rng.randint(1, 7)
        if balances[p] < qty or (balances[p] < 22 and rng.random() < 0.12):
            qty = rng.randint(10, 32)
            item = EntryCreate(
                **fields, qty=qty, price=rng.randint(base * 85, base * 115)
            )
            balances[p] += qty
        else:
            market = rng.choice(["WB", "Ozon", "Ozon"])
            price = rng.randint(base * 135, base * 220)
            item = EntryCreate(
                **fields,
                qty=qty,
                market=market,
                price=price,
                commission=price
                * qty
                * rng.randint(9, 16 if market == "Ozon" else 21)
                // 100,
                logistics=rng.randint(3000, 9500) * qty,
                ads=price * qty * rng.randint(0, 9) // 100,
            )
            balances[p] -= qty
        insert(db, item)
    return report(db)
