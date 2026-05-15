let mouseX = 0, mouseY = 0;

// Captura movimento do Mouse (PC) ou Touch (Celular)
const capturarMovimento = (e) => {
    const point = e.touches ? e.touches[0] : e;
    mouseX = point.clientX;
    mouseY = point.clientY;
};
window.addEventListener('mousemove', capturarMovimento);
window.addEventListener('touchmove', capturarMovimento);

async function iniciarFluxo() {
    const btn = document.getElementById('btnAction');
    const status = document.getElementById('status-text');
    const verdict = document.getElementById('final-verdict');
    const barSim = document.getElementById('bar-sim');
    const barNao = document.getElementById('bar-nao');
    const dispSim = document.getElementById('resSim');
    const dispNao = document.getElementById('resNao');

    btn.disabled = true;
    verdict.innerText = "";
    status.innerText = "SINTONIZANDO VÁCUO QUÂNTICO...";

    let qNoise = [];
    try {
        // Busca entropia real da Austrália (ANU)
        const response = await fetch('https://qrng.anu.edu.au/API/jsonI.php?length=50&type=uint8');
        const data = await response.json();
        qNoise = data.data;
    } catch(e) { console.log("Modo Bio-Entropia Ativado"); }

    let totalAmostras = 1000000;
    let sim = 0;

    status.innerHTML = "<b>MOVA O DEDO OU MOUSE FRENÉTICAMENTE</b><br>Sua intenção está colapsando a onda agora!";

    for (let i = 0; i < totalAmostras; i++) {
        let t = performance.now();
        let q = qNoise[i % 50] || 0;
        
        // A "Equação do Observador": Tempo + Espaço + Vácuo
        let soma = t + mouseX + mouseY + q;
        
        // Colapso de Paridade
        if (Math.floor(soma * 1000000) % 2 === 0) {
            sim++;
        }

        // Atualiza a barra visual em blocos para não travar
        if (i % 20000 === 0) {
            let progresso = (sim / (i + 1)) * 100;
            barSim.style.width = progresso + "%";
            barNao.style.width = (100 - progresso) + "%";
            dispSim.innerText = progresso.toFixed(1) + "%";
            dispNao.innerText = (100 - progresso).toFixed(1) + "%";
            await new Promise(r => setTimeout(r, 0)); 
        }
    }

    let percFinalSim = (sim / totalAmostras) * 100;
    let percFinalNao = 100 - percFinalSim;

    dispSim.innerText = percFinalSim.toFixed(3) + "%";
    dispNao.innerText = percFinalNao.toFixed(3) + "%";
    status.innerText = "REALIDADE CONSOLIDADA";
    
    // Análise de Desvio Quântico
    if (Math.abs(percFinalSim - 50) > 0.1) {
        verdict.innerHTML = "<b>ANOMALIA DETECTADA!</b><br>A intenção alterou a probabilidade clássica.";
    } else {
        verdict.innerText = "RESULTADO DENTRO DA MÉDIA ESTATÍSTICA.";
    }

    btn.innerText = "REPETIR EXPERIMENTO";
    btn.disabled = false;
    btn.onclick = () => location.reload();
}