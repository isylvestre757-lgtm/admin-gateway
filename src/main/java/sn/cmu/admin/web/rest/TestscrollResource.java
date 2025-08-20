package sn.cmu.admin.web.rest;
import sn.cmu.admin.service.TestscrollService;
import sn.cmu.admin.web.rest.errors.BadRequestAlertException;
import sn.cmu.admin.web.rest.util.HeaderUtil;
import sn.cmu.admin.web.rest.util.PaginationUtil;
import sn.cmu.admin.service.dto.TestscrollDTO;
import io.github.jhipster.web.util.ResponseUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.net.URISyntaxException;

import java.util.List;
import java.util.Optional;

/**
 * REST controller for managing Testscroll.
 */
@RestController
@RequestMapping("/api")
public class TestscrollResource {

    private final Logger log = LoggerFactory.getLogger(TestscrollResource.class);

    private static final String ENTITY_NAME = "testscroll";

    private final TestscrollService testscrollService;

    public TestscrollResource(TestscrollService testscrollService) {
        this.testscrollService = testscrollService;
    }

    /**
     * POST  /testscrolls : Create a new testscroll.
     *
     * @param testscrollDTO the testscrollDTO to create
     * @return the ResponseEntity with status 201 (Created) and with body the new testscrollDTO, or with status 400 (Bad Request) if the testscroll has already an ID
     * @throws URISyntaxException if the Location URI syntax is incorrect
     */
    @PostMapping("/testscrolls")
    public ResponseEntity<TestscrollDTO> createTestscroll(@RequestBody TestscrollDTO testscrollDTO) throws URISyntaxException {
        log.debug("REST request to save Testscroll : {}", testscrollDTO);
        if (testscrollDTO.getId() != null) {
            throw new BadRequestAlertException("A new testscroll cannot already have an ID", ENTITY_NAME, "idexists");
        }
        TestscrollDTO result = testscrollService.save(testscrollDTO);
        return ResponseEntity.created(new URI("/api/testscrolls/" + result.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(ENTITY_NAME, result.getId().toString()))
            .body(result);
    }

    /**
     * PUT  /testscrolls : Updates an existing testscroll.
     *
     * @param testscrollDTO the testscrollDTO to update
     * @return the ResponseEntity with status 200 (OK) and with body the updated testscrollDTO,
     * or with status 400 (Bad Request) if the testscrollDTO is not valid,
     * or with status 500 (Internal Server Error) if the testscrollDTO couldn't be updated
     * @throws URISyntaxException if the Location URI syntax is incorrect
     */
    @PutMapping("/testscrolls")
    public ResponseEntity<TestscrollDTO> updateTestscroll(@RequestBody TestscrollDTO testscrollDTO) throws URISyntaxException {
        log.debug("REST request to update Testscroll : {}", testscrollDTO);
        if (testscrollDTO.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        TestscrollDTO result = testscrollService.save(testscrollDTO);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(ENTITY_NAME, testscrollDTO.getId().toString()))
            .body(result);
    }

    /**
     * GET  /testscrolls : get all the testscrolls.
     *
     * @param pageable the pagination information
     * @return the ResponseEntity with status 200 (OK) and the list of testscrolls in body
     */
    @GetMapping("/testscrolls")
    public ResponseEntity<List<TestscrollDTO>> getAllTestscrolls(Pageable pageable) {
        log.debug("REST request to get a page of Testscrolls");
        Page<TestscrollDTO> page = testscrollService.findAll(pageable);
        HttpHeaders headers = PaginationUtil.generatePaginationHttpHeaders(page, "/api/testscrolls");
        return ResponseEntity.ok().headers(headers).body(page.getContent());
    }

    /**
     * GET  /testscrolls/:id : get the "id" testscroll.
     *
     * @param id the id of the testscrollDTO to retrieve
     * @return the ResponseEntity with status 200 (OK) and with body the testscrollDTO, or with status 404 (Not Found)
     */
    @GetMapping("/testscrolls/{id}")
    public ResponseEntity<TestscrollDTO> getTestscroll(@PathVariable Long id) {
        log.debug("REST request to get Testscroll : {}", id);
        Optional<TestscrollDTO> testscrollDTO = testscrollService.findOne(id);
        return ResponseUtil.wrapOrNotFound(testscrollDTO);
    }

    /**
     * DELETE  /testscrolls/:id : delete the "id" testscroll.
     *
     * @param id the id of the testscrollDTO to delete
     * @return the ResponseEntity with status 200 (OK)
     */
    @DeleteMapping("/testscrolls/{id}")
    public ResponseEntity<Void> deleteTestscroll(@PathVariable Long id) {
        log.debug("REST request to delete Testscroll : {}", id);
        testscrollService.delete(id);
        return ResponseEntity.ok().headers(HeaderUtil.createEntityDeletionAlert(ENTITY_NAME, id.toString())).build();
    }
}
