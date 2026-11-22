package com.reddrop.reddrop.realtime;

import com.reddrop.reddrop.entities.CenterStaff;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.repositories.CenterStaffRepository;
import com.reddrop.reddrop.repositories.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.stereotype.Component;

import java.security.Principal;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Component
@RequiredArgsConstructor
public class StompSubscriptionGuard implements ChannelInterceptor {
    private final UserRepository userRepository;
    private final CenterStaffRepository centerStaffRepository;

    private static final Pattern PATTERN = Pattern.compile("^/topic/centers/([0-9a-fA-F-]{36})/(slots|appointments|analytics)$");

    private boolean mayReceive(Principal user, String destination) {
        Matcher matcher = PATTERN.matcher(destination);
        if (matcher.matches() && matcher.group(2).equals("slots"))
            return true;

        if (user == null)
            return false;

        UUID userId = UUID.fromString(user.getName());
        User userdb = userRepository.findById(userId).orElse(null);

        if (userdb == null)
            return false;
        if (destination.equals("/user/queue/notifications"))
            return true;
        if (destination.equals("/topic/analytics")
                && userdb.getRole() == SystemRole.SYSTEM_ADMIN
                && !userdb.requiresTwoFactorEnrollment())
            return true;

        if (matcher.matches()) {
            String topic = matcher.group(2);

            if (topic.equals("appointments") || topic.equals("analytics")) {
                UUID centerId = UUID.fromString(matcher.group(1));
                if (!userdb.requiresTwoFactorEnrollment()) {
                    if (userdb.getRole() == SystemRole.CENTER_STAFF) {
                        CenterStaff centerStaff = centerStaffRepository.findByUserId(userId).orElse(null);
                        if (centerStaff != null && centerId.equals(centerStaff.getCenter().getId()))
                            return true;
                        return false;
                    }
                    else if (userdb.getRole() == SystemRole.SYSTEM_ADMIN)
                        return true;
                }
            }
        }
        return false;
    }

    @Override
    public Message<?> preSend(Message<?> message, MessageChannel channel) {
        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(message);
        if (accessor.isHeartbeat())
            return message;
        if (accessor.getCommand() == StompCommand.SEND)
            return null;

        if (accessor.getCommand() == StompCommand.SUBSCRIBE
                && !mayReceive(accessor.getUser(), accessor.getDestination()))
            return null;
        return message;
    }

}
