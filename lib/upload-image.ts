import type { UploadApiResponse } from 'cloudinary';
import cloudinary from '@/lib/cloudinary';

const MAX_BYTES = 5 * 1024 * 1024;

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'] as const;
type AllowedType = (typeof ALLOWED_TYPES)[number];

function detectImageType(buf: Buffer): AllowedType | null {
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf.length >= 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (buf.length >= 12 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

export async function uploadImageBuffer(buffer: Buffer, mime: string, folder: string): Promise<string> {
  if (buffer.length > MAX_BYTES) throw new Error('File is larger than 5 MB');
  if (!ALLOWED_TYPES.includes(mime as AllowedType)) throw new Error('Only JPG, PNG or WEBP images are allowed');
  if (detectImageType(buffer) === null) throw new Error('File content is not a valid image');

  const result = await new Promise<UploadApiResponse>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder, resource_type: 'image' }, (error, response) => {
        if (error || !response) reject(error ?? new Error('Empty Cloudinary response'));
        else resolve(response);
      })
      .end(buffer);
  });
  return result.secure_url;
}