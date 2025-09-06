package com.ecofinds.service;

import com.ecofinds.exception.EcofindsException;
import com.ecofinds.model.*;
import com.ecofinds.repository.OrderItemRepository;
import com.ecofinds.repository.OrderRepository;
import com.ecofinds.repository.ProductRepository;
import com.ecofinds.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final CartService cartService;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public Page<Order> getUserOrders(Pageable pageable) {
        User currentUser = getCurrentUser();
        return orderRepository.findByUser(currentUser, pageable);
    }

    public Order getOrderById(Long id) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new EcofindsException("Order not found", HttpStatus.NOT_FOUND));

        User currentUser = getCurrentUser();
        if (!order.getUser().getId().equals(currentUser.getId()) &&
            currentUser.getRole() != User.Role.ADMIN) {
            throw new EcofindsException("Access denied", HttpStatus.FORBIDDEN);
        }

        return order;
    }

    @Transactional
    public Order createOrder(Address shippingAddress, Address billingAddress) {
        User currentUser = getCurrentUser();
        Cart cart = cartService.getOrCreateCart();

        if (cart.getItems().isEmpty()) {
            throw new EcofindsException("Cart is empty", HttpStatus.BAD_REQUEST);
        }

        Order order = new Order();
        order.setUser(currentUser);
        order.setOrderNumber(generateOrderNumber());
        order.setOrderDate(LocalDateTime.now());
        order.setStatus(Order.OrderStatus.PENDING);
        order.setShippingAddress(shippingAddress);
        order.setBillingAddress(billingAddress);

        // Transfer cart items to order items
        for (CartItem cartItem : cart.getItems()) {
            Product product = cartItem.getProduct();

            // Check stock availability
            if (product.getStock() < cartItem.getQuantity()) {
                throw new EcofindsException(
                    "Not enough stock for product: " + product.getName(),
                    HttpStatus.BAD_REQUEST
                );
            }

            // Create order item
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(product);
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setPrice(product.getPrice());
            order.getItems().add(orderItem);

            // Update product stock
            product.setStock(product.getStock() - cartItem.getQuantity());
            productRepository.save(product);
        }

        // Calculate total amount
        order.setTotalAmount(cart.getTotalAmount());

        // Save order and clear cart
        Order savedOrder = orderRepository.save(order);
        cartService.clearCart();

        return savedOrder;
    }

    private String generateOrderNumber() {
        return "ECO-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new EcofindsException("User not found", HttpStatus.NOT_FOUND));
    }
}
