from app.repositories.catalog import products
from app.schemas.reports import ReportFilters

from .analytics import analytics
from .fifo import report


def get_report(db, filters: ReportFilters):
    data = report(
        db, str(filters.start), str(filters.end), filters.product, filters.market
    )
    return dict(
        **data,
        analytics=analytics(db, data, **filters.model_dump()),
        products=products(db),
    )
