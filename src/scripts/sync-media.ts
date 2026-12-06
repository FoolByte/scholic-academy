import 'dotenv/config'
import { S3Client, ListObjectsV2Command, GetObjectCommand } from '@aws-sdk/client-s3'
import { getPayload } from 'payload'
import config from '@payload-config'
import path from 'path'

const s3Client = new S3Client({
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID as string,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string,
  },
  region: process.env.S3_REGION || 'us-east-1',
  endpoint: process.env.S3_ENDPOINT,
  forcePathStyle: true,
})

// Pola akhiran imageSizes Payload (contoh: -300x167.webp, -1200x630.webp)
const SIZE_VARIANT_REGEX = /-\d+x\d+\.[a-zA-Z0-9]+$/

function getMimeType(filename: string): string {
  const ext = path.extname(filename).toLowerCase()
  const map: Record<string, string> = {
    '.webp': 'image/webp',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.pdf': 'application/pdf',
  }
  return map[ext] || 'image/webp'
}

async function syncBucketToPayload() {
  const bucket = process.env.S3_BUCKET as string
  if (!bucket) {
    throw new Error('S3_BUCKET belum diatur di .env')
  }

  const payload = await getPayload({ config })
  console.log(`Memindai bucket: ${bucket}...`)

  // 1. Ambil semua object di bucket
  const listCommand = new ListObjectsV2Command({ Bucket: bucket })
  const listed = await s3Client.send(listCommand)
  const objects = listed.Contents || []

  // 2. Ambil hanya file induk (abaikan thumbnail varian ukuran)
  const originalFiles = objects.filter((obj) => {
    const key = obj.Key || ''
    if (!key || key.endsWith('/')) return false
    return !SIZE_VARIANT_REGEX.test(key)
  })

  console.log(`Ditemukan ${originalFiles.length} file utama di bucket.`)

  for (const item of originalFiles) {
    const key = item.Key!
    const filename = path.basename(key)

    // 3. Cek apakah sudah terdaftar di tabel media Neon
    const existing = await payload.find({
      collection: 'media',
      where: {
        filename: { equals: filename },
      },
      limit: 1,
    })

    if (existing.totalDocs > 0) {
      console.log(`[SKIP] Sudah ada di database: ${filename}`)
      continue
    }

    try {
      // 4. Ambil file dari bucket
      const getObj = await s3Client.send(
        new GetObjectCommand({
          Bucket: bucket,
          Key: key,
        }),
      )

      if (!getObj.Body) continue
      const byteArray = await getObj.Body.transformToByteArray()
      const buffer = Buffer.from(byteArray)

      const altText = path.parse(filename).name.replace(/[-_]+/g, ' ')

      // 5. Daftarkan kembali ke Payload CMS
      await payload.create({
        collection: 'media',
        data: {
          alt: altText,
        },
        file: {
          data: buffer,
          mimetype: getObj.ContentType || getMimeType(filename),
          name: filename,
          size: buffer.byteLength,
        },
      })

      console.log(`[OK] Berhasil disinkronkan: ${filename}`)
    } catch (err) {
      console.error(`[GAGAL] Error saat sinkronisasi ${filename}:`, err)
    }
  }

  console.log('Sinkronisasi selesai!')
  process.exit(0)
}

syncBucketToPayload()
