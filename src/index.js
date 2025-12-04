// Classe genérica para representar um herói
class Heroi {
    constructor(nome, idade, tipo) {
      this.nome = nome;
      this.idade = idade;
      this.tipo = tipo;
    }
  
    // Método atacar
    atacar() {
      let ataque;
  
      // Estrutura de decisão para definir o ataque conforme o tipo
      switch (this.tipo.toLowerCase()) {
        case "mago":
          ataque = "magia";
          break;
        case "guerreiro":
          ataque = "espada";
          break;
        case "monge":
          ataque = "artes marciais";
          break;
        case "ninja":
          ataque = "shuriken";
          break;
        default:
          ataque = "um ataque desconhecido";
      }
  
      console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
  }
  
  // Função para criar heróis dinamicamente
  function criarHerois() {
    const herois = [
      new Heroi("Merlin", 150, "mago"),
      new Heroi("Arthur", 30, "guerreiro"),
      new Heroi("Shaolin", 40, "monge"),
      new Heroi("Hanzo", 25, "ninja")
    ];
  
    // Laço de repetição para mostrar os ataques
    for (let heroi of herois) {
      heroi.atacar();
    }
  }
  
  // Executa o programa
  criarHerois();