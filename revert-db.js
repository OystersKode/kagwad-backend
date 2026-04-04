const db = require('./src/config/db');

const revertDatabase = async () => {
    try {
        console.log('Reverting database changes (dropping Kannada columns)...');

        // 1. Drop Kannada columns from news table
        const newsColumns = ['title_kn', 'content_kn', 'category_kn'];
        for (const col of newsColumns) {
            try {
                await db.query(`ALTER TABLE news DROP COLUMN ${col}`);
                console.log(`✓ Dropped ${col} from news`);
            } catch (e) {
                console.log(`○ Column ${col} does not exist or already dropped.`);
            }
        }

        // 2. Drop Kannada columns from wishes table
        const wishesColumns = ['title_kn', 'content_kn', 'tag_kn'];
        for (const col of wishesColumns) {
            try {
                await db.query(`ALTER TABLE wishes DROP COLUMN ${col}`);
                console.log(`✓ Dropped ${col} from wishes`);
            } catch (e) {
                console.log(`○ Column ${col} does not exist or already dropped.`);
            }
        }

        console.log('Database revert completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error reverting database:', error);
        process.exit(1);
    }
};

revertDatabase();
