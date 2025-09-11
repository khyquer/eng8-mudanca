
/**
 * Service de i18n para a tradução da página.
 * - Mantém o dicionario com chaves semanticas, {como: titulo, cabeçalho, mensagem, etc...}
 * - Aplica tradução no sistema por meio do [data-i18n]
 * - Atualiza o <html lang> e <title> de maneira dinamica
 * - Guarda a escolha de idioma no localStorage ("idioma")
 */

/* --------------------------- Dicionário i18n --------------------------- *
 * Para adicionar novos idiomas, crie outro objeto com as mesmas chaves.
 * Ex.: "es": { title: "...", cabecalho: "...", ... }
 */

const dicionario ={
    "en": {
        title: "My Web App",
        cabecalho: "Welcome to EngCoders",
        mensagem: "Site under maintenance, come back soon!",
        rotuloSeletor: "Language:",
        ajudaSeletor: "Choose your preferred language.",
        anuncio: "Language switched to English."
    },
    "pt-BR": {
        title: "Meu Web App",
        cabecalho: "Bem-vindo à EngCoders",
        mensagem: "Site em manutenção, volte em breve!",
        rotuloSeletor: "Idioma:",
        ajudaSeletor: "Escolha seu idioma preferido.",
        anuncio: "Idioma alterado para Português do Brasil."
    }
};
/* -------------------- Persistência em localStorage --------------------- */
/** Pega o idioma salvo ou tenta verificar o do navegador, geralmente o ingles */
function obterIdiomaInicial(){
    try{
        const salvo = localStorage.getItem("idioma");
        if( salvo && dicionario[salvo]) 
            return salvo;
    }catch(_){/* Pode dar erro em Navegação anonima ou privada*/}

    // Um fallback que eu vi no gpt para caso ele nao ache nenhum idioma, ele pega do navegador
    const doNavegador = (typeof navigator !== "undefined" && navigator.language) ? navigator.language : "";
    if(doNavegador.toLowerCase().startsWith("pt")) 
        return "pt-BR";
    //else
    return "en";
}

/** Salva o idioma para manter o que o usuario escolheu. */
function salvarIdioma(idioma){
    try{
        localStorage.setItem("idioma", idioma);
    }catch(_){
        /* Em caso de nao ter localStorage */
    }
}

/**-------------------------- Aplicação de i18n --------------------------
 * 
 * Aplica um língua escolhida
 * - Atualiza o <html lang>
 * - Atualiza o <title>
 * - Atualiza todos os elementos usando o [data-i18n]
 */

function aplicarIdioma(idioma){
    // Se o idioma nao funcionar volta pro ingles
    const textos = dicionario[idioma] || dicionario["en"];
    const idiomaEfetivo = (dicionario[idioma] ? idioma : "en");

    // <html lang="...">
    document.documentElement.lang = idiomaEfetivo;

    // <title> ... </>
    document.title = textos.title;

    // Mapeia todos os nós com data-i18n e aplica o texto correspondente
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const chave = el.dataset.i18n;
        if (chave && Object.prototype.hasOwnProperty.call(textos, chave)){
            el.textContent = textos[chave];
        }
    });

    // Atualização do seletor para visualmente parar o valor atual
    const seletor = document.getElementById("seletor-idioma");
    if (seletor){
        seletor.value = idiomaEfetivo;
    } 

    // Anúncio para leitores de tela
    const anunciador = document.getElementById("anunciador");
    if (anunciador){
        anunciador.textContent = textos.anuncio;
    }

    // Mantem a escolha do usuario
    salvarIdioma(idiomaEfetivo);
}

/* -------------------------- Inicialização ------------------------------ */
/**
 * Registra eventos e aplica idioma inicial.
 * - Escuta mudança no <select> para alternar idioma.
 */

function inicializarI18n(){
    // Idioma inicial 
    let idiomaAtual = obterIdiomaInicial();

    // Aplica logo o idioma inicial (title, lang, textos, seletor)
    aplicarIdioma(idiomaAtual);

    // Liga o evento de troca no seletor
    const seletor = document.getElementById("seletor-idioma");
    if(seletor){
        seletor.addEventListener("change", (ev) =>{
            idiomaAtual = ev.target.value;
            aplicarIdioma(idiomaAtual);
        });
    }
}

// Defer no script garante que DOM existirá; só chamar direto o componente :
document.addEventListener("DOMContentLoaded", inicializarI18n);
