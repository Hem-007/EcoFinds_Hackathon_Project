package com.ecofinds.service;

import com.ecofinds.exception.EcofindsException;
import com.ecofinds.model.Order;
import com.ecofinds.model.Payment;
import com.ecofinds.repository.OrderRepository;
import com.ecofinds.repository.PaymentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;
    private final OrderService orderService;

    @Transactional
    public Payment processPayment(Long orderId, Payment.PaymentMethod paymentMethod) {
        Order order = orderService.getOrderById(orderId);

        if (order.getStatus() != Order.OrderStatus.PENDING) {
            throw new EcofindsException("Order is not in pending state", HttpStatus.BAD_REQUEST);
        }

        Payment payment = new Payment();
        payment.setOrder(order);
        payment.setAmount(order.getTotalAmount());
        payment.setPaymentMethod(paymentMethod);
        payment.setPaymentReference(generatePaymentReference());

        // In a real application, we would integrate with a payment gateway here
        // For demonstration, we'll simulate a successful payment
        payment.setStatus(Payment.PaymentStatus.COMPLETED);

        // Update order status
        order.setStatus(Order.OrderStatus.PAID);
        order.setPayment(payment);

        orderRepository.save(order);
        return paymentRepository.save(payment);
    }

    private String generatePaymentReference() {
        return "PAY-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
    }
}
