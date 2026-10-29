package exercicio03_rpg;

public class Personagem {
    private String nome;
    private int vida;
    private int nivel;

    public Personagem(String nome, int vida, int nivel) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
    }
    public String getNome() {
        return nome;
    }
    public int getVida() {
        return vida;
    }
    public int getNivel() {
        return nivel;
    }
    public void atacar(Personagem alvo) {
        System.out.println(nome + " ataca " + alvo.getNome() + "!");
        alvo.receberDano(10); // ataque padrão da mãe
    }

    public void receberDano(int dano) {
        if (dano > 0) {
            vida -= dano;
            if (vida < 0) {
                vida = 0;
            }
            System.out.println(nome + " recebeu " + dano + " de dano. Resta apenas:  " + vida + " !Cuidado nas próximas jogadas");
            if (vida == 0) {
                System.out.println(nome + " GAME OVER!");
            }
        }
    }
    public boolean estaVivo() {
        return vida > 0;
    }
}
