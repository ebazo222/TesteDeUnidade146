const fs = require('fs') // biblioteca do sistema de Arquivos
const path = require('path') // biblioteca de leitura de caminhos no disco


const calculadora = require ('../src/Calculadora')

test('somar 2 + 3', () => {
  // AAA (Arrange, Act, Assert)
  // Configura, Executa, Verifica

  // Arrange - Configura
  const numeroA = 2
  const numeroB = 3
  const resultado_esperado = 5
  // Act - Executa
  const resultado_actual= calculadora.somar_dois_numeros(numeroA, numeroB)

  // Assert - Verifica
  expect(resultado_actual).toBe(resultado_esperado)
})

test('subtrair 7 - 5', () => {
const numeroA = 7
const numeroB = 5
const resultado_esperado = 2
const resultado_actual = calculadora.subtrair_dois_numeros(numeroA, numeroB)
expect(resultado_actual).toBe(resultado_esperado)
}) 

test('multiplicar 7 * 5', () => {
  const numeroA = 7
const numeroB = 5
const resultado_esperado = 35
const resultado_actual = calculadora.multiplicar_dois_numeros(numeroA, numeroB)
expect(resultado_actual).toBe(resultado_esperado)
})

test('dividir 81 / 9', () => {
  const numeroA = 81
const numeroB = 9
const resultado_esperado = 9
const resultado_actual = calculadora.dividir_dois_numeros(numeroA, numeroB)
expect(resultado_actual).toBe(resultado_esperado)
})

test ('dividir por zero deve apresentar mensagem de erro', () =>{
  const numeroA = 81
  const numeroB = 0
  const resultado_esperado = "Divisão por zero não permitida"

  expect(() => {
    calculadora.dividir_dois_numeros(numeroA, numeroB)
  }).toThrow(resultado_esperado)

})

// Teste da soma utilizando dados de uma lista

test.each([
  [5, 6, 11],
  [0, 3, 3],
  [-4, 7, 3],
  [-8, -4, -12],
  [1.5, 3.5, 5],
  
]) ('somar %i + %i = %i', (numeroA, numeroB, resultado_esperado) => {
  // Arrange - configura --> lista fornecida acima, no test.each
  // Act - Executa
  const resultado_actual = calculadora.somar_dois_numeros(numeroA, numeroB)
 expect (resultado_actual).toBe(resultado_esperado)
})


// Teste de soma utilizando dados de um arquivo csv

// Lê e prepara a massa de teste a partir do csv
const caminhoCSV = path.join(__dirname, 'massa_soma.csv')
const conteudoCSV = fs.readFileSync(caminhoCSV, 'utf-8')

// Gera um array / matriz com os dados de teste
const matriz = conteudoCSV
.trim()      // remover espaços em branco
.split('\n') // quebrar em linhas
.slice(1)    // remove a linha 1 = cabeçalho
// dividir a linha em celulas, utilizando o 
// caracter separador como identificador
.map((linha) => linha.split(',').map(Number))

// Teste em si
test.each(matriz)('somar %i + %i = %i', (numeroA, numeroB, resultado_esperado) =>{

  const resultado_actual = calculadora.somar_dois_numeros(numeroA, numeroB)
  expect(resultado_actual).toBe(resultado_esperado)
})