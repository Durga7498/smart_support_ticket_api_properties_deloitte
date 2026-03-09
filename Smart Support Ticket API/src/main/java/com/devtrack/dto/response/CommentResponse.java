package com.devtrack.dto.response;

import com.devtrack.entity.Comment;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CommentResponse {

    private Long id;
    private String message;
    private LocalDateTime createdAt;
    private UserResponse author;

    public static CommentResponse from(Comment comment) {
        return CommentResponse.builder()
                .id(comment.getId())
                .message(comment.getMessage())
                .createdAt(comment.getCreatedAt())
                .author(UserResponse.from(comment.getAuthor()))
                .build();
    }
}
