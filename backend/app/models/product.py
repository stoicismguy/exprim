from sqlalchemy import Column, String

from .base import Entity


class Product(Entity):
    __tablename__ = "product"
    name = Column(String, nullable=False, unique=True)
