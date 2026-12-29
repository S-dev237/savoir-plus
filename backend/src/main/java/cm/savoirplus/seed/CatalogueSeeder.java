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

        // =====================================================
        // 1. SYSTEMES EDUCATIFS
        // =====================================================

        insererSystemeEducatif("Système éducatif francophone", "FR");
        insererSystemeEducatif("Système éducatif anglophone", "EN");


        // =====================================================
        // 2. CYCLES FRANCOPHONES
        // =====================================================

        insererCycle("Maternelle", 1, "FR");
        insererCycle("Primaire", 2, "FR");
        insererCycle("Secondaire", 3, "FR");


        // =====================================================
        // 3. CYCLES ANGLOPHONES
        // =====================================================

        insererCycle("Nursery", 1, "EN");
        insererCycle("Primary", 2, "EN");
        insererCycle("Secondary", 3, "EN");


        // =====================================================
        // 4. CLASSES DE MATERNELLE FRANCOPHONE
        // =====================================================

        insererClasse("Petite Section", 1, "Maternelle", "FR");
        insererClasse("Moyenne Section", 2, "Maternelle", "FR");
        insererClasse("Grande Section", 3, "Maternelle", "FR");


        // =====================================================
        // 5. CLASSES DU PRIMAIRE FRANCOPHONE
        // =====================================================

        String[] classesPrimaireFR = {
            "SIL", "CP", "CE1", "CE2", "CM1", "CM2"
        };

        for (int i = 0; i < classesPrimaireFR.length; i++) {
            insererClasse(
                classesPrimaireFR[i],
                i + 1,
                "Primaire",
                "FR"
            );
        }


        // =====================================================
        // 6. CLASSES DU SECONDAIRE FRANCOPHONE
        // =====================================================

        String[] classesSecondaireFR = {
            "6e", "5e", "4e", "3e",
            "2nde", "1ère", "Terminale"
        };

        for (int i = 0; i < classesSecondaireFR.length; i++) {
            insererClasse(
                classesSecondaireFR[i],
                i + 1,
                "Secondaire",
                "FR"
            );
        }


        // =====================================================
        // 7. CLASSES DE MATERNELLE ANGLOPHONE
        // =====================================================

        insererClasse("Nursery 1", 1, "Nursery", "EN");
        insererClasse("Nursery 2", 2, "Nursery", "EN");


        // =====================================================
        // 8. CLASSES DU PRIMAIRE ANGLOPHONE
        // =====================================================

        String[] classesPrimaryEN = {
            "Class 1", "Class 2", "Class 3",
            "Class 4", "Class 5", "Class 6"
        };

        for (int i = 0; i < classesPrimaryEN.length; i++) {
            insererClasse(
                classesPrimaryEN[i],
                i + 1,
                "Primary",
                "EN"
            );
        }


        // =====================================================
        // 9. CLASSES DU SECONDAIRE ANGLOPHONE
        // =====================================================

        String[] classesSecondaryEN = {
            "Form 1", "Form 2", "Form 3",
            "Form 4", "Form 5",
            "Lower Sixth", "Upper Sixth"
        };

        for (int i = 0; i < classesSecondaryEN.length; i++) {
            insererClasse(
                classesSecondaryEN[i],
                i + 1,
                "Secondary",
                "EN"
            );
        }


        // =====================================================
        // 10. MATIERES DE MATERNELLE FRANCOPHONE
        // =====================================================

        String[] classesMaternelleFR = {
            "Petite Section",
            "Moyenne Section",
            "Grande Section"
        };

        String[] matieresMaternelleFR = {
            "Éveil et découverte",
            "Langage",
            "Mathématiques"
        };

        for (String classe : classesMaternelleFR) {
            for (String matiere : matieresMaternelleFR) {
                insererMatiere(
                    matiere, classe, "Maternelle", "FR"
                );
            }
        }


        // =====================================================
        // 11. MATIERES DU PRIMAIRE FRANCOPHONE
        // =====================================================

        String[] matieresPrimaireFR = {
            "Mathématiques",
            "Français",
            "Anglais",
            "Sciences",
            "Informatique"
        };

        for (String classe : classesPrimaireFR) {
            for (String matiere : matieresPrimaireFR) {
                insererMatiere(
                    matiere, classe, "Primaire", "FR"
                );
            }
        }


        // =====================================================
        // 12. MATIERES DU SECONDAIRE FRANCOPHONE
        // =====================================================

        String[] matieresSecondaireFR = {
            "Mathématiques",
            "Français",
            "Anglais",
            "Informatique",
            "Sciences physiques",
            "SVT"
        };

        for (String classe : classesSecondaireFR) {
            for (String matiere : matieresSecondaireFR) {
                insererMatiere(
                    matiere, classe, "Secondaire", "FR"
                );
            }
        }


        // =====================================================
        // 13. MATIERES DE MATERNELLE ANGLOPHONE
        // =====================================================

        String[] matieresNursery = {
            "Language Development",
            "Numeracy",
            "Environmental Awareness"
        };

        String[] classesNursery = {
            "Nursery 1", "Nursery 2"
        };

        for (String classe : classesNursery) {
            for (String matiere : matieresNursery) {
                insererMatiere(
                    matiere, classe, "Nursery", "EN"
                );
            }
        }


        // =====================================================
        // 14. MATIERES DU PRIMAIRE ANGLOPHONE
        // =====================================================

        String[] matieresPrimary = {
            "Mathematics",
            "English Language",
            "Basic Science",
            "Computer Studies"
        };

        for (String classe : classesPrimaryEN) {
            for (String matiere : matieresPrimary) {
                insererMatiere(
                    matiere, classe, "Primary", "EN"
                );
            }
        }


        // =====================================================
        // 15. MATIERES DU SECONDAIRE ANGLOPHONE
        // =====================================================

        String[] matieresSecondaryEN = {
            "Mathematics",
            "English Language",
            "Computer Science",
            "Physics",
            "Biology"
        };

        for (String classe : classesSecondaryEN) {
            for (String matiere : matieresSecondaryEN) {
                insererMatiere(
                    matiere, classe, "Secondary", "EN"
                );
            }
        }


        // =====================================================
        // 16. CHAPITRES DE MATHEMATIQUES - 6e
        // =====================================================

        insererChapitre("Les nombres entiers", 1,
            "Mathématiques", "6e", "Secondaire", "FR");

        insererChapitre("Les nombres décimaux", 2,
            "Mathématiques", "6e", "Secondaire", "FR");

        insererChapitre("Les fractions", 3,
            "Mathématiques", "6e", "Secondaire", "FR");


        // =====================================================
        // 17. CHAPITRES DE FRANCAIS - 6e
        // =====================================================

        insererChapitre("La grammaire", 1,
            "Français", "6e", "Secondaire", "FR");

        insererChapitre("La conjugaison", 2,
            "Français", "6e", "Secondaire", "FR");

        insererChapitre("Les types de phrases", 3,
            "Français", "6e", "Secondaire", "FR");


        // =====================================================
        // 18. CHAPITRES DE MATHEMATIQUES - 5e
        // =====================================================

        insererChapitre("Les nombres relatifs", 1,
            "Mathématiques", "5e", "Secondaire", "FR");

        insererChapitre("Les fractions et opérations", 2,
            "Mathématiques", "5e", "Secondaire", "FR");


        // =====================================================
        // 19. CHAPITRES DE MATHEMATIQUES - 4e
        // =====================================================

        insererChapitre("Les puissances", 1,
            "Mathématiques", "4e", "Secondaire", "FR");

        insererChapitre("Le calcul littéral", 2,
            "Mathématiques", "4e", "Secondaire", "FR");


        // =====================================================
        // 20. CHAPITRES DE MATHEMATIQUES - 3e
        // =====================================================

        insererChapitre("Les équations", 1,
            "Mathématiques", "3e", "Secondaire", "FR");

        insererChapitre("Le théorème de Thalès", 2,
            "Mathématiques", "3e", "Secondaire", "FR");


        // =====================================================
        // 21. CHAPITRES DE MATHEMATIQUES - 2nde
        // =====================================================

        insererChapitre("Les fonctions numériques", 1,
            "Mathématiques", "2nde", "Secondaire", "FR");

        insererChapitre("Les vecteurs", 2,
            "Mathématiques", "2nde", "Secondaire", "FR");


        // =====================================================
        // 22. CHAPITRES DE MATHEMATIQUES - 1ère
        // =====================================================

        insererChapitre("Les suites numériques", 1,
            "Mathématiques", "1ère", "Secondaire", "FR");

        insererChapitre("La dérivation", 2,
            "Mathématiques", "1ère", "Secondaire", "FR");


        // =====================================================
        // 23. CHAPITRES DE MATHEMATIQUES - TERMINALE
        // =====================================================

        insererChapitre("Les limites de fonctions", 1,
            "Mathématiques", "Terminale", "Secondaire", "FR");

        insererChapitre("Les probabilités", 2,
            "Mathématiques", "Terminale", "Secondaire", "FR");


        // =====================================================
        // 24. CHAPITRES SUPPLEMENTAIRES DU SECONDAIRE FR
        // =====================================================

        insererChapitre("Everyday Vocabulary", 1,
            "Anglais", "5e", "Secondaire", "FR");

        insererChapitre("Introduction à l'algorithmique", 1,
            "Informatique", "4e", "Secondaire", "FR");

        insererChapitre("Les circuits électriques", 1,
            "Sciences physiques", "3e", "Secondaire", "FR");

        insererChapitre("La cellule : unité du vivant", 1,
            "SVT", "2nde", "Secondaire", "FR");

        insererChapitre("Les fonctions du second degré", 3,
            "Mathématiques", "1ère", "Secondaire", "FR");


        // =====================================================
        // 25. CHAPITRES DE MATERNELLE FRANCOPHONE
        // =====================================================

        insererChapitre("Découverte des formes et des couleurs", 1,
            "Éveil et découverte",
            "Petite Section", "Maternelle", "FR");

        insererChapitre("Les premiers nombres", 1,
            "Mathématiques",
            "Moyenne Section", "Maternelle", "FR");

        insererChapitre("L'alphabet et les lettres", 1,
            "Langage",
            "Grande Section", "Maternelle", "FR");


        // =====================================================
        // 26. CHAPITRES ANGLOPHONES
        // =====================================================

        insererChapitre("Counting and Numbers", 1,
            "Numeracy", "Nursery 1", "Nursery", "EN");

        insererChapitre("Basic Operations", 1,
            "Mathematics", "Class 1", "Primary", "EN");

        insererChapitre("Fractions", 1,
            "Mathematics", "Class 6", "Primary", "EN");

        insererChapitre("Algebra", 1,
            "Mathematics", "Form 2", "Secondary", "EN");

        insererChapitre("The Pythagorean Theorem", 1,
            "Mathematics", "Form 3", "Secondary", "EN");

        insererChapitre("Introduction to Programming", 1,
            "Computer Science", "Form 4", "Secondary", "EN");

        insererChapitre("Functions and Limits", 1,
            "Mathematics", "Upper Sixth", "Secondary", "EN");

        insererChapitre("Colors and Shapes", 1,
            "Environmental Awareness",
            "Nursery 2", "Nursery", "EN");

        insererChapitre("Addition and Subtraction", 1,
            "Mathematics", "Class 2", "Primary", "EN");

        insererChapitre("Introduction to Computers", 1,
            "Computer Studies", "Class 4", "Primary", "EN");

        insererChapitre("Basic Computer Concepts", 1,
            "Computer Science", "Form 1", "Secondary", "EN");

        insererChapitre("Human Biology", 1,
            "Biology", "Form 5", "Secondary", "EN");

        insererChapitre("Differentiation", 1,
            "Mathematics", "Lower Sixth", "Secondary", "EN");


        // =====================================================
        // CHAPITRES DU PRIMAIRE FRANCOPHONE
        // =====================================================

        insererChapitre("Initiation au calcul", 1,
            "Mathématiques", "SIL", "Primaire", "FR");

        insererChapitre("Les nombres de 1 à 100", 1,
            "Mathématiques", "CP", "Primaire", "FR");

        insererChapitre("Addition et soustraction", 1,
            "Mathématiques", "CE1", "Primaire", "FR");

        insererChapitre("Multiplication", 1,
            "Mathématiques", "CE2", "Primaire", "FR");

        insererChapitre("Les fractions", 1,
            "Mathématiques", "CM1", "Primaire", "FR");

        insererChapitre("Les nombres décimaux", 1,
            "Mathématiques", "CM2", "Primaire", "FR");

        insererChapitre("Grammaire : le nom et le verbe", 1,
            "Français", "CE1", "Primaire", "FR");

        insererChapitre("Le corps humain", 1,
            "Sciences", "CM1", "Primaire", "FR");

        insererChapitre("Découverte de l'ordinateur", 1,
            "Informatique", "CM2", "Primaire", "FR");


        // =====================================================
        // 27. INSERTION DE TOUTES LES LECONS
        // =====================================================

        insererLecons();

        System.out.println("Catalogue initialisé avec succès !");
    }


    // =====================================================
    // METHODE : TROUVER UN IDENTIFIANT
    // =====================================================

    private Long trouverId(String sql, Object... parametres) {

        return jdbcTemplate.query(
            sql,
            rs -> rs.next() ? rs.getLong(1) : null,
            parametres
        );
    }


    // =====================================================
    // INSERTION DES SYSTEMES EDUCATIFS
    // =====================================================

    private void insererSystemeEducatif(String nom, String code) {

        String sql = """
            INSERT INTO systeme_educatif (nom, code)
            SELECT ?, ?
            WHERE NOT EXISTS (
                SELECT 1
                FROM systeme_educatif
                WHERE code = ?
            )
            """;

        jdbcTemplate.update(sql, nom, code, code);
    }


    // =====================================================
    // INSERTION DES CYCLES
    // =====================================================

    private void insererCycle(
            String nom,
            int ordre,
            String codeSysteme) {

        Long systemeId = trouverId(
            "SELECT id FROM systeme_educatif WHERE code = ?",
            codeSysteme
        );

        if (systemeId == null) {
            throw new IllegalStateException(
                "Système éducatif introuvable : " + codeSysteme
            );
        }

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


    // =====================================================
    // INSERTION DES CLASSES
    // =====================================================

    private void insererClasse(
            String nom,
            int ordre,
            String nomCycle,
            String codeSysteme) {

        Long cycleId = trouverId(
            """
            SELECT c.id
            FROM cycle c
            JOIN systeme_educatif s ON c.systeme_id = s.id
            WHERE c.nom = ? AND s.code = ?
            """,
            nomCycle,
            codeSysteme
        );

        if (cycleId == null) {
            throw new IllegalStateException(
                "Cycle introuvable : " + nomCycle
            );
        }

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


    // =====================================================
    // INSERTION DES MATIERES
    // =====================================================

    private void insererMatiere(
            String nomMatiere,
            String nomClasse,
            String nomCycle,
            String codeSysteme) {

        Long classeId = trouverId(
            """
            SELECT cl.id
            FROM classe cl
            JOIN cycle c ON cl.cycle_id = c.id
            JOIN systeme_educatif s ON c.systeme_id = s.id
            WHERE cl.nom = ?
              AND c.nom = ?
              AND s.code = ?
            """,
            nomClasse,
            nomCycle,
            codeSysteme
        );

        if (classeId == null) {
            throw new IllegalStateException(
                "Classe introuvable : " + nomClasse
            );
        }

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


    // =====================================================
    // INSERTION DES CHAPITRES
    // =====================================================

    private void insererChapitre(
            String titre,
            int ordre,
            String nomMatiere,
            String nomClasse,
            String nomCycle,
            String codeSysteme) {

        Long matiereId = trouverId(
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
            nomMatiere,
            nomClasse,
            nomCycle,
            codeSysteme
        );

        if (matiereId == null) {
            throw new IllegalStateException(
                "Matière introuvable : " + nomMatiere
                + " pour la classe " + nomClasse
            );
        }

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


    // =====================================================
    // INSERTION DE TOUTES LES LECONS
    // =====================================================

    private void insererLecons() {

        System.out.println("Insertion des leçons...");


        // =====================================================
        // MATHEMATIQUES - 6e
        // =====================================================

        insererLecon(
            "Découvrir les nombres entiers",
            "Introduction aux nombres entiers et à leurs propriétés.",
            "https://example.com/videos/nombres-entiers",
            "/miniatures/inequation.svg",
            600,
            "Les nombres entiers",
            "Mathématiques", "6e", "Secondaire", "FR"
        );

        insererLecon(
            "Comprendre les nombres décimaux",
            "Découverte des nombres décimaux, de leur écriture et de leur comparaison.",
            "https://example.com/videos/nombres-decimaux",
            "/miniatures/agrandissement-reduction.svg",
            720,
            "Les nombres décimaux",
            "Mathématiques", "6e", "Secondaire", "FR"
        );

        insererLecon(
            "Introduction aux fractions",
            "Comprendre la notion de fraction et savoir représenter une fraction.",
            "https://example.com/videos/fractions",
            "/miniatures/droite-des-milieux.svg",
            540,
            "Les fractions",
            "Mathématiques", "6e", "Secondaire", "FR"
        );


        // =====================================================
        // FRANCAIS - 6e
        // =====================================================

        insererLecon(
            "Les bases de la grammaire",
            "Découverte des règles fondamentales de la grammaire française.",
            "https://example.com/videos/grammaire",
            "/miniatures/analyse-phrase.svg",
            480,
            "La grammaire",
            "Français", "6e", "Secondaire", "FR"
        );

        insererLecon(
            "Découvrir la conjugaison",
            "Comprendre les notions de verbe, de temps et de conjugaison.",
            "https://example.com/videos/conjugaison",
            "/miniatures/subordonnee-relative.svg",
            600,
            "La conjugaison",
            "Français", "6e", "Secondaire", "FR"
        );

        insererLecon(
            "Les différents types de phrases",
            "Découvrir les phrases déclaratives, interrogatives, exclamatives et impératives.",
            "https://example.com/videos/types-phrases",
            "/miniatures/analyse-phrase.svg",
            360,
            "Les types de phrases",
            "Français", "6e", "Secondaire", "FR"
        );


        // =====================================================
        // MATHEMATIQUES - 5e
        // =====================================================

        insererLecon(
            "Comprendre les nombres relatifs",
            "Découverte des nombres relatifs et de leur représentation sur une droite graduée.",
            "https://example.com/videos/nombres-relatifs",
            "/miniatures/droite-des-milieux.svg",
            600,
            "Les nombres relatifs",
            "Mathématiques", "5e", "Secondaire", "FR"
        );

        insererLecon(
            "Les opérations sur les fractions",
            "Apprendre à additionner, soustraire et multiplier des fractions.",
            "https://example.com/videos/fractions-operations",
            "/miniatures/agrandissement-reduction.svg",
            720,
            "Les fractions et opérations",
            "Mathématiques", "5e", "Secondaire", "FR"
        );

        insererLecon(
            "Learning Everyday Vocabulary",
            "Learn useful English words and expressions for everyday situations.",
            "https://example.com/videos/everyday-vocabulary",
            "/miniatures/analyse-phrase.svg",
            360,
            "Everyday Vocabulary",
            "Anglais", "5e", "Secondaire", "FR"
        );


        // =====================================================
        // MATHEMATIQUES - 4e
        // =====================================================

        insererLecon(
            "Découvrir les puissances",
            "Comprendre les puissances d'un nombre et leurs propriétés.",
            "https://example.com/videos/puissances",
            "/miniatures/inequation.svg",
            540,
            "Les puissances",
            "Mathématiques", "4e", "Secondaire", "FR"
        );

        insererLecon(
            "Introduction au calcul littéral",
            "Découvrir les expressions littérales et apprendre à les simplifier.",
            "https://example.com/videos/calcul-litteral",
            "/miniatures/organigramme.svg",
            600,
            "Le calcul littéral",
            "Mathématiques", "4e", "Secondaire", "FR"
        );

        insererLecon(
            "Introduction à l'algorithmique",
            "Découvrir les algorithmes, les variables et les instructions de base.",
            "https://example.com/videos/algorithmique",
            "/miniatures/organigramme.svg",
            420,
            "Introduction à l'algorithmique",
            "Informatique", "4e", "Secondaire", "FR"
        );


        // =====================================================
        // MATHEMATIQUES - 3e
        // =====================================================

        insererLecon(
            "Résoudre une équation",
            "Méthodes de résolution des équations du premier degré à une inconnue.",
            "https://example.com/videos/equations",
            "/miniatures/inequation.svg",
            720,
            "Les équations",
            "Mathématiques", "3e", "Secondaire", "FR"
        );

        insererLecon(
            "Appliquer le théorème de Thalès",
            "Comprendre et utiliser le théorème de Thalès dans les configurations géométriques.",
            "https://example.com/videos/theoreme-thales",
            "/miniatures/thales-configuration.svg",
            600,
            "Le théorème de Thalès",
            "Mathématiques", "3e", "Secondaire", "FR"
        );

        insererLecon(
            "Comprendre les circuits électriques",
            "Découvrir les composants d'un circuit électrique et leur fonctionnement.",
            "https://example.com/videos/circuits-electriques",
            "/miniatures/organigramme.svg",
            420,
            "Les circuits électriques",
            "Sciences physiques", "3e", "Secondaire", "FR"
        );


        // =====================================================
        // MATHEMATIQUES - 2nde
        // =====================================================

        insererLecon(
            "Étudier les fonctions numériques",
            "Introduction aux fonctions numériques, à leur domaine de définition et à leur représentation graphique.",
            "https://example.com/videos/fonctions",
            "/miniatures/organigramme.svg",
            720,
            "Les fonctions numériques",
            "Mathématiques", "2nde", "Secondaire", "FR"
        );

        insererLecon(
            "Comprendre les vecteurs",
            "Découverte des vecteurs, de leurs caractéristiques et de leurs opérations.",
            "https://example.com/videos/vecteurs",
            "/miniatures/droite-des-milieux.svg",
            600,
            "Les vecteurs",
            "Mathématiques", "2nde", "Secondaire", "FR"
        );

        insererLecon(
            "Découvrir la cellule",
            "Comprendre la structure et le rôle de la cellule dans les êtres vivants.",
            "https://example.com/videos/cellule",
            "/miniatures/organigramme.svg",
            420,
            "La cellule : unité du vivant",
            "SVT", "2nde", "Secondaire", "FR"
        );


        // =====================================================
        // MATHEMATIQUES - 1ère
        // =====================================================

        insererLecon(
            "Découvrir les suites numériques",
            "Étude des suites arithmétiques et géométriques.",
            "https://example.com/videos/suites",
            "/miniatures/inequation.svg",
            720,
            "Les suites numériques",
            "Mathématiques", "1ère", "Secondaire", "FR"
        );

        insererLecon(
            "Introduction à la dérivation",
            "Comprendre le nombre dérivé et les règles de dérivation.",
            "https://example.com/videos/derivation",
            "/miniatures/trigonometrie.svg",
            750,
            "La dérivation",
            "Mathématiques", "1ère", "Secondaire", "FR"
        );

        insererLecon(
            "Étudier les fonctions du second degré",
            "Découvrir les fonctions polynômes du second degré et leurs propriétés.",
            "https://example.com/videos/fonctions-second-degre",
            "/miniatures/trigonometrie.svg",
            600,
            "Les fonctions du second degré",
            "Mathématiques", "1ère", "Secondaire", "FR"
        );


        // =====================================================
        // MATHEMATIQUES - TERMINALE
        // =====================================================

        insererLecon(
            "Comprendre les limites de fonctions",
            "Étude des limites et du comportement des fonctions.",
            "https://example.com/videos/limites",
            "/miniatures/inequation.svg",
            780,
            "Les limites de fonctions",
            "Mathématiques", "Terminale", "Secondaire", "FR"
        );

        insererLecon(
            "Introduction aux probabilités",
            "Découverte des probabilités et des lois de probabilité.",
            "https://example.com/videos/probabilites",
            "/miniatures/organigramme.svg",
            720,
            "Les probabilités",
            "Mathématiques", "Terminale", "Secondaire", "FR"
        );


        // =====================================================
        // MATERNELLE FRANCOPHONE
        // =====================================================

        insererLecon(
            "Reconnaître les formes et les couleurs",
            "Découverte des premières formes géométriques et des couleurs.",
            "https://example.com/videos/formes-couleurs",
            "/miniatures/organigramme.svg",
            300,
            "Découverte des formes et des couleurs",
            "Éveil et découverte",
            "Petite Section", "Maternelle", "FR"
        );

        insererLecon(
            "Compter jusqu'à 10",
            "Apprendre à reconnaître et à compter les nombres de 1 à 10.",
            "https://example.com/videos/compter-jusqua-10",
            "/miniatures/inequation.svg",
            300,
            "Les premiers nombres",
            "Mathématiques",
            "Moyenne Section", "Maternelle", "FR"
        );

        insererLecon(
            "Découvrir l'alphabet",
            "Découverte des lettres de l'alphabet.",
            "https://example.com/videos/decouvrir-alphabet",
            "/miniatures/analyse-phrase.svg",
            300,
            "L'alphabet et les lettres",
            "Langage",
            "Grande Section", "Maternelle", "FR"
        );


        // =====================================================
        // PRIMAIRE FRANCOPHONE
        // =====================================================

        insererLecon(
            "Découvrir les nombres",
            "Initiation aux nombres et aux premières opérations de calcul.",
            "https://example.com/videos/nombres-sil",
            "/miniatures/inequation.svg",
            300,
            "Initiation au calcul",
            "Mathématiques", "SIL", "Primaire", "FR"
        );

        insererLecon(
            "Compter de 1 à 100",
            "Apprendre à lire, écrire et compter les nombres de 1 à 100.",
            "https://example.com/videos/nombres-cp",
            "/miniatures/droite-des-milieux.svg",
            300,
            "Les nombres de 1 à 100",
            "Mathématiques", "CP", "Primaire", "FR"
        );

        insererLecon(
            "Maîtriser l'addition et la soustraction",
            "Apprendre à poser et effectuer des additions et des soustractions.",
            "https://example.com/videos/addition-soustraction",
            "/miniatures/inequation.svg",
            360,
            "Addition et soustraction",
            "Mathématiques", "CE1", "Primaire", "FR"
        );

        insererLecon(
            "Comprendre la multiplication",
            "Découvrir la multiplication et apprendre les tables.",
            "https://example.com/videos/multiplication-ce2",
            "/miniatures/inequation.svg",
            360,
            "Multiplication",
            "Mathématiques", "CE2", "Primaire", "FR"
        );

        insererLecon(
            "Découvrir les fractions",
            "Comprendre les fractions et savoir les représenter.",
            "https://example.com/videos/fractions-cm1",
            "/miniatures/droite-des-milieux.svg",
            420,
            "Les fractions",
            "Mathématiques", "CM1", "Primaire", "FR"
        );

        insererLecon(
            "Comprendre les nombres décimaux",
            "Découvrir l'écriture décimale et la valeur des chiffres.",
            "https://example.com/videos/decimaux-cm2",
            "/miniatures/trigonometrie.svg",
            420,
            "Les nombres décimaux",
            "Mathématiques", "CM2", "Primaire", "FR"
        );

        insererLecon(
            "Reconnaître le nom et le verbe",
            "Apprendre à identifier les noms et les verbes dans une phrase.",
            "https://example.com/videos/nom-verbe",
            "/miniatures/analyse-phrase.svg",
            360,
            "Grammaire : le nom et le verbe",
            "Français", "CE1", "Primaire", "FR"
        );

        insererLecon(
            "Découvrir le corps humain",
            "Découvrir les principaux organes et leurs fonctions.",
            "https://example.com/videos/corps-humain",
            "/miniatures/organigramme.svg",
            420,
            "Le corps humain",
            "Sciences", "CM1", "Primaire", "FR"
        );

        insererLecon(
            "Découvrir l'ordinateur",
            "Identifier les composants essentiels d'un ordinateur.",
            "https://example.com/videos/ordinateur",
            "/miniatures/organigramme.svg",
            420,
            "Découverte de l'ordinateur",
            "Informatique", "CM2", "Primaire", "FR"
        );


        // =====================================================
        // MATERNELLE ANGLOPHONE
        // =====================================================

        insererLecon(
            "Learning to Count",
            "Learn to recognize and count numbers.",
            "https://example.com/videos/learning-to-count",
            "/miniatures/agrandissement-reduction.svg",
            300,
            "Counting and Numbers",
            "Numeracy", "Nursery 1", "Nursery", "EN"
        );

        insererLecon(
            "Learning Colors and Shapes",
            "Learn to identify basic colors and geometric shapes.",
            "https://example.com/videos/colors-shapes",
            "/miniatures/agrandissement-reduction.svg",
            300,
            "Colors and Shapes",
            "Environmental Awareness",
            "Nursery 2", "Nursery", "EN"
        );


        // =====================================================
        // PRIMAIRE ANGLOPHONE
        // =====================================================

        insererLecon(
            "Introduction to Basic Operations",
            "Discover addition, subtraction, multiplication and division.",
            "https://example.com/videos/basic-operations",
            "/miniatures/inequation.svg",
            420,
            "Basic Operations",
            "Mathematics", "Class 1", "Primary", "EN"
        );

        insererLecon(
            "Understanding Fractions",
            "Learn what fractions are and how to represent them.",
            "https://example.com/videos/understanding-fractions",
            "/miniatures/droite-des-milieux.svg",
            420,
            "Fractions",
            "Mathematics", "Class 6", "Primary", "EN"
        );

        insererLecon(
            "Learning Addition and Subtraction",
            "Practice basic addition and subtraction operations.",
            "https://example.com/videos/addition-subtraction",
            "/miniatures/inequation.svg",
            360,
            "Addition and Subtraction",
            "Mathematics", "Class 2", "Primary", "EN"
        );

        insererLecon(
            "Introduction to Computers",
            "Discover the main components and uses of a computer.",
            "https://example.com/videos/introduction-computers",
            "/miniatures/organigramme.svg",
            420,
            "Introduction to Computers",
            "Computer Studies", "Class 4", "Primary", "EN"
        );


        // =====================================================
        // SECONDAIRE ANGLOPHONE
        // =====================================================

        insererLecon(
            "Introduction to Algebra",
            "Discover algebraic expressions and simple equations.",
            "https://example.com/videos/introduction-algebra",
            "/miniatures/inequation.svg",
            600,
            "Algebra",
            "Mathematics", "Form 2", "Secondary", "EN"
        );

        insererLecon(
            "Understanding the Pythagorean Theorem",
            "Learn the relationship between the sides of a right triangle.",
            "https://example.com/videos/pythagorean-theorem",
            "/miniatures/thales-configuration.svg",
            600,
            "The Pythagorean Theorem",
            "Mathematics", "Form 3", "Secondary", "EN"
        );

        insererLecon(
            "Introduction to Programming",
            "Discover the basic concepts of computer programming.",
            "https://example.com/videos/introduction-programming",
            "/miniatures/organigramme.svg",
            600,
            "Introduction to Programming",
            "Computer Science", "Form 4", "Secondary", "EN"
        );

        insererLecon(
            "Understanding Functions and Limits",
            "Discover mathematical functions and the concept of limits.",
            "https://example.com/videos/functions-and-limits",
            "/miniatures/trigonometrie.svg",
            600,
            "Functions and Limits",
            "Mathematics", "Upper Sixth", "Secondary", "EN"
        );

        insererLecon(
            "Basic Computer Concepts",
            "Discover fundamental computer concepts and terminology.",
            "https://example.com/videos/basic-computer-concepts",
            "/miniatures/organigramme.svg",
            420,
            "Basic Computer Concepts",
            "Computer Science", "Form 1", "Secondary", "EN"
        );

        insererLecon(
            "Introduction to Human Biology",
            "Discover the major systems and organs of the human body.",
            "https://example.com/videos/human-biology",
            "/miniatures/organigramme.svg",
            600,
            "Human Biology",
            "Biology", "Form 5", "Secondary", "EN"
        );

        insererLecon(
            "Introduction to Differentiation",
            "Understand the concept of derivatives and basic differentiation rules.",
            "https://example.com/videos/differentiation",
            "/miniatures/trigonometrie.svg",
            600,
            "Differentiation",
            "Mathematics", "Lower Sixth", "Secondary", "EN"
        );
    }


    // =====================================================
    // INSERTION D'UNE LECON DANS UN CHAPITRE
    // =====================================================

    private void insererLecon(
            String titre,
            String description,
            String urlVideo,
            String miniature,
            int duree,
            String titreChapitre,
            String nomMatiere,
            String nomClasse,
            String nomCycle,
            String codeSysteme) {

        Long chapitreId = trouverId(
            """
            SELECT ch.id
            FROM chapitre ch
            JOIN matiere m ON ch.matiere_id = m.id
            JOIN classe cl ON m.classe_id = cl.id
            JOIN cycle c ON cl.cycle_id = c.id
            JOIN systeme_educatif s ON c.systeme_id = s.id
            WHERE ch.titre = ?
              AND m.nom = ?
              AND cl.nom = ?
              AND c.nom = ?
              AND s.code = ?
            """,
            titreChapitre,
            nomMatiere,
            nomClasse,
            nomCycle,
            codeSysteme
        );

        if (chapitreId == null) {
            throw new IllegalStateException(
                "Chapitre introuvable : " + titreChapitre
                + " pour la classe " + nomClasse
            );
        }

        String sql = """
            INSERT INTO lecon (
                titre,
                description,
                url_video,
                miniature,
                duree_s,
                statut,
                date_creation,
                date_publication,
                texte_recherche,
                chapitre_id
            )
            SELECT ?, ?, ?, ?, ?, 'PUBLIEE',
                   NOW(6), NOW(6), ?, ?
            WHERE NOT EXISTS (
                SELECT 1 FROM lecon
                WHERE titre = ? AND chapitre_id = ?
            )
            """;

        String texteRecherche =
            (titre + " " + description).toLowerCase();

        jdbcTemplate.update(
            sql,
            titre,
            description,
            urlVideo,
            miniature,
            duree,
            texteRecherche,
            chapitreId,
            titre,
            chapitreId
        );
    }
}