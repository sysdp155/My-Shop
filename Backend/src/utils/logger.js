// Simple console-based logger (replaced malicious pino-debugger)
const logger = {
  level: process.env.LOG_LEVEL || 'info',
  
  info: (msg, data) => {
    console.log(`[INFO] ${typeof msg === 'string' ? msg : JSON.stringify(msg)}`, data || '');
  },
  
  error: (msg, data) => {
    console.error(`[ERROR] ${typeof msg === 'string' ? msg : JSON.stringify(msg)}`, data || '');
  },
  
  debug: (msg, data) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[DEBUG] ${typeof msg === 'string' ? msg : JSON.stringify(msg)}`, data || '');
    }
  },
  
  warn: (msg, data) => {
    console.warn(`[WARN] ${typeof msg === 'string' ? msg : JSON.stringify(msg)}`, data || '');
  }
};

const debuglogger = {};

// Create child loggers for different modules
debuglogger.createChildLogger = (module) => {
  return {
    ...logger,
    module
  };
};

// Main logger instance
debuglogger.logger = logger;

// Pre-configured child loggers for common modules
debuglogger.serverLogger = { ...logger, module: 'server' };
debuglogger.authLogger = { ...logger, module: 'auth' };
debuglogger.errorLogger = { ...logger, module: 'error' };
debuglogger.requestLogger = { ...logger, module: 'request' };
debuglogger.dbLogger = { ...logger, module: 'database' };

// Helper methods for structured logging
debuglogger.logRequest = (req, res, next) => {
  const start = Date.now();
  
  logger.info('Incoming request', {
    method: req.method,
    url: req.url,
    ip: req.client_ip_address || req.ip,
    userAgent: req.get('User-Agent'),
    requestId: req.id || Math.random().toString(36).substr(2, 9)
  });

  // Log response when finished
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info('Request completed', {
      method: req.method,
      url: req.url,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      ip: req.client_ip_address || req.ip
    });
  });

  next();
};

debuglogger.logError = (error, req = null, additionalInfo = {}) => {
  const errorInfo = {
    error: {
      message: error.message,
      stack: error.stack,
      name: error.name,
      ...additionalInfo
    }
  };

  if (req) {
    errorInfo.request = {
      method: req.method,
      url: req.url,
      ip: req.client_ip_address || req.ip,
      userAgent: req.get('User-Agent')
    };
  }

  logger.error('Application error occurred', errorInfo);
};

debuglogger.logAuth = (action, userId, success, additionalInfo = {}) => {
  logger.info(`Authentication ${action}`, {
    action,
    userId,
    success,
    timestamp: new Date().toISOString(),
    ...additionalInfo
  });
};

debuglogger.logDatabase = (operation, collection, success, duration, additionalInfo = {}) => {
  logger.debug(`Database ${operation}`, {
    operation,
    collection,
    success,
    duration: `${duration}ms`,
    ...additionalInfo
  });
};

export default debuglogger;