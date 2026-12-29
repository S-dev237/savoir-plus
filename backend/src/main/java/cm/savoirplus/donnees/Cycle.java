package cm.savoirplus.donnees;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

/** Un cycle d'un système éducatif, par exemple le premier cycle du secondaire. */
@Entity
public class Cycle {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@Column(nullable = false, length = 150)
	private String nom;

	@Column(nullable = false)
	private int ordre;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "systeme_id", nullable = false)
	private SystemeEducatif systeme;

	public Long getId() {
		return id;
	}

	public String getNom() {
		return nom;
	}

	public void setNom(String nom) {
		this.nom = nom;
	}

	public int getOrdre() {
		return ordre;
	}

	public void setOrdre(int ordre) {
		this.ordre = ordre;
	}

	public SystemeEducatif getSysteme() {
		return systeme;
	}

	public void setSysteme(SystemeEducatif systeme) {
		this.systeme = systeme;
	}

}
