const form = document.querySelector("#apothecaryFormV2");
const nomeFormula = document.querySelector("#nomeFormula");
const categoria = document.querySelector("#categoria");
const base = document.querySelector("#base");
const regiao = document.querySelector("#regiao");
const propriedades = document.querySelector("#propriedades");
const metodo = document.querySelector("#metodo");
const contra = document.querySelector("#contra");
const perigo = document.querySelector("#perigo");
const responsavel = document.querySelector("#responsavel");
const obs = document.querySelector("#obs"); 

form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Nome da Fórmula (min 3 caracteres)
    if (nomeFormula.value.trim() === "") {
        alert("₊˚ʚ 🌱 ₊˚✧ ﾟ. \n Dê um nome à fórmula!");
        return;
    }
    if (nomeFormula.value.trim().length < 3) {
        alert("₊˚ʚ 🌱 ₊˚✧ ﾟ. \n O nome da fórmula deve ter pelo menos 3 caracteres.");
        return;
    }

    // Categoria 
    if (categoria.value === "") {
        alert("₊˚ʚ 🌱 ₊˚✧ ﾟ. \n Selecione a categoria da fórmula.");
        return;
    }

    // Ingrediente base 
    if (base.value.trim() === "") {
        alert("₊˚ʚ 🌱 ₊˚✧ ﾟ. \n Informe o ingrediente base.");
        return;
    }

    // Região de Coleta 
    if (regiao.value === "") {
        alert("₊˚ʚ 🌱 ₊˚✧ ﾟ. \n Selecione a região de coleta.");
        return;
    }

    // Propriedades (min 10 caracteres)
    if (propriedades.value.trim() === "") {
        alert("₊˚ʚ 🌱 ₊˚✧ ﾟ. \n Descreva as propriedades da fórmula.");
        return;
    }
    if (propriedades.value.trim().length < 10) {
        alert("₊˚ʚ 🌱 ₊˚✧ ﾟ. \n A descrição das propriedades deve ter pelo menos 10 caracteres.");
        return;
    }

    // Método de Preparo 
    if (metodo.value.trim() === "") {
        alert("₊˚ʚ 🌱 ₊˚✧ ﾟ. \n Informe o método de preparo.");
        return;
    }

    // Contraindicações (min 5 caracteres)
    if (contra.value.trim() === "") {
        alert("₊˚ʚ 🌱 ₊˚✧ ﾟ. \n Informe as contraindicações (mínimo 5 caracteres).");
        return;
    }
    if (contra.value.trim().length < 5) {
        alert("₊˚ʚ 🌱 ₊˚✧ ﾟ. \n As contraindicações devem ter pelo menos 5 caracteres.");
        return;
    }

    // Periculosidade (entre 1 e 5)
    if (perigo.value === "") {
        alert("₊˚ʚ 🌱 ₊˚✧ ﾟ. \n Informe o nível de periculosidade (1 a 5).");
        return;
    }
    const nivel = parseInt(perigo.value);
    if (isNaN(nivel) || nivel < 1 || nivel > 5) {
        alert("₊˚ʚ 🌱 ₊˚✧ ﾟ. \n A periculosidade deve ser um número entre 1 e 5.");
        return;
    }

    // Apotecária Responsável 
    if (responsavel.value.trim() === "") {
        alert("₊˚ʚ 🌱 ₊˚✧ ﾟ. \n Informe o nome da apotecária responsável.");
        return;
    }

    // Se todas as validações passarem
    alert("📜 Fórmula registrada com sucesso no Diário da Apotecária!");
    form.reset(); 
});