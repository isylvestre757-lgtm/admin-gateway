package sn.cmu.admin.service.mapper;

import sn.cmu.admin.domain.*;
import sn.cmu.admin.service.dto.TestscrollDTO;

import org.mapstruct.*;

/**
 * Mapper for the entity Testscroll and its DTO TestscrollDTO.
 */
@Mapper(componentModel = "spring", uses = {})
public interface TestscrollMapper extends EntityMapper<TestscrollDTO, Testscroll> {



    default Testscroll fromId(Long id) {
        if (id == null) {
            return null;
        }
        Testscroll testscroll = new Testscroll();
        testscroll.setId(id);
        return testscroll;
    }
}
