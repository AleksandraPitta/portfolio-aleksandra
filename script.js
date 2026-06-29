//Botão que está no HTML
const botaoTema = document.getElementById("botaoTema");

//Clicando no botão, liga ou desliga o modo lunar (modo escuro)
botaoTema.addEventListener("click",function() {
    //aqui adiciona ou remove a classe "dark" do interruptor
    document.body.classList.toggle("dark");

    //pra fazer sentido, troquei o texto do botão conforme o tema atual
    if (document.body.classList.contains("dark")){
        botaoTema.textContent = "☀️ Solar";
    } else{
        botaoTema.textContent ="🌙 Lunar";
    }
});


//Funcionamento do formulário

const formContato = document.getElementById("formContato");
const mensagemSucesso = document.getElementById ("mensagemSucesso");


//Ao enviar o formulário
formContato.addEventListener("submit",function (evento){
    //a página não sai ou recarrega
    evento.preventDefault();

    //pega o que está escrito nos três campos(.value) e tira espaços das pontas com o (.trim())
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    //se algum campo não estiver com nada escrito, vai mortrar erro e parar
    if(nome===""||email===""||mensagem==="") {
        mensagemSucesso.textContent = "⚠️ Por favor, é necessário preencher todos os campos.";
        mensagemSucesso.style.color="red";
        return;
    }

    //essa parte vai conferir se o email está valido
    const formatoEmail = /\S+@\S+\.\S+/;
    if (!formatoEmail.test(email)){
        mensagemSucesso.textContent = "⚠️ Este e-mail não é válido, por favor preencha novamente.";
        mensagemSucesso.style.color = "red";
        return;
    }

    //se houver sucesso
    mensagemSucesso.textContent = "✅ Mensagem enviada, muito obrigada!";
    mensagemSucesso.style.color = "green";

    //após isso o formulário voltará a ser vazio
    formContato.reset();
});