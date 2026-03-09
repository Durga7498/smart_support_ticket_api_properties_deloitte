package com.devtrack.controller;

import com.devtrack.dto.request.CreateTicketRequest;
import com.devtrack.dto.request.UpdatePriorityRequest;
import com.devtrack.dto.request.UpdateStatusRequest;
import com.devtrack.dto.response.TicketResponse;
import com.devtrack.enums.Priority;
import com.devtrack.enums.Status;
import com.devtrack.service.TicketService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@RequiredArgsConstructor
public class TicketController {

    private final TicketService ticketService;

    @PostMapping
    public ResponseEntity<TicketResponse> createTicket(
            @Valid @RequestBody CreateTicketRequest request) {
        TicketResponse response = ticketService.createTicket(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<TicketResponse>> getAllTickets() {
        return ResponseEntity.ok(ticketService.getAllTickets());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TicketResponse> getTicketById(@PathVariable Long id) {
        return ResponseEntity.ok(ticketService.getTicketById(id));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<TicketResponse> updateTicketStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateStatusRequest request) {
        return ResponseEntity.ok(ticketService.updateStatus(id, request));
    }

    @PutMapping("/{id}/priority")
    public ResponseEntity<TicketResponse> updateTicketPriority(
            @PathVariable Long id,
            @Valid @RequestBody UpdatePriorityRequest request) {
        return ResponseEntity.ok(ticketService.updatePriority(id, request));
    }

    @PutMapping("/{id}/assign/{userId}")
    public ResponseEntity<TicketResponse> assignTicket(
            @PathVariable Long id,
            @PathVariable Long userId) {
        return ResponseEntity.ok(ticketService.assignTicket(id, userId));
    }

    @GetMapping("/filter")
    public ResponseEntity<List<TicketResponse>> filterTickets(
            @RequestParam(required = false) Status status,
            @RequestParam(required = false) Priority priority) {
        return ResponseEntity.ok(ticketService.filterTickets(status, priority));
    }
}
