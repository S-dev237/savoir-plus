-- SOC-2 : les 11 tables du MCD de base.
-- Ne plus modifier ce fichier une fois fusionné : tout changement passe par un nouveau script (V3__..., V4__...).
-- Aucune clé étrangère n'efface en cascade : supprimer un élément encore utilisé est refusé par la base.

-- Taxonomie : système éducatif > cycle > classe > matière > chapitre

CREATE TABLE systeme_educatif (
    id   BIGINT       NOT NULL AUTO_INCREMENT,
    nom  VARCHAR(150) NOT NULL,
    code VARCHAR(20)  NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_systeme_code UNIQUE (code)
);

CREATE TABLE cycle (
    id         BIGINT       NOT NULL AUTO_INCREMENT,
    nom        VARCHAR(150) NOT NULL,
    ordre      INT          NOT NULL,
    systeme_id BIGINT       NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_cycle_nom UNIQUE (systeme_id, nom),
    CONSTRAINT fk_cycle_systeme FOREIGN KEY (systeme_id) REFERENCES systeme_educatif (id)
);

CREATE TABLE classe (
    id       BIGINT       NOT NULL AUTO_INCREMENT,
    nom      VARCHAR(150) NOT NULL,
    ordre    INT          NOT NULL,
    cycle_id BIGINT       NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_classe_nom UNIQUE (cycle_id, nom),
    CONSTRAINT fk_classe_cycle FOREIGN KEY (cycle_id) REFERENCES cycle (id)
);

CREATE TABLE matiere (
    id        BIGINT       NOT NULL AUTO_INCREMENT,
    nom       VARCHAR(150) NOT NULL,
    classe_id BIGINT       NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_matiere_nom UNIQUE (classe_id, nom),
    CONSTRAINT fk_matiere_classe FOREIGN KEY (classe_id) REFERENCES classe (id)
);

CREATE TABLE chapitre (
    id         BIGINT       NOT NULL AUTO_INCREMENT,
    titre      VARCHAR(150) NOT NULL,
    ordre      INT          NOT NULL,
    matiere_id BIGINT       NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_chapitre_titre UNIQUE (matiere_id, titre),
    CONSTRAINT fk_chapitre_matiere FOREIGN KEY (matiere_id) REFERENCES matiere (id)
);

-- Un brouillon peut être incomplet : la vidéo et la durée ne sont exigées qu'à la publication (ADM-T3).
-- texte_recherche est calculé à partir du titre et de la description (RECH-T1).
CREATE TABLE lecon (
    id               BIGINT        NOT NULL AUTO_INCREMENT,
    titre            VARCHAR(150)  NOT NULL,
    description      VARCHAR(2000),
    url_video        VARCHAR(500),
    miniature        VARCHAR(500),
    duree_s          INT,
    statut           VARCHAR(20)   NOT NULL DEFAULT 'BROUILLON',
    date_creation    DATETIME(6)   NOT NULL,
    date_publication DATETIME(6),
    texte_recherche  VARCHAR(2500),
    chapitre_id      BIGINT        NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT ck_lecon_statut CHECK (statut IN ('BROUILLON', 'PUBLIEE')),
    CONSTRAINT fk_lecon_chapitre FOREIGN KEY (chapitre_id) REFERENCES chapitre (id)
);

-- Utilisateurs : l'administrateur est un utilisateur avec le rôle ADMIN, sans classe

CREATE TABLE utilisateur (
    id                BIGINT       NOT NULL AUTO_INCREMENT,
    nom               VARCHAR(100) NOT NULL,
    email             VARCHAR(255) NOT NULL,
    mot_de_passe_hash VARCHAR(100) NOT NULL,
    role              VARCHAR(20)  NOT NULL,
    actif             BOOLEAN      NOT NULL DEFAULT TRUE,
    date_inscription  DATETIME(6)  NOT NULL,
    classe_id         BIGINT,
    PRIMARY KEY (id),
    CONSTRAINT uk_utilisateur_email UNIQUE (email),
    CONSTRAINT ck_utilisateur_role CHECK (role IN ('ELEVE', 'ADMIN')),
    CONSTRAINT ck_utilisateur_admin_sans_classe CHECK (role <> 'ADMIN' OR classe_id IS NULL),
    CONSTRAINT fk_utilisateur_classe FOREIGN KEY (classe_id) REFERENCES classe (id)
);

-- Associations Visionner, Aimer, Enregistrer : une seule ligne par couple utilisateur-leçon

CREATE TABLE visionnage (
    id                    BIGINT      NOT NULL AUTO_INCREMENT,
    position_s            INT         NOT NULL DEFAULT 0,
    terminee              BOOLEAN     NOT NULL DEFAULT FALSE,
    date_derniere_lecture DATETIME(6) NOT NULL,
    utilisateur_id        BIGINT      NOT NULL,
    lecon_id              BIGINT      NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_visionnage UNIQUE (utilisateur_id, lecon_id),
    CONSTRAINT fk_visionnage_utilisateur FOREIGN KEY (utilisateur_id) REFERENCES utilisateur (id),
    CONSTRAINT fk_visionnage_lecon FOREIGN KEY (lecon_id) REFERENCES lecon (id)
);

CREATE TABLE jaime (
    id             BIGINT      NOT NULL AUTO_INCREMENT,
    date_ajout     DATETIME(6) NOT NULL,
    utilisateur_id BIGINT      NOT NULL,
    lecon_id       BIGINT      NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_jaime UNIQUE (utilisateur_id, lecon_id),
    CONSTRAINT fk_jaime_utilisateur FOREIGN KEY (utilisateur_id) REFERENCES utilisateur (id),
    CONSTRAINT fk_jaime_lecon FOREIGN KEY (lecon_id) REFERENCES lecon (id)
);

CREATE TABLE enregistrement (
    id             BIGINT      NOT NULL AUTO_INCREMENT,
    date_ajout     DATETIME(6) NOT NULL,
    utilisateur_id BIGINT      NOT NULL,
    lecon_id       BIGINT      NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT uk_enregistrement UNIQUE (utilisateur_id, lecon_id),
    CONSTRAINT fk_enregistrement_utilisateur FOREIGN KEY (utilisateur_id) REFERENCES utilisateur (id),
    CONSTRAINT fk_enregistrement_lecon FOREIGN KEY (lecon_id) REFERENCES lecon (id)
);

CREATE TABLE commentaire (
    id             BIGINT       NOT NULL AUTO_INCREMENT,
    contenu        VARCHAR(500) NOT NULL,
    date_creation  DATETIME(6)  NOT NULL,
    masque         BOOLEAN      NOT NULL DEFAULT FALSE,
    utilisateur_id BIGINT       NOT NULL,
    lecon_id       BIGINT       NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_commentaire_utilisateur FOREIGN KEY (utilisateur_id) REFERENCES utilisateur (id),
    CONSTRAINT fk_commentaire_lecon FOREIGN KEY (lecon_id) REFERENCES lecon (id)
);
