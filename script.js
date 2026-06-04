// Seleciona todos os checkboxes dentro do card
const switches = document.querySelectorAll('.toggle-switch input');

switches.forEach(item => {
    item.addEventListener('change', (event) => {
        const id = event.target.id;
        const status = event.target.checked ? 'Ativado' : 'Desativado';
        
        // Log no console para teste
        console.log(`Configuração: ${id} agora está ${status}`);
        
        // Aqui você poderia enviar essa informação para um servidor
        // ou mudar algo na interface do usuário.
    });
});
