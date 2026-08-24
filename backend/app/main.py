from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware

from app.api.v1.router import api_router
from app.core.config import settings
from app.core.exception_handlers import register_exception_handlers
from app.core.logging import logger


@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Application startup and shutdown lifecycle.
    """

    logger.info("Starting PulseGuard AI Backend...")

    yield

    logger.info("Shutting down PulseGuard AI Backend...")


app = FastAPI(
    title=settings.APP_NAME,
    description="AI-powered Emergency Decision Support Platform",
    version=settings.APP_VERSION,
    lifespan=lifespan,
)

# Register global exception handlers
register_exception_handlers(app)

# Enable CORS
origins = [
    "http://localhost:5173",
    "http://localhost:4173",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:8000",
]

# Add production frontend URL if configured (set via PRODUCTION_FRONTEND_URL env var)
if settings.PRODUCTION_FRONTEND_URL:
    production_origin = settings.PRODUCTION_FRONTEND_URL.rstrip("/")
    origins.append(production_origin)
    logger.info(f"CORS: Added production origin {production_origin}")
else:
    logger.warning(
        "CORS: PRODUCTION_FRONTEND_URL is not set. "
        "Production frontend requests will be blocked by CORS."
    )

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Enable GZip Compression
app.add_middleware(
    GZipMiddleware,
    minimum_size=1000,
)

app.include_router(
    api_router,
    prefix=settings.API_V1_STR,
)


@app.get("/")
def health_check():
    return {
        "success": True,
        "message": f"{settings.APP_NAME} Backend Running",
    }