from datetime import date
from io import BytesIO

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill
from openpyxl.utils import get_column_letter

RUB = '#,##0.00 "₽";[Red](#,##0.00 "₽");0.00 "₽"'
PERCENT = "0.00%"
DAY = "dd.mm.yyyy"


def sheet(book, title, headers, rows, formats, filters=True):
    ws = book.create_sheet(title)
    ws.sheet_view.showGridLines = False
    ws.append(headers)
    ws.freeze_panes = "B2"
    for row in rows:
        ws.append(row)
    for i, column in enumerate(ws.columns, 1):
        ws.column_dimensions[get_column_letter(i)].width = max(
            19, len(headers[i - 1]) + 6, *(len(str(c.value)) + 3 for c in column)
        )
        for cell in column:
            if isinstance(cell.value, str):
                cell.data_type = "s"
            if cell.row == 1:
                cell.fill = PatternFill("solid", fgColor="115E59")
                cell.font = Font(color="FFFFFF", bold=True)
            else:
                if cell.row % 2 == 0:
                    cell.fill = PatternFill("solid", fgColor="F0FDFA")
                if i in formats:
                    cell.number_format = formats[i]
    ws.row_dimensions[1].height = 24
    if filters:
        ws.auto_filter.ref = ws.dimensions
    return ws


def build_export(data, start, end, product, market):
    book = Workbook()
    book.remove(book.active)
    g = data["groups"]["total"]["all"]
    summary = sheet(
        book,
        "Сводка",
        ["EXPIM · Финансовый обзор", "Значение"],
        [
            ["Начало", start if start != date.min else "Без ограничения"],
            ["Конец", end if end != date.max else "Без ограничения"],
            ["Товар", product or "Все товары"],
            ["Площадка продаж", market or "Все площадки"],
            ["Выручка", g.get("revenue", 0) / 100],
            ["Себестоимость FIFO", g.get("cost", 0) / 100],
            ["Расходы", g.get("fees", 0) / 100],
            ["Прибыль", g.get("profit", 0) / 100],
            ["Маржа", g["margin"] / 100 if g else None],
            ["Продано, шт.", g.get("qty", 0)],
            ["Остаток на общем складе, шт.", sum(l["left"] for l in data["stock"])],
            ["Стоимость остатков", data["value"] / 100],
        ],
        {},
        False,
    )
    for row in (6, 7, 8, 9, 13):
        summary.cell(row, 2).number_format = RUB
    summary["B10"].number_format = PERCENT
    for cell in summary[9]:
        cell.font = Font(color="115E59", bold=True)
    for key, title, label in [
        ("name", "Товары", "Товар"),
        ("market", "Площадки", "Площадка"),
    ]:
        sheet(
            book,
            title,
            [
                label,
                "Продано, шт.",
                "Выручка",
                "Себестоимость",
                "Комиссия",
                "Логистика",
                "Реклама",
                "Расходы",
                "Доля расходов",
                "Прибыль",
                "Маржа",
            ],
            (
                [
                    k,
                    v["qty"],
                    *[
                        v[x] / 100
                        for x in (
                            "revenue",
                            "cost",
                            "commission",
                            "logistics",
                            "ads",
                            "fees",
                        )
                    ],
                    v["fees"] / v["revenue"],
                    v["profit"] / 100,
                    v["margin"] / 100,
                ]
                for k, v in data["groups"][key].items()
            ),
            {**dict.fromkeys(range(3, 11), RUB), 9: PERCENT, 11: PERCENT},
        )
    journal = []
    fifo = []
    for r in data["rows"]:
        journal.append(
            [
                date.fromisoformat(r["date"]),
                "Продажа" if r["type"] else "Поступление",
                r["id"],
                r["name"],
                r["market"],
                r["qty"],
                r["price"] / 100,
                r["price"] * r["qty"] / 100,
                *[
                    r[k] / 100 if r["type"] else None
                    for k in (
                        "cost",
                        "commission",
                        "logistics",
                        "ads",
                        "fees",
                        "profit",
                    )
                ],
            ]
        )
        for p in r.get("parts", []):
            fifo.append(
                [
                    r["id"],
                    r["name"],
                    r["market"],
                    p["id"],
                    date.fromisoformat(p["date"]),
                    p["qty"],
                    p["price"] / 100,
                    p["price"] * p["qty"] / 100,
                ]
            )
    sheet(
        book,
        "Журнал",
        [
            "Дата",
            "Операция",
            "№",
            "Товар",
            "Площадка",
            "Кол-во",
            "Цена за шт.",
            "Сумма",
            "Себестоимость",
            "Комиссия",
            "Логистика",
            "Реклама",
            "Расходы",
            "Прибыль",
        ],
        journal,
        {1: DAY, **dict.fromkeys(range(7, 15), RUB)},
    )
    sheet(
        book,
        "FIFO",
        [
            "Продажа №",
            "Товар",
            "Площадка",
            "Партия №",
            "Поступление",
            "Списано, шт.",
            "Цена за шт.",
            "Себестоимость",
        ],
        fifo,
        {5: DAY, 7: RUB, 8: RUB},
    )
    sheet(
        book,
        "Остатки",
        [
            "Партия №",
            "Поступление",
            "Товар",
            "Остаток, шт.",
            "Цена за шт.",
            "Стоимость",
        ],
        (
            [
                r["id"],
                date.fromisoformat(r["date"]),
                r["name"],
                r["left"],
                r["price"] / 100,
                r["value"] / 100,
            ]
            for r in data["stock"]
        ),
        {2: DAY, 5: RUB, 6: RUB},
    )
    out = BytesIO()
    book.save(out)
    return out.getvalue()
