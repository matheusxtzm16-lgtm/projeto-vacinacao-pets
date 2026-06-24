const formulario = document.getElementById("formPet");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    let nome = document.getElementById("nome").value;

    document.getElementById("mensagem").innerHTML =
    `🐾 ${nome} foi cadastrado com sucesso! Não esqueça de manter a vacinação em dia.`;

});

function respostaQuiz(correta){

    const resultado =
    document.getElementById("quizResultado");

    if(correta){
        resultado.innerHTML =
        "✅ Parabéns! Resposta correta.";
        resultado.style.color = "green";
    }
    else{
        resultado.innerHTML =
        "❌ Resposta incorreta. Tente novamente.";
        resultado.style.color = "red";
    }

}