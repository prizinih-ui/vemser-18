package exercicio03_rpg;

public class Guerreiro  extends Personagem {
    private int armadura;

    public Guerreiro(String nome, int vida, int nivel,int armadura) {
        super(nome, vida, nivel);
        this.armadura = armadura;
    }

    public int getArmadura() {
        return armadura;
    }

    @Override
    public void receberDano(int dano) {
        int danoReduzido = dano - armadura;
        if (danoReduzido < 0) {
            danoReduzido = 0;
        }
        System.out.println(getNome() + " bloqueou o dano com a armadura!");
        super.receberDano(danoReduzido);
    }
}