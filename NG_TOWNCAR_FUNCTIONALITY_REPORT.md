# NG Town Car Functionality Report

- **Navigation:** 5-tab fixed `BottomNavigation` (Home, Services, Book, Favorites, Profile) + `AppHeader` back navigation.
- **Booking Flow:** Multi-step state persisted in `AppContext` (`BookRide` -> `LocationSelect` -> `SelectVehicle` -> `PassengerInfo` -> `BookingReview` -> `BookingConfirmation`).
- **Official Handoff:** Booking confirmation clearly saves a local draft and hands off to `https://ngtowncar.com/` or `(206) 719-0015` without fabricating live dispatch confirmation.
- **Rates & Search:** Live city and ZIP code filtering on `/rates` with all published conditions.
- **Favorites & Profile:** Persisted in `localStorage` with empty states and edit capability.
