package com.zaikakart.controller;

import com.zaikakart.model.User;
import com.zaikakart.service.UserService;
import com.zaikakart.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {
    @Autowired
    private CartService cartService;
    @Autowired
    private UserService userService;

    @DeleteMapping("/item/{itemId}")
    public ResponseEntity<Void> deleteCartItem(@RequestHeader("Authorization") String jwt, @PathVariable Long itemId) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        cartService.deleteCartItem(user, itemId);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
