package com.porschehub.web;

import com.porschehub.dto.Dtos.CarDto;
import com.porschehub.security.AuthUser;
import com.porschehub.service.FavoriteService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/favorites")
public class FavoriteController {
    private final FavoriteService favorites;

    public FavoriteController(FavoriteService favorites) {
        this.favorites = favorites;
    }

    @GetMapping
    public List<CarDto> list(@AuthenticationPrincipal AuthUser user) {
        return favorites.list(user.id());
    }

    /** Just the car ids, so the UI can colour the heart icons cheaply. */
    @GetMapping("/ids")
    public List<Long> ids(@AuthenticationPrincipal AuthUser user) {
        return favorites.ids(user.id());
    }

    @PostMapping("/{carId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void add(@AuthenticationPrincipal AuthUser user, @PathVariable Long carId) {
        favorites.add(user.id(), carId);
    }

    @DeleteMapping("/{carId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remove(@AuthenticationPrincipal AuthUser user, @PathVariable Long carId) {
        favorites.remove(user.id(), carId);
    }
}
