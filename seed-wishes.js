const db = require('./src/config/db');
const { v4: uuidv4 } = require('uuid');

const seedWishes = async () => {
    try {
        console.log('Seeding wishes...');

        // Ensure table exists (though it should from the initial schema)
        await db.execute(`
            CREATE TABLE IF NOT EXISTS wishes (
                id VARCHAR(36) PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                content TEXT,
                tag VARCHAR(50),
                header_image_url VARCHAR(255),
                created_by VARCHAR(36),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        const wishes = [
            {
                id: uuidv4(),
                title: 'Happy Birthday to Ramesh Gowda 🎉',
                content: 'Wishing our esteemed elder and community leader a very happy 75th birthday. Your wisdom continues to guide us.',
                tag: 'Birthday',
                header_image_url: 'https://images.unsplash.com/photo-1464349172904-035bc8a4435a?q=80&w=1000&auto=format&fit=crop'
            },
            {
                id: uuidv4(),
                title: 'Ugadi Festival Wishes to All Villagers 🌸',
                content: 'May this New Year bring prosperity, health, and abundant harvests to every household in Kagwad.',
                tag: 'Festival',
                header_image_url: 'https://images.unsplash.com/photo-1582213726893-ed2e00f3ee82?q=80&w=1000&auto=format&fit=crop'
            },
            {
                id: uuidv4(),
                title: 'Welcome to the World!',
                content: 'Congratulating Shweta and Murali on the arrival of their baby boy.',
                tag: 'New Arrival',
                header_image_url: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=1000&auto=format&fit=crop'
            }
        ];

        for (const wish of wishes) {
            await db.execute(
                'INSERT INTO wishes (id, title, content, tag, header_image_url) VALUES (?, ?, ?, ?, ?)',
                [wish.id, wish.title, wish.content, wish.tag, wish.header_image_url]
            );
        }

        console.log('Wishes seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding wishes:', error);
        process.exit(1);
    }
};

seedWishes();
