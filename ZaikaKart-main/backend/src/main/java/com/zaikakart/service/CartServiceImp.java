package com.zaikakart.service;

import com.zaikakart.model.Cart;
import com.zaikakart.model.CartItem;
import com.zaikakart.model.User;
import com.zaikakart.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CartServiceImp implements CartService {
    @Autowired
    private CartRepository cartRepository;

    @Override
    public void deleteCartItem(User user, Long itemId) throws Exception {
        Cart cart = user.getCart();
        if (cart == null) throw new Exception("Cart not found");
        CartItem toRemove = null;
        for (CartItem item : cart.getItem()) {
            if (item.getId().equals(itemId)) {
                toRemove = item;
                break;
            }
        }
        if (toRemove == null) throw new Exception("Cart item not found");
        cart.getItem().remove(toRemove);
        cartRepository.save(cart);
    }
}
