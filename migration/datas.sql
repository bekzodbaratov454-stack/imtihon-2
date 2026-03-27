yaratilgan database_ni nomi
-- CREATE DATABASE blogs;

INSERT INTO users (name, email, created_at) VALUES
('Zorpax', 'zorpax42@example.com', '2026-03-25 10:12:00'),
('Flimzy', 'flimzy99@example.com', '2026-03-25 11:05:00'),
('Quacko', 'quacko777@example.com', '2026-03-25 12:30:00'),
('Snorble', 'snorble101@example.com', '2026-03-25 13:45:00'),
('Ploopi', 'ploopi88@example.com', '2026-03-25 14:20:00');



INSERT INTO posts (title, content, user_id) VALUES
('Banana Moon', 'The yellow moon whispers spaghetti dreams', 1),
('Jellyfish Parade', 'Tiny jellyfish dancing over rainbow noodles', 2),
('Cosmic Waffles', 'Asteroids made of syrup and tiny marshmallows', 1),
('Funky Lobster', 'Lobsters playing saxophone in the desert', 3),
('Glitter Pancakes', 'Sparkly pancakes raining from the sky', 2),
('Talking Toaster', 'The toaster gave me life advice today', 4),
('Sneaky Pickles', 'Pickles are plotting a secret rebellion', 5),
('Bubblegum Volcano', 'Exploding gum bubbles fill the forest', 3),
('Quantum Noodles', 'Noodles that teleport between plates', 2),
('Invisible Pizza', 'You cant see it, but it tastes amazing', 1);


INSERT INTO comments (text, post_id, user_id) VALUES
('I love flying pancakes!', 1, 2),
('Why is the toaster talking?', 2, 1),
('Marshmallows are plotting something', 3, 3),
('The saxophone lobster is scary', 4, 2),
('Glitter everywhere!', 5, 1),
('Pickles will take over soon', 6, 5),
('Quantum noodles are delicious', 7, 4),
('I saw the invisible pizza', 8, 2),
('Bubblegum forest is my new home', 9, 3),
('Banana moon approves', 10, 1);


INSERT INTO likes (user_id, post_id) VALUES
(1, 2),
(2, 1),
(3, 1),
(4, 5),
(5, 3),
(1, 5),
(2, 3),
(3, 2),
(4, 1),
(5, 4);