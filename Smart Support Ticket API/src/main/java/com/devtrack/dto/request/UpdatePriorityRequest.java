package com.devtrack.dto.request;

import com.devtrack.enums.Priority;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdatePriorityRequest {

    @NotNull(message = "Priority is required")
    private Priority priority;
}
