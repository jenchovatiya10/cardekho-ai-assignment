import mongoose from 'mongoose'
import { env } from './env'

interface MongooseCache {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

const globalWithCache = global as typeof globalThis & { mongoose?: MongooseCache }

if (!globalWithCache.mongoose) {
  globalWithCache.mongoose = { conn: null, promise: null }
}

const cache = globalWithCache.mongoose

export async function connectDB(): Promise<typeof mongoose> {
  if (cache.conn) return cache.conn

  if (!cache.promise) {
    cache.promise = mongoose.connect(env.MONGODB_URI, {
      bufferCommands: false,
    })
  }

  cache.conn = await cache.promise
  return cache.conn
}
