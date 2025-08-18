public abstract class Animal {
    protected String nome;
    protected int idade;
}

public Animal (nome, int idade) {
    this.nome = nome;
    this.idade= idade;
}

public class Cachorro extends Animal {
    public Cachorro(nome, int idade) {
        super(nome, idade);
    }
}

public class Gato extends Animal {
    public Gato(nome, int idade) {
        super(nome, idade);
    }
}

public class Main {
    public static void main(String[] args) {
        Animal cachorro1 = new Cachorro("Rex", 3);
        Animal gato1 = new Gato("Mimi", 2);
        Animal cachorro2 = new Cachorro("Bolt", 5);
    }
}