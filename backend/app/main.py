from fastapi import FastAPI

app = FastAPI(title="Appsecant")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
