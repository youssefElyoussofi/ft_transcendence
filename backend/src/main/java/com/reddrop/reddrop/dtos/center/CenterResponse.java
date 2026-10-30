package com.reddrop.reddrop.dtos.center;

import com.reddrop.reddrop.entities.TransfusionCenter;

import java.util.UUID;

public record CenterResponse(
        UUID id,
        String centerName,
        String centerCityLocation,
        String physicalAddress,
        String phoneNumber,
        String openingHours
) {
    public static CenterResponse from(TransfusionCenter transfusionCenter) {
        return new CenterResponse(
                transfusionCenter.getId(),
                transfusionCenter.getCenterName(),
                transfusionCenter.getCenterCityLocation(),
                transfusionCenter.getPhysicalAddress(),
                transfusionCenter.getPhoneNumber(),
                transfusionCenter.getOpeningHours()
                );
    }
}
