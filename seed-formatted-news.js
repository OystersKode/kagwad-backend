const db = require('./src/config/db');
const { v4: uuidv4 } = require('uuid');

const seedFormattedNews = async () => {
  try {
    console.log('Seeding news with Markdown formatting...');

    const title = 'Panchayat Digital Literacy Program 2024 💻';
    const content = `# Empowering Kagwad through Technology

We are excited to launch the **Digital Literacy Program**, a month-long initiative to help our villagers master modern digital tools.

## Why Join This Program?
This initiative is designed to bridge the gap between rural life and the digital world. Here is what you will learn:

### Key Training Modules:
*   **Mobile Banking:** How to safely use UPI (GPay, PhonePe) and Net Banking.
*   **Government Portals:** Applying for RTC, Income Certificates, and Ration Cards online.
*   **Digital Communication:** Using Email and WhatsApp for official work.
*   **Cyber Security:** Staying safe from *online frauds* and *fake news*.

## Important Details
> "Education is the most powerful weapon which you can use to change the world." - *Nelson Mandela*

| Detail | Information |
| :--- | :--- |
| **Start Date** | 15th April 2024 |
| **Duration** | 30 Days (Mon-Fri) |
| **Venue** | Panchayat Smart School Lab |
| **Fee** | **FREE** for all Kagwad residents |

**Note:** Only *50 seats* are available on a first-come, first-served basis. Please register at the Panchayat office with your Aadhar Card.

---
*Stay Connected. Stay Digital.*
**Kagwad Gram Panchayat**`;

    const images = JSON.stringify([
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80', // Training
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80'  // Group study
    ]);

    await db.execute(
      'INSERT INTO news (id, title, content, category, header_image_url, images, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())',
      [
        uuidv4(),
        title,
        content,
        'Education',
        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
        images
      ]
    );

    console.log('✓ Formatted news seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding news:', error);
    process.exit(1);
  }
};

seedFormattedNews();
