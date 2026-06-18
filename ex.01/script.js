let aluno = prompt("Digite o nome do aluno:");
let nota1 = parseFloat(prompt("Qual a primeira nota?"));
let nota2 = parseFloat(prompt("Qual a primeira nota?"));
let nota3 = parseFloat(prompt("Qual a primeira nota?"));
let media = (nota1 + nota2 + nota3) / 3;

if(media > 7){
    alert(`As notas do aluno, ${aluno} foram Nota 1: ${nota1}\n Nota 2: ${nota2}\n Nota 3: ${nota3}\nA média do ${aluno}, é: ${media}\nAprovado`);
} else {
    alert(`As notas do aluno, ${aluno} foram Nota 1: ${nota1}\n Nota 2: ${nota2}\n Nota 3: ${nota3}\nA média do aluno ${aluno}, é: ${media}\nReprovado`);
}