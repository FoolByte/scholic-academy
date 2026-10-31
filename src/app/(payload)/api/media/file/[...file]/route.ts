import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3'
import { NextRequest, NextResponse } from 'next/server'

// Initialize S3 client
const s3Client = new S3Client({
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID as string,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string,
  },
  region: process.env.S3_REGION,
  endpoint: process.env.S3_ENDPOINT,
  forcePathStyle: true,
})

// Helper to determine content type from filename
function getContentType(filename: string): string {
  const ext = filename.toLowerCase().split('.').pop()
  const mimeTypes: Record<string, string> = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    gif: 'image/gif',
    webp: 'image/webp',
    svg: 'image/svg+xml',
    mp4: 'video/mp4',
    webm: 'video/webm',
    pdf: 'application/pdf',
  }
  return mimeTypes[ext || ''] || 'application/octet-stream'
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ file: string[] }> },
): Promise<NextResponse> {
  try {
    const { file } = await params
    const filename = file.join('/')

    if (!filename) {
      return new NextResponse('File not found', { status: 404 })
    }

    const bucket = process.env.S3_BUCKET as string

    // Fetch the file from S3
    const command = new GetObjectCommand({
      Bucket: bucket,
      Key: filename,
    })

    const response = await s3Client.send(command)

    if (!response.Body) {
      return new NextResponse('File not found', { status: 404 })
    }

    // Convert the stream to buffer
    const chunks: Uint8Array[] = []
    for await (const chunk of response.Body as any) {
      chunks.push(chunk)
    }
    const buffer = Buffer.concat(chunks)

    // Return the file with proper headers
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': response.ContentType || getContentType(filename),
        'Content-Length': String(buffer.length),
        'Cache-Control': 'public, max-age=31536000, immutable',
        'ETag': response.ETag || '',
      },
    })
  } catch (error: any) {
    console.error('Error serving media file:', error)

    if (error?.name === 'NoSuchKey' || error?.$metadata?.httpStatusCode === 404) {
      return new NextResponse('File not found', { status: 404 })
    }

    return new NextResponse('Internal server error', { status: 500 })
  }
}
