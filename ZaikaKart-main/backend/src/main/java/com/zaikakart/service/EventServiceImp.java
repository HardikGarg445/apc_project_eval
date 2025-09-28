package com.zaikakart.service;

import com.zaikakart.model.Event;
import com.zaikakart.model.User;
import com.zaikakart.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EventServiceImp implements EventService {
    @Autowired
    private EventRepository eventRepository;

    @Override
    public Event createEvent(Event event, User user) {
        event.setUser(user);
        return eventRepository.save(event);
    }

    @Override
    public Event updateEvent(Long id, Event updated, User user) throws Exception {
        Event event = getEventById(id);
        if (!event.getUser().getId().equals(user.getId())) {
            throw new Exception("Unauthorized");
        }
        event.setTitle(updated.getTitle());
        event.setDescription(updated.getDescription());
        event.setLocation(updated.getLocation());
        event.setStartTime(updated.getStartTime());
        event.setEndTime(updated.getEndTime());
        event.setImageUrl(updated.getImageUrl());
        return eventRepository.save(event);
    }

    @Override
    public void deleteEvent(Long id, User user) throws Exception {
        Event event = getEventById(id);
        if (!event.getUser().getId().equals(user.getId())) {
            throw new Exception("Unauthorized");
        }
        eventRepository.delete(event);
    }

    @Override
    public List<Event> getUserEvents(User user) {
        return eventRepository.findByUser(user);
    }

    @Override
    public Event getEventById(Long id) throws Exception {
        Optional<Event> opt = eventRepository.findById(id);
        if (opt.isEmpty()) throw new Exception("Event not found");
        return opt.get();
    }
}
