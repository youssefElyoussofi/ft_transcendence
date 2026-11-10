package com.reddrop.reddrop.utils;

import java.text.Normalizer;

public class TextSearch {
    private TextSearch () {}

    private static String normalize(String value) {
        if (value == null)
            return "";

        String decomposed = Normalizer.normalize(value, Normalizer.Form.NFD);
        return decomposed.replaceAll("\\p{M}", "").toLowerCase().trim();
    }

    public static boolean contains(String text, String term) {
        return normalize(text).contains(normalize(term));
    }
}