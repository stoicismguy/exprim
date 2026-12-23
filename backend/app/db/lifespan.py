import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from sqlalchemy.engine import make_url

from app.db.bootstrap import initialize
from app.db.session import make_engine


def database_lifespan(database_url: str | None):
    @asynccontextmanager
    async def lifespan(app: FastAPI):
        task = make_url(database_url or os.getenv("DATABASE_URL", "sqlite:///task.db"))
        demo = (
            task.set(database=task.database + ".demo")
            if database_url
            else make_url(os.getenv("DEMO_DATABASE_URL", "sqlite:///expim.db"))
        )
        if task.database == demo.database:
            raise ValueError("Для задания и демо нужны разные файлы SQLite")
        engines = {"task": make_engine(task), "demo": make_engine(demo)}
        app.state.engine = engines["task"]
        app.state.engines = engines
        try:
            initialize(engines["task"])
            initialize(engines["demo"], demo=True)
            yield
        finally:
            for engine in engines.values():
                engine.dispose()

    return lifespan
