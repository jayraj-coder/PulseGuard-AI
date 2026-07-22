from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    APP_NAME: str = "PulseGuard AI API"
    APP_VERSION: str = "1.0.0"

    ENVIRONMENT: str = "development"

    API_V1_STR: str = "/api/v1"

    HOST: str = "127.0.0.1"
    PORT: int = 8000

    DEBUG: bool = True

    DEMO_MODE: bool = True

    LOG_LEVEL: str = "INFO"

    PRODUCTION_FRONTEND_URL: str = ""

    OPENROUTER_API_KEY: str = ""
    OPENROUTER_MODEL: str = "openai/gpt-4o-mini"

    SUPABASE_URL: str = ""

    SUPABASE_ANON_KEY: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        case_sensitive=True,
        extra="ignore",
    )

@lru_cache
def get_settings() -> Settings:
    return Settings()

settings = get_settings()