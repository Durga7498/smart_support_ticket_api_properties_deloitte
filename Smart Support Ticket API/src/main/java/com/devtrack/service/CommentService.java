package com.devtrack.service;

import com.devtrack.dto.request.CreateCommentRequest;
import com.devtrack.dto.response.CommentResponse;
import com.devtrack.entity.Comment;
import com.devtrack.entity.Ticket;
import com.devtrack.entity.User;
import com.devtrack.repository.CommentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class CommentService {

    private final CommentRepository commentRepository;
    private final TicketService ticketService;
    private final UserService userService;

    @Transactional
    public CommentResponse addComment(Long ticketId, CreateCommentRequest request) {
        Ticket ticket = ticketService.findTicketOrThrow(ticketId);
        User author = userService.findUserOrThrow(request.getAuthorId());

        Comment comment = Comment.builder()
                .message(request.getMessage())
                .ticket(ticket)
                .author(author)
                .build();

        Comment saved = commentRepository.save(comment);
        log.info("Added comment {} to ticket {}", saved.getId(), ticketId);
        return CommentResponse.from(saved);
    }

    @Transactional(readOnly = true)
    public List<CommentResponse> getCommentsByTicketId(Long ticketId) {
        ticketService.findTicketOrThrow(ticketId);
        return commentRepository.findByTicketIdOrderByCreatedAtDesc(ticketId)
                .stream()
                .map(CommentResponse::from)
                .toList();
    }
}
