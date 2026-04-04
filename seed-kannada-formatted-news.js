const db = require('./src/config/db');
const { v4: uuidv4 } = require('uuid');

const seedKannadaFormattedNews = async () => {
  try {
    console.log('Seeding Kannada news with Markdown formatting...');

    const title = 'ಕಾಗವಾಡ ಸಕ್ಕರೆ ಕಾರ್ಖಾನೆ: ನೂತನ ಉದ್ಯೋಗಾವಕಾಶಗಳು ಮತ್ತು ರೈತರ ಹಿತರಕ್ಷಣೆ 🚜';
    const content = `# ಕಾಗವಾಡ ಸಕ್ಕರೆ ಕಾರ್ಖಾನೆ ಅಭಿವೃದ್ಧಿ ಯೋಜನೆ

ನಮ್ಮ ಗ್ರಾಮದ ಆರ್ಥಿಕ ಬೆನ್ನೆಲುಬಾದ **ಸಕ್ಕರೆ ಕಾರ್ಖಾನೆ**ಯನ್ನು ಆಧುನೀಕರಣಗೊಳಿಸಲು ಪಂಚಾಯತ್ ನಿರ್ಧರಿಸಿದೆ. ಈ ಯೋಜನೆಯು ರೈತರಿಗೆ ಮತ್ತು ಯುವಕರಿಗೆ ಹೆಚ್ಚಿನ ಅನುಕೂಲ ನೀಡಲಿದೆ.

## ರೈತರಿಗೆ ಸಿಗುವ ಲಾಭಗಳು:
ಈ ನೂತನ ಯೋಜನೆಯಿಂದ ರೈತರಿಗೆ ಈ ಕೆಳಗಿನ ಸೌಲಭ್ಯಗಳು ದೊರೆಯಲಿವೆ:

*   **ಸಕಾಲಕ್ಕೆ ಪಾವತಿ:** ಕಬ್ಬು ಪೂರೈಕೆಯಾದ ೧೫ ದಿನಗಳಲ್ಲಿ ನೇರ ಹಣ ವರ್ಗಾವಣೆ.
*   **ಉಚಿತ ಬೀಜ ವಿತರಣೆ:** ಸುಧಾರಿತ ತಳಿಯ ಕಬ್ಬಿನ ಬಿತ್ತನೆ ಬೀಜಗಳ ವಿತರಣೆ.
*   **ತಾಂತ್ರಿಕ ಮಾರ್ಗದರ್ಶನ:** ಕೃಷಿ ತಜ್ಞರಿಂದ ಉಚಿತ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮತ್ತು ಸಲಹೆಗಳು.

## ಉದ್ಯೋಗಾವಕಾಶಗಳು
ಸ್ಥಳೀಯ ಯುವಕರಿಗೆ ಹೆಚ್ಚಿನ ಆದ್ಯತೆ ನೀಡಲಾಗುವುದು:
1.  **ಕುಶಲ ಕಾರ್ಮಿಕರು:** ೫೦ ಕ್ಕೂ ಹೆಚ್ಚು ಹುದ್ದೆಗಳು ಲಭ್ಯವಿವೆ.
2.  **ತಾಂತ್ರಿಕ ಸಹಾಯಕರು:** ಡಿಪ್ಲೊಮಾ ಅಥವಾ ಐಟಿಐ ಮುಗಿಸಿದವರಿಗೆ ಆದ್ಯತೆ.

> "ರೈತನೇ ದೇಶದ ಬೆನ್ನೆಲುಬು, ಅವನ ಏಳಿಗೆಯೇ ಗ್ರಾಮದ ಏಳಿಗೆ." - *ಗ್ರಾಮ ಪಂಚಾಯತ್ ಆಡಳಿತ ಮಂಡಳಿ*

### ಸಂಪರ್ಕ ವಿವರಗಳು
| ವಿಭಾಗ | ದೂರವಾಣಿ ಸಂಖ್ಯೆ |
| :--- | :--- |
| **ಕೃಷಿ ಸಹಾಯವಾಣಿ** | ೧೮೦೦-೪೨೫-೦೦೦೦ |
| **ಕಾರ್ಖಾನೆ ಕಚೇರಿ** | ೦೮೩೩೯-೨೨೩೩೪೪ |

---
**ಕಾಗವಾಡ ಗ್ರಾಮ ಪಂಚಾಯತ್ - ಪ್ರಗತಿಯ ಪಥದಲ್ಲಿ**`;

    const images = JSON.stringify([
      'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1000&auto=format&fit=crop', // Agriculture/Sugar factory
      'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1000&auto=format&fit=crop'  // Farmer/Produce
    ]);

    await db.execute(
      'INSERT INTO news (id, title, content, category, header_image_url, images, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())',
      [
        uuidv4(),
        title,
        content,
        'ಕೃಷಿ (Agriculture)',
        'https://images.unsplash.com/photo-1590247813693-5541d1c609fd?q=80&w=1000&auto=format&fit=crop',
        images
      ]
    );

    console.log('✓ Kannada Formatted news seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding news:', error);
    process.exit(1);
  }
};

seedKannadaFormattedNews();
