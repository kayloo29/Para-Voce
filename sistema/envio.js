const MEU_EMAIL = "kaylog96@gmail.com";

function enviarRespostaParaGmail(periodo, horarioInformado, callbackSucesso, callbackErro) {
    const endpoint = ["https:/", "formsubmit.co", "ajax", MEU_EMAIL].join("/");

    fetch(endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify({
            _subject: "Ela aceitou jogar em call! ❤️🎮",
            _template: "table",
            _captcha: "false",
            Periodo_Escolhido: periodo,
            Horario_Informado: horarioInformado || "Não especificou o horário exato",
            Data_Hora_Resposta: new Date().toLocaleString("pt-BR")
        })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Falha no envio");
        }
        return response.json();
    })
    .then(data => {
        if (callbackSucesso) callbackSucesso(data);
    })
    .catch(error => {
        if (callbackErro) callbackErro(error);
    });
}
