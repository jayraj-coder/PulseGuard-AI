from typing import Any


class AppException(Exception):
    """
    Base exception for all application-specific errors.
    """

    def __init__(
        self,
        message: str,
        status_code: int = 400,
        details: Any | None = None,
    ) -> None:
        self.message = message
        self.status_code = status_code
        self.details = details
        super().__init__(message)


class AssessmentException(AppException):
    """
    Raised when an assessment cannot be completed.
    """

    def __init__(
        self,
        message: str = "Assessment could not be completed.",
        details: Any | None = None,
    ) -> None:
        super().__init__(
            message=message,
            status_code=400,
            details=details,
        )