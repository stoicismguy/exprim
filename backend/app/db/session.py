import os
from contextlib import contextmanager

from sqlalchemy import create_engine, event, text
from sqlalchemy.orm import Session


def make_engine(url=None):
    engine = create_engine(url or os.getenv("DATABASE_URL", "sqlite:///expim.db"))

    @event.listens_for(engine, "connect")
    def foreign_keys(conn, _):
        conn.execute("PRAGMA foreign_keys=ON")

    return engine


@contextmanager
def write_transaction(db: Session):
    with db.begin():
        db.execute(text("BEGIN IMMEDIATE"))
        yield
