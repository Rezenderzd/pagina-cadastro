const nome = document.querySelector('#nome')
nome.style.color='var(--cor-da-letra)'
const email = document.querySelector('#e-mail')
email.style.color = 'var(--cor-da-letra)'
const senhaInput = document.querySelector('#senha')
senhaInput.style.color = 'var(--cor-da-letra)'
const confirmarSenhaInput = document.getElementById('confirmar__senha')
confirmarSenhaInput.style.color = 'var(--cor-da-letra)'
const dataNascimento = document.querySelector('#data')
dataNascimento.style.color = 'var(--cor-da-letra)'
const termos = document.querySelector('#termos')


const senhaVisivel = document.querySelector('#senha__visivel')
const senhaInvisivel = document.querySelector('#senha__invisivel')
senhaInvisivel.addEventListener('click', () => {
    senhaInput.type = 'text'
    senhaVisivel.style.display = 'inline'
    senhaInvisivel.style.display = 'none'
});
senhaVisivel.addEventListener('click', () => {
    senhaInput.type = 'password'
    senhaVisivel.style.display = 'none'
    senhaInvisivel.style.display = 'inline'
});



const confirmarSenhaVisivel = document.getElementById('confirmar__senha__visivel')
const confirmarSenhaInvisivel = document.getElementById('confirmar__senha__invisivel')
confirmarSenhaInvisivel.addEventListener('click', () => {
    confirmarSenhaInput.type = 'text'
    confirmarSenhaVisivel.style.display = 'inline'
    confirmarSenhaInvisivel.style.display = 'none'
});

confirmarSenhaVisivel.addEventListener('click', () => {
    confirmarSenhaInput.type = 'password'
    confirmarSenhaVisivel.style.display = 'none'
    confirmarSenhaInvisivel.style.display = 'inline'
});


const contaFree = document.querySelector('#tipo-conta-free')
const contaBasic = document.querySelector('#tipo-conta-basic')
const contaPremium = document.querySelector('#tipo-conta-premium')
const conjuntoPagamento = document.querySelector('.itens__pagamento')
const labelContaFree = document.querySelector('#label-conta-free')
const labelContaBasic = document.querySelector('#label-conta-basic')
const labelContaPremium = document.querySelector('#label-conta-premium')

const tipoConta = () =>{

    labelContaFree.style.opacity='0.7'
    labelContaBasic.style.opacity='0.7'
    labelContaPremium.style.opacity='0.7'

    if(contaFree.checked){
        labelContaFree.style.opacity='1'
        conjuntoPagamento.style.display='none'
    }else if(contaBasic.checked){
        labelContaBasic.style.opacity='1'
        conjuntoPagamento.style.display='flex'
    }else if(contaPremium.checked){
        labelContaPremium.style.opacity='1'
        conjuntoPagamento.style.display='flex'
    }
}

contaFree.addEventListener('change', tipoConta)
contaBasic.addEventListener('change', tipoConta)
contaPremium.addEventListener('change', tipoConta)


const debito = document.querySelector('#debito')
const pix = document.querySelector('#pix')
const boleto = document.querySelector('#boleto')
const labelDebito = document.querySelector('#label-debito')
const labelPix = document.querySelector('#label-pix')
const labelBoleto = document.querySelector('#label-boleto')

const formaPagamento = () =>{
    
    labelDebito.style.opacity='0.7'
    labelPix.style.opacity='0.7'
    labelBoleto.style.opacity='0.7'

    if(debito.checked){
        labelDebito.style.opacity='1'
    }else if(pix.checked){
        labelPix.style.opacity='1'
    }else if(boleto.checked){
        labelBoleto.style.opacity='1'
    }
}

debito.addEventListener('change', formaPagamento)
pix.addEventListener('change', formaPagamento)
boleto.addEventListener('change', formaPagamento)

const mensagemSenha = document.querySelector('#mensagem-senha')
const formulario = document.querySelector('form')
const botaoEnviar = document.querySelector('#botao-enviar')
botaoEnviar.addEventListener('click', (evento) =>{
    evento.preventDefault()
    const senhaBatem = senhaIgual()
    if(senhaBatem){
        return
    }else{
        const requisitoFormulario = nome.value!==''&& email.value!==''&& senhaInput.value!==''&&confirmarSenhaInput!==''&&dataNascimento.value!=='' 
        const termosLidos = termos.checked
        const formulárioEnviado = 'Formulário enviado com sucesso!'
        mensagemSenha.style.display='none'
        if(requisitoFormulario &&contaFree.checked && termosLidos){
            alert(formulárioEnviado)
            formulario.reset()
            conjuntoPagamento.style.display='flex'
        }else if(requisitoFormulario && (contaBasic.checked||contaPremium.checked) && (debito.checked||pix.checked||boleto.checked &&termosLidos)){
            alert(formulárioEnviado)
            formulario.reset()
            conjuntoPagamento.style.display='flex'
        }else if(!(requisitoFormulario)){
            alert('Preencha todos os campos antes de enviar o formulário')
        }else if(!(termosLidos)){
            alert('Leia os termos antes de enviar o formulário')
        }
    }
})

const senhaIgual = ()=>{
    if(senhaInput.value!==confirmarSenhaInput.value){
        mensagemSenha.classList.add('mensagem__senha')
        mensagemSenha.style.display='flex'
        mensagemSenha.textContent = 'As senhas não batem'
        return true
    }
}