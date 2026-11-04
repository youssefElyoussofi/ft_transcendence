package com.reddrop.reddrop.services;

import com.reddrop.reddrop.dtos.user.UpdateProfileRequest;
import com.reddrop.reddrop.dtos.user.UserResponse;
import com.reddrop.reddrop.entities.User;
import com.reddrop.reddrop.enums.BloodType;
import com.reddrop.reddrop.enums.PreferredLocale;
import com.reddrop.reddrop.enums.SystemRole;
import com.reddrop.reddrop.exceptions.ConflictException;
import com.reddrop.reddrop.exceptions.NotFoundException;
import com.reddrop.reddrop.repositories.UserRepository;
import com.reddrop.reddrop.utils.TextSearch;
import lombok.AllArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@AllArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final String dummyHash;


    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.dummyHash = passwordEncoder.encode(UUID.randomUUID().toString());
    }


    @Transactional
    public User createLocalUser(
            String email,
            String rawPassword,
            String name,
            LocalDate dateOfBirth,
            String city,
            BloodType bloodType,
            String phoneNumber,
            String preferredLocale,
            SystemRole role
    ) {

        String normalisedEmail = email.trim().toLowerCase();
        if(userRepository.existsByEmailIgnoreCase(normalisedEmail))
            throw new ConflictException("EMAIL_ALREADY_USED", "email already in use");

        var user = new User();

        var password = rawPassword != null ? passwordEncoder.encode(rawPassword) : null;
        user.setEmail(normalisedEmail);
        user.setPassword(password);
        user.setName(name.trim());
        user.setDateOfBirth(dateOfBirth);
        user.setCity(city.trim());
        user.setBloodType(bloodType);

        var normalizedPhoneNumber = (phoneNumber == null)
                ? null
                : (phoneNumber.trim().isBlank() ? null : phoneNumber.trim());
        user.setPhoneNumber(normalizedPhoneNumber);

        user.setPreferredLocale((preferredLocale == null || preferredLocale.isBlank()) ? PreferredLocale.FR : PreferredLocale.fromCode(preferredLocale));
        user.setRole(role == null ? SystemRole.DONOR_USER : role);
        return userRepository.save(user);
    }

    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmailIgnoreCase(email);
    }

    public boolean passwordMatches(User user, String rawPassword) {
        if(user == null
                || user.getPassword() == null
                || user.getPassword().isBlank()) {
            passwordEncoder.matches(rawPassword, dummyHash);
            return false;
        }
        return passwordEncoder.matches(rawPassword, user.getPassword());
    }

    @Transactional
    public void revokeSessions(UUID userId) {
        var user = userRepository.findById(userId).orElse(null);
        if(user == null)
            return;
        user.revokeSessions();
        userRepository.save(user);
    }

    public User getEntity(UUID id) {
        return userRepository.findById(id).orElseThrow(() -> new NotFoundException("user not found"));
    }

    public UserResponse get(UUID id) {
        return UserResponse.from(getEntity(id));
    }


    @Transactional
    public void setPassword(UUID userId, String newPassword) {
        var user = getEntity(userId);
        user.setPassword(passwordEncoder.encode(newPassword));
        user.revokeSessions();
        userRepository.save(user);
    }


    @Transactional
    public UserResponse updateOwnProfile(UUID id, UpdateProfileRequest request) {
        var user = getEntity(id);
        user.setName(request.name().trim());
        user.setDateOfBirth(request.dateOfBirth());
        user.setCity(request.city().trim());
        user.setBloodType(request.bloodType());
        var phoneNumber = request.phoneNumber();
        var normalizedPhoneNumber = (phoneNumber == null)
                ? null
                : (phoneNumber.trim().isBlank() ? null : phoneNumber.trim());
        user.setPhoneNumber(normalizedPhoneNumber);
        var preferredLocale = (request.preferredLocale() == null || request.preferredLocale().isBlank())
                ? PreferredLocale.FR
                : PreferredLocale.fromCode(request.preferredLocale());
        user.setPreferredLocale(preferredLocale);
        return UserResponse.from(userRepository.save(user));
    }


    @Transactional
    public UserResponse updatePreferredLocale(UUID id, String locale) {
        var user = getEntity(id);
        var preferredLocale = locale == null
                ? PreferredLocale.FR
                : PreferredLocale.fromCode(locale);
        user.setPreferredLocale(preferredLocale);
        return UserResponse.from(userRepository.save(user));
    }

    public User save(User user) {
        return userRepository.save(user);
    }

    public List<User> findDonorsWhoseCooldownEnded(Instant now) {
        return userRepository.findDonorsWhoseCooldownEnded(now);
    }

    public List<UserResponse> listAll() {
        List<User> users = userRepository.findAllByOrderByCreatedAtDesc();
        return users.stream()
                .map(UserResponse::from)
                .toList();
    }

    public List<UserResponse> search(String term) {
        List<UserResponse> users = listAll();

        if (term == null || term.isBlank())
            return users;

        String purTerm = term.trim();
        return users
                .stream()
                .filter(user -> TextSearch.contains(user.name(), purTerm)
                                             || TextSearch.contains(user.email(), purTerm)
                                             || TextSearch.contains(user.city(), purTerm))
                .toList();
    }

    public void changeEmail(UUID userId, String newEmail) {
        String cleanEmail = newEmail.trim().toLowerCase();
        User user = getEntity(userId);
        if (cleanEmail.equals(user.getEmail()))
            return;
        if (userRepository.existsByEmailIgnoreCase(cleanEmail))
            throw new ConflictException("EMAIL_ALREADY_USED", "email already in use");
        user.setEmail(cleanEmail);
        userRepository.save(user);
    }

    public void  changeRole(UUID userId, SystemRole newRole) {
        User user = getEntity(userId);

        if (user.getRole() == newRole)
            return;
        if (user.getRole() == SystemRole.SYSTEM_ADMIN && userRepository.countByRole(SystemRole.SYSTEM_ADMIN) <= 1)
            throw new ConflictException("LAST_ADMIN", "The last administrator cannot be demoted");
        user.revokeSessions();
        user.setRole(newRole);
        userRepository.save(user);
    }

    public void delete(UUID userId, UUID actorId) {
        User user = getEntity(userId);
        if (userId.equals(actorId))
            throw new ConflictException("CANNOT_DELETE_SELF", "You cannot delete your own account.");

        userRepository.delete(user);
    }
}
