from sqlalchemy import Column, ForeignKey, String, UniqueConstraint

from .base import Entity


class Listing(Entity):
    __tablename__ = "listing"
    product = Column(ForeignKey("product.id"), nullable=False)
    market = Column(String, nullable=False)
    sku = Column(String, nullable=False)
    __table_args__ = (
        UniqueConstraint("market", "sku"),
        UniqueConstraint("market", "product"),
    )
