package sn.cmu.admin.repository;

import sn.cmu.admin.domain.Testscroll;
import org.springframework.data.jpa.repository.*;
import org.springframework.stereotype.Repository;


/**
 * Spring Data  repository for the Testscroll entity.
 */
@SuppressWarnings("unused")
@Repository
public interface TestscrollRepository extends JpaRepository<Testscroll, Long> {

}
