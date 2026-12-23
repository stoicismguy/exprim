from fastapi import APIRouter, HTTPException, Request

from app.db.bootstrap import reset_task
from app.schemas.entries import EntryCreate, EntrySaved, ResetConfirmation
from app.services.entries import create_entry

from .dependencies import Database

router = APIRouter(tags=["entries"])


@router.post("/entries", status_code=201, response_model=EntrySaved)
def create(item: EntryCreate, db: Database):
    try:
        create_entry(db, item)
    except ValueError as exc:
        raise HTTPException(409, str(exc)) from exc
    return EntrySaved(saved=True)


@router.post("/task/reset")
def restore(request: Request, confirmation: ResetConfirmation):
    reset_task(request.app.state.engines["task"])
    return {"saved": True}
