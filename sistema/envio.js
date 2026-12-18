const EMAIL_DESTINO = "kaylog96@gmail.com";

function enviarRespostaParaGmail(periodo, horarioInformado, callbackSucesso) {
    const form = document.getElementById("form-gmail");
    
    // Define o destino completo com o seu Gmail automaticamente
    form.action = ["https:/", "formsubmit.co", EMAIL_DESTINO].join("/");

    document.getElementById("campo-periodo").value = periodo;
    document.getElementById("campo-horario").value = horarioInformado || "Não especificou o horário exato";
    document.getElementById("campo-data").value = new Date().toLocaleString("pt-BR");

    form.submit();

    setTimeout(function() {
        if (callbackSucesso) callbackSucesso();
    }, 800);
}
