package cm.savoirplus.seed;

import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class CatalogueSeeder implements CommandLineRunner {

    private final JdbcTemplate jdbcTemplate;

    public CatalogueSeeder(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void run(String... args) {

        System.out.println("Initialisation du catalogue...");

        // 1. Systèmes éducatifs
        insererSystemeEducatif("Système éducatif francophone", "FR");
        insererSystemeEducatif("Système éducatif anglophone", "EN");

        // 2. Cycles francophones
        insererCycle("Maternelle", 1, "FR");
        insererCycle("Primaire", 2, "FR");
        insererCycle("Secondaire", 3, "FR");

        // 3. Cycles anglophones
        insererCycle("Nursery", 1, "EN");
        insererCycle("Primary", 2, "EN");
        insererCycle("Secondary", 3, "EN");

        // 4. Classes du primaire
        insererClasse("SIL", 1, "Primaire", "FR");
        insererClasse("CP", 2, "Primaire", "FR");
        insererClasse("CE1", 3, "Primaire", "FR");
        insererClasse("CE2", 4, "Primaire", "FR");
        insererClasse("CM1", 5, "Primaire", "FR");
        insererClasse("CM2", 6, "Primaire", "FR");

        // 5. Classes du secondaire
        insererClasse("6e", 1, "Secondaire", "FR");
        insererClasse("5e", 2, "Secondaire", "FR");
        insererClasse("4e", 3, "Secondaire", "FR");
        insererClasse("3e", 4, "Secondaire", "FR");
        insererClasse("2nde", 5, "Secondaire", "FR");
        insererClasse("1ère", 6, "Secondaire", "FR");
        insererClasse("Terminale", 7, "Secondaire", "FR");

        // 6. Matières de la classe de 6e
        insererMatiere("Mathématiques", "6e", "Secondaire", "FR");
        insererMatiere("Français", "6e", "Secondaire", "FR");
        insererMatiere("Anglais", "6e", "Secondaire", "FR");
        insererMatiere("Informatique", "6e", "Secondaire", "FR");
        insererMatiere("Sciences physiques", "6e", "Secondaire", "FR");
        insererMatiere("SVT", "6e", "Secondaire", "FR");

        // 7. Chapitres de mathématiques
        insererChapitre("Les nombres entiers", 1,
                "Mathématiques", "6e", "Secondaire", "FR");

        insererChapitre("Les nombres décimaux", 2,
                "Mathématiques", "6e", "Secondaire", "FR");

        insererChapitre("Les fractions", 3,
                "Mathématiques", "6e", "Secondaire", "FR");

        // 8. Chapitres de français
        insererChapitre("La grammaire", 1,
                "Français", "6e", "Secondaire", "FR");

        insererChapitre("La conjugaison", 2,
                "Français", "6e", "Secondaire", "FR");

        System.out.println("Catalogue initialisé avec succès !");
    }

    // Insertion des systèmes éducatifs
    private void insererSystemeEducatif(String nom, String code) {

        String sql = """
            INSERT INTO systeme_educatif (nom, code)
            SELECT ?, ?
            WHERE NOT EXISTS (
                SELECT 1 FROM systeme_educatif WHERE code = ?
            )
            """;

        jdbcTemplate.update(sql, nom, code, code);
    }

    // Insertion des cycles
    private void insererCycle(String nom, int ordre, String codeSysteme) {

        Integer systemeId = jdbcTemplate.queryForObject(
            "SELECT id FROM systeme_educatif WHERE code = ?",
            Integer.class,
            codeSysteme
        );

        String sql = """
            INSERT INTO cycle (nom, ordre, systeme_id)
            SELECT ?, ?, ?
            WHERE NOT EXISTS (
                SELECT 1 FROM cycle
                WHERE nom = ? AND systeme_id = ?
            )
            """;

        jdbcTemplate.update(
            sql,
            nom, ordre, systemeId,
            nom, systemeId
        );
    }

    // Insertion des classes
    private void insererClasse(String nom, int ordre,
                               String nomCycle, String codeSysteme) {

        Integer cycleId = jdbcTemplate.queryForObject(
            """
            SELECT c.id
            FROM cycle c
            JOIN systeme_educatif s ON c.systeme_id = s.id
            WHERE c.nom = ? AND s.code = ?
            """,
            Integer.class,
            nomCycle,
            codeSysteme
        );

        String sql = """
            INSERT INTO classe (nom, ordre, cycle_id)
            SELECT ?, ?, ?
            WHERE NOT EXISTS (
                SELECT 1 FROM classe
                WHERE nom = ? AND cycle_id = ?
            )
            """;

        jdbcTemplate.update(
            sql,
            nom, ordre, cycleId,
            nom, cycleId
        );
    }

    // Insertion des matières
    private void insererMatiere(String nomMatiere, String nomClasse,
                                String nomCycle, String codeSysteme) {

        Integer classeId = jdbcTemplate.queryForObject(
            """
            SELECT cl.id
            FROM classe cl
            JOIN cycle c ON cl.cycle_id = c.id
            JOIN systeme_educatif s ON c.systeme_id = s.id
            WHERE cl.nom = ? AND c.nom = ? AND s.code = ?
            """,
            Integer.class,
            nomClasse,
            nomCycle,
            codeSysteme
        );

        String sql = """
            INSERT INTO matiere (nom, classe_id)
            SELECT ?, ?
            WHERE NOT EXISTS (
                SELECT 1 FROM matiere
                WHERE nom = ? AND classe_id = ?
            )
            """;

        jdbcTemplate.update(
            sql,
            nomMatiere, classeId,
            nomMatiere, classeId
        );
    }

    // Insertion des chapitres
    private void insererChapitre(String titre, int ordre,
                                 String nomMatiere, String nomClasse,
                                 String nomCycle, String codeSysteme) {

        Integer matiereId = jdbcTemplate.queryForObject(
            """
            SELECT m.id
            FROM matiere m
            JOIN classe cl ON m.classe_id = cl.id
            JOIN cycle c ON cl.cycle_id = c.id
            JOIN systeme_educatif s ON c.systeme_id = s.id
            WHERE m.nom = ?
              AND cl.nom = ?
              AND c.nom = ?
              AND s.code = ?
            """,
            Integer.class,
            nomMatiere,
            nomClasse,
            nomCycle,
            codeSysteme
        );

        String sql = """
            INSERT INTO chapitre (titre, ordre, matiere_id)
            SELECT ?, ?, ?
            WHERE NOT EXISTS (
                SELECT 1 FROM chapitre
                WHERE titre = ? AND matiere_id = ?
            )
            """;

        jdbcTemplate.update(
            sql,
            titre, ordre, matiereId,
            titre, matiereId
        );
    }
}