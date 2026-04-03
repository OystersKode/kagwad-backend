-- =====================================
-- ADMINS
-- =====================================
CREATE TABLE IF NOT EXISTS admins (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    village_name VARCHAR(150),
    district VARCHAR(150),
    taluka VARCHAR(150),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================
-- GUEST USERS
-- =====================================
CREATE TABLE IF NOT EXISTS guest_users (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    device_id VARCHAR(255) UNIQUE NOT NULL,
    guest_token VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================
-- MEMBER REQUESTS
-- =====================================
CREATE TABLE IF NOT EXISTS member_requests (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    name VARCHAR(150) NOT NULL,
    mobile_number VARCHAR(15) NOT NULL,
    address TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================
-- NEWS
-- =====================================
CREATE TABLE IF NOT EXISTS news (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    header_image_url VARCHAR(500),
    created_by VARCHAR(36),
    scheduled_at TIMESTAMP,
    expiry_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES admins(id) ON DELETE SET NULL
);

-- =====================================
-- NEWS IMAGES
-- =====================================
CREATE TABLE IF NOT EXISTS news_images (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    news_id VARCHAR(36) NOT NULL,
    image_url VARCHAR(500),
    FOREIGN KEY (news_id) REFERENCES news(id) ON DELETE CASCADE
);

-- =====================================
-- WISHES
-- =====================================
CREATE TABLE IF NOT EXISTS wishes (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    title VARCHAR(255) NOT NULL,
    content VARCHAR(500),
    tag VARCHAR(100),
    header_image_url VARCHAR(500),
    created_by VARCHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES admins(id) ON DELETE SET NULL
);

-- =====================================
-- LIKES
-- =====================================
CREATE TABLE IF NOT EXISTS likes (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    guest_id VARCHAR(36) NOT NULL,
    content_id VARCHAR(36) NOT NULL,
    content_type VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (guest_id) REFERENCES guest_users(id) ON DELETE CASCADE,
    UNIQUE (guest_id, content_id, content_type)
);

-- =====================================
-- USER ACTIVITY
-- =====================================
CREATE TABLE IF NOT EXISTS user_activity (
    id VARCHAR(36) PRIMARY KEY DEFAULT (UUID()),
    guest_id VARCHAR(36) NOT NULL,
    action VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (guest_id) REFERENCES guest_users(id) ON DELETE CASCADE
);

-- =====================================
-- INDEXES
-- =====================================
CREATE INDEX IF NOT EXISTS idx_news_created_by ON news(created_by);
CREATE INDEX IF NOT EXISTS idx_news_scheduled_at ON news(scheduled_at);
CREATE INDEX IF NOT EXISTS idx_likes_guest_id ON likes(guest_id);
CREATE INDEX IF NOT EXISTS idx_user_activity_guest_id ON user_activity(guest_id);
