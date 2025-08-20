package sn.cmu.admin.domain;



import javax.persistence.*;

import java.io.Serializable;
import java.util.Objects;

/**
 * A Testscroll.
 */
@Entity
@Table(name = "testscroll")
public class Testscroll implements Serializable {

    private static final long serialVersionUID = 1L;
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "code")
    private String code;

    // jhipster-needle-entity-add-field - JHipster will add fields here, do not remove
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCode() {
        return code;
    }

    public Testscroll code(String code) {
        this.code = code;
        return this;
    }

    public void setCode(String code) {
        this.code = code;
    }
    // jhipster-needle-entity-add-getters-setters - JHipster will add getters and setters here, do not remove

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (o == null || getClass() != o.getClass()) {
            return false;
        }
        Testscroll testscroll = (Testscroll) o;
        if (testscroll.getId() == null || getId() == null) {
            return false;
        }
        return Objects.equals(getId(), testscroll.getId());
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(getId());
    }

    @Override
    public String toString() {
        return "Testscroll{" +
            "id=" + getId() +
            ", code='" + getCode() + "'" +
            "}";
    }
}
