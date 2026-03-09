package com.devtrack.service;

import com.devtrack.dto.request.CreateTicketRequest;
import com.devtrack.dto.request.UpdatePriorityRequest;
import com.devtrack.dto.request.UpdateStatusRequest;
import com.devtrack.dto.response.TicketResponse;
import com.devtrack.entity.Ticket;
import com.devtrack.entity.User;
import com.devtrack.enums.Priority;
import com.devtrack.enums.Status;
import com.devtrack.exception.InvalidOperationException;
import com.devtrack.exception.ResourceNotFoundException;
import com.devtrack.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class TicketService {

    private final TicketRepository ticketRepository;
    private final UserService userService;

    @Transactional
    public TicketResponse createTicket(CreateTicketRequest request) {
        User creator = userService.findUserOrThrow(request.getCreatedBy());

        Ticket ticket = Ticket.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .priority(request.getPriority())
                .status(Status.OPEN)
                .createdBy(creator)
                .build();

        Ticket saved = ticketRepository.save(ticket);
        log.info("Created ticket with id: {}", saved.getId());
        return TicketResponse.from(saved);
    }

    @Transactional(readOnly = true)
    public List<TicketResponse> getAllTickets() {
        return ticketRepository.findAll()
                .stream()
                .map(TicketResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public TicketResponse getTicketById(Long id) {
        Ticket ticket = findTicketOrThrow(id);
        return TicketResponse.from(ticket);
    }

    @Transactional
    public TicketResponse updateStatus(Long id, UpdateStatusRequest request) {
        Ticket ticket = findTicketOrThrow(id);
        ensureTicketIsEditable(ticket);

        ticket.setStatus(request.getStatus());
        Ticket updated = ticketRepository.save(ticket);
        log.info("Updated status of ticket {} to {}", id, request.getStatus());
        return TicketResponse.from(updated);
    }

    @Transactional
    public TicketResponse updatePriority(Long id, UpdatePriorityRequest request) {
        Ticket ticket = findTicketOrThrow(id);
        ensureTicketIsEditable(ticket);

        ticket.setPriority(request.getPriority());
        Ticket updated = ticketRepository.save(ticket);
        log.info("Updated priority of ticket {} to {}", id, request.getPriority());
        return TicketResponse.from(updated);
    }

    @Transactional
    public TicketResponse assignTicket(Long ticketId, Long userId) {
        Ticket ticket = findTicketOrThrow(ticketId);
        ensureTicketIsEditable(ticket);

        User assignee = userService.findUserOrThrow(userId);
        ticket.setAssignedTo(assignee);
        Ticket updated = ticketRepository.save(ticket);
        log.info("Assigned ticket {} to user {}", ticketId, userId);
        return TicketResponse.from(updated);
    }

    @Transactional(readOnly = true)
    public List<TicketResponse> filterTickets(Status status, Priority priority) {
        List<Ticket> tickets;

        if (status != null && priority != null) {
            tickets = ticketRepository.findByStatusAndPriority(status, priority);
        } else if (status != null) {
            tickets = ticketRepository.findByStatus(status);
        } else if (priority != null) {
            tickets = ticketRepository.findByPriority(priority);
        } else {
            tickets = ticketRepository.findAll();
        }

        return tickets.stream()
                .map(TicketResponse::from)
                .toList();
    }

    public Ticket findTicketOrThrow(Long id) {
        return ticketRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket", id));
    }

    private void ensureTicketIsEditable(Ticket ticket) {
        if (ticket.getStatus() == Status.CLOSED) {
            throw new InvalidOperationException(
                    "Cannot modify ticket " + ticket.getId() + " because it is CLOSED");
        }
    }
}
