const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(morgan('dev'));

// Routes
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to GramVarta API'
    });
});

// Load Routes
const guestRoutes = require('./routes/guest.routes');
const newsRoutes = require('./routes/news.routes');
const likesRoutes = require('./routes/likes.routes');
const activityRoutes = require('./routes/activity.routes');
const adminRoutes = require('./routes/admin.routes');
const memberRoutes = require('./routes/member.routes');
const wishesRoutes = require('./routes/wishes.routes');

app.use('/api/v1', guestRoutes);
app.use('/api/v1', newsRoutes);
app.use('/api/v1', likesRoutes);
app.use('/api/v1', activityRoutes);
app.use('/api/v1', adminRoutes);
app.use('/api/v1', memberRoutes);
app.use('/api/v1', wishesRoutes);

// Error Handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        error: 'Internal Server Error'
    });
});

module.exports = app;
