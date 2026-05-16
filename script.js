// Mini-fábrica 1: calcular porcentagem
function calcularPorcentagem(total, coladas) {
  return (coladas / total) * 100;
}

// Mini-fábrica 2: calcular faltantes
function calcularFaltantes(total, coladas) {
  return total - coladas;
}

// Mini-fábrica 3: gerar mensagem motivacional (Caixa Preta)
function gerarStatusMensagem(porcentagem) {
  if (porcentagem < 50) {
    return "O álbum está no início, bora trocar!";
  } else if (porcentagem < 100) {
    return "Falta pouco! Mais da metade já foi!";
  } else {
    return "ÁLBUM COMPLETO! Você é um mestre colecionador!";
  }
}



// Função principal: atualizar painel
function atualizarPainel() {
  let total = Number(document.getElementById("total").value);
  let coladas = Number(document.getElementById("coladas").value);
  let repetidas = Number(document.getElementById("repetidas").value);

  let porcentagem = calcularPorcentagem(total, coladas);
  let faltantes = calcularFaltantes(total, coladas);
  let mensagem = gerarStatusMensagem(porcentagem);


  document.getElementById("resultado").innerHTML = `
    <p>Progresso: ${porcentagem.toFixed(2)}%</p>
    <p>Faltam ${faltantes} figurinhas para completar.</p>
    <p>${mensagem}</p>

    <div class="progress-container">
      <div class="progress-bar" id="progressBar"></div>
    </div>
  `;

  // Atualiza a barra de progresso
  document.getElementById("progressBar").style.width = porcentagem + "%";
}
