package com.devtrack.repository;

import com.devtrack.entity.Ticket;
import com.devtrack.enums.Priority;
import com.devtrack.enums.Status;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TicketRepository extends JpaRepository<Ticket, Long> {

    List<Ticket> findByStatus(Status status);

    List<Ticket> findByPriority(Priority priority);

    List<Ticket> findByStatusAndPriority(Status status, Priority priority);
}
