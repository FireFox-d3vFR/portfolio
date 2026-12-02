import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import vercel from './vercel.json' with { type: 'json' };

// Ces deux blocs restent intégrés pour la palette avant affichage et la planche SVG autonome.
// Vérifier les octets livrés, qui peuvent changer avec le calendrier, le SVG ou le compilateur.
export async function verifyCspHashes({ dir }) {
  for (const [file, tag, directive] of [
    ['index.html', 'script', 'script-src'],
    ['assets/projects/portfolio/palette.svg', 'style', 'style-src'],
  ]) {
    const markup = await readFile(new URL(file, dir), 'utf8');
    const block = markup.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`));
    if (!block) throw new Error(`Bloc <${tag}> attendu dans ${file}.`);
    const hash = 'sha256-' + createHash('sha256').update(block[1]).digest('base64');
    const path = file === 'index.html' ? '/' : '/' + file;
    const sources = vercel.headers
      .filter(({ source }) => new RegExp('^' + source + '$').test(path))
      .flatMap(({ headers }) => headers)
      .find(({ key }) => key === 'Content-Security-Policy')
      ?.value.split(';')
      .map((rule) => rule.trim().split(/\s+/))
      .find(([name]) => name === directive);
    if (!sources?.includes(`'${hash}'`)) {
      throw new Error(
        `Vérifier le bloc <${tag}> de ${file}, puis son empreinte ${directive} dans vercel.json : ${hash}`,
      );
    }
  }
}
