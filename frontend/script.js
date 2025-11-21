const API_URL = "http://127.0.0.1:5000/animais";

//Listar animais
async function carregarAnimais() {
    try {
        const resposta = await fetch(API_URL);
        if (!resposta.ok) throw new Error("Erro ao buscar lista de animais");

        const animais = await resposta.json();
        const lista = document.getElementById("lista-animais");
        lista.innerHTML = "";

        animais.forEach(a => {
            const item = document.createElement("li");
            item.innerHTML = `
                <strong>${a.id} - ${a.nome}</strong><br>
                Espécie: ${a.especie}<br>
                Descrição: ${a.descricao}<br>
                Nascimento: ${a.data_nascimento}<br>
                Habitat: ${a.habitat}<br>
                País: ${a.pais_origem}<br>
                <div style="margin-top: 5px;">
                    <button onclick="editarAnimal(${a.id})">Editar</button>
                    <button onclick="deletarAnimal(${a.id})">Excluir</button>
                </div>
                <hr>
            `;
            lista.appendChild(item);
        });
    } catch (error) {
        console.error("Erro ao carregar animais:", error);
        alert("Erro ao carregar a lista de animais. Verifique se o servidor está rodando.");
    }
}

//Cadastrar Animal
document.getElementById("formPet").addEventListener("submit", async (e) => {
    e.preventDefault();

    const dados = {
        nome: document.getElementById("nome").value,
        descricao: document.getElementById("descricao").value,
        data_nascimento: document.getElementById("data_nascimento").value,
        especie: document.getElementById("especie").value,
        habitat: document.getElementById("habitat").value,
        pais_origem: document.getElementById("pais_origem").value
    };

    try {
        const resposta = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });

        if (resposta.ok) {
            alert("Animal cadastrado com sucesso!");
            e.target.reset(); 
            carregarAnimais(); 
        } else {
            alert("Erro ao cadastrar animal.");
        }
    } catch (error) {
        console.error("Erro no cadastro:", error);
    }
});

//Editar animal
async function editarAnimal(id) {
    console.log("Editando animal ID:", id);

    try {        
        const resposta = await fetch(`${API_URL}/${id}`);
        if (!resposta.ok) throw new Error("Erro ao buscar detalhes do animal");
        
        const a = await resposta.json();

        const form = document.getElementById("formEditar");
        form.style.display = "block";
        
        
        form.scrollIntoView({ behavior: "smooth" });

        
        document.getElementById("edit-id").value = a.id;
        document.getElementById("edit-nome").value = a.nome;
        document.getElementById("edit-descricao").value = a.descricao;
        document.getElementById("edit-data-nascimento").value = a.data_nascimento;
        document.getElementById("edit-especie").value = a.especie;
        document.getElementById("edit-habitat").value = a.habitat;
        document.getElementById("edit-pais-origem").value = a.pais_origem;

    } catch (error) {
        console.error("Erro ao preparar edição:", error);
        alert("Não foi possível carregar os dados para edição.");
    }
}

function cancelarEdicaoAnimal() {
    document.getElementById("formEditar").style.display = "none";
    document.getElementById("formEditar").reset();}

//Salvar alterações
document.getElementById("formEditar").addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("edit-id").value;
    
    const dados = {
        nome: document.getElementById("edit-nome").value,
        descricao: document.getElementById("edit-descricao").value,
        data_nascimento: document.getElementById("edit-data-nascimento").value,
        especie: document.getElementById("edit-especie").value,
        habitat: document.getElementById("edit-habitat").value,
        pais_origem: document.getElementById("edit-pais-origem").value
    };

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });

        if (resposta.ok) {
            alert("Animal atualizado com sucesso!");
            document.getElementById("formEditar").style.display = "none"; 
            document.getElementById("formEditar").reset(); 
            carregarAnimais(); 
        } else {
            alert("Erro ao atualizar animal.");
        }
    } catch (error) {
        console.error("Erro ao salvar edição:", error);
    }
});

//Excluir animal cadastrado
async function deletarAnimal(id) {
    if (!confirm("Tem certeza que deseja excluir este animal?")) return;

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (resposta.ok) {
            alert("Animal excluído!");
            carregarAnimais();
        } else {
            alert("Erro ao excluir animal.");
        }
    } catch (error) {
        console.error("Erro ao excluir:", error);
    }
}


carregarAnimais();

const API_URL_CUIDADOS = "http://127.0.0.1:5000/cuidados";

//Listar cuidados
async function carregarCuidados() {
    try {
        const resposta = await fetch(API_URL_CUIDADOS);
        const cuidados = await resposta.json();

        const lista = document.getElementById("lista-cuidados");
        lista.innerHTML = ""; 

        cuidados.forEach(c => {
            const item = document.createElement("li");
            item.innerHTML = `
                <strong>${c.nome}</strong> (${c.frequencia})<br>
                ${c.descricao}<br>
                <button onclick="editarCuidado(${c.id})">Editar</button>
                <button onclick="deletarCuidado(${c.id})">Excluir</button>
                <hr>
            `;
            lista.appendChild(item);
        });
    } catch (error) {
        console.error("Erro ao carregar cuidados:", error);
    }
}

//Cadastrar cuidado
document.getElementById("formCuidado").addEventListener("submit", async (e) => {
    e.preventDefault();

    const dados = {
        nome: document.getElementById("cuidado-nome").value,
        descricao: document.getElementById("cuidado-descricao").value,
        frequencia: document.getElementById("cuidado-frequencia").value
    };

    const resposta = await fetch(API_URL_CUIDADOS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    });

    if (resposta.ok) {
        alert("Cuidado cadastrado!");
        e.target.reset();
        carregarCuidados();
    } else {
        alert("Erro ao cadastrar cuidado.");
    }
});

//Editar cuidado
async function editarCuidado(id) {
    
    const resposta = await fetch(API_URL_CUIDADOS); 
    const cuidados = await resposta.json();
    const cuidado = cuidados.find(c => c.id === id);

    if (cuidado) {
        const areaEdicao = document.getElementById("area-editar-cuidado");
        areaEdicao.style.display = "block";
        areaEdicao.scrollIntoView({ behavior: "smooth" });

        document.getElementById("edit-cuidado-id").value = cuidado.id;
        document.getElementById("edit-cuidado-nome").value = cuidado.nome;
        document.getElementById("edit-cuidado-descricao").value = cuidado.descricao;
        document.getElementById("edit-cuidado-frequencia").value = cuidado.frequencia;
    }
}


//Salvar alterações
document.getElementById("formEditarCuidado").addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = document.getElementById("edit-cuidado-id").value;
    const dados = {
        nome: document.getElementById("edit-cuidado-nome").value,
        descricao: document.getElementById("edit-cuidado-descricao").value,
        frequencia: document.getElementById("edit-cuidado-frequencia").value
    };

    const resposta = await fetch(`${API_URL_CUIDADOS}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    });

    if (resposta.ok) {
        alert("Cuidado atualizado!");
        document.getElementById("area-editar-cuidado").style.display = "none";
        carregarCuidados();
    } else {
        alert("Erro ao atualizar.");
    }
});

//Excluir cuidado
async function deletarCuidado(id) {
    if (!confirm("Tem certeza que deseja excluir este cuidado?")) return;

    const resposta = await fetch(`${API_URL_CUIDADOS}/${id}`, {
        method: "DELETE"
    });

    if (resposta.ok) {
        carregarCuidados();
    } else {
        alert("Erro ao excluir.");
    }
}

function cancelarEdicaoCuidado() {
    document.getElementById("area-editar-cuidado").style.display = "none";
}

carregarCuidados();