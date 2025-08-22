package sn.cmu.admin.service.mapper;

import java.util.ArrayList;
import java.util.List;
import javax.annotation.Generated;
import org.springframework.stereotype.Component;
import sn.cmu.admin.domain.Testscroll;
import sn.cmu.admin.service.dto.TestscrollDTO;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-08-22T17:25:06+0000",
    comments = "version: 1.2.0.Final, compiler: Eclipse JDT (IDE) 3.42.50.v20250729-0351, environment: Java 21.0.8 (Eclipse Adoptium)"
)
@Component
public class TestscrollMapperImpl implements TestscrollMapper {

    @Override
    public Testscroll toEntity(TestscrollDTO dto) {
        if ( dto == null ) {
            return null;
        }

        Testscroll testscroll = new Testscroll();

        testscroll.setId( dto.getId() );
        testscroll.setCode( dto.getCode() );

        return testscroll;
    }

    @Override
    public TestscrollDTO toDto(Testscroll entity) {
        if ( entity == null ) {
            return null;
        }

        TestscrollDTO testscrollDTO = new TestscrollDTO();

        testscrollDTO.setId( entity.getId() );
        testscrollDTO.setCode( entity.getCode() );

        return testscrollDTO;
    }

    @Override
    public List<Testscroll> toEntity(List<TestscrollDTO> dtoList) {
        if ( dtoList == null ) {
            return null;
        }

        List<Testscroll> list = new ArrayList<Testscroll>( dtoList.size() );
        for ( TestscrollDTO testscrollDTO : dtoList ) {
            list.add( toEntity( testscrollDTO ) );
        }

        return list;
    }

    @Override
    public List<TestscrollDTO> toDto(List<Testscroll> entityList) {
        if ( entityList == null ) {
            return null;
        }

        List<TestscrollDTO> list = new ArrayList<TestscrollDTO>( entityList.size() );
        for ( Testscroll testscroll : entityList ) {
            list.add( toDto( testscroll ) );
        }

        return list;
    }
}
