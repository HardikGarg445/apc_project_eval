package com.zaikakart.service;

import com.zaikakart.model.User;

public interface CartService {
    void deleteCartItem(User user, Long itemId) throws Exception;
}
