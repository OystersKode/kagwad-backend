const db = require('./src/config/db');
const { v4: uuidv4 } = require('uuid');

const seedKannadaContent = async () => {
  try {
    console.log('Seeding Kannada content (News & Wishes)...');

    // 1. Kannada News
    const newsId = uuidv4();
    const newsTitle = 'ಕಾಗವಾಡ ಗ್ರಾಮ ಪಂಚಾಯತ್: ನೂತನ ಕುಡಿಯುವ ನೀರಿನ ಯೋಜನೆ ಉದ್ಘಾಟನೆ';
    const newsContent = `ನಮ್ಮ ಗ್ರಾಮದ ಜನರಿಗೆ ಶುದ್ಧ ಕುಡಿಯುವ ನೀರನ್ನು ಒದಗಿಸುವ ಸಲುವಾಗಿ ಹೊಸ ಯೋಜನೆಯನ್ನು ಜಾರಿಗೆ ತರಲಾಗಿದೆ.

ಈ ಯೋಜನೆಯ ಮುಖ್ಯ ಉದ್ದೇಶಗಳು:
೧. ಗ್ರಾಮದ ಪ್ರತಿಯೊಂದು ಮನೆಗೆ ಶುದ್ಧ ನೀರು ಪೂರೈಕೆ.
೨. ಹಳೆಯ ಪೈಪ್‌ಲೈನ್‌ಗಳ ಆಧುನೀಕರಣ.
೩. ನೀರಿನ ವ್ಯರ್ಥ ತಡೆಗಟ್ಟುವಿಕೆ.

ಈ ಕಾರ್ಯಕ್ರಮದಲ್ಲಿ ಪಂಚಾಯತ್ ಅಧ್ಯಕ್ಷರು ಮತ್ತು ಸದಸ್ಯರು ಭಾಗವಹಿಸಿ ಯೋಜನೆಯನ್ನು ಉದ್ಘಾಟಿಸಿದರು. ಸಾರ್ವಜನಿಕರು ಈ ಸೌಲಭ್ಯವನ್ನು ಸದುಪಯೋಗಪಡಿಸಿಕೊಳ್ಳಬೇಕೆಂದು ವಿನಂತಿಸಲಾಗಿದೆ.`;

    const newsImages = JSON.stringify([
      'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=1000&auto=format&fit=crop'
    ]);

    await db.execute(
      'INSERT INTO news (id, title, content, category, header_image_url, images, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())',
      [
        newsId,
        newsTitle,
        newsContent,
        'ಅಭಿವೃದ್ಧಿ',
        'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1000&auto=format&fit=crop',
        newsImages
      ]
    );
    console.log('✓ Kannada News seeded.');

    // 2. Kannada Wish
    const wishId = uuidv4();
    const wishTitle = 'ಗೌರವಾನ್ವಿತ ಶಾಸಕರಿಗೆ ಜನ್ಮದಿನದ ಶುಭಾಶಯಗಳು 🎂';
    const wishContent = 'ನಮ್ಮ ಕ್ಷೇತ್ರದ ಅಭಿವೃದ್ಧಿಗೆ ಹಗಲಿರುಳು ಶ್ರಮಿಸುತ್ತಿರುವ ನಾಯಕರಿಗೆ ಹುಟ್ಟುಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು. ಭಗವಂತನು ನಿಮಗೆ ಆರೋಗ್ಯ ಮತ್ತು ಸುಖ ಶಾಂತಿಯನ್ನು ಕರುಣಿಸಲಿ ಎಂದು ಪ್ರಾರ್ಥಿಸುತ್ತೇವೆ.';

    await db.execute(
      'INSERT INTO wishes (id, title, content, tag, header_image_url) VALUES (?, ?, ?, ?, ?)',
      [
        wishId,
        wishTitle,
        wishContent,
        'ಜನ್ಮದಿನ',
        'https://images.unsplash.com/photo-1530103043960-ef38714abb15?q=80&w=1000&auto=format&fit=crop'
      ]
    );
    console.log('✓ Kannada Wish seeded.');

    // 3. One more Kannada News (Festival)
    const festId = uuidv4();
    await db.execute(
      'INSERT INTO news (id, title, content, category, header_image_url, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
      [
        festId,
        'ಗ್ರಾಮದ ಉರುಸು ಹಬ್ಬದ ಆಮಂತ್ರಣ ಪತ್ರಿಕೆ',
        'ಬರುವ ಮಂಗಳವಾರದಂದು ನಮ್ಮ ಗ್ರಾಮದಲ್ಲಿ ಸಡಗರದಿಂದ ಉರುಸು ಹಬ್ಬವನ್ನು ಆಚರಿಸಲಾಗುತ್ತಿದೆ. ಗ್ರಾಮದ ಎಲ್ಲಾ ಸದ್ಭಕ್ತರು ಈ ಧಾರ್ಮಿಕ ಕಾರ್ಯಕ್ರಮದಲ್ಲಿ ಭಾಗವಹಿಸಿ ದೇವರ ಕೃಪೆಗೆ ಪಾತ್ರರಾಗಬೇಕೆಂದು ವಿನಂತಿಸಲಾಗಿದೆ.',
        'ಹಬ್ಬಗಳು',
        'https://images.unsplash.com/photo-1514894648529-623fbc4addfa?q=80&w=1000&auto=format&fit=crop'
      ]
    );
    console.log('✓ Kannada Festival News seeded.');

    console.log('Successfully seeded all Kannada content!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding Kannada content:', error);
    process.exit(1);
  }
};

seedKannadaContent();
