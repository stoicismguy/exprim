from datetime import date

from sqlalchemy.orm import Session

from app.models import Base
from app.repositories.catalog import add_product, products
from app.repositories.entries import clear_operations
from app.schemas.entries import EntryCreate
from app.scripts.demo import populate
from app.services.entries import insert

from .session import write_transaction


def initialize(engine, demo=False):
    Base.metadata.create_all(engine)
    with Session(engine) as db, write_transaction(db):
        if products(db):
            return
        seed(db)
        if demo:
            populate(db)


def reset_task(engine):
    with Session(engine) as db, write_transaction(db):
        clear_operations(db)
        seed(db)


def seed(db):
    for i, name in enumerate(["Товар А", "Товар Б"], 1):
        add_product(db, i, name)
    for d, p, q, c, m, a, b, f in [
        (1, 1, 1, 800, None, 0, 0, 0),
        (3, 1, 3, 1000, None, 0, 0, 0),
        (4, 2, 5, 600, None, 0, 0, 0),
        (5, 1, 2, 1500, "Ozon", 300, 100, 150),
        (6, 1, 1, 1500, "WB", 150, 50, 100),
        (7, 2, 2, 1200, "Ozon", 240, 120, 80),
    ]:
        insert(
            db,
            EntryCreate(
                day=date(2026, 12, d),
                product=p,
                qty=q,
                price=c * 100,
                market=m,
                commission=a * 100,
                logistics=b * 100,
                ads=f * 100,
            ),
        )
