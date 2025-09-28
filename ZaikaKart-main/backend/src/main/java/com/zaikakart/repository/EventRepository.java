package com.zaikakart.repository;

import com.zaikakart.model.Event;
import com.zaikakart.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByUser(User user);
}
