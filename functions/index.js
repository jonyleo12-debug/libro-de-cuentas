// Convierte cada video de propiedad a varias calidades (HLS adaptativo: 1080p/720p/480p/360p)
// para que la web lo reproduzca sin cortes según la velocidad de internet de cada persona.
// Entrada: users/{uid}/propiedades/vid-*.  Salida pública: publico-videos/{uid}/{nombre}/master.m3u8
const { onObjectFinalized, onObjectDeleted } = require('firebase-functions/v2/storage');
const { setGlobalOptions } = require('firebase-functions/v2');
const admin = require('firebase-admin');
const ffmpeg = require('ffmpeg-static');
const ffprobe = require('ffprobe-static').path;
const { execFile } = require('child_process');
const fs = require('fs/promises');
const os = require('os');
const path = require('path');

admin.initializeApp();
setGlobalOptions({ region: 'us-central1' });

const RE = /^users\/([^/]+)\/propiedades\/(vid-[^/]+)$/;
const ESCALAS = [
  { h: 1080, vb: '5000k', ab: '128k' },
  { h: 720, vb: '2800k', ab: '128k' },
  { h: 480, vb: '1200k', ab: '96k' },
  { h: 360, vb: '700k', ab: '64k' },
];
const correr = (bin, args) => new Promise((ok, mal) => execFile(bin, args, { maxBuffer: 64 * 1024 * 1024 }, (e, so, se) => (e ? mal(new Error(se || e.message)) : ok(so))));
const carpeta = (uid, nombre) => `publico-videos/${uid}/${nombre.replace(/\.[^.]+$/, '')}`;

exports.videoCalidades = onObjectFinalized({ memory: '8GiB', cpu: 4, timeoutSeconds: 540 }, async (ev) => {
  const obj = ev.data; const m = RE.exec(obj.name || '');
  if (!m || !/^video\//.test(obj.contentType || '')) return;
  const [, uid, nombre] = m; const bucket = admin.storage().bucket(obj.bucket);
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'v-')); const ent = path.join(tmp, 'entrada'); const sal = path.join(tmp, 'hls');
  await fs.mkdir(sal);
  try {
    await bucket.file(obj.name).download({ destination: ent });
    // Altura real del video (considerando videos verticales del celular)
    const info = JSON.parse(await correr(ffprobe, ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:stream_tags=rotate:stream_side_data=rotation', '-of', 'json', ent]));
    const st = (info.streams || [])[0] || {}; const lado = Math.min(st.width || 1080, st.height || 1080);
    const audio = (JSON.parse(await correr(ffprobe, ['-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'json', ent])).streams || []).length > 0;
    let usar = ESCALAS.filter((e) => e.h <= lado + 8); if (!usar.length) usar = [ESCALAS[ESCALAS.length - 1]];
    const args = ['-y', '-i', ent];
    const split = usar.map((_, i) => `[v${i}]`).join('');
    // El lado corto se ajusta a la calidad (sirve para videos horizontales y verticales)
    const filtros = [`[0:v]split=${usar.length}${split}`].concat(usar.map((e, i) => `[v${i}]scale='if(gt(iw,ih),-2,${e.h})':'if(gt(iw,ih),${e.h},-2)'[o${i}]`));
    args.push('-filter_complex', filtros.join(';'));
    usar.forEach((e, i) => {
      args.push('-map', `[o${i}]`); if (audio) args.push('-map', '0:a:0');
      args.push(`-c:v:${i}`, 'libx264', `-b:v:${i}`, e.vb, `-maxrate:v:${i}`, e.vb, `-bufsize:v:${i}`, String(parseInt(e.vb, 10) * 2) + 'k');
      if (audio) args.push(`-c:a:${i}`, 'aac', `-b:a:${i}`, e.ab, '-ac', '2');
    });
    args.push('-preset', 'veryfast', '-profile:v', 'main', '-pix_fmt', 'yuv420p', '-g', '48', '-keyint_min', '48', '-sc_threshold', '0',
      '-f', 'hls', '-hls_time', '4', '-hls_playlist_type', 'vod', '-hls_flags', 'independent_segments',
      '-master_pl_name', 'master.m3u8', '-hls_segment_filename', path.join(sal, 'c%v_%03d.ts'),
      '-var_stream_map', usar.map((e, i) => (audio ? `v:${i},a:${i},name:${e.h}p` : `v:${i},name:${e.h}p`)).join(' '),
      path.join(sal, 'c%v.m3u8'));
    await correr(ffmpeg, args);

    // Firebase Storage no admite rutas relativas en las listas: se reescriben con la URL pública completa.
    const dest = carpeta(uid, nombre);
    const url = (f) => `https://firebasestorage.googleapis.com/v0/b/${obj.bucket}/o/${encodeURIComponent(`${dest}/${f}`)}?alt=media`;
    const archivos = await fs.readdir(sal);
    for (const f of archivos.filter((f) => f.endsWith('.ts'))) await bucket.upload(path.join(sal, f), { destination: `${dest}/${f}`, metadata: { contentType: 'video/mp2t', cacheControl: 'public, max-age=31536000' } });
    const listas = archivos.filter((f) => f.endsWith('.m3u8') && f !== 'master.m3u8');
    for (const f of listas.concat('master.m3u8')) {
      const txt = (await fs.readFile(path.join(sal, f), 'utf8')).split('\n').map((l) => (l && !l.startsWith('#') ? url(l.trim()) : l)).join('\n');
      await bucket.file(`${dest}/${f}`).save(txt, { metadata: { contentType: 'application/vnd.apple.mpegurl', cacheControl: f === 'master.m3u8' ? 'public, max-age=60' : 'public, max-age=31536000' } });
    }
  } finally {
    await fs.rm(tmp, { recursive: true, force: true });
  }
});

// Si se borra el video original, también se borran sus calidades.
exports.videoBorrado = onObjectDeleted(async (ev) => {
  const m = RE.exec(ev.data.name || ''); if (!m) return;
  await admin.storage().bucket(ev.data.bucket).deleteFiles({ prefix: carpeta(m[1], m[2]) + '/' }).catch(() => {});
});
