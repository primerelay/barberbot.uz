import { v2 as cloudinary } from 'cloudinary';
import { config } from '@barberbot/config';

let configured = false;

function ensureConfigured() {
  if (configured) return;
  cloudinary.config({
    cloud_name: config.cloudinaryCloudName,
    api_key: config.cloudinaryApiKey,
    api_secret: config.cloudinaryApiSecret,
  });
  configured = true;
}

export async function uploadImage(
  filePath: string,
  folder: string = 'barberbot/screenshots',
): Promise<string> {
  ensureConfigured();

  const result = await cloudinary.uploader.upload(filePath, {
    folder,
    resource_type: 'image',
    transformation: [{ quality: 'auto', fetch_format: 'auto' }],
  });

  return result.secure_url;
}

export async function uploadBuffer(
  buffer: Buffer,
  folder: string = 'barberbot/screenshots',
): Promise<string> {
  ensureConfigured();

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result!.secure_url);
      },
    );
    stream.end(buffer);
  });
}
