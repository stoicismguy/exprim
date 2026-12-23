from collections import defaultdict, deque

from app.repositories.reports import movements


def report(db, start="0001-01-01", end="9999-12-31", product="", market=""):
    return calculate(movements(db, end), start, product, market)


def calculate(records, start, product, market):
    lots = defaultdict(deque)
    rows = []
    groups = {"name": {}, "market": {}, "total": {"all": {}}}
    for record in records:
        r = dict(record)
        if product and product != r["name"]:
            continue
        queue = lots[r["name"]]
        remaining = r["qty"]
        if not r["type"]:
            queue.append(dict(r, left=remaining))
        else:
            parts = []
            while remaining:
                if not queue:
                    raise ValueError(
                        f"{r['date']} · {r['name']} — не хватает {remaining} шт. для продажи №{r['id']}"
                    )
                lot = queue[0]
                n = min(remaining, lot["left"])
                parts.append(
                    dict(id=lot["id"], date=lot["date"], qty=n, price=lot["price"])
                )
                remaining -= n
                lot["left"] -= n
                if not lot["left"]:
                    queue.popleft()
            # All channels consume the shared stock before filtering sales.
            if market and market != r["market"]:
                continue
            cost = sum(p["qty"] * p["price"] for p in parts)
            revenue = r["qty"] * r["price"]
            fees = r["commission"] + r["logistics"] + r["ads"]
            r.update(
                parts=parts,
                cost=cost,
                revenue=revenue,
                fees=fees,
                profit=revenue - cost - fees,
            )
            if r["date"] >= start:
                for key, bucket in groups.items():
                    g = bucket.setdefault(r.get(key, "all"), {})
                    for field in (
                        "qty",
                        "cost",
                        "revenue",
                        "fees",
                        "profit",
                        "commission",
                        "logistics",
                        "ads",
                    ):
                        g[field] = g.get(field, 0) + r[field]
                    g["margin"] = round(100 * g["profit"] / g["revenue"], 2)
        if r["date"] >= start:
            rows.append(r)
    stock = [dict(l, value=l["left"] * l["price"]) for q in lots.values() for l in q]
    return dict(
        rows=rows[::-1],
        groups=groups,
        stock=stock,
        value=sum(l["value"] for l in stock),
    )
