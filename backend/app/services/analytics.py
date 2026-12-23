from collections import Counter
from datetime import date, timedelta

from app.repositories.reports import history_bounds, sold_by_product

from .fifo import report


def analytics(db, current, start, end, product, market):
    first, last = history_bounds(db)
    if not first:
        return {}
    first, last = map(date.fromisoformat, (first, last))
    end = last if end == date.max else end
    start = first if start == date.min else start
    days = (end - start).days + 1
    result = dict(start=start, end=end, last=last, days=days, products={})
    if days <= 0:
        return result
    sold = Counter()
    stock = Counter()
    for lot in current["stock"]:
        stock[lot["name"]] += lot["left"]
    for name, qty in sold_by_product(db, start, end, product):
        sold[name] = qty
    for name in sorted(stock.keys() | sold.keys()):
        g = current["groups"]["name"].get(name, {})
        result["products"][name] = dict(
            unit=g["profit"] / g["qty"] if g else None,
            qty=g.get("qty", 0),
            left=stock[name],
            daily=sold[name] / days,
            coverage=round(stock[name] * days / sold[name], 1) if sold[name] else None,
        )
    if (start - first).days >= days:
        before = start - timedelta(days=days)
        until = start - timedelta(days=1)
        prev = report(db, str(before), str(until), product, market)
        result["previous"] = dict(
            start=before,
            end=until,
            value=prev["value"],
            **prev["groups"]["total"]["all"],
        )
    return result
