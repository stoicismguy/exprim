from app.db.session import write_transaction
from app.repositories import catalog, entries
from app.schemas.entries import EntryCreate
from app.services.fifo import report


def insert(db, item: EntryCreate):
    if not catalog.product_exists(db, item.product):
        raise ValueError("Неизвестный товар")
    fields = dict(date=item.day, qty=item.qty, price=item.price)
    expenses = item.model_dump(include={"commission", "logistics", "ads"})
    if item.market:
        listing = catalog.listing_id(db, item.product, item.market)
        if listing is None:
            raise ValueError("Товар не привязан к площадке")
        entries.add_sale(db, listing, expenses, **fields)
    else:
        if any(expenses.values()):
            raise ValueError("Расходы допустимы только для продаж")
        entries.add_receipt(db, item.product, **fields)


def create_entry(db, item: EntryCreate):
    with write_transaction(db):
        insert(db, item)
        # Backdated sales can invalidate later operations.
        report(db)
