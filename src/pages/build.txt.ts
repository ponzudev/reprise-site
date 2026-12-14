// いま公開されているサイトを、どのコミットからビルドしたか（/build.txt）。
// main へのマージで Cloudflare が自動でデプロイするので、そのデプロイが終わったかを scripts/indexnow.mjs がこれで見分ける。
// Cloudflare のビルド（Workers Builds）は WORKERS_CI_COMMIT_SHA にコミットを入れる。手元のビルドでは git から読む。
import { execSync } from 'node:child_process';

function commit(): string {
  if (process.env.WORKERS_CI_COMMIT_SHA) return process.env.WORKERS_CI_COMMIT_SHA;
  try {
    return execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim();
  } catch {
    return 'unknown';
  }
}

export function GET() {
  return new Response(commit() + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
