from pathlib import Path

from sqlalchemy import text

query = text(Path(__file__).with_name("report.sql").read_text())


def movements(db, end):
    return db.execute(query, {"end": end}).mappings()


def history_bounds(db):
    return db.execute(
        text(
            "SELECT MIN(day), MAX(day) FROM (SELECT date day FROM receipt UNION ALL SELECT date FROM sale)"
        )
    ).one()


def sold_by_product(db, start, end, product):
    return db.execute(
        text("""SELECT p.name,sum(s.qty) FROM sale s
        JOIN listing l ON l.id=s.listing JOIN product p ON p.id=l.product
        WHERE s.date BETWEEN :start AND :end AND (:product='' OR p.name=:product)
        GROUP BY p.name"""),
        dict(start=str(start), end=str(end), product=product),
    )
