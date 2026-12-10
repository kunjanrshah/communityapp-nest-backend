import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { createWriteStream, existsSync, mkdirSync } from 'fs';
import { unlink } from 'fs/promises';
import { randomUUID } from 'crypto';
import { extname, dirname, join } from 'path';
import { Transform } from 'stream';
import { pipeline } from 'stream/promises';
import sharp from 'sharp';
import { PrismaService } from 'src/prisma/prisma.service';
import { UploadModel } from './model/uploads.model';
import { AdminFileModel } from './model/admin-file.model';
import { ProfileImageUploadModel } from './model/profile-image-upload.model';
import { FileUpload } from './types/file-upload.interface';

@Injectable()
export class UploadsService {
  constructor(private prisma: PrismaService) { }

  async uploadFile(file: FileUpload, user_id: number): Promise<UploadModel> {
    const { createReadStream, filename } = file;
    const stream = createReadStream();
    const filePath = `uploads/${Date.now()}-${filename}`;
    const fullPath = join(process.cwd(), 'public', filePath);

    const uploadDir = dirname(fullPath);
    if (!existsSync(uploadDir)) {
      mkdirSync(uploadDir, { recursive: true });
    }

    await new Promise<void>((resolve, reject) => {
      const writeStream = createWriteStream(fullPath);
      stream.pipe(writeStream);
      writeStream.on('finish', resolve);
      writeStream.on('error', reject);
    });

    const upload = await this.prisma.uploads.create({
      data: {
        user_id,
        file_name: filename,
        file_path: filePath,
      },
    });

    return upload;
  }

  async getFilesByUser(user_id: number) {
    return this.prisma.uploads.findMany({ where: { user_id } });
  }

  async uploadProfileImage(
    file: FileUpload,
    userId: number,
  ): Promise<ProfileImageUploadModel> {
    const extension = extname(file.filename).toLowerCase();
    const allowedExtensions = new Set(['.gif', '.jpg', '.jpeg', '.png']);
    if (!allowedExtensions.has(extension)) {
      throw new BadRequestException('Only GIF, JPG, JPEG, and PNG images are allowed');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });
    if (!user) throw new NotFoundException('User not defined!');

    const storedFilename = `${randomUUID()}${extension}`;
    const originalDirectory = join(process.cwd(), 'public', 'uploads', 'users', 'original');
    const thumbDirectory = join(process.cwd(), 'public', 'uploads', 'users', 'thumb');
    if (!existsSync(originalDirectory)) mkdirSync(originalDirectory, { recursive: true });
    if (!existsSync(thumbDirectory)) mkdirSync(thumbDirectory, { recursive: true });

    const originalPath = join(originalDirectory, storedFilename);
    const thumbPath = join(thumbDirectory, storedFilename);
    let uploadedBytes = 0;

    try {
      await pipeline(
        file.createReadStream(),
        new Transform({
          transform(chunk: Buffer, _encoding, callback) {
            uploadedBytes += chunk.length;
            if (uploadedBytes > 8 * 1024 * 1024) {
              callback(new BadRequestException('Profile image cannot exceed 8 MB'));
              return;
            }
            callback(null, chunk);
          },
        }),
        createWriteStream(originalPath, { flags: 'wx' }),
      );

      await sharp(originalPath)
        .resize(150, 150, { fit: 'inside', withoutEnlargement: true })
        .toFile(thumbPath);

      await this.prisma.user.update({
        where: { id: userId },
        data: { profile_pic: storedFilename },
      });
    } catch (error) {
      await Promise.all([
        unlink(originalPath).catch(() => undefined),
        unlink(thumbPath).catch(() => undefined),
      ]);
      throw error;
    }

    return {
      success: 'success',
      message: 'File uploaded successfully!!!',
      data: { user_id: userId, profile: storedFilename },
    };
  }

  async uploadAdminFile(
    file: FileUpload,
    userId: number,
    name: string,
  ): Promise<AdminFileModel> {
    const extension = extname(file.filename).toLowerCase();
    const allowedExtensions = new Set(['.gif', '.jpg', '.jpeg', '.png', '.zip', '.pdf']);
    if (!allowedExtensions.has(extension)) {
      throw new BadRequestException('File type is not allowed');
    }
    if (!name?.trim()) {
      throw new BadRequestException('filename is required');
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        first_name: true,
        subCast: { select: { name: true } },
      },
    });
    if (!user) throw new NotFoundException('User not found');

    const storedFilename = `${randomUUID()}${extension}`;
    const uploadDirectory = join(process.cwd(), 'public', 'uploads', 'files');
    if (!existsSync(uploadDirectory)) {
      mkdirSync(uploadDirectory, { recursive: true });
    }
    const fullPath = join(uploadDirectory, storedFilename);

    try {
      const stream = file.createReadStream();
      await new Promise<void>((resolve, reject) => {
        const writeStream = createWriteStream(fullPath, { flags: 'wx' });
        const fail = (error: Error) => {
          writeStream.destroy();
          reject(error);
        };
        stream.once('error', fail);
        writeStream.once('error', fail);
        writeStream.once('finish', resolve);
        stream.pipe(writeStream);
      });
    } catch (error) {
      await unlink(fullPath).catch(() => undefined);
      throw error;
    }

    try {
      const adminFile = await this.prisma.adminFile.create({
        data: { user_id: userId, name, filename: storedFilename },
      });
      const publicUrl = process.env.PUBLIC_URL?.replace(/\/$/, '') ?? '';
      return {
        ...adminFile,
        file_url: `${publicUrl}/uploads/files/${storedFilename}`,
        first_name: user.first_name,
        last_name: user.subCast?.name ?? null,
      };
    } catch (error) {
      await unlink(fullPath).catch(() => undefined);
      throw error;
    }
  }

  async getFiles(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: { id: true, role: true, local_community_id: true },
    });

    if (!user) return [];

    const userIds = new Set([id]);
    if (user.local_community_id !== null) {
      if (user.role === 'LOCAL_ADMIN') {
        const communityUsers = await this.prisma.user.findMany({
          where: { local_community_id: user.local_community_id, role: 'USER' },
          select: { id: true },
        });
        communityUsers.forEach(({ id: userId }) => userIds.add(userId));
      } else if (user.role === 'USER') {
        const localAdmins = await this.prisma.user.findMany({
          where: { local_community_id: user.local_community_id, role: 'LOCAL_ADMIN' },
          select: { id: true },
        });
        localAdmins.forEach(({ id: userId }) => userIds.add(userId));
      }
    }

    const files = await this.prisma.adminFile.findMany({
      where: { user_id: { in: [...userIds] } },
      orderBy: { created_at: 'desc' },
      include: {
        user: {
          select: {
            first_name: true,
            subCast: { select: { name: true } },
          },
        },
      },
    });

    const publicUrl = process.env.PUBLIC_URL?.replace(/\/$/, '') ?? '';
    return files.map((file) => ({
      ...file,
      file_url: file.filename ? `${publicUrl}/uploads/files/${file.filename}` : '',
      first_name: file.user.first_name,
      last_name: file.user.subCast?.name ?? null,
    }));
  }

  async deleteFile(id: number, user_id: number) {
    const file = await this.prisma.uploads.findFirst({
      where: { id, user_id },
    });

    if (!file) throw new Error('File not found or unauthorized');

    // Optional: Remove physical file too
    try {
      const fs = await import('fs/promises');
      await fs.unlink(file.file_path);
    } catch (e) {
      console.warn('Could not delete file from disk', e);
    }

    return this.prisma.uploads.delete({ where: { id } });
  }
}
