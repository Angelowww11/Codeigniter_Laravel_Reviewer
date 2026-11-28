(async()=>{
 const check=(v,s)=>{if(!v)throw Error(s);},read=()=>JSON.parse(localStorage.getItem('framework-party-it0049-v1'));
 const q=s=>STUDY_DATA.questions.find(q=>q.id===s.queue[s.cursor]);
 const click=s=>{const b=document.querySelector(s);check(b&&!b.disabled,s);b.click();};
 const answer=right=>{const s=read().session,item=q(s),chosen=right?item.answer:item.choices.find(x=>x!==item.answer);click(`[data-option="${s.options[item.id].indexOf(chosen)}"]`);};
 const count=n=>{document.querySelector('#run-count').value=String(n);document.querySelector('#run-count').dispatchEvent(new Event('change',{bubbles:true}));};
 const start=mode=>{document.querySelector('.quiet-details').open=true;click(`[data-start="${mode}"]`);};
 // Finish the isolated one-question persistence check.
 answer(true);click('[data-next]');click('[data-page="practice"]');count(3);start('exam');
 const original=JSON.parse(JSON.stringify(read().session)),deadline=original.deadline,records=JSON.stringify(read().records);
 answer(false);click('[data-next]');answer(true);click('[data-next]');click('[data-prev]');
 check(read().session.cursor===1,'Exam back navigation');
 check(!document.querySelector('.answer-explanation,.choice.correct,.choice.incorrect'),'No early exam feedback');
 check(document.querySelector('.choice.selected'),'Previous exam answer remains selected');
 click('[data-shuffle-remaining]');
 check(read().session.deadline===deadline&&read().session.started===original.started,'Exam clock does not restart');
 check(JSON.stringify(read().records)===records,'Exam answers stay ungraded before completion');
 click('[data-next]');answer(true);click('[data-next]');
 check(read().history[0].correct===2&&read().history[0].total===3,'Exam score remains 2/3');
 check(document.querySelectorAll('.answer-explanation').length===3,'Every exam answer retains its explanation');
 // A draft on the next recall card must survive a trip to an answered card.
 click('[data-page="practice"]');count(2);start('recall');
 const type=value=>{const el=document.querySelector('#recall-answer');el.value=value;el.dispatchEvent(new Event('input',{bubbles:true}));};
 type('First saved response');click('[data-reveal]');click('[data-grade="true"]');click('[data-next]');
 type('Unfinished second response');const before=JSON.stringify(read().records);
 click('[data-prev]');check(document.querySelector('#recall-answer').value==='First saved response','Earlier recall response is restored');
 check(document.querySelector('#recall-answer').readOnly,'Answered recall card stays completed');
 click('[data-next]');check(document.querySelector('#recall-answer').value==='Unfinished second response','Unfinished draft survives going back');
 check(!document.querySelector('#recall-answer').readOnly,'Unanswered recall draft stays editable');
 check(JSON.stringify(read().records)===before,'Recall navigation creates no extra attempts');
 click('[data-reveal]');click('[data-grade="true"]');click('[data-next]');
 // The ordered practice path keeps its original question-order contract.
 click('[data-page="practice"]');count(5);start('path');
 const s=read().session,expected=STUDY_DATA.questions.filter(q=>read().selected.includes(q.module)).slice(0,5).map(q=>q.id);
 check(JSON.stringify(s.queue)===JSON.stringify(expected),'Practice path keeps module order');
 check(!document.querySelector('[data-shuffle-remaining]'),'Ordered path stays ordered');
 answer(true);click('[data-next]');click('[data-prev]');check(read().session.cursor===0,'Back works on ordered path');
 return {passed:true,examBack:true,examTimerPreserved:true,noEarlyFeedback:true,examScore:'2/3',recallDraftPreserved:true,noDuplicateAttempts:true,orderedPathPreserved:true};
})()
