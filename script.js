function valor ()  {
    //Função que carrega as informações do JSON
    fetch ('https://raw.githubusercontent.com/Bren0Nemer03/MINHA-API/refs/heads/main/dados.json').then(resposta => resposta.json()).then(banco =>{
        var identificador = document.getElementById('valorDigitado').value
        var encontrado = false 



        banco.forEach (pessoa => {
            if (identificador == pessoa.cpf) {
                //JQUERTY
                var linkSite =  `<a href="${pessoa.link}"> Visite o site </a>`
                document.getElementById('imagem').innerHTML = pessoa.imagem
                document.getElementById('nome').innerHTML = pessoa.nome
                document.getElementById('sobrenome').innerHTML = pessoa.sobrenome
                document.getElementById('cidade').innerHTML = pessoa.cidade
                document.getElementById('pais').innerHTML = pessoa.pais
                document.getElementById('link').innerHTML = linkSite
                document.getElementById('erro').innerHTML= ""
                encontrado = true
            }
        })
        if( !encontrado){
            document.getElementById('erro').innerHTML - " CPF não encontrado"
        }
        console.log(banco) 
    })
}