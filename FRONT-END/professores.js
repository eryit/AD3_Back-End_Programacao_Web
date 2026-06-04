let professores = [];

let currentProfessorId = null;

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

const btAddProfessor = document.getElementById('addProfessor');
btAddProfessor.addEventListener('click', function () {
    currentProfessorId = null;
    document.getElementById('professorForm').reset();
    openModal('professorModal');
})


document.querySelectorAll('.close').forEach(function (closeBtn) {
    closeBtn.addEventListener('click', function () {
        closeModal('professorModal')
    })
})

// Funções para Professores
function renderProfessores() {
    const tbody = document.querySelector("#professoresTable tbody")
    tbody.innerHTML = '';

    fetch('http://localhost:3000/professores')
    .then(response => response.json())
    .then(dados => {
        //Faça algo com os dados recebidos
        professores = dados;

        renderTabelaProfessores();

    })
}

function renderTabelaProfessores() {
    const tbody = document.querySelector("#professoresTable tbody");

    tbody.innerHTML = '';

    professores.forEach((professor, index) => {
        const row = document.createElement('tr');

        row.innerHTML = ` 
            <td>${professor.codigo}</td>
            <td>${professor.nomeProfessor}</td>
            <td>${professor.emailProfessor}</td>
            <td> 
                <button onclick="editProfessor(${index})">Editar</button>
                <button onclick="deleteProfessor(${index})">Excluir</button>
            </td>
        `;

        tbody.appendChild(row);
    })
}

function editProfessor(index) {
    const professor = professores[index];
    document.getElementById('codigo').value = professor.codigo;
    document.getElementById('nomeProfessor').value = professor.nomeProfessor;
    document.getElementById('emailProfessor').value = professor.emailProfessor;
    currentProfessorId = index;
    openModal('professorModal')
}

function deleteProfessor(index) {
    if (confirm('Tem certeza que deseja excluir este professor?')) {
        professores.splice(index, 1);
        renderTabelaProfessores();
    }
}

function addProfessor(codigo, nomeProfessor, emailProfessor) {
    let novoCodigo = 1;

    if(professores.length > 0) {
        novoCodigo = Math.max(...professores.map(professor => Number(professor.codigo))) + 1;
    }
    professores.push({ codigo: novoCodigo, nomeProfessor, emailProfessor });

    
    renderTabelaProfessores();
}

const professorForm = document.getElementById('professorForm');
professorForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const codigo = document.getElementById('codigo').value;
    const nomeProfessor = document.getElementById('nomeProfessor').value;
    const emailProfessor = document.getElementById('emailProfessor').value;
    // inclusão ou alteração
    if (currentProfessorId !== null) {
        professores[currentProfessorId] = { codigo, nomeProfessor, emailProfessor }
    } else {
        addProfessor(codigo, nomeProfessor, emailProfessor);
    }
    closeModal('professorModal');
    renderTabelaProfessores();
});

renderProfessores();