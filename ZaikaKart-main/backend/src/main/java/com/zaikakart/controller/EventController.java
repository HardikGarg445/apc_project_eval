package com.zaikakart.controller;

import com.zaikakart.model.Event;
import com.zaikakart.model.User;
import com.zaikakart.service.EventService;
import com.zaikakart.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events")
public class EventController {
    @Autowired
    private EventService eventService;
    @Autowired
    private UserService userService;

    @PostMapping
    public ResponseEntity<Event> createEvent(@RequestHeader("Authorization") String jwt, @RequestBody Event event) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        return new ResponseEntity<>(eventService.createEvent(event, user), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Event> updateEvent(@RequestHeader("Authorization") String jwt, @PathVariable Long id, @RequestBody Event event) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        return new ResponseEntity<>(eventService.updateEvent(id, event, user), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEvent(@RequestHeader("Authorization") String jwt, @PathVariable Long id) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        eventService.deleteEvent(id, user);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @GetMapping
    public ResponseEntity<List<Event>> getUserEvents(@RequestHeader("Authorization") String jwt) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        return new ResponseEntity<>(eventService.getUserEvents(user), HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Event> getEventById(@RequestHeader("Authorization") String jwt, @PathVariable Long id) throws Exception {
        userService.findUserByJwtToken(jwt);
        return new ResponseEntity<>(eventService.getEventById(id), HttpStatus.OK);
    }
}
