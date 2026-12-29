package cm.savoirplus;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;

/** Les entités de la base sont celles de donnees/, partagées par tous les modules : JPA ignore les autres paquets. */
@SpringBootApplication
@EntityScan("cm.savoirplus.donnees")
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

}
