const openComo = document.getElementById('openComoFunciona');
const modalComo = document.getElementById('comoFuncionaModal');
const closeComo = document.getElementById('closeComoFunciona');

openComo.onclick = () => {
    modalComo.classList.add('active');
};

closeComo.onclick = () => {
    modalComo.classList.remove('active');
};

modalComo.onclick = (e) => {
    if (e.target === modalComo) {
        modalComo.classList.remove('active');
    }
};
