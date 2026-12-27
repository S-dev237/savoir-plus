package cm.savoirplus.donnees;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.time.LocalDateTime;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceException;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

/** Les entités et V1__schema.sql vont ensemble, et la base refuse ce que le MCD interdit. */
@SpringBootTest
@Transactional
class SchemaTest {

	private static final LocalDateTime DATE = LocalDateTime.of(2026, 12, 27, 10, 0);

	@Autowired
	private EntityManager em;

	private Classe classe;
	private Lecon lecon;
	private Utilisateur eleve;

	@BeforeEach
	void creerLeModeleDeBase() {
		SystemeEducatif systeme = new SystemeEducatif();
		systeme.setNom("Système de test");
		systeme.setCode("TEST");
		em.persist(systeme);

		Cycle cycle = new Cycle();
		cycle.setNom("Second cycle");
		cycle.setOrdre(1);
		cycle.setSysteme(systeme);
		em.persist(cycle);

		classe = new Classe();
		classe.setNom("Terminale C");
		classe.setOrdre(1);
		classe.setCycle(cycle);
		em.persist(classe);

		Matiere matiere = new Matiere();
		matiere.setNom("Mathématiques");
		matiere.setClasse(classe);
		em.persist(matiere);

		Chapitre chapitre = new Chapitre();
		chapitre.setTitre("Géométrie");
		chapitre.setOrdre(1);
		chapitre.setMatiere(matiere);
		em.persist(chapitre);

		lecon = new Lecon();
		lecon.setTitre("Le barycentre");
		lecon.setDateCreation(DATE);
		lecon.setChapitre(chapitre);
		em.persist(lecon);

		eleve = utilisateur("eleve@schema.test", Role.ELEVE, classe);
		em.persist(eleve);
		em.flush();
	}

	@Test
	void uneLeconSansVideoEstUnBrouillonRattacheATouteLArborescence() {
		em.clear();

		Lecon relue = em.find(Lecon.class, lecon.getId());

		assertThat(relue.getStatut()).isEqualTo(StatutLecon.BROUILLON);
		assertThat(relue.getDureeS()).isNull();
		assertThat(relue.getDatePublication()).isNull();
		assertThat(relue.getChapitre().getMatiere().getClasse().getCycle().getSysteme().getCode()).isEqualTo("TEST");
	}

	@Test
	void enregistreLesActionsDunEleveSurUneLecon() {
		Visionnage visionnage = new Visionnage();
		visionnage.setPositionS(90);
		visionnage.setDateDerniereLecture(DATE);
		visionnage.setUtilisateur(eleve);
		visionnage.setLecon(lecon);
		em.persist(visionnage);

		Enregistrement enregistrement = new Enregistrement();
		enregistrement.setDateAjout(DATE);
		enregistrement.setUtilisateur(eleve);
		enregistrement.setLecon(lecon);
		em.persist(enregistrement);

		Commentaire commentaire = new Commentaire();
		commentaire.setContenu("é".repeat(500));
		commentaire.setDateCreation(DATE);
		commentaire.setUtilisateur(eleve);
		commentaire.setLecon(lecon);
		em.persist(commentaire);

		em.persist(jaime());
		em.flush();
		em.clear();

		Visionnage relu = em.find(Visionnage.class, visionnage.getId());
		assertThat(relu.getPositionS()).isEqualTo(90);
		assertThat(relu.isTerminee()).isFalse();
		assertThat(relu.getDateDerniereLecture()).isEqualTo(DATE);
		assertThat(em.find(Commentaire.class, commentaire.getId()).getContenu()).hasSize(500);
	}

	@Test
	void refuseDeuxJaimeDuMemeEleveSurLaMemeLecon() {
		em.persist(jaime());

		assertThatThrownBy(() -> {
			em.persist(jaime());
			em.flush();
		}).isInstanceOf(PersistenceException.class).hasMessageContaining("uk_jaime");
	}

	@Test
	void refuseDeuxComptesAvecLeMemeEmail() {
		assertThatThrownBy(() -> {
			em.persist(utilisateur("eleve@schema.test", Role.ELEVE, classe));
			em.flush();
		}).isInstanceOf(PersistenceException.class).hasMessageContaining("uk_utilisateur_email");
	}

	@Test
	void unAdministrateurNaPasDeClasse() {
		em.persist(utilisateur("admin@schema.test", Role.ADMIN, null));
		em.flush();

		assertThatThrownBy(() -> {
			em.persist(utilisateur("admin2@schema.test", Role.ADMIN, classe));
			em.flush();
		}).isInstanceOf(PersistenceException.class).hasMessageContaining("ck_utilisateur_admin_sans_classe");
	}

	private Jaime jaime() {
		Jaime jaime = new Jaime();
		jaime.setDateAjout(DATE);
		jaime.setUtilisateur(eleve);
		jaime.setLecon(lecon);
		return jaime;
	}

	private static Utilisateur utilisateur(String email, Role role, Classe classe) {
		Utilisateur u = new Utilisateur();
		u.setNom("Awa");
		u.setEmail(email);
		u.setMotDePasseHash("hash");
		u.setRole(role);
		u.setDateInscription(DATE);
		u.setClasse(classe);
		return u;
	}

}
