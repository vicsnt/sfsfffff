
class Heroi {
  static TIPOS_VALIDOS = ["mago", "guerreiro", "monge", "ninja"];

  constructor(nome, idade, tipo) {

    const nomeNorm = String(nome ?? "").trim();
    const tipoNorm = String(tipo ?? "").toLowerCase().trim();

    
    if (nomeNorm.length < 2) {
      throw new Error(`nome inválido: "${nome}" (mín. 2 caracteres)`);
    }
    if (!Number.isInteger(idade) || idade < 1 || idade > 120) {
      throw new Error(`idade inválida: ${idade} (use inteiro entre 1 e 120)`);
    }
    if (!Heroi.TIPOS_VALIDOS.includes(tipoNorm)) {
      throw new Error(
        `tipo inválido: "${tipo}". Use: ${Heroi.TIPOS_VALIDOS.join(", ")}`
      );
    }

    
    this.nome = nomeNorm;
    this.idade = idade;
    this.tipo = tipoNorm;
  }

  
  atacar() {
    const ataquesPorTipo = {
      mago: "magia",
      guerreiro: "espada",
      monge: "artes marciais",
      ninja: "shuriken",
    };

    const ataque = ataquesPorTipo[this.tipo];


    if (!ataque) {
      console.log(`tipo "${this.tipo}" não suportado`);
      return;
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

const herois = [
  new Heroi("Akira", 25, "mago"),
  new Heroi("Brutus", 30, "guerreiro"),
  new Heroi("Li Mei", 22, "monge"),
  new Heroi("Kage", 28, "ninja"),
];


for (const h of herois) {
  h.atacar();
}



