import { NextResponse } from 'next/server';

export interface ApiError {
  message: string;
  code?: string;
  statusCode: number;
  details?: any;
}

export class DatabaseError extends Error {
  constructor(message: string, public details?: any) {
    super(message);
    this.name = 'DatabaseError';
  }
}

export class AuthenticationError extends Error {
  constructor(message: string = 'Authentication failed') {
    super(message);
    this.name = 'AuthenticationError';
  }
}

export class ValidationError extends Error {
  constructor(message: string, public field?: string) {
    super(message);
    this.name = 'ValidationError';
  }
}

export function handleApiError(error: any): NextResponse {
  console.error('API Error:', {
    name: error.name,
    message: error.message,
    stack: error.stack,
    details: error.details
  });

  // Database errors
  if (error.name === 'DatabaseError' || error.code?.startsWith('P')) {
    return NextResponse.json(
      { 
        error: 'Veritabanı bağlantı hatası',
        code: 'DATABASE_ERROR',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }

  // Authentication errors
  if (error.name === 'AuthenticationError') {
    return NextResponse.json(
      { 
        error: error.message,
        code: 'AUTH_ERROR'
      },
      { status: 401 }
    );
  }

  // Validation errors
  if (error.name === 'ValidationError') {
    return NextResponse.json(
      { 
        error: error.message,
        code: 'VALIDATION_ERROR',
        field: error.field
      },
      { status: 400 }
    );
  }

  // MongoDB specific errors
  if (error.message?.includes('MongoNetworkError')) {
    return NextResponse.json(
      { 
        error: 'Veritabanı bağlantısı kurulamadı',
        code: 'NETWORK_ERROR'
      },
      { status: 500 }
    );
  }

  // Prisma errors
  if (error.code === 'P1013') {
    return NextResponse.json(
      { 
        error: 'Veritabanı bağlantı string\'i geçersiz',
        code: 'INVALID_DATABASE_URL'
      },
      { status: 500 }
    );
  }

  // Generic server error
  return NextResponse.json(
    { 
      error: 'Sunucu hatası',
      code: 'INTERNAL_ERROR',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    },
    { status: 500 }
  );
}

export function createApiResponse(data: any, status: number = 200): NextResponse {
  return NextResponse.json(data, { status });
}

export function validateRequired(fields: Record<string, any>): void {
  for (const [key, value] of Object.entries(fields)) {
    if (!value) {
      throw new ValidationError(`${key} alanı gereklidir`, key);
    }
  }
} 