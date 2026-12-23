from typing import Annotated, Literal

from fastapi import Depends, Request
from sqlalchemy.orm import Session


def session(request: Request, dataset: Literal["task", "demo"] = "task"):
    with Session(request.app.state.engines[dataset]) as db:
        yield db


Database = Annotated[Session, Depends(session)]
