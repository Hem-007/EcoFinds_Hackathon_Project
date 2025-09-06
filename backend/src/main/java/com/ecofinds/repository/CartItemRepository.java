package com.ecofinds.repository;

import com.ecofinds.model.CartItem;
import com.ecofinds.model.Product;
import com.ecofinds.model.Cart;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    Optional<CartItem> findByCartAndProduct(Cart cart, Product product);
}
