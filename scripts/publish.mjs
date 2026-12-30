import { execFileSync } from 'node:child_process';
import { mkdtemp, readdir, rm, cp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { root, listSets } from './lib/content.mjs';
const { values } = parseArgs({ options: { 'dry-run': { type: 'boolean', default: false } } });
const run=(cmd,args,cwd=root)=>execFileSync(cmd==='npm'&&process.platform==='win32'?'npm.cmd':cmd,args,{cwd,stdio:'inherit',shell:cmd==='npm'&&process.platform==='win32'});
const git=['-c','credential.helper=','-c','credential.helper=!gh auth git-credential'];
const repository = 'https://github.com/alebo/practice-room.git';
const gitOutput = args => execFileSync('git', args, {cwd:root, encoding:'utf8'}).trim();
const sourceCommit = gitOutput(['rev-parse', 'HEAD']);

function verifySource() {
  const status = gitOutput(['status','--porcelain','--','app','content','scripts','package.json','package-lock.json']);
  if (status || gitOutput(['rev-parse', 'HEAD']) !== sourceCommit) {
    throw new Error('Commit app, content, and publishing changes before publishing.');
  }
  if (values['dry-run']) return;
  // Query the deployment repository directly. A local tracking ref can be stale.
  const remote = gitOutput([...git, 'ls-remote', '--exit-code', repository, 'refs/heads/main']);
  if (remote.split('\t')[0] !== sourceCommit) {
    throw new Error('Publication stopped. Sync with origin/main and push the source as alebo before publishing. HEAD must match the current GitHub main commit.');
  }
}

verifySource();
for(const {quiz} of await listSets()) if(/Frage ergänzen|Antwort ergänzen|Alternative ergänzen/.test(JSON.stringify(quiz))) throw new Error('Replace all scaffold placeholders before publishing.');
const testFiles=(await readdir(path.join(root,'tests'))).filter(file=>file.endsWith('.test.mjs')).sort().map(file=>path.join('tests',file));
run('node',['--test',...testFiles]);
run('node',['scripts/build.mjs']);
if (values['dry-run']) {
  console.log('Dry run complete. Validated committed source and built dist/. No remote changes made.');
  process.exit(0);
}
const checkout=await mkdtemp(path.join(tmpdir(),'quiz-pages-'));
try {
  run('git',[...git,'clone','--quiet','--single-branch','--branch','gh-pages',repository,checkout]);
  // Replace generated files, preserving only Git history. Never force-push.
  for(const entry of await readdir(checkout)) if(entry!=='.git') await rm(path.join(checkout,entry),{recursive:true,force:true});
  await cp(path.join(root,'dist'),checkout,{recursive:true});
  run('git',['add','.'],checkout);
  const changes=execFileSync('git',['status','--porcelain'],{cwd:checkout,encoding:'utf8'}).trim();
  if(changes) {
    run('git',['commit','-m',`Publish exercise sets from ${sourceCommit}`],checkout);
    verifySource();
    run('git',[...git,'push','origin','gh-pages'],checkout);
  } else console.log('Published files already match this build.');
} finally {await rm(checkout,{recursive:true,force:true});}
console.log('GitHub Pages: https://alebo.github.io/practice-room/');
console.log('Check deployment completion with: gh run list --repo alebo/practice-room --branch gh-pages');
