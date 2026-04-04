const db = require('./src/config/db');
const { v4: uuidv4 } = require('uuid');

const seedMultiLanguageContent = async () => {
  try {
    console.log('Seeding Multi-language News and Wishes...');

    // 1. News - Sugar Factory
    const news1Id = uuidv4();
    await db.execute(
      `INSERT INTO news (id, title, title_kn, content, content_kn, category, category_kn, header_image_url, images)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        news1Id,
        'New Water Treatment Plant for Kagwad',
        'ಕಾಗವಾಡಕ್ಕೆ ನೂತನ ಶುದ್ಧ ಕುಡಿಯುವ ನೀರಿನ ಘಟಕ',
        '# Water Treatment Initiative\n\nThe Panchayat is proud to announce a new plant that will provide 24/7 clean water to all residents.',
        '# ಕುಡಿಯುವ ನೀರಿನ ಯೋಜನೆ\n\nಎಲ್ಲಾ ನಿವಾಸಿಗಳಿಗೆ ೨೪/೭ ಶುದ್ಧ ನೀರನ್ನು ಒದಗಿಸುವ ನೂತನ ಘಟಕವನ್ನು ಪಂಚಾಯತ್ ಘೋಷಿಸಿದೆ.',
        'Infrastructure',
        'ಮೂಲಸೌಕರ್ಯ',
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1000',
        JSON.stringify(['https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1000'])
      ]
    );

    // 2. Wish - Birthday
    const wish1Id = uuidv4();
    await db.execute(
      `INSERT INTO wishes (id, title, title_kn, content, content_kn, tag, tag_kn, header_image_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        wish1Id,
        'Happy Birthday to our Sarpanch!',
        'ನಮ್ಮ ಸರ್ಪಂಚರಿಗೆ ಜನ್ಮದಿನದ ಶುಭಾಶಯಗಳು!',
        'Wishing a year of health and prosperity as we work together for the village.',
        'ಗ್ರಾಮದ ಅಭಿವೃದ್ಧಿಗಾಗಿ ಒಟ್ಟಾಗಿ ಕೆಲಸ ಮಾಡುವಾಗ ಆರೋಗ್ಯ ಮತ್ತು ಸಮೃದ್ಧಿಯ ವರ್ಷವಾಗಲಿ ಎಂದು ಹಾರೈಸುತ್ತೇವೆ.',
        'Birthday',
        'ಜನ್ಮದಿನ',
        'https://images.unsplash.com/photo-1530103043960-ef38714abb15?q=80&w=1000'
      ]
    );

    console.log('✓ Multi-language content seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding multi-language content:', error);
    process.exit(1);
  }
};

seedMultiLanguageContent();
