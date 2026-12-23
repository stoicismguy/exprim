from sqlalchemy import Column, Date, Integer
from sqlalchemy.orm import declarative_base

Base = declarative_base()


class Entity(Base):
    __abstract__ = True
    id = Column(Integer, primary_key=True)


class Line(Entity):
    __abstract__ = True
    date = Column(Date, nullable=False, index=True)
    qty = Column(Integer, nullable=False)
    price = Column(Integer, nullable=False)
