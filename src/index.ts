import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { rpcClient } from './services/rpcClient';
import statsRoutes from './routes/stats';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: [
    'http://localhost:3000',  // Local development
    'https://*.vercel.app',   // Vercel deployments
    'https://somnia-devlab.vercel.app'  // Production frontend
  ],
  credentials: true
}));

app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    service: 'Somnia DevLab Backend API'
  });
});

// API routes
app.use('/api', statsRoutes);

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not found',
    message: `Route ${req.originalUrl} not found`
  });
});

// Initialize RPC client and start server
async function startServer() {
  try {
    console.log('🚀 Starting Somnia DevLab Backend API...');
    
    // Initialize RPC connection
    await rpcClient.initialize();
    
    // Start server
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
      console.log(`📊 API endpoints:`);
      console.log(`   GET /api/stats - Live blockchain metrics`);
      console.log(`   GET /api/stats/history - Chart data`);
      console.log(`   GET /health - Health check`);
      console.log(`🌐 Server URL: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Shutting down server...');
  process.exit(0);
});

// Start the server
startServer();
