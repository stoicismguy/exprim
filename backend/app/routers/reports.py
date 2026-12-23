from datetime import date
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query, Response

from app.schemas.reports import ReportFilters, ReportResponse
from app.services.export import build_export
from app.services.reports import get_report

from .dependencies import Database

router = APIRouter(tags=["reports"])


def validate_filters(filters: Annotated[ReportFilters, Query()]):
    if filters.start > filters.end:
        raise HTTPException(422, "Проверьте даты периода")
    return filters


Filters = Annotated[ReportFilters, Depends(validate_filters)]


@router.get("/report", response_model=ReportResponse)
def read(db: Database, filters: Filters):
    return get_report(db, filters)


@router.get("/report.xlsx", response_class=Response)
def download(db: Database, filters: Filters):
    data = get_report(db, filters)
    return Response(
        build_export(data, **filters.model_dump()),
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={
            "Content-Disposition": f'attachment; filename="EXPIM-{date.today()}.xlsx"',
            "Cache-Control": "no-store",
        },
    )
