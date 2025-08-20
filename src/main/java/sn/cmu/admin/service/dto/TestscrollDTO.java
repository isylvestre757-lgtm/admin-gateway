package sn.cmu.admin.service.dto;
import java.io.Serializable;
import java.util.Objects;

/**
 * A DTO for the Testscroll entity.
 */
public class TestscrollDTO implements Serializable {

    private Long id;

    private String code;


    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (o == null || getClass() != o.getClass()) {
            return false;
        }

        TestscrollDTO testscrollDTO = (TestscrollDTO) o;
        if (testscrollDTO.getId() == null || getId() == null) {
            return false;
        }
        return Objects.equals(getId(), testscrollDTO.getId());
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(getId());
    }

    @Override
    public String toString() {
        return "TestscrollDTO{" +
            "id=" + getId() +
            ", code='" + getCode() + "'" +
            "}";
    }
}
