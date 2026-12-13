package com.porschehub.web;

import com.porschehub.dto.Dtos.*;
import com.porschehub.security.AuthUser;
import com.porschehub.service.TestDriveService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/test-drives")
public class TestDriveController {
    private final TestDriveService service;

    public TestDriveController(TestDriveService service) {
        this.service = service;
    }

    /** Open to everyone; if a valid token is sent, the request is linked to that account. */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public TestDriveDto create(@Valid @RequestBody TestDriveCreate req, @AuthenticationPrincipal AuthUser user) {
        return service.create(req, user);
    }

    @GetMapping("/mine")
    public List<TestDriveDto> mine(@AuthenticationPrincipal AuthUser user) {
        return service.mine(user.id());
    }
}
