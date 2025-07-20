-- Seed data for bus transportation platform

-- Insert companies
INSERT INTO companies (name, description, contact_email, contact_phone) VALUES
('BusGo Premium', 'Service de bus premium avec équipements haut de gamme', 'contact@busgo-premium.fr', '+33123456789'),
('BusGo Express', 'Transport rapide et efficace', 'contact@busgo-express.fr', '+33123456790'),
('BusGo Regional', 'Desserte régionale complète', 'contact@busgo-regional.fr', '+33123456791'),
('BusGo International', 'Liaisons internationales', 'contact@busgo-international.fr', '+33123456792');

-- Insert buses
INSERT INTO buses (company_id, license_plate, model, capacity, amenities) VALUES
(1, 'AB-123-CD', 'Mercedes Tourismo', 45, '["wifi", "ac", "snacks", "usb", "toilet"]'),
(1, 'EF-456-GH', 'Volvo 9700', 48, '["wifi", "ac", "snacks", "usb"]'),
(2, 'IJ-789-KL', 'Setra S516', 52, '["wifi", "ac", "usb"]'),
(2, 'MN-012-OP', 'Mercedes Citaro', 40, '["wifi", "ac"]'),
(3, 'QR-345-ST', 'Iveco Crossway', 38, '["wifi", "ac"]'),
(3, 'UV-678-WX', 'MAN Lion''s Coach', 42, '["wifi", "ac", "usb"]'),
(4, 'YZ-901-AB', 'Setra S517', 50, '["wifi", "ac", "snacks", "usb", "toilet"]'),
(4, 'CD-234-EF', 'Volvo 9900', 44, '["wifi", "ac", "snacks", "usb"]');

-- Insert routes
INSERT INTO routes (company_id, from_city, to_city, distance_km, duration_minutes, base_price) VALUES
(1, 'Paris', 'Lyon', 462, 270, 29.00),
(2, 'Marseille', 'Nice', 204, 165, 22.00),
(3, 'Toulouse', 'Bordeaux', 253, 195, 25.00),
(4, 'Lille', 'Bruxelles', 114, 105, 18.00),
(4, 'Strasbourg', 'Frankfurt', 220, 200, 35.00),
(3, 'Nantes', 'Rennes', 109, 90, 15.00),
(4, 'Montpellier', 'Barcelona', 345, 255, 45.00),
(4, 'Dijon', 'Genève', 192, 170, 32.00),
(3, 'Rouen', 'Le Havre', 87, 75, 12.00);

-- Insert schedules
INSERT INTO schedules (route_id, bus_id, departure_time, arrival_time, days_of_week, price) VALUES
-- Paris - Lyon
(1, 1, '06:30', '11:00', '{1,2,3,4,5,6,7}', 29.00),
(1, 2, '09:15', '13:45', '{1,2,3,4,5,6,7}', 29.00),
(1, 1, '12:00', '16:30', '{1,2,3,4,5,6,7}', 29.00),
(1, 2, '15:30', '20:00', '{1,2,3,4,5,6,7}', 29.00),
(1, 1, '18:45', '23:15', '{1,2,3,4,5,6,7}', 29.00),
(1, 2, '21:30', '02:00', '{1,2,3,4,5,6,7}', 29.00),

-- Marseille - Nice
(2, 3, '07:00', '09:45', '{1,2,3,4,5,6,7}', 22.00),
(2, 4, '09:30', '12:15', '{1,2,3,4,5,6,7}', 22.00),
(2, 3, '11:45', '14:30', '{1,2,3,4,5,6,7}', 22.00),
(2, 4, '14:15', '17:00', '{1,2,3,4,5,6,7}', 22.00),
(2, 3, '16:30', '19:15', '{1,2,3,4,5,6,7}', 22.00),
(2, 4, '18:45', '21:30', '{1,2,3,4,5,6,7}', 22.00),
(2, 3, '20:15', '23:00', '{1,2,3,4,5,6,7}', 22.00),
(2, 4, '22:00', '00:45', '{1,2,3,4,5,6,7}', 22.00);

-- Insert seats for each bus
INSERT INTO seats (bus_id, seat_number, seat_type)
SELECT 
    b.id,
    generate_series(1, b.capacity) as seat_number,
    CASE 
        WHEN generate_series(1, b.capacity) <= 10 THEN 'premium'
        ELSE 'standard'
    END as seat_type
FROM buses b;

-- Insert sample users
INSERT INTO users (email, password_hash, first_name, last_name, phone, date_of_birth) VALUES
('john.doe@example.com', '$2b$10$example_hash', 'John', 'Doe', '+33123456789', '1990-05-15'),
('jane.smith@example.com', '$2b$10$example_hash', 'Jane', 'Smith', '+33987654321', '1985-08-22'),
('pierre.martin@example.com', '$2b$10$example_hash', 'Pierre', 'Martin', '+33456789123', '1992-12-03');

-- Insert sample bookings
INSERT INTO bookings (booking_reference, user_id, schedule_id, travel_date, passenger_first_name, passenger_last_name, passenger_email, passenger_phone, seat_numbers, total_price, status, payment_status) VALUES
('BG2024012001', 1, 1, '2024-01-20', 'John', 'Doe', 'john.doe@example.com', '+33123456789', '{15,16}', 58.00, 'confirmed', 'paid'),
('BG2024012002', 2, 3, '2024-01-21', 'Jane', 'Smith', 'jane.smith@example.com', '+33987654321', '{8}', 35.00, 'confirmed', 'paid'),
('BG2024012003', 3, 7, '2024-01-22', 'Pierre', 'Martin', 'pierre.martin@example.com', '+33456789123', '{12,13}', 44.00, 'confirmed', 'paid');

-- Insert sample reviews
INSERT INTO reviews (booking_id, user_id, route_id, rating, comment) VALUES
(1, 1, 1, 5, 'Excellent service, très confortable et ponctuel!'),
(2, 2, 1, 4, 'Bon voyage, siège premium très appréciable.'),
(3, 3, 2, 5, 'Parfait pour un trajet court, service impeccable.');
