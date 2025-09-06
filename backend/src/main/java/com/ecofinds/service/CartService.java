package com.ecofinds.service;

import com.ecofinds.exception.EcofindsException;
import com.ecofinds.model.Cart;
import com.ecofinds.model.CartItem;
import com.ecofinds.model.Product;
import com.ecofinds.model.User;
import com.ecofinds.repository.CartItemRepository;
import com.ecofinds.repository.CartRepository;
import com.ecofinds.repository.ProductRepository;
import com.ecofinds.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Transactional
    public Cart getOrCreateCart() {
        User currentUser = getCurrentUser();
        return cartRepository.findByUser(currentUser)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setUser(currentUser);
                    return cartRepository.save(newCart);
                });
    }

    @Transactional
    public CartItem addToCart(Long productId, Integer quantity) {
        Cart cart = getOrCreateCart();
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new EcofindsException("Product not found", HttpStatus.NOT_FOUND));

        if (product.getStock() < quantity) {
            throw new EcofindsException("Not enough stock available", HttpStatus.BAD_REQUEST);
        }

        return cartItemRepository.findByCartAndProduct(cart, product)
                .map(cartItem -> {
                    cartItem.setQuantity(cartItem.getQuantity() + quantity);
                    return cartItemRepository.save(cartItem);
                })
                .orElseGet(() -> {
                    CartItem newCartItem = new CartItem();
                    newCartItem.setCart(cart);
                    newCartItem.setProduct(product);
                    newCartItem.setQuantity(quantity);
                    return cartItemRepository.save(newCartItem);
                });
    }

    @Transactional
    public void removeFromCart(Long productId) {
        Cart cart = getOrCreateCart();
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new EcofindsException("Product not found", HttpStatus.NOT_FOUND));

        cartItemRepository.findByCartAndProduct(cart, product)
                .ifPresent(cartItemRepository::delete);
    }

    @Transactional
    public void updateCartItemQuantity(Long productId, Integer quantity) {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }

        Cart cart = getOrCreateCart();
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new EcofindsException("Product not found", HttpStatus.NOT_FOUND));

        CartItem cartItem = cartItemRepository.findByCartAndProduct(cart, product)
                .orElseThrow(() -> new EcofindsException("Item not found in cart", HttpStatus.NOT_FOUND));

        if (product.getStock() < quantity) {
            throw new EcofindsException("Not enough stock available", HttpStatus.BAD_REQUEST);
        }

        cartItem.setQuantity(quantity);
        cartItemRepository.save(cartItem);
    }

    @Transactional
    public void clearCart() {
        Cart cart = getOrCreateCart();
        cartItemRepository.deleteAll(cart.getItems());
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new EcofindsException("User not found", HttpStatus.NOT_FOUND));
    }
}
