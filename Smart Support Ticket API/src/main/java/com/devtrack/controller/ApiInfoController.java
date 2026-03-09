package com.devtrack.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
public class ApiInfoController {

    @GetMapping("/")
    public ResponseEntity<Map<String, Object>> apiInfo() {
        Map<String, Object> info = new LinkedHashMap<>();
        info.put("application", "DevTrack API");
        info.put("version", "1.0.0");
        info.put("description", "Issue & Ticket Management REST API");

        Map<String, String> endpoints = new LinkedHashMap<>();
        endpoints.put("users", "/api/users");
        endpoints.put("tickets", "/api/tickets");
        endpoints.put("comments", "/api/tickets/{ticketId}/comments");
        endpoints.put("h2Console", "/h2-console");
        info.put("endpoints", endpoints);

        return ResponseEntity.ok(info);
    }
}
