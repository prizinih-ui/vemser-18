package exercicio03_rpg;

public class Mago extends Personagem {

    private static final int custoMana = 20;
    private static final int danoMana = 30;
    private static final int danoFraco = 5;

    private int mana;

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    //Mesma lógica do sacar, vai ir diminuindo
    public void ataqueEspecial(Personagem alvo) {
        if (mana >= custoMana) {
            mana -= custoMana;
            System.out.println(getNome() + " lança ataque especial! Gera um dano de  " + danoMana + " no adversário");
            alvo.receberDano(calcularDano(danoMana));
        } else {
            System.out.println(getNome() + " está sem mana suficiente! Não consegue fazer o ataque");
        }
    }

        @Override
        public void atacar (Personagem alvo){
            if (mana >= custoMana) {
                ataqueEspecial(alvo);   //Se tenho mana mando bala
            } else {
                System.out.println(getNome() + " estava sem mana e usa apenas uma varinha da Tinker Bell");
                alvo.receberDano(calcularDano(danoFraco));
            }
        }
    }


