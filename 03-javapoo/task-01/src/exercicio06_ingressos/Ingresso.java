package exercicio06_ingressos;

public class Ingresso {
    private String nomeEvento;
    private double precoBase;

    public Ingresso(String nomeEvento, double precoBase) {
        this.nomeEvento = nomeEvento;
        this.precoBase = precoBase;
    }

    public String getNomeEvento() {
        return nomeEvento;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public double calcularPrecoFinal() { //método para o cálculo do preço
        return precoBase;
    }

    public void exibirDados() {
        System.out.println("Evento: " + nomeEvento);
        System.out.println("Preço do evento: R$ " + precoBase);
    }
}

