
const receitas = {
    tradicional: {
        nome: "Massa Tradicional / Italiana",
        ingredientes: [
            { nome: "Farinha de trigo", porcentagem: 100, base: true },
            { nome: "Sal", porcentagem: 2 },
            { nome: "Água fria", porcentagem: 60 },
            { nome: "Óleo ou azeite", porcentagem: 2, opcional: true },
            { nome: "Fermento biológico seco", porcentagem: 0.3, minimo: 0.3, maximo: 1 }
        ]
    },

    pan: {
        nome: "Massa Pan",
        ingredientes: [
            { nome: "Farinha de trigo", porcentagem: 100, base: true },
            { nome: "Sal", porcentagem: 2 },
            { nome: "Açúcar", porcentagem: 2 },
            { nome: "Água fria", porcentagem: 54 },
            { nome: "Óleo de milho", porcentagem: 5 },
            { nome: "Azeite virgem", porcentagem: 1 },
            { nome: "Fermento biológico seco", porcentagem: 1 }
        ]
    },

    paulista: {
        nome: "Massa Paulista / Brasileira",
        ingredientes: [
            { nome: "Farinha de trigo", porcentagem: 100, base: true },
            { nome: "Sal", porcentagem: 2 },
            { nome: "Açúcar", porcentagem: 4 },
            { nome: "Água fria", porcentagem: 52 },
            { nome: "Margarina vegetal", porcentagem: 5 },
            { nome: "Ovos", porcentagem: 2 },
            { nome: "Azeite virgem", porcentagem: 1 },
            { nome: "Fermento biológico seco", porcentagem: 1 }
        ]
    },

    chocolate: {
        nome: "Massa de Chocolate",
        ingredientes: [
            { nome: "Farinha de trigo", porcentagem: 100, base: true },
            { nome: "Chocolate em pó 50% cacau", porcentagem: 20 },
            { nome: "Sal", porcentagem: 2 },
            { nome: "Água fria", porcentagem: 56 },
            { nome: "Óleo de girassol", porcentagem: 4 },
            { nome: "Fermento biológico seco", porcentagem: 1 }
        ]
    }
};

