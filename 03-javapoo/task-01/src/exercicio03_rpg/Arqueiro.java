package exercicio03_rpg;

public class Arqueiro extends Personagem {

    private static final double acertoCritico = 0.5; // confio no meu gavião arqueiro
    private static final int danoSimples = 10;
    private static final int potencializadorAtaque = 3;       // quintúplo porque o arqueiro é meu

    public Arqueiro(String nome, int vida, int nivel) {
        super(nome, vida, nivel); // não tem atributo novo: as regras são constantes
    }

    @Override
    public void atacar(Personagem alvo) {
        if (Math.random() < acertoCritico) { //traz a aleatoriedade como no Python
            System.out.println("O ataque de " + getNome() + " foi crítico!");
            alvo.receberDano(calcularDano(danoSimples * potencializadorAtaque));
        } else {
            System.out.println(getNome() + " atira uma flecha simples de cupido, não é crítico");
            alvo.receberDano(danoSimples);
        }
    }
}