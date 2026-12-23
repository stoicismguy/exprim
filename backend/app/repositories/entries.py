from sqlalchemy import func, select

from app.models import Expense, Receipt, Sale


def counts(db):
    return tuple(
        db.scalar(select(func.count()).select_from(model)) for model in (Receipt, Sale)
    )


def add_receipt(db, product, **fields):
    db.add(Receipt(product=product, **fields))
    db.flush()


def add_sale(db, listing, expenses, **fields):
    sale = Sale(listing=listing, **fields)
    db.add(sale)
    db.flush()
    db.add_all(
        Expense(sale=sale.id, kind=kind, amount=amount)
        for kind, amount in expenses.items()
    )
    db.flush()


def clear_operations(db):
    from sqlalchemy import delete

    from app.models import Listing, Product

    for model in (Expense, Sale, Receipt, Listing, Product):
        db.execute(delete(model))
