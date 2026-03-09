package com.devtrack.config;

import com.devtrack.entity.Comment;
import com.devtrack.entity.Ticket;
import com.devtrack.entity.User;
import com.devtrack.enums.Priority;
import com.devtrack.enums.Role;
import com.devtrack.enums.Status;
import com.devtrack.repository.CommentRepository;
import com.devtrack.repository.TicketRepository;
import com.devtrack.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final TicketRepository ticketRepository;
    private final CommentRepository commentRepository;

    @Override
    public void run(String... args) {
        log.info("Seeding sample data...");

        // --- Users ---
        User alice = userRepository.save(User.builder()
                .name("Alice Johnson")
                .email("alice@devtrack.com")
                .role(Role.DEVELOPER)
                .build());

        User bob = userRepository.save(User.builder()
                .name("Bob Smith")
                .email("bob@devtrack.com")
                .role(Role.QA)
                .build());

        User carol = userRepository.save(User.builder()
                .name("Carol Williams")
                .email("carol@devtrack.com")
                .role(Role.MANAGER)
                .build());

        User dave = userRepository.save(User.builder()
                .name("Dave Brown")
                .email("dave@devtrack.com")
                .role(Role.ADMIN)
                .build());

        // --- Tickets ---
        Ticket ticket1 = ticketRepository.save(Ticket.builder()
                .title("Login page returns 500 error")
                .description("Users are unable to log in. The server returns a 500 Internal Server Error when submitting the login form.")
                .category("Bug")
                .priority(Priority.HIGH)
                .status(Status.OPEN)
                .createdBy(alice)
                .build());

        Ticket ticket2 = ticketRepository.save(Ticket.builder()
                .title("Add dark mode support")
                .description("Implement a dark mode toggle in the user settings page that persists across sessions.")
                .category("Feature Request")
                .priority(Priority.MEDIUM)
                .status(Status.IN_PROGRESS)
                .createdBy(bob)
                .assignedTo(alice)
                .build());

        Ticket ticket3 = ticketRepository.save(Ticket.builder()
                .title("Optimize dashboard query performance")
                .description("The main dashboard takes over 5 seconds to load due to unoptimized SQL queries. Needs indexing and query refactoring.")
                .category("Performance")
                .priority(Priority.HIGH)
                .status(Status.OPEN)
                .createdBy(carol)
                .assignedTo(alice)
                .build());

        Ticket ticket4 = ticketRepository.save(Ticket.builder()
                .title("Update user documentation")
                .description("The API documentation for user endpoints is outdated and needs to be refreshed with the new field changes.")
                .category("Documentation")
                .priority(Priority.LOW)
                .status(Status.RESOLVED)
                .createdBy(alice)
                .assignedTo(bob)
                .build());

        Ticket ticket5 = ticketRepository.save(Ticket.builder()
                .title("Fix CSV export encoding issue")
                .description("Exported CSV files have broken encoding for non-ASCII characters. Needs UTF-8 BOM header.")
                .category("Bug")
                .priority(Priority.MEDIUM)
                .status(Status.CLOSED)
                .createdBy(bob)
                .assignedTo(dave)
                .build());

        // --- Comments ---
        commentRepository.save(Comment.builder()
                .message("I can reproduce this issue consistently on Chrome and Firefox.")
                .ticket(ticket1)
                .author(bob)
                .build());

        commentRepository.save(Comment.builder()
                .message("Looks like a null pointer in the authentication service. Investigating now.")
                .ticket(ticket1)
                .author(alice)
                .build());

        commentRepository.save(Comment.builder()
                .message("Initial implementation is done. Please review the PR.")
                .ticket(ticket2)
                .author(alice)
                .build());

        commentRepository.save(Comment.builder()
                .message("We should add proper indexes on the created_at and status columns.")
                .ticket(ticket3)
                .author(dave)
                .build());

        log.info("Sample data seeded successfully: {} users, {} tickets, {} comments",
                userRepository.count(), ticketRepository.count(), commentRepository.count());
    }
}
