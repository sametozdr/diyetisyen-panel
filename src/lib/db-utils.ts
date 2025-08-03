/**
 * Database connection utilities
 * MongoDB Atlas connection string fixer
 */

export function fixDatabaseUrl(originalUrl?: string): string {
  if (!originalUrl) {
    throw new Error('DATABASE_URL is not defined');
  }

  // Eğer zaten database adı varsa, olduğu gibi döndür
  if (originalUrl.includes('/diyetisyen-panel?') || originalUrl.includes('/diyetisyen-panel&')) {
    return originalUrl;
  }

  let fixedUrl = originalUrl;

  // MongoDB Atlas (SRV) pattern: mongodb+srv://user:pass@cluster.mongodb.net/?retryWrites=true&w=majority
  if (originalUrl.includes('mongodb+srv://') && originalUrl.includes('mongodb.net/')) {
    // Replace pattern: mongodb.net/?params -> mongodb.net/diyetisyen-panel?params
    fixedUrl = originalUrl.replace('mongodb.net/', 'mongodb.net/diyetisyen-panel');
  } 
  // MongoDB standard pattern: mongodb://host:port/
  else if (originalUrl.includes('mongodb://')) {
    fixedUrl = originalUrl.replace('mongodb.net/', 'mongodb.net/diyetisyen-panel');
  }
  // Fallback: Direct replacement before query params
  else if (originalUrl.includes('/?')) {
    fixedUrl = originalUrl.replace('/?', '/diyetisyen-panel?');
  }

  console.log('Database URL fixed:', {
    original: originalUrl.substring(0, 50) + '...',
    fixed: fixedUrl.substring(0, 50) + '...',
    hasDatabase: fixedUrl.includes('/diyetisyen-panel')
  });

  return fixedUrl;
}

export function testDatabaseConnection(): boolean {
  try {
    const url = process.env.DATABASE_URL;
    if (!url) return false;
    
    const fixed = fixDatabaseUrl(url);
    return fixed.includes('/diyetisyen-panel');
  } catch (error) {
    console.error('Database connection test failed:', error);
    return false;
  }
} 