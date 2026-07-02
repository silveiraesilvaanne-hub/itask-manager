class Tarefa {
    titulo;
    descricao;
    dataCriacao;
    concluida;
    constructor(titulo, descricao) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.dataCriacao = new Date();
        this.concluida = false;
    }
    renderizar() {
        const li = document.createElement("li");
        li.classList.add("tarefa-card");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = this.concluida;
        checkbox.addEventListener("change", () => {
            this.concluida = checkbox.checked;
            li.classList.toggle("concluida", this.concluida);
        });
        const info = document.createElement("div");
        info.classList.add("tarefa-info");
        const titulo = document.createElement("div");
        titulo.classList.add("tarefa-titulo");
        titulo.textContent = this.titulo;
        const descricao = document.createElement("div");
        descricao.classList.add("tarefa-descricao");
        descricao.textContent = this.descricao;
        const data = document.createElement("div");
        data.classList.add("tarefa-data");
        data.textContent = this.dataCriacao.toLocaleString("pt-BR");
        info.appendChild(titulo);
        info.appendChild(descricao);
        info.appendChild(data);
        li.appendChild(checkbox);
        li.appendChild(info);
        return li;
    }
}
class App {
    tarefas = [];
    lista;
    constructor() {
        this.lista = document.getElementById("lista-tarefas");
        this.registrarEventos();
    }
    registrarEventos() {
        const btnAdicionar = document.getElementById("btn-adicionar");
        btnAdicionar.addEventListener("click", () => this.adicionarTarefa());
    }
    adicionarTarefa() {
        const inputTitulo = document.getElementById("input-titulo");
        const inputDescricao = document.getElementById("input-descricao");
        const titulo = inputTitulo.value.trim();
        const descricao = inputDescricao.value.trim();
        if (titulo === "") {
            alert("O título da tarefa é obrigatório.");
            return;
        }
        const novaTarefa = new Tarefa(titulo, descricao);
        this.tarefas.push(novaTarefa);
        this.lista.appendChild(novaTarefa.renderizar());
        inputTitulo.value = "";
        inputDescricao.value = "";
    }
}
new App();
export {};
//# sourceMappingURL=app.js.map