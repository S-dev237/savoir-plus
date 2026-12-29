package cm.savoirplus.catalogue.entity;

import jakarta.persistence.*;

@Entity
@Table(
    name = "matiere",
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {"classe_id", "nom"})
    }
)
public class Matiere {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nom;

    @ManyToOne
    @JoinColumn(name = "classe_id", nullable = false)
    private Classe classe;

    public Matiere() {
    }

    public Long getId() {
        return id;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public Classe getClasse() {
        return classe;
    }

    public void setClasse(Classe classe) {
        this.classe = classe;
    }
}