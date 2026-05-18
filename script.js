async function buscarClima() {
    const cidade = document.getElementById('cidadeInput').value;

    if (!cidade) {
        alert("Digite um nome de uma cidade.");
        return;
    }

    const url = `http://127.0.0.1:8000/clima/${cidade}`;

    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();

        if (!resposta.ok) {
            alert("Erro: " + dados.detail);
            return;
        }

        document.getElementById('resultado').innerHTML = `
            <h2 class="cidade-nome">${dados.cidade}, ${dados.pais}</h2>
        
            <div class="banner-clima">
                <img src="https://openweathermap.org/img/wn/${dados.icone}@4x.png" alt="clima" style="width: 100px;">
                <div class="info-principal">
                    <span class="temp-atual">${Math.round(dados.temperatura)}°C</span>
                    <p class="status">${dados.descricao}</p>
                </div>
            </div>

            <div class="grid-detalhes">
                <div class="card">
                    <i class="fa-solid fa-temperature-arrow-up" style="color: #ff4757;"></i>
                    <div><small>Temp. max</small><p>${Math.round(dados.temp_max)}°C</p></div>
                </div>
                <div class="card">
                    <i class="fa-solid fa-temperature-arrow-down" style="color: #2f3542;"></i>
                    <div><small>Temp. min</small><p>${Math.round(dados.temp_min)}°C</p></div>
                </div>
                <div class="card">
                    <i class="fa-solid fa-droplet" style="color: #3742fa;"></i>
                    <div><small>Umidade</small><p>${dados.humidade}%</p></div>
                </div>
                <div class="card">
                    <i class="fa-solid fa-wind" style="color: #747d8c;"></i>
                    <div><small>Vento</small><p>${dados.vento} m/s</p></div>
                </div>
            </div>
        `;
    } catch (error) {
        console.error("Erro ao conectar:", error);
        alert("Não foi possível conectar com o servidor.");
    }
}