from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "Anna Crypto Bot"
    debug: bool = False
    cors_origins: list[str] = ["http://localhost:3000"]

    # Exchange API keys (set in .env)
    exchange_name: str = "binance"
    exchange_api_key: str = ""
    exchange_secret: str = ""
    exchange_sandbox: bool = False

    # Database
    database_url: str = "sqlite:///./anna_crypto.db"

    class Config:
        env_file = ".env"


settings = Settings()
