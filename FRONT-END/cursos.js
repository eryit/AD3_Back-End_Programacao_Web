let cursos = [];

let currentCursoId = null;

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

const btAddCurso = document.getElementById('addCurso');
btAddCurso.addEventListener('click', function () {
    currentCursoId = null;
    document.getElementById('cursoForm').reset();
    openModal('cursoModal');
})


document.querySelectorAll('.close').forEach(function (closeBtn) {
    closeBtn.addEventListener('click', function () {
        closeModal('cursoModal')
    })
})

// Funções para Cursos
function renderCursos() {
    const tbody = document.querySelector("#cursosTable tbody")
    tbody.innerHTML = '';

    fetch('http://localhost:3000/cursos')
    .then(response => response.json())
    .then(dados => {
        //Faça algo com os dados recebidos
        cursos = dados;

        renderTabelaCursos();
    })
}

function renderTabelaCursos() {
    const tbody = document.querySelector("#cursosTable tbody")
    
    tbody.innerHTML = '';

    cursos.forEach((curso, index) => {
        const row = document.createElement('tr');

        row.innerHTML = ` 
            <td>${curso.codigo}</td>
            <td>${curso.nomeCurso}</td>
            <td>${curso.sigla}</td>
            <td>${curso.descricao}</td>
            <td>${curso.coordenador}</td>
            <td> 
                <button onclick="editCurso(${index})">Editar</button>
                <button onclick="deleteCurso(${index})">Excluir</button>
            </td>
        `;

        tbody.appendChild(row);
    })
}

function editCurso(index) {
    const curso = cursos[index];
    document.getElementById('codigo').value = curso.codigo;
    document.getElementById('nomeCurso').value = curso.nomeCurso;
    document.getElementById('sigla').value = curso.sigla;
    document.getElementById('descricao').value = curso.descricao;
    document.getElementById('coordenador').value = curso.coordenador;
    currentCursoId = index;
    openModal('cursoModal')
}

function deleteCurso(index) {
    if (confirm('Tem certeza que deseja excluir este curso?')) {
        cursos.splice(index, 1);
        renderTabelaCursos();
    }
}

function addCurso(codigo, nomeCurso, sigla, descricao, coordenador) {
    let novoCodigo = 1;

    if(cursos.length > 0) {
        novoCodigo = Math.max(...cursos.map(curso => Number(curso.codigo))) + 1;
    }

    cursos.push({ codigo: novoCodigo, nomeCurso, sigla, descricao, coordenador });


    renderTabelaCursos();
}

const cursoForm = document.getElementById('cursoForm');
cursoForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const codigo = document.getElementById('codigo').value;
    const nomeCurso = document.getElementById('nomeCurso').value;
    const sigla = document.getElementById('sigla').value;
    const descricao = document.getElementById('descricao').value;
    const coordenador = document.getElementById('coordenador').value;
    // inclusão ou alteração
    if (currentCursoId !== null) {
        cursos[currentCursoId] = { codigo, nomeCurso, sigla, descricao, coordenador }
    } else {
        addCurso(codigo, nomeCurso, sigla, descricao, coordenador);
    }
    closeModal('cursoModal');
    renderTabelaCursos();
});

renderCursos();