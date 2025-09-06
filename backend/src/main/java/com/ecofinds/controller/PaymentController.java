package com.ecofinds.controller;

import com.ecofinds.model.Payment;
import com.ecofinds.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
@PreAuthorize("hasRole('BUYER')")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/{orderId}")
    public ResponseEntity<Payment> processPayment(
            @PathVariable Long orderId,
            @RequestParam Payment.PaymentMethod paymentMethod) {
        return ResponseEntity.ok(paymentService.processPayment(orderId, paymentMethod));
    }
}
