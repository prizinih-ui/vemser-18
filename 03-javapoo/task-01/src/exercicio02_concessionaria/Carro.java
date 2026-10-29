package exercicio02_concessionaria;

public class Carro extends Veiculo {

    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao,precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }
    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public boolean isTemArCondicionado() {//Em booleano não é GET
        return temArCondicionado;
    }

    @Override
    public double calcularTaxa() {
        double taxa = 0;
        if (temArCondicionado) {
            taxa += 1000;
        }
        return taxa;
    }

    @Override                           //puxa mamãe o imposto 3% no RS
    public double calcularImposto() {
        double imposto = getPrecoBase() * 0.03; // 3% carros no RS
        if (quantidadePortas>2) {
            imposto += 1000;                     // adicional se for +2 portas (fontes vozes da minha cabeça)
        }
        return imposto;                         // devolve o valor para quem chamou
    }

    @Override
    public void exibirDados() {
        super.exibirDados();            // reaproveita: imprime marca, modelo, ano e preço
        System.out.println("Portas: " + quantidadePortas);                                // dado extra do carro e determinador do imposto
        System.out.println("Ar-condicionado: " + (temArCondicionado ? "Sim" : "Não"));
    }
}




