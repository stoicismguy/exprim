from datetime import date
from typing import Literal

from pydantic import BaseModel, Field


class EntryCreate(BaseModel):
    day: date
    product: int
    qty: int = Field(gt=0, le=100000)
    price: int = Field(gt=0, le=100000000)
    market: Literal["Ozon", "WB"] | None = None
    commission: int = Field(default=0, ge=0, le=10**10)
    logistics: int = Field(default=0, ge=0, le=10**10)
    ads: int = Field(default=0, ge=0, le=10**10)


class EntrySaved(BaseModel):
    saved: bool


class ResetConfirmation(BaseModel):
    confirm: Literal["reset-task"]
