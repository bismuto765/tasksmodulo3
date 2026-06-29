# 📚 Exercícios de JavaScript – Estruturas de Dados e Objetos

Este repositório contém exercícios desenvolvidos em JavaScript com foco em:

* Objetos
* Arrays de Objetos
* Laços de Repetição (`for...in`, `for...of`, `forEach`)
* Pilhas (Stack)
* Filas (Queue)
* Listas Ligadas (Linked Lists)
* Entrada de dados com `prompt-sync`

## 🚀 Como Executar

### 1. Instale o Node.js

Baixe e instale o Node.js em:
https://nodejs.org

### 2. Instale o prompt-sync

No terminal, execute:

```bash
npm install prompt-sync
```

### 3. Execute um exercício

```bash
node nome-do-arquivo.js
```

Exemplo:

```bash
node produto.js
```

---

# 📋 Exercícios Desenvolvidos

## 1. Produto com Desconto

Criação de um objeto contendo:

* Nome
* Preço
* Categoria
* Quantidade em estoque

Funcionalidades:

* Exibição das propriedades usando `for...in`
* Adição de desconto
* Cálculo do preço final

---

## 2. Personagens de Jogo

Criação de dois personagens contendo:

* Nome
* Vida
* Ataque
* Defesa

Funcionalidades:

* Comparação de atributos
* Cálculo do poder total
* Identificação do personagem mais forte

---

## 3. Funcionário e Bônus

Objeto representando um funcionário contendo:

* Nome
* Cargo
* Salário
* Anos de experiência

Funcionalidades:

* Exibição dos dados
* Cálculo automático do bônus anual

---

## 4. Inventário de Jogo

Objeto representando itens de um jogador:

Exemplos:

* Espada
* Poção
* Escudo

Funcionalidades:

* Listagem completa do inventário
* Uso de itens
* Controle de quantidade disponível

---

## 5. Controle de Orçamento

Controle financeiro com categorias:

* Alimentação
* Transporte
* Lazer
* Saúde

Funcionalidades:

* Comparação entre valor planejado e gasto
* Cálculo do saldo mensal

---

## 6. Lista de Músicas

Array de objetos contendo:

* Título
* Artista
* Duração

Funcionalidades:

* Exibição formatada das músicas
* Soma da duração total da playlist

---

## 7. Sistema de Notas

Array contendo:

* Nome do aluno
* Nota

Funcionalidades:

* Classificação em:

  * Aprovado
  * Recuperação
  * Reprovado
* Média dos aprovados
* Média dos reprovados

---

## 8. Controle de Estoque

Array de produtos contendo:

* Nome
* Preço
* Quantidade

Funcionalidades:

* Cálculo do valor em estoque por produto
* Valor total do estoque

---

## 9. Agenda de Contatos

Array de objetos contendo:

* Nome
* Telefone
* E-mail

Funcionalidades:

* Listagem completa dos contatos
* Busca por nome

---

## 10. Histórico do Navegador (Pilha)

Implementação de uma pilha usando array.

Operações:

* `visitar()`
* `voltar()`
* `paginaAtual()`

Conceitos:

* `push()`
* `pop()`
* Peek

---

## 11. Atendimento da Clínica (Fila)

Implementação de uma fila usando array.

Operações:

* `chegarPaciente()`
* `chamarProximo()`
* `exibirFila()`

Conceitos:

* `push()`
* `shift()`

---

## 12. Gerenciador de Tarefas (Lista Ligada)

Implementação de uma lista ligada simples utilizando nós.

Estrutura:

```javascript
{
  valor,
  proximo
}
```

Operações:

* Adicionar tarefa
* Remover tarefa
* Exibir tarefas

Conceitos:

* Nós
* Ponteiros
* Percurso da lista

---

# 🛠️ Tecnologias Utilizadas

* JavaScript (ES6+)
* Node.js
* prompt-sync

---

# 👨‍💻 Autor

Desenvolvido por Renan Estrela como prática de lógica de programação, estruturas de dados e manipulação de objetos em JavaScript.
