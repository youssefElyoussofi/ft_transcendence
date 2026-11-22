package com.reddrop.reddrop.realtime;

import com.reddrop.reddrop.utils.AfterCommit;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
@RequiredArgsConstructor
public class RealtimeEventPublisher {
    private final SimpMessagingTemplate messagingTemplate;

    public record AnalyticsChangedEvent (UUID centerId) {}

    private void send(String destination, Object payload) {
        AfterCommit.run("broadcast to " + destination, () -> messagingTemplate.convertAndSend(destination, payload));
    }

    public void slotChanged(UUID centerId, Object payload){
        send("/topic/centers/" + centerId.toString() + "/slots", payload);
    }

    public void appointmentChanged(UUID centerId, Object payload){
        send("/topic/centers/" + centerId.toString() + "/appointments", payload);
    }

    public void analyticsChanged(UUID centerId){
        send("/topic/analytics", new AnalyticsChangedEvent(centerId));
        if (centerId != null)
            send("/topic/centers/" + centerId.toString() + "/analytics", new AnalyticsChangedEvent(centerId));
    }
}
