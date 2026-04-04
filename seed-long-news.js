const db = require('./src/config/db');

const seedLongNews = async () => {
  try {
    console.log('Seeding long news article...');

    const longTitle = 'Mega Development Projects: New Water Treatment Plant and Smart School Initiative';
    const longContent = `Kagwad Gram Panchayat is proud to announce the commencement of two major infrastructure projects that will transform our village life.

First, the New Water Treatment Plant (Phase 1):
This ₹5 Crore project aims to provide 24/7 clean drinking water to every household in Kagwad. The plant will utilize advanced filtration technology to ensure the highest safety standards. Construction has already begun near the northern reservoir. We expect the civil work to be completed by the end of this year, followed by three months of testing and pipeline integration. This initiative will solve the long-standing water scarcity issues faced during the peak summer months.

Second, the Smart School Initiative:
In our commitment to quality education, we are upgrading the local government school into a "Smart Campus". This includes:
1. Digital Classrooms with interactive whiteboards and high-speed internet.
2. A new Computer Lab with 30 modern workstations for students.
3. A renovated Sports Complex with a dedicated athletics track and cricket pitch.
4. Solar Power Integration to ensure 100% green energy for the entire school building.

We believe that providing our children with modern tools and a healthy environment is the best investment for the future of Kagwad. The Sarpanch and the entire Panchayat committee invite all villagers for a public discussion and foundation stone laying ceremony this Sunday at 10:00 AM.

We are also implementing a new waste management system in parallel with these developments. Every household will receive two separate bins for wet and dry waste. Our goal is to make Kagwad the cleanest village in the district by 2025.

Join us in building a better tomorrow. Your cooperation and feedback are essential for the success of these public welfare schemes. If you have any questions regarding the construction timelines or how these projects might affect your local area, please visit the Panchayat office during working hours.`;

    const images = JSON.stringify([
      'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&w=800&q=80', // Construction
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80', // School
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80', // Water plant
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80'  // Classroom
    ]);

    await db.execute(
      'INSERT INTO news (title, content, category, header_image_url, images, created_at) VALUES (?, ?, ?, ?, ?, NOW())',
      [
        longTitle,
        longContent,
        'Development',
        'https://images.unsplash.com/photo-1541888946425-d81bb19480c5?auto=format&fit=crop&w=800&q=80',
        images
      ]
    );

    console.log('✓ Long news article seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding news:', error);
    process.exit(1);
  }
};

seedLongNews();
