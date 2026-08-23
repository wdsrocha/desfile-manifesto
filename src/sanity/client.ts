import { createClient } from 'next-sanity'
import { env } from './env'

const isDev = process.env.NODE_ENV === 'development'

export const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: env.NEXT_PUBLIC_SANITY_API_VERSION,
  useCdn: !isDev,
  perspective: isDev ? 'previewDrafts' : 'published',
  // The production dataset is public, so reading published content needs no
  // token. Only previewDrafts (dev) does, and shipping a stale one to the
  // production build breaks it with "Unauthorized - Session not found".
  token: isDev ? env.SANITY_API_READ_TOKEN : undefined,
})
