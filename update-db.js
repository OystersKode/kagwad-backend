const db = require('./src/config/db');

const updateDatabase = async () => {
    try {
        console.log('Updating database charsets to utf8mb4...');

        // 0. Ensure Database and Tables use utf8mb4 for Kannada support
        try {
            await db.query('SET FOREIGN_KEY_CHECKS = 0');
            await db.query(`ALTER DATABASE \`${process.env.DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);

            // Get all tables
            const [tables] = await db.query('SHOW TABLES');
            const tableNames = tables.map(t => Object.values(t)[0]);

            for (const table of tableNames) {
                await db.query(`ALTER TABLE \`${table}\` CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
                console.log(`✓ Table ${table} converted to utf8mb4`);
            }

            await db.query('SET FOREIGN_KEY_CHECKS = 1');
            console.log('✓ Database and all tables converted to utf8mb4 successfully');
        } catch (e) {
            await db.query('SET FOREIGN_KEY_CHECKS = 1');
            console.error('Error converting charsets:', e.message);
        }

        // 1. Ensure category column exists in news
        try {
            await db.query(`
                ALTER TABLE news
                ADD COLUMN category VARCHAR(50) DEFAULT 'Updates' AFTER content
            `);
            console.log('✓ News table updated with category column');
        } catch (e) {
            if (e.code !== 'ER_DUP_COLUMN_NAME' && e.code !== 'ER_DUP_FIELDNAME') throw e;
        }

        // 2. Ensure images column exists in news
        try {
            await db.query(`
                ALTER TABLE news
                ADD COLUMN images JSON AFTER header_image_url
            `);
            console.log('✓ News table updated with images column');
        } catch (e) {
            if (e.code !== 'ER_DUP_COLUMN_NAME' && e.code !== 'ER_DUP_FIELDNAME') throw e;
        }

        console.log('Database update completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error updating database:', error);
        process.exit(1);
    }
};

updateDatabase();
