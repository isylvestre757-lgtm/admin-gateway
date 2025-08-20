package sn.cmu.admin.service;

import sn.cmu.admin.domain.Testscroll;
import sn.cmu.admin.repository.TestscrollRepository;
import sn.cmu.admin.service.dto.TestscrollDTO;
import sn.cmu.admin.service.mapper.TestscrollMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

/**
 * Service Implementation for managing Testscroll.
 */
@Service
@Transactional
public class TestscrollService {

    private final Logger log = LoggerFactory.getLogger(TestscrollService.class);

    private final TestscrollRepository testscrollRepository;

    private final TestscrollMapper testscrollMapper;

    public TestscrollService(TestscrollRepository testscrollRepository, TestscrollMapper testscrollMapper) {
        this.testscrollRepository = testscrollRepository;
        this.testscrollMapper = testscrollMapper;
    }

    /**
     * Save a testscroll.
     *
     * @param testscrollDTO the entity to save
     * @return the persisted entity
     */
    public TestscrollDTO save(TestscrollDTO testscrollDTO) {
        log.debug("Request to save Testscroll : {}", testscrollDTO);
        Testscroll testscroll = testscrollMapper.toEntity(testscrollDTO);
        testscroll = testscrollRepository.save(testscroll);
        return testscrollMapper.toDto(testscroll);
    }

    /**
     * Get all the testscrolls.
     *
     * @param pageable the pagination information
     * @return the list of entities
     */
    @Transactional(readOnly = true)
    public Page<TestscrollDTO> findAll(Pageable pageable) {
        log.debug("Request to get all Testscrolls");
        return testscrollRepository.findAll(pageable)
            .map(testscrollMapper::toDto);
    }


    /**
     * Get one testscroll by id.
     *
     * @param id the id of the entity
     * @return the entity
     */
    @Transactional(readOnly = true)
    public Optional<TestscrollDTO> findOne(Long id) {
        log.debug("Request to get Testscroll : {}", id);
        return testscrollRepository.findById(id)
            .map(testscrollMapper::toDto);
    }

    /**
     * Delete the testscroll by id.
     *
     * @param id the id of the entity
     */
    public void delete(Long id) {
        log.debug("Request to delete Testscroll : {}", id);
        testscrollRepository.deleteById(id);
    }
}
