package com.zaikakart.service;

import com.zaikakart.model.Event;
import com.zaikakart.model.User;

import java.util.List;

public interface EventService {
    Event createEvent(Event event, User user);
    Event updateEvent(Long id, Event event, User user) throws Exception;
    void deleteEvent(Long id, User user) throws Exception;
    List<Event> getUserEvents(User user);
    Event getEventById(Long id) throws Exception;
}
