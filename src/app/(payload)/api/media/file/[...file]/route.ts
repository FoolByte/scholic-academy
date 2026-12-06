import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3'
import { NextRequest, NextResponse } from 'next/server'

const s3Client = new S3Client({
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID as string,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string,
  },
  region: process.env.S3_REGION || 'us-east-1',
  endpoint: process.env.S3_ENDPOINT,
  forcePathStyle: true,
})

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

async function fetchFromS3(bucket: string, key: string) {
  const command = new GetObjectCommand({
    Bucket: bucket,
    Key: key,
  })
  return s3Client.send(command)
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ file: string[] }> },
): Promise<NextResponse> {
  try {
    const { file } = await params
    const rawPath = file.map((segment) => decodeURIComponent(segment)).join('/')

    if (!rawPath) {
      return new NextResponse('File not found', { status: 404 })
    }

    const bucket = process.env.S3_BUCKET as string
    let response
    let resolvedKey = rawPath

    try {
      response = await fetchFromS3(bucket, resolvedKey)
    } catch (err: any) {
      // Fallback jika URL lama kehilangan ekstensi .webp di database
      if (
        (err?.name === 'NoSuchKey' || err?.$metadata?.httpStatusCode === 404) &&
        !rawPath.includes('.')
      ) {
        resolvedKey = `${rawPath}.webp`
        response = await fetchFromS3(bucket, resolvedKey)
      } else {
        throw err
      }
    }

    if (!response.Body) {
      return new NextResponse('File not found', { status: 404 })
    }

    const byteArray = await response.Body.transformToByteArray()

    return new NextResponse(Buffer.from(byteArray), {
      headers: {
        'Content-Type': response.ContentType || getContentType(resolvedKey),
        'Content-Length': String(byteArray.byteLength),
        'Cache-Control': 'public, max-age=31536000, immutable',
        ...(response.ETag ? { ETag: response.ETag } : {}),
      },
    })
  } catch (error: any) {
    if (error?.name === 'NoSuchKey' || error?.$metadata?.httpStatusCode === 404) {
      return new NextResponse('File not found', { status: 404 })
    }

    console.error('Error serving media file:', error)
    return new NextResponse('Internal server error', { status: 500 })
  }
}
