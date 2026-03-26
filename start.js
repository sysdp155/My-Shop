import { spawn } from 'child_process';
import http from 'http';

const BACKEND_PORT = 5000;
const MAX_WAIT_TIME = 60000; // 60 seconds
const CHECK_INTERVAL = 2000; // 2 seconds

let backendProcess = null;
let frontendProcess = null;

// Check if backend is ready
const checkBackend = () => {
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:${BACKEND_PORT}/api/health`, (res) => {
      resolve(res.statusCode === 200);
    });
    
    req.on('error', () => resolve(false));
    req.setTimeout(1000, () => {
      req.destroy();
      resolve(false);
    });
  });
};

// Wait for backend to be ready
const waitForBackend = async () => {
  const startTime = Date.now();
  let attempts = 0;
  
  console.log('⏳ Waiting for backend to be ready...\n');
  
  while (Date.now() - startTime < MAX_WAIT_TIME) {
    attempts++;
    const isReady = await checkBackend();
    
    if (isReady) {
      console.log('✅ Backend is ready!\n');
      return true;
    }
    
    if (attempts % 3 === 0) {
      console.log(`   Still waiting... (${Math.floor((Date.now() - startTime) / 1000)}s elapsed)`);
    }
    
    await new Promise(resolve => setTimeout(resolve, CHECK_INTERVAL));
  }
  
  console.error('❌ Backend failed to start within 60 seconds\n');
  return false;
};

// Start backend
const startBackend = () => {
  console.log('🚀 Starting backend server...\n');
  
  backendProcess = spawn('npm', ['run', 'dev'], {
    cwd: 'Backend',
    shell: true,
    stdio: 'inherit'
  });

  backendProcess.on('error', (error) => {
    console.error('❌ Failed to start backend:', error.message);
    process.exit(1);
  });
};

// Start frontend
const startFrontend = () => {
  console.log('🚀 Starting frontend server...\n');
  
  frontendProcess = spawn('npm', ['run', 'dev'], {
    cwd: 'Frontend',
    shell: true,
    stdio: 'inherit'
  });

  frontendProcess.on('error', (error) => {
    console.error('❌ Failed to start frontend:', error.message);
    cleanup();
    process.exit(1);
  });
};

// Cleanup function
const cleanup = () => {
  console.log('\n🛑 Shutting down servers...\n');
  
  if (backendProcess) backendProcess.kill();
  if (frontendProcess) frontendProcess.kill();
  
  setTimeout(() => process.exit(0), 1000);
};

// Main function
const main = async () => {
  console.log('\n========================================');
  console.log('  🛋️  Furniture Store Application');
  console.log('========================================\n');

  // Step 1: Start backend
  startBackend();
  
  // Wait a moment for backend to initialize
  await new Promise(resolve => setTimeout(resolve, 3000));

  // Step 2: Wait for backend to be ready
  const backendReady = await waitForBackend();

  if (!backendReady) {
    console.error('Cannot start frontend - backend is not responding\n');
    cleanup();
    process.exit(1);
  }

  // Step 3: Start frontend ONLY after backend is ready
  startFrontend();

  console.log('========================================');
  console.log('  ✨ Application Started Successfully!');
  console.log('========================================\n');
  console.log('📦 Backend:  http://localhost:5000');
  console.log('🎨 Frontend: http://localhost:5173\n');
  console.log('💡 Press Ctrl+C to stop both servers\n');
};

// Handle exit signals
process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

main();
