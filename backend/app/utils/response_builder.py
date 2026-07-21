from fastapi.responses import JSONResponse


class ResponseBuilder:
    """
    Utility class for building standardized API responses.
    """

    @staticmethod
    def success(
        *,
        message: str,
        data=None,
        status_code: int = 200,
    ) -> JSONResponse:
        return JSONResponse(
            status_code=status_code,
            content={
                "success": True,
                "message": message,
                "data": data,
            },
        )

    @staticmethod
    def error(
        *,
        message: str,
        status_code: int,
        data=None,
    ) -> JSONResponse:
        return JSONResponse(
            status_code=status_code,
            content={
                "success": False,
                "message": message,
                "data": data,
            },
        )