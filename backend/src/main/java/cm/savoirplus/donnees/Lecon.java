package cm.savoirplus.donnees;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

/** Une leçon vidéo. Un brouillon peut être incomplet : la vidéo et la durée sont exigées à la publication. */
@Entity
public class Lecon {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@Column(nullable = false, length = 150)
	private String titre;

	@Column(length = 2000)
	private String description;

	@Column(length = 500)
	private String urlVideo;

	@Column(length = 500)
	private String miniature;

	@Column(name = "duree_s")
	private Integer dureeS;

	@Enumerated(EnumType.STRING)
	@JdbcTypeCode(SqlTypes.VARCHAR)
	@Column(nullable = false, length = 20)
	private StatutLecon statut = StatutLecon.BROUILLON;

	@Column(nullable = false)
	private LocalDateTime dateCreation;

	private LocalDateTime datePublication;

	/** Titre et description normalisés (minuscules, sans accents), pour la recherche. */
	@Column(length = 2500)
	private String texteRecherche;

	@ManyToOne(fetch = FetchType.LAZY, optional = false)
	@JoinColumn(name = "chapitre_id", nullable = false)
	private Chapitre chapitre;

	public Long getId() {
		return id;
	}

	public String getTitre() {
		return titre;
	}

	public void setTitre(String titre) {
		this.titre = titre;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public String getUrlVideo() {
		return urlVideo;
	}

	public void setUrlVideo(String urlVideo) {
		this.urlVideo = urlVideo;
	}

	public String getMiniature() {
		return miniature;
	}

	public void setMiniature(String miniature) {
		this.miniature = miniature;
	}

	public Integer getDureeS() {
		return dureeS;
	}

	public void setDureeS(Integer dureeS) {
		this.dureeS = dureeS;
	}

	public StatutLecon getStatut() {
		return statut;
	}

	public void setStatut(StatutLecon statut) {
		this.statut = statut;
	}

	public LocalDateTime getDateCreation() {
		return dateCreation;
	}

	public void setDateCreation(LocalDateTime dateCreation) {
		this.dateCreation = dateCreation;
	}

	public LocalDateTime getDatePublication() {
		return datePublication;
	}

	public void setDatePublication(LocalDateTime datePublication) {
		this.datePublication = datePublication;
	}

	public String getTexteRecherche() {
		return texteRecherche;
	}

	public void setTexteRecherche(String texteRecherche) {
		this.texteRecherche = texteRecherche;
	}

	public Chapitre getChapitre() {
		return chapitre;
	}

	public void setChapitre(Chapitre chapitre) {
		this.chapitre = chapitre;
	}

}
