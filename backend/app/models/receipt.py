from sqlalchemy import Column, ForeignKey

from .base import Line


class Receipt(Line):
    __tablename__ = "receipt"
    product = Column(ForeignKey("product.id"), nullable=False)
