from sqlalchemy import Column, ForeignKey, Integer, String

from .base import Entity


class Expense(Entity):
    __tablename__ = "expense"
    sale = Column(ForeignKey("sale.id"), nullable=False)
    kind = Column(String, nullable=False)
    amount = Column(Integer, nullable=False)
