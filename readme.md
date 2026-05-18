🌦️ Dashboard de Clima em Tempo Real
Este é um projeto Full Stack simples que consome dados da API OpenWeather para exibir informações meteorológicas de qualquer cidade do mundo. O projeto utiliza um backend em FastAPI (Python) e um frontend dinâmico com JavaScript.

🚀 Como Executar o Projeto
Para rodar este projeto na sua máquina local, siga os passos abaixo:

1. Pré-requisitos
Certifique-se de ter o Python 3.10+ instalado em sua máquina.

2. Instalação das Dependências
Abra o seu terminal na pasta do projeto e instale as bibliotecas necessárias:


pip install fastapi uvicorn requests

3. Iniciando o Servidor 
Com as dependências instaladas, execute o seguinte comando para ligar a API:

Bash
uvicorn main:app --reload
Nota: O servidor iniciará por padrão no endereço http://127.0.0.1:8000. 

4. Acessando o Frontend
Após ligar o servidor Python, basta abrir o arquivo index.html no seu navegador.

🛠️ Tecnologias Utilizadas
Backend: Python & FastAPI

Frontend: HTML5, CSS3 (Grid/Flexbox) e JavaScript (Fetch API)

Ícones: Font Awesome & OpenWeather Icons

Dados: API OpenWeatherMap