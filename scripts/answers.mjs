import { generateFeedback, addPrivateBinLink } from './lib/feedback.mjs';
import { parseArgs } from 'node:util';
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID, createHash } from 'node:crypto';
import { root, slug, testId, loadSet, readJSON } from './lib/content.mjs';
import { parseReport, summarizeEvidence } from './lib/evidence.mjs';
import { fetchSharedReport } from '../app/privatebin.js';
const action=process.argv[2];
const {values}=parseArgs({args:process.argv.slice(3),options:{privatebin:{type:'boolean'},attempt:{type:'string'},learner:{type:'string'},file:{type:'string'},url:{type:'string'},test:{type:'string'},set:{type:'string'}}});
if (values.privatebin && action !== 'feedback') throw new Error('--privatebin is only supported for feedback.');
const learner=slug(values.learner,'learner');
const selectedTest=testId(values.test);
const directory=path.join(root,'private/learners',learner,'tests',selectedTest);
const attemptsDirectory=path.join(directory,'attempts');
async function readAttempts() {
  let entries;
  try {entries=await readdir(attemptsDirectory,{withFileTypes:true});} catch(e) {if(e.code==='ENOENT') return [];throw e;}
  const result=[];
  for(const entry of entries.filter(e=>e.isDirectory())) {
    const folder=path.join(attemptsDirectory,entry.name);
    const attempt=await readJSON(path.join(folder,'attempt.json'));
    if (attempt.test !== selectedTest) throw new Error(`Attempt ${attempt.id} belongs to another test: ${attempt.test}`);
    const review=await readJSON(path.join(folder,'review.json'));
    result.push({attempt,review});
  }
  return result;
}
if(action==='import') {
  if(Boolean(values.file) === Boolean(values.url)) throw new Error('Provide exactly one of --file or --url.');
  const {quiz,test,set}=await loadSet(values.test,values.set);
  const shared = values.url ? await fetchSharedReport(values.url) : null;
  const raw=shared ? shared.report : await readFile(path.resolve(values.file),'utf8');
  const provenance=shared?.provenance || {kind:'copied-report'};
  const answers=parseReport(raw,quiz);
  const sourceHash=createHash('sha256').update(raw.replace(/\r\n/g,'\n').trim()).digest('hex');
  const existing=(await readAttempts()).find(({attempt})=>attempt.sourceHash===sourceHash);
  if(existing) throw new Error(`This report was already imported as ${existing.attempt.id}.`);
  const importedAt=new Date().toISOString();
  const id=importedAt.replace(/[:.]/g,'-')+'-'+randomUUID().slice(0,8);
  const folder=path.join(attemptsDirectory,id);
  await mkdir(folder,{recursive:true});
  await writeFile(path.join(folder,'report.txt'),raw,{flag:'wx'});
  await writeFile(path.join(folder,'attempt.json'),JSON.stringify({schemaVersion:1,id,learner,test,set,importedAt,sourceHash,provenance,quiz,answers},null,2)+'\n',{flag:'wx'});
  const questions=Object.fromEntries(quiz.questions.map(q=>[q.id,{assessment:answers[q.id].type==='frq'?'unreviewed':answers[q.id].correct?'correct':'incorrect',notes:'',feedback:''}]));
  await writeFile(path.join(folder,'review.json'),JSON.stringify({questions},null,2)+'\n',{flag:'wx'});
  console.log(`Imported locally: ${path.relative(root,folder)}`);
  console.log('Edit review.json to assess FRQs or record observations; then run answers:gaps.');
} else if (action === 'feedback') {
  const id = values.attempt;
  if (!id || !/^[a-zA-Z0-9_-]+$/.test(id)) throw new Error('Provide --attempt ID.');
  const folder = path.join(attemptsDirectory, id);
  const attempt = await readJSON(path.join(folder, 'attempt.json'));
  if (attempt.test !== selectedTest || attempt.learner !== learner || attempt.id !== id) throw new Error('Attempt ownership mismatch.');
  const review = await readJSON(path.join(folder, 'review.json'));
  const { quiz } = await loadSet(selectedTest, attempt.set);
  if (quiz.id !== attempt.quiz.id || quiz.version !== attempt.quiz.version) throw new Error('Published quiz version differs from the imported snapshot.');
  const feedback = generateFeedback(attempt, review);
  let text = feedback.text;
  if (values.privatebin) {
    try {
      text = await addPrivateBinLink(feedback);
    } catch (error) {
      console.error('PrivateBin link unavailable. Saving self-contained feedback only.', error.message);
      process.exitCode = 1;
    }
  }
  await writeFile(path.join(folder, 'feedback.json'), feedback.json + '\n');
  await writeFile(path.join(folder, 'feedback.txt'), text);
  console.log('Saved feedback.json and feedback.txt in ' + path.relative(root, folder));
} else if(action==='gaps') {
  const attempts=await readAttempts();
  if(!attempts.length) throw new Error('No imported attempts for this learner and test.');
  const summary=summarizeEvidence(attempts);
  await writeFile(path.join(directory,'knowledge-gaps.json'),JSON.stringify(summary,null,2)+'\n');
  for(const item of summary.skills) console.log(`${item.skill}: ${item.incorrect} incorrect, ${item.partial} partial, ${item.correct} correct, ${item.unreviewed} unreviewed`);
  console.log(`Saved locally: private/learners/${learner}/tests/${selectedTest}/knowledge-gaps.json`);
} else throw new Error('Usage: answers.mjs import --learner ID --test ID --set ID (--file REPORT | --url PRIVATEBIN_LINK) | gaps --learner ID --test ID | feedback --learner ID --test ID --attempt ID [--privatebin]');
