from fastapi import FastAPI

from app.db.lifespan import database_lifespan
from app.routers import entries, reports


def create_app(database_url: str | None = None) -> FastAPI:
    app = FastAPI(title="EXPIM", lifespan=database_lifespan(database_url))
    app.include_router(entries.router, prefix="/api")
    app.include_router(reports.router, prefix="/api")
    return app


app = create_app()
