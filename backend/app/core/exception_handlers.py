from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError

from app.core.exceptions import AppException
from app.core.logging import logger
from app.utils.response_builder import ResponseBuilder


def register_exception_handlers(app: FastAPI) -> None:
    """
    Register all global exception handlers.
    """

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(
        request: Request,
        exc: RequestValidationError,
    ):
        logger.warning(
            "Validation failed. Path=%s",
            request.url.path,
        )

        errors = []

        for error in exc.errors():
            field = ".".join(
                str(item)
                for item in error["loc"]
                if item != "body"
            )

            errors.append(
                {
                    "field": field,
                    "message": error["msg"],
                }
            )

        return ResponseBuilder.error(
            status_code=422,
            message="Validation failed.",
            data={
                "errors": errors,
            },
        )

    @app.exception_handler(AppException)
    async def app_exception_handler(
        request: Request,
        exc: AppException,
    ):
        logger.warning(
            "Application exception: %s | Path=%s",
            exc.message,
            request.url.path,
        )

        return ResponseBuilder.error(
            status_code=exc.status_code,
            message=exc.message,
            data=exc.details,
        )

    @app.exception_handler(Exception)
    async def unhandled_exception_handler(
        request: Request,
        exc: Exception,
    ):
        logger.exception(
            "Unhandled exception occurred. Path=%s",
            request.url.path,
        )

        return ResponseBuilder.error(
            status_code=500,
            message="Internal Server Error",
        )