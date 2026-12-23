from sqlalchemy import Column, ForeignKey

from .base import Line


class Sale(Line):
    __tablename__ = "sale"
    listing = Column(ForeignKey("listing.id"), nullable=False)
