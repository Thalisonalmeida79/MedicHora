const inputNome = document.getElementById("nome");
const inputEmail = document.getElementById("email");
const inputMedicamento = document.getElementById("medicamento");
const inputData = document.getElementById("data");

const keyNome = "mh-nome";
const keyEmail= "mh-email";
const keyMedicamento= "mh-medicamento";
const keyData= "mh-data";

function salvarNome() {
    localStorage.setItem("mh-nome", inputNome.value);
}

function salvarEmail() {
    localStorage.setItem("mh-email", inputEmail.value);
}
function salvarMedicamento() {
    localStorage.setItem("mh-medicamento", inputMedicamento.value);
}

function salvarData() {
    localStorage.setItem("mh-data", inputData.value);
}

inputNome.addEventListener("input", salvarNome);
inputEmail.addEventListener("input", salvarEmail);
inputMedicamento.addEventListener("input", salvarMedicamento);
inputData.addEventListener("input", salvarData);




function carregarDados() {
const nomeSalvo = localStorage.getItem("mh-nome");
const emailSalvo = localStorage.getItem("mh-email");
const medicamentoSalvo = localStorage.getItem("mh-medicamento");
const dataSalva = localStorage.getItem("mh-data");

if (nomeSalvo !== null) {
    inputNome.value = nomeSalvo;
}

if (emailSalvo !== null) {
    inputEmail.value = emailSalvo;
}

if (medicamentoSalvo !== null) {
    inputMedicamento.value = medicamentoSalvo;
}

if (dataSalva !== null){
    inputData.value = dataSalva;
}
}

function resetar(){
    localStorage.clear;
}

//resetar();
carregarDados();