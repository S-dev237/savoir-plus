package cm.savoirplus.catalogue.entity;

import jakarta.persistence.*;

@Entity
@Table(
    name = "cycle",
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {"systeme_id", "nom"})
    }
)
public class Cycle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nom;

    @Column(nullable = false)
    private Integer ordre;

    @ManyToOne
    @JoinColumn(name = "systeme_id", nullable = false)
    private SystemeEducatif systemeEducatif;

    public Cycle() {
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

    public Integer getOrdre() {
        return ordre;
    }

    public void setOrdre(Integer ordre) {
        this.ordre = ordre;
    }

    public SystemeEducatif getSystemeEducatif() {
        return systemeEducatif;
    }

    public void setSystemeEducatif(SystemeEducatif systemeEducatif) {
        this.systemeEducatif = systemeEducatif;
    }
}