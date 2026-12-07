const history=document.querySelector('#history');
const language=document.querySelector('#history-language');
let releases=[];
function renderHistory(){history.replaceChildren();releases.forEach((release,index)=>{const details=document.createElement('details');details.className='release';details.open=index===0;const summary=document.createElement('summary');summary.append(document.createTextNode('v'+release.version));const date=document.createElement('time');date.dateTime=release.date;date.textContent=release.date;summary.append(date);if(index===0){const badge=document.createElement('span');badge.textContent='LATEST';summary.append(badge)}details.append(summary);const list=document.createElement('ul');(release[language.value]||release.ko).forEach(note=>{const li=document.createElement('li');li.textContent=note;list.append(li)});details.append(list);history.append(details)})}
language.addEventListener('change',renderHistory);
fetch('updates.json').then(response=>{if(!response.ok)throw new Error('history');return response.json()}).then(data=>{releases=data;renderHistory()}).catch(()=>{history.textContent='기록을 불러오지 못했습니다. 새로고침하거나 updates.json 파일을 확인해 주세요.'});
