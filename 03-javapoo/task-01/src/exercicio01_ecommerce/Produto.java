package exercicio01_ecommerce;

//0- O próprio JAVA me trouxe quando eu criei JAVA CLASS é para determinar de qual classe
//por isso abre { - PUBLIC qq classe pode ter acesso

public class Produto {

//1- PUBLIC acessível por qq classe - PRIVATE somente dentro da sua classe

    private String nome; //ATRIBUTOS - privados para usar gettes (desafio da cris)
    private double precoBase;

// 2- TIPOS PRIMITIVOS: mais rápidos usam menos memória pois armazena direto na variável
// INT - inteiro; DOUBLE - float do python; CHAR - caracter simples; BOOLEAN - true or false

// 3- CONSTRUTOR - qdo tem um novo produto ele "constroi" a tua listagem de novo produto.
// Será acionado a cada novo produto this.nome = nome recebe nome

    public Produto(String nome, double precoBase) {
        this.nome = nome;
        this.precoBase = precoBase;
    }

    // 4- A Cris pediu para que os atributos das classes sejam privados, mas nome e preço base são
//para todas as subclasse, por isso para que as demais acessem usamos o GET
    public String getNome() {
        return nome;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public double calcularPrecoFinal() { //método para o cálculo do preço
        return precoBase;
    }
}

