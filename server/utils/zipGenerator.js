import archiver from 'archiver';

export const createZip = (files) => {
  return new Promise((resolve, reject) => {
    const archive = archiver('zip', {
      zlib: { level: 9 }
    });

    const chunks = [];

    archive.on('data', (chunk) => {
      chunks.push(chunk);
    });

    archive.on('end', () => {
      resolve(Buffer.concat(chunks));
    });

    archive.on('error', (err) => {
      reject(err);
    });

    // Ajouter chaque fichier .txt au ZIP
    files.forEach(({ filename, caption }) => {
      const txtFilename = filename.replace(/\.(png|jpg|jpeg)$/i, '.txt');
      archive.append(caption, { name: txtFilename });
    });

    archive.finalize();
  });
};

export default {
  createZip
};
