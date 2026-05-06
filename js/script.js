const peso = 80;
    const altura = 1.80;

    const imc = peso / (altura * altura);
    let classificacao = '';

    if (imc < 18.5) {
        classificacao = 'Baixo peso';
    } else if (imc >= 18.5 && imc <= 24.99) {
        classificacao = 'Normal';
    } else if (imc >= 25 && imc <= 29.99) {
        classificacao = 'Sobrepeso';
    } else {
        classificacao = 'Obesidade';
    }
    const resultado = document.getElementById('resultado');
    resultado.textContent = `Peso: ${peso} kg , Altura: ${altura} m , IMC: ${imc.toFixed(2)} (${classificacao})`;
