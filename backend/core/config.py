from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    APP_NAME: str = "AI Test Case Generator"
    DESCRIPTION: str = "An AI-powered system that automatically converts healthcare software requirements into compliant, traceable test cases."
    VERSION: str = "0.1.0"

settings = Settings()
