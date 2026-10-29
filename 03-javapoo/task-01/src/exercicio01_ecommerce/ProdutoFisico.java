package exercicio01_ecommerce;

    //0 - Extends é puxar a herença (ex de aula: dev extends func - a classe dev está herdando do func)
    //é dizer produto fisico quer os atributos privates da mamãe

public class ProdutoFisico extends Produto{

    // 1 - Os atributos (private como Cris pediu) são específicos dessa classe,
    // acho que posso usar em promocional tb - conferir na prox. classe

    private double peso; // deixei em float, mas poderia ser int para facilitar
    private double taxaFrete; //sendo o primeiro float esse precisa tb pq irá dar fracionado

    // 2- Construtor primeiro precisamos chamamar mamãe pq começamos com essa info, dps resto
    public ProdutoFisico(String nome, double precoBase, double peso, double taxaFrete) {
        super(nome, precoBase); // chama o construtor da mamãe para guardar esses dados
        this.peso = peso;
        this.taxaFrete = taxaFrete;
    }
    // 3- GET para as demais acessarem

    public double getPeso() {
        return peso;
    }

    public double getTaxaFrete() {
        return taxaFrete;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + (peso * taxaFrete); // preciso do preço final da mamãe + minha caract especial
    }
}

