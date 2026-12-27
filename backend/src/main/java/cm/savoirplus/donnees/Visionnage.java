package cm.savoirplus.donnees;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

/** Où un utilisateur s'est arrêté dans une leçon : une seule ligne par couple utilisateur-leçon. */
@Entity
public class Visionnage {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@Column(name = "position_s", nullable = false)
	private int positionS;

	@Column(nullable = false)
	private boolean terminee;

	@Column(nullable = false)
	private LocalDateTime dateDerniereLecture;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "utilisateur_id", nullable = false)
	private Utilisateur utilisateur;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "lecon_id", nullable = false)
	private Lecon lecon;

	public Long getId() {
		return id;
	}

	public int getPositionS() {
		return positionS;
	}

	public void setPositionS(int positionS) {
		this.positionS = positionS;
	}

	public boolean isTerminee() {
		return terminee;
	}

	public void setTerminee(boolean terminee) {
		this.terminee = terminee;
	}

	public LocalDateTime getDateDerniereLecture() {
		return dateDerniereLecture;
	}

	public void setDateDerniereLecture(LocalDateTime dateDerniereLecture) {
		this.dateDerniereLecture = dateDerniereLecture;
	}

	public Utilisateur getUtilisateur() {
		return utilisateur;
	}

	public void setUtilisateur(Utilisateur utilisateur) {
		this.utilisateur = utilisateur;
	}

	public Lecon getLecon() {
		return lecon;
	}

	public void setLecon(Lecon lecon) {
		this.lecon = lecon;
	}

}
