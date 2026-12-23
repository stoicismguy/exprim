from datetime import date

from pydantic import BaseModel


class ReportFilters(BaseModel):
    start: date = date.min
    end: date = date.max
    product: str = ""
    market: str = ""


class ReportResponse(BaseModel):
    rows: list[dict]
    groups: dict[str, dict[str, dict[str, int | float]]]
    stock: list[dict]
    value: int
    analytics: dict
    products: dict[int, str]
