'use strict';
/* ================= the coach plan: full body every other day =================
   Built 2026-12-01 from every captioned video of TNF, Keenan Malloy, Naz Darwen, Raf and YO_talks
   (notes: RoAutomation/notes/10 Research and sources/Gym coaches). One session, repeated every other day,
   grouped by station (machine, then pulldown/row + cables: back, shoulders, arms, forearms; then legs). Set counts are the coaches' (1 hard set,
   2 where none of them use a second lift), not the app's 2-set rule, so items carry no slot. */
const COACH_PLAN = {
  name: 'Full Body (coach plan)',
  split: 'Full body every other day (coach plan)',
  items: [
    // [name, pool, sets, reps, rest s, cue]
    ['Smith Machine Incline Press', 'upperChest', 2, '5-8', 180, 'narrow grip, stop short of lockout'],
    ['Pec Deck', 'midChest', 1, '6-10', 120, ''],
    ['Lat Pulldown', 'lats', 2, '5-8', 180, 'wide grip, elbows down and in'],
    ['Lat Pulldown Ab Crunch', 'abs', 1, '6-10', 90, 'same station: sit on the seat, crunch the bar or rope down with your abs, hips still'],
    ['Chest-Supported Narrow Row', 'lats', 1, '5-8', 180, 'elbows close'],
    ['Chest-Supported Wide-Grip Row', 'upperback', 1, '5-8', 180, 'elbows flared to 90 degrees, upper back and rear delts'],
    ['Kelso Shrug', 'traps', 1, '6-8', 150, 'on the same row machine, straps'],
    ['Reverse Pec Deck', 'rearDelt', 1, '6-10', 90, 'on the pec deck, flip hands over at failure'],
    ['Machine Lateral Raise', 'sideDelt', 2, '6-10', 120, ''],
    ['Cable Front Raise', 'frontDelt', 1, '6-10', 120, 'cuffed, arm from your side to shoulder height'],
    ['Recline Curl', 'biceps', 2, '6-10', 120, 'lying back, upper arms behind you'],
    ['Cuffed Top-Half Reverse Curl', 'brachio', 1, '6-10', 120, 'palms down, top half only'],
    ['Tricep Pushdown', 'triNormal', 1, '6-10', 120, ''],
    ['Overhead Cable Tricep Extension', 'triOverhead', 2, '6-10', 120, 'long head at full stretch'],
    ['Cable Wrist Curl', 'flexors', 1, '8-12', 90, ''],
    ['Cable Reverse Wrist Curl', 'extensors', 1, '8-12', 90, ''],
    ['Leg Extension', 'quads', 2, '6-10', 120, 'seat belt'],
    ['Seated Leg Curl', 'hamstrings', 1, '5-8', 150, 'seat belt, lean forward'],
    ['Stiff-Leg Deadlift', 'hamstrings', 1, '5-8', 210, 'Smith, same depth every rep']
  ]
};
/** Your exercise with this name, or a new one filed under the right muscle. */
function coachExId(name, pool){
  let e = S.exercises.find(x => x.name === name);
  if (!e && !Object.values(POOLS).some(l => l.some(o => o[0] === name))) { e = {id:uid(), name, muscle:POOL_GROUP[pool] || 'Other', pools:[pool]}; S.exercises.push(e); }
  return e ? e.id : exIdByName(name);
}
function useCoachPlan(){
  const r = {id:uid(), name:COACH_PLAN.name, coach:1,
    items:COACH_PLAN.items.map(([name, pool, sets, reps, rest, cue], pos) => ({exId:coachExId(name, pool), sets, reps, rest, pos, effort:'1 rep in reserve' + (cue ? ' · ' + cue : '')}))};
  S.routines = [r].concat(S.routines.filter(x => !x.coach));
  S.program = {split:COACH_PLAN.split, ids:[r.id], created:Date.now()};
  save();
}
ACTIONS['coach-plan'] = () => openSheet((s, sh) => {
  const total = COACH_PLAN.items.reduce((a, x) => a + x[2], 0);
  html(s, `<h2>Coach plan</h2><div class="muted small" style="margin-bottom:10px">Full body every other day, the same session each time. Built from TNF, Keenan Malloy, Naz Darwen, Raf and YO_talks: 1 hard set per exercise, about 1 rep in reserve, add a rep then the smallest weight jump. ${total} sets, about 80-90 min.</div>` +
    COACH_PLAN.items.map(([n, , sets, reps, , cue]) => `<div class="card item small"><span class="grow"><b>${esc(n)}</b>${cue ? `<div class="muted small">${esc(cue)}</div>` : ''}</span><span class="muted">${sets} × ${esc(reps)}</span></div>`).join('') +
    `<div class="muted small" style="margin:10px 0">Your other routines and all past workouts are kept. Your old program stays in Routines.</div><button class="primary wide" data-go>Use this plan</button>`);
  on(s, '[data-go]', () => { useCoachPlan(); closeSheet(); go('today'); toast('Coach plan saved: every other day'); });
}, {full:true});
