package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.user.AdminCreateUserRequest;
import com.reddrop.reddrop.dtos.user.AdminUpdateUserRequest;
import com.reddrop.reddrop.dtos.user.UpdateProfileRequest;
import com.reddrop.reddrop.dtos.user.UserResponse;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.exceptions.BadRequestException;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@AllArgsConstructor
@Transactional(readOnly = true)
public class AdminUserService {
    private final UserService userService;
    private final CenterService centerService;
    private final AppointmentService appointmentService;

    private void requireCenterWhenStaff(SystemRole role, UUID centerId) {
        if (role == SystemRole.CENTER_STAFF && centerId == null)
            throw new BadRequestException("CENTER_REQUIRED_FOR_STAFF", "Choose the center this staff member works at");

    }

    @Transactional
    public UserResponse create(AdminCreateUserRequest request) {
        requireCenterWhenStaff(request.role(), request.centerId());

        User user = userService.createLocalUser(
                request.email(),
                request.password(),
                request.name(),
                request.dateOfBirth(),
                request.city(),
                request.bloodType(),
                request.phoneNumber(),
                request.preferredLocale(),
                request.role()
        );

        if (request.role() == SystemRole.CENTER_STAFF) {
            centerService.assignStaff(user.getId(), request.centerId());
        }

        return userService.get(user.getId());
    }

    @Transactional
    public UserResponse update(UUID userId, AdminUpdateUserRequest request) {
        requireCenterWhenStaff(request.role(), request.centerId());

        User user = userService.getEntity(userId);
        SystemRole role = user.getRole();

        userService.changeEmail(userId, request.email());

        String locale = (request.preferredLocale() == null || request.preferredLocale().isBlank())
                ? user.getPreferredLocale().getCode()
                : request.preferredLocale();
        userService.updateOwnProfile(userId, new UpdateProfileRequest(
                request.name(),
                request.dateOfBirth(),
                request.city(),
                request.bloodType(),
                request.phoneNumber(),
                locale
        ));

        if (request.role() == SystemRole.CENTER_STAFF)
            centerService.assignStaff(user.getId(), request.centerId());
        else if (role == SystemRole.CENTER_STAFF)
            centerService.unassignStaff(user.getId());
        userService.changeRole(userId, request.role());

        return userService.get(userId);
    }

    @Transactional
    public void delete(UUID userId, UUID actorId) {
        appointmentService.releasePendingSeat(userId);
        userService.delete(userId, actorId);
    }
}
