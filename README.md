# Formularz rejestracyjny — jQuery Validate

Projekt przedstawia formularz rejestracyjny z wykorzystaniem biblioteki jQuery Validate.

## Zastosowane technologie

- HTML5
- CSS3
- JavaScript
- jQuery
- jQuery Validate

## Reguły walidacji

### Imię
- pole wymagane
- minimum 2 znaki

### Nazwa użytkownika
- pole wymagane
- minimum 3 znaki
- sprawdzanie AJAX czy login już istnieje

### Email
- pole wymagane
- poprawny format email

### Wiek
- pole wymagane
- tylko cyfry
- minimalna wartość: 18

### Hasło
- pole wymagane
- minimum 6 znaków

### Powtórz hasło
- pole wymagane
- musi być identyczne jak hasło

## Funkcjonalności

- własne komunikaty błędów,
- walidacja formularza po stronie klienta,
- symulacja sprawdzania loginu AJAX-em przy użyciu pliku JSON.

## Uruchomienie projektu

1. Pobierz repozytorium:
```bash
git clone TWOJ_LINK_GITHUB
