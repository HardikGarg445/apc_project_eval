package com.zaikakart.controller;

import com.zaikakart.dto.RestaurantDto;
import com.zaikakart.model.Restaurant;
import com.zaikakart.model.User;
import com.zaikakart.request.CreateRestaurantRequest;
import com.zaikakart.service.RestaurantService;
import com.zaikakart.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
public class RestaurantController {

    @PostMapping
    public ResponseEntity<Restaurant> createRestaurant(
            @RequestHeader("Authorization") String jwt,
            @RequestBody CreateRestaurantRequest request
    ) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        Restaurant restaurant = restaurantService.createRestaurant(request, user);
        return new ResponseEntity<>(restaurant, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Restaurant> updateRestaurant(
            @RequestHeader("Authorization") String jwt,
            @PathVariable Long id,
            @RequestBody CreateRestaurantRequest request
    ) throws Exception {
        userService.findUserByJwtToken(jwt); // Optionally check user
        Restaurant restaurant = restaurantService.updateRestaurant(id, request);
        return new ResponseEntity<>(restaurant, HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRestaurant(
            @RequestHeader("Authorization") String jwt,
            @PathVariable Long id
    ) throws Exception {
        userService.findUserByJwtToken(jwt); // Optionally check user
        restaurantService.deleteRestaurant(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
    @Autowired
    private RestaurantService restaurantService;

    @Autowired
    private UserService userService;

    @GetMapping("/search")
    public ResponseEntity<List<Restaurant>> searchRestaurant(

            @RequestHeader("Authorization") String jwt,
            @RequestParam String keyword
    )throws  Exception{
        User user= userService.findUserByJwtToken(jwt);
        List<Restaurant> restaurant= restaurantService.searchRestaurant(keyword);
        return new ResponseEntity<>(restaurant, HttpStatus.OK);
    }

    @GetMapping()
    public ResponseEntity<List<Restaurant>> getAllRestaurant(

            @RequestHeader("Authorization") String jwt

    )throws  Exception{
        User user= userService.findUserByJwtToken(jwt);
        List<Restaurant> restaurant= restaurantService.getAllRestaurant();
        return new ResponseEntity<>(restaurant, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Restaurant> findRestaurantById(

            @RequestHeader("Authorization") String jwt,
            @PathVariable Long id

    )throws  Exception{
        User user= userService.findUserByJwtToken(jwt);
        Restaurant restaurant= restaurantService.findRestaurantById(id);
        return new ResponseEntity<>(restaurant, HttpStatus.OK);
    }

    @PutMapping("/{id}/add-favorites")
    public ResponseEntity<RestaurantDto> addToFavorites(

            @RequestHeader("Authorization") String jwt,
            @PathVariable Long id

    )throws  Exception{
        User user= userService.findUserByJwtToken(jwt);
        RestaurantDto restaurant= restaurantService.addToFavorites(id,user);
        return new ResponseEntity<>(restaurant, HttpStatus.OK);
    }



}
