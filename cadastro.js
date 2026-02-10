const form = document.getElementById('registerForm');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    alert('Cadastro enviado com sucesso! 🚀');

    form.reset();
});
