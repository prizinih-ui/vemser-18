package exercicio02_concessionaria;

public class Caminhao extends Veiculo {
    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase, double capacidadeCargaToneladas, int quantidadeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;

    }

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }

    @Override
    public double calcularImposto() {
        double imposto = getPrecoBase() * 0.01; // 1% caminhões no RS
        if (quantidadeEixos > 2 || capacidadeCargaToneladas > 30) { // Google disse que caminhão leva entre 3 -74 toneladas então coloquei se tiver eixos ou carga tem extra
            imposto += 5000;                     // coloquei 30 por vozes da minha cabeça pt.02
        }
        return imposto;                         // devolve o valor
    }

    //pensei em unir regras com ou (aprendizado de Python) procurei no google como fazer
    //Correção do claude não preciso trocar o nome da variável imposto, ela não se mistura, só precisa ser único dentro do método
    //Claude  que eu criasse static private ao invés de numeros soltos - observar para deixar claro no futuro.
    //Fazendo isso terceiro que lesse meu código saberia  que é limite de carga, alíquota e limtie de eixo

    @Override
    public void exibirDados() {
        super.exibirDados();            // reaproveita: imprime marca, modelo, ano e preço
        System.out.println("Eixos: " + quantidadeEixos);                                // dado extra do carro e determinador do imposto
        System.out.println("Capacidade de toneladas: " + capacidadeCargaToneladas);

    }
}

