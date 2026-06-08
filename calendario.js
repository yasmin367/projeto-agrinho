const dadosCalendario = {
    janeiro: {
        mes: "Janeiro (Alto Verão)",
        plantas: "Abóbora, Melancia, Milho, Quiabo, Alface e Tomate.",
        tempo: "Alface (45-60 dias), Tomate (90-110 dias), Melancia (80-100 dias).",
        dica: "No verão o sol é muito forte e a água evapora rápido. Regue sua horta bem cedo ou no fim da tarde para as plantas aproveitarem melhor a umidade."
    },
    abril: {
        mes: "Abril (Outono)",
        plantas: "Cenoura, Beterraba, Brócolis, Couve e Repolho.",
        tempo: "Cenoura (80-100 dias), Couve (70-90 dias), Beterraba (60-80 dias).",
        dica: "O outono é ótimo para plantar hortaliças de folhas escuras. Aproveite para usar folhas secas caídas das árvores para cobrir os canteiros e proteger o solo."
    },
    julho: {
        mes: "Julho (Inverno)",
        plantas: "Cebola, Alho, Espinafre, Rabanete e Ervilha.",
        tempo: "Rabanete (25-30 dias - super rápido!), Alho (150-180 dias), Espinafre (60 dias).",
        dica: "O rabanete cresce muito rápido e é perfeito para projetos escolares. No inverno, reduza um pouco a quantidade de água das regas para não apodrecer as raízes."
    },
    outubro: {
        mes: "Outubro (Primavera)",
        plantas: "Abobrinha, Feijão, Coentro, Salsa, Manjericão e Pimentão.",
        tempo: "Coentro (50 dias), Abobrinha (60-70 dias), Pimentão (100-120 dias).",
        dica: "É a época ideal para plantar temperos e flores aromáticas perto da horta. Elas atraem abelhas e joaninhas, que ajudam a polinizar e combatem os pulgões naturalmente!"
    }
};

function atualizarCalendario() {
    const seletor = document.getElementById('meses');
    const mesSelecionado = seletor.value;
    
    const painel = document.getElementById('painel-plantio');
    const txtMes = document.getElementById('nome-mes');
    const txtPlantas = document.getElementById('plantas-mes');
    const txtTempo = document.getElementById('tempo-colheita');
    const txtDica = document.getElementById('dica-mes');

    // Se o usuário não escolheu nenhum mês válido, esconde o painel
    if (mesSelecionado === "") {
        painel.classList.add('hidden');
        return;
    }

    // Busca os dados do mês escolhido no nosso objeto JavaScript
    const dados = dadosCalendario[mesSelecionado];

    // Atualiza os textos na tela
    txtMes.innerText = dados.mes;
    txtPlantas.innerText = dados.plantas;
    txtTempo.innerText = dados.tempo;
    txtDica.innerText = dados.dica;

    // Mostra o painel removendo o 'hidden'
    painel.classList.remove('hidden');
}