from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import requests

#uvicorn main:app --reload
app = FastAPI()
API_KEY = "35aa517eebc0ba43e4035ea5538e1619"

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/clima/{cidade}")
def buscar_clima(cidade: str):
    link = f"https://api.openweathermap.org/data/2.5/weather?q={cidade}&appid={API_KEY}&units=metric&lang=pt_br"
    resposta = requests.get(link)
    
    if resposta.status_code != 200:
        raise HTTPException(status_code=404, detail="Cidade não encontrada")
    
    dados_da_api = resposta.json()
    
    print("--- DADOS BRUTOS DA API ---")
    print(dados_da_api)
    print("---------------------------")
    
    filtro = {
        "cidade": dados_da_api["name"],
        "pais": dados_da_api["sys"]["country"],
        "temperatura": dados_da_api["main"]["temp"],
        "temp_min": dados_da_api["main"]["temp_min"],
        "temp_max": dados_da_api["main"]["temp_max"],
        "descricao": dados_da_api["weather"][0]["description"],
        "humidade": dados_da_api["main"]["humidity"],
        "vento": dados_da_api["wind"]["speed"],
        "icone": dados_da_api["weather"][0]["icon"]
    }

    print(filtro)
    return filtro
