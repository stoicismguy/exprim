from sqlalchemy import select

from app.models import Listing, Product


def products(db):
    return dict(db.execute(select(Product.id, Product.name)).all())


def add_product(db, product_id, name):
    db.add(Product(id=product_id, name=name))
    db.flush()
    for market in ("Ozon", "WB"):
        db.add(Listing(product=product_id, market=market, sku=f"{market}-{product_id}"))


def product_exists(db, product_id):
    return db.get(Product, product_id) is not None


def listing_id(db, product_id, market):
    return db.scalar(
        select(Listing.id).where(
            Listing.product == product_id, Listing.market == market
        )
    )
