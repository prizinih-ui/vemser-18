package exercicio06_ingressos;

public class IngressoMeia extends Ingresso {
    private boolean documentoComprobatorio; //Troquei de string para booleano, espero que não tenha problema. Na hora de fazer achei que
    // ficaria mais parecido com o que tem nos sites de evento
    private String documentoTipo;// Coloquei esse tópico para cumprir o requisito de string
    private double percentualDesconto = 0.5;

    public IngressoMeia(String nomeEvento, double precoBase, boolean documentoComprobatorio, String documentoTipo, double percentualDesconto) {
        super(nomeEvento, precoBase);
        this.documentoComprobatorio = documentoComprobatorio;
        this.documentoTipo = documentoTipo;
        this.percentualDesconto = percentualDesconto;
    }

    public String getDocumentoTipo() {
        return documentoTipo;
    }

    public double getPercentualDesconto() {
        return percentualDesconto;
    }

    public boolean getDocumentoComprobatorio() {
        return documentoComprobatorio;
    }

    @Override
    public double calcularPrecoFinal() {
        double total = getPrecoBase();
        if (documentoComprobatorio) {
            total -= getPrecoBase() * percentualDesconto;
        }
        return total;
    }

    @Override
    public void exibirDados() {
        super.exibirDados();
        if (documentoComprobatorio) {
            System.out.println("Tem comprovante de Meia-entrada? Sim - Tipo: " + documentoTipo);
        } else {
            System.out.println("Sem comprovação de Meia-entrada");
        }
    }
}

