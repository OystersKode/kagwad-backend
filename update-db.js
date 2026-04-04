const db = require('./src/config/db');

const updateDatabase = async () => {
    try {
        console.log('Updating database schema...');

        // 1. Try to add category column (ignoring error if it already exists)
        try {
            await db.execute(`
                ALTER TABLE news
                ADD COLUMN category VARCHAR(50) DEFAULT 'Updates' AFTER content
            `);
            console.log('✓ News table updated with category column');
        } catch (e) {
            if (e.code === 'ER_DUP_COLUMN_NAME') {
                console.log('○ Category column already exists, skipping.');
            } else {
                throw e;
            }
        }

        // 2. Update Wishes Controller logic implicitly by changing queries
        console.log('Database update completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error updating database:', error);
        process.exit(1);
    }
};

updateDatabase();
