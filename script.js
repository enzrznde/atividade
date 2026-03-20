// TODO: Implemente a função avaliarCandidato() aqui
// Dicas:
// 1. Pegue os valores dos inputs usando getElementById() e .value
// 2. Converta os valores para número usando Number()
// 3. Declare variáveis para armazenar os valores
// 4. Use if/else para verificar os critérios
// 5. Atualize o parágrafo com id="resultado" usando innerHTML
// 6. Adicione a classe apropriada (.apto ou .inapto) usando classList.add()

function avaliarCandidato() {
   let idade = Number(document.getElementById('idade').value);
   let horas = Number(document.getElementById('horas').value);
   let notas = Number(document.getElementById('notas').value);

   let resultado = document.getElementById('resultado');

   if (idade < 25 || idade > 45) {
    resultado.innerText = 'Idade inválida para seguir'
    resultado.classList.add('inapto')    
   } else if (horas < 1000 ) {
       resultado.innerText = 'Horas de voô menor que o necessário'
       resultado.classList.add('inapto')
   } else if (notas < 8) {
       resultado.innerText = 'Nota na avaliação psicológa inapta'
       resultado.classList.add('inapto')
   } else {
       resultado.innerText = 'Você foi aprovado para a próxima fase!'
       resultado.classList.add('apto')
   }
}
