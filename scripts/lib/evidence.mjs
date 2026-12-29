import { isCorrect, isFRQ, isSentence, isMultiPart, sentenceParts, sentenceHeading, validResponses, partResults, partReportLines, clozeReportHeading, frqReportHeading, passageLines } from '../../app/quiz.js';
const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function optionIds(text, options) {
  const solutions=[];
  function visit(rest, ids) {
    if(solutions.length>1) return;
    if(!rest) {solutions.push(ids);return;}
    for(const option of options) {
      if(ids.includes(option.id)) continue;
      if(rest===option.text) visit('',[...ids,option.id]);
      else if(rest.startsWith(option.text+'; ')) visit(rest.slice(option.text.length+2),[...ids,option.id]);
    }
  }
  visit(text,[]);
  if(solutions.length!==1) throw new Error('Cannot unambiguously match reported options to this quiz version.');
  return solutions[0];
}
export function parseReport(raw, quiz) {
  const text=raw.replace(/\r\n/g,'\n');
  if(!text.startsWith(`${quiz.label}\nTest: ${quiz.title}\nTestversion: ${quiz.version}\n`)) throw new Error('Report title, label, or version does not match the selected exercise. Use its original quiz version.');
  const sectionOffsets=['\nMULTIPLE-CHOICE-ANTWORTEN\n',`\n${clozeReportHeading}\n`,`\n${sentenceHeading}\n`,`\n${frqReportHeading}\n`].map(h=>text.indexOf(h)).filter(i=>i>=0);
  const searchStart=sectionOffsets.length ? Math.min(...sectionOffsets) : 0;
  const body=text.slice(searchStart);
  const starts=[];
  for(const q of quiz.questions) {
    const descriptions = [
      q.passage && `Textgrundlage:\n${passageLines(q.passage).join('\n')}\n`,
      q.image && `Bildbeschreibung: ${q.image.alt}\n`,
      q.mermaid && `Diagrammbeschreibung: ${q.diagramDescription || 'Siehe Testlink.'}\n`
    ].filter(Boolean).join('');
    const sentenceText = isSentence(q) ? sentenceParts(q).words.join(' ') : q.sentence?.replaceAll('{{blank}}', '___');
    const sentence = isMultiPart(q) ? `(?=\n${escapeRegex(descriptions + sentenceText)}$)` : '';
    const matches=[...body.matchAll(new RegExp(`^\\d+\\. ${escapeRegex(q.prompt)}$${sentence}`,'gm'))];
    if(matches.length!==1) throw new Error(`Missing or ambiguous question in report: ${q.id}`);
    const matchIndex=searchStart+matches[0].index;
    starts.push({q,index:matchIndex,bodyStart:matchIndex+matches[0][0].length+1});
  }
  starts.sort((a,b)=>a.index-b.index);
  const answers={};
  starts.forEach(({q,bodyStart},index)=>{
    let block=text.slice(bodyStart,starts[index+1]?.index ?? text.length).trimEnd();
    if(isFRQ(q)) {
      const prefix=q.passage ? `Textgrundlage:\n${passageLines(q.passage).join('\n')}\n` : '';
      const rest=prefix && block.startsWith(prefix) ? block.slice(prefix.length) : block;
      const marker=rest.startsWith('Antwort:\n') ? 0 : rest.indexOf('\nAntwort:\n')+1;
      if(marker<0 || !rest.slice(marker).startsWith('Antwort:\n')) throw new Error(`Missing response field: ${q.id}`);
      const response=rest.slice(marker+'Antwort:\n'.length);
      answers[q.id]={type:'frq',text:response==='Nicht beantwortet'?'':response,assessment:'unreviewed'};
    } else if (isMultiPart(q)) {
      block = block.split(`\n${sentenceHeading}`)[0].split(`\n${frqReportHeading}`)[0].trimEnd();
      const [original, ...rounds] = block.split(/\nWiederholung (\d+):\n/);
      const fieldPattern = isSentence(q) ? /^Zuordnung \d+: (\[[\d,]*\]) · /gm : /^Lücke \d+: ("(?:[^"\\]|\\.)*") · /gm;
      const extractResponses = section => [...section.matchAll(fieldPattern)]
        .map(field => JSON.parse(field[1]));
      const responses = extractResponses(original);
      const retries = [];
      for (let i = 0; i < rounds.length; i += 2) {
        retries.push({ round: Number(rounds[i]), responses: extractResponses(rounds[i + 1]) });
      }
      if (!validResponses(q, responses) || retries.some(({ round, responses }, index) =>
        !Number.isSafeInteger(round) || round <= (retries[index - 1]?.round ?? 0) || !validResponses(q, responses)) ||
        !block.endsWith(partReportLines(q, responses, retries).join('\n'))) {
        throw new Error(`Invalid ${isSentence(q) ? 'sentence matching' : 'fill-in-the-blank'} responses or solutions: ${q.id}`);
      }
      const statuses = partResults(q, responses);
      answers[q.id] = { type: q.type, responses, correct: statuses.every(status => status === 'correct') };
      if (retries.length) answers[q.id].retries = retries;
    } else {
      block=block.split(`\n${clozeReportHeading}`)[0].split(`\n${sentenceHeading}`)[0].split(`\n${frqReportHeading}`)[0].trimEnd();
      const match=block.match(/(?:^|\n)Ergebnis: (Richtig|Falsch|Nicht beantwortet)\nGewählt: ([\s\S]*?)\nRichtig: ([\s\S]+)$/);
      if(!match) throw new Error(`Missing MCQ fields: ${q.id}`);
      const selected=optionIds(match[2],q.options), key=optionIds(match[3],q.options);
      if(!isCorrect(q,key)) throw new Error(`Answer key mismatch: ${q.id}`);
      if ((match[1]==='Nicht beantwortet') !== (selected.length===0)) throw new Error(`Unanswered status disagrees with selected answers: ${q.id}`);
      const correct=isCorrect(q,selected);
      if(correct!==(match[1]==='Richtig')) throw new Error(`Reported score disagrees with selected answers: ${q.id}`);
      answers[q.id]={type:'mcq',selected,correct};
    }
  });
  return answers;
}
export function summarizeEvidence(attempts) {
  const tests = new Set(attempts.map(({attempt})=>attempt.test));
  if (tests.size > 1) throw new Error('Cannot combine evidence from different tests. Generate one summary per test.');
  const skills=new Map();
  for(const {attempt,review} of attempts) {
    for(const q of attempt.quiz.questions) {
      const answer=attempt.answers[q.id];
      if(!answer) continue;
      const manual=review.questions?.[q.id];
      const assessment=isFRQ(q) ? manual?.assessment || 'unreviewed' : answer.correct ? 'correct' : 'incorrect';
      if(!['unreviewed','correct','partial','incorrect'].includes(assessment)) throw new Error(`Invalid review assessment for ${q.id}`);
      const evidence={attemptId:attempt.id,test:attempt.test,set:attempt.set,quizVersion:attempt.quiz.version,questionId:q.id,prompt:q.prompt,assessment,importedAt:attempt.importedAt,provenance:attempt.provenance || {kind:'copied-report'},notes:manual?.notes || ''};
      if(isFRQ(q)) evidence.response=answer.text;
      else if (isMultiPart(q)) {
        evidence.responses = answer.responses;
        const resultKey = isSentence(q) ? 'pairResults' : 'blankResults';
        evidence[resultKey] = partResults(q, answer.responses);
        evidence.unanswered = evidence[resultKey].every(status => status === 'unanswered');
        if (answer.retries?.length) evidence.retries = answer.retries.map(retry => ({
          ...retry, [resultKey]: partResults(q, retry.responses)
        }));
      }
      else {
        evidence.unanswered=answer.selected.length===0;
        evidence.selected=answer.selected;
        evidence.missedCorrect=q.correct.filter(id=>!answer.selected.includes(id)).map(id=>q.options.find(o=>o.id===id).text);
        evidence.selectedIncorrect=answer.selected.filter(id=>!q.correct.includes(id)).map(id=>q.options.find(o=>o.id===id).text);
      }
      for(const skill of q.skills?.length ? q.skills : [q.topic || 'unclassified']) {
        if(!skills.has(skill)) skills.set(skill,{skill,correct:0,incorrect:0,partial:0,unreviewed:0,evidence:[]});
        const item=skills.get(skill);item[assessment]++;item.evidence.push(evidence);
      }
    }
  }
  return { test:attempts[0]?.attempt.test, generatedAt:new Date().toISOString(), interpretation:'Observed answers only. Unreviewed FRQs are not knowledge gaps. Evidence includes dates and attempts; repeated attempts are not independent measurements.', skills:[...skills.values()].sort((a,b)=>(b.incorrect+b.partial)-(a.incorrect+a.partial) || a.skill.localeCompare(b.skill)) };
}
