FROM python:3.12-slim AS base
COPY --from=ghcr.io/astral-sh/uv:0.9.18 /uv /usr/local/bin/uv
WORKDIR /srv
ENV UV_PYTHON_DOWNLOADS=never UV_LINK_MODE=copy PATH="/srv/.venv/bin:$PATH"
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev
COPY app app
FROM base AS test
COPY tests tests
RUN uv sync --locked && uv run --locked python -m pytest -q && touch /passed
FROM base AS runtime
COPY --from=test /passed /passed
CMD ["uvicorn","app.main:app","--host","0.0.0.0"]
