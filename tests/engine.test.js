import test from 'node:test';
import assert from 'node:assert/strict';
import {cases, categories, levels} from '../scenarios.js';
import {sanitize, training, summarize, isCorrect} from '../engine.js';

const row = (c, correct = true) => ({id:c.id, answer:correct?c.correct:(c.correct+1)%3, time:Date.now()});

test('Каждая ситуация уникальна, три варианта, один правильный',()=>{
  assert.equal(new Set(cases.map(c=>c.id)).size,12);
  for (const c of cases) {
    assert.ok(categories[c.category] && levels[c.level] && c.why && c.clue);
    assert.equal(new Set(c.choices).size,3);
    assert.equal(c.choices.filter((_,answer)=>isCorrect({id:c.id,answer})).length,1);
  }
  for(const i of categories.keys()) assert.equal(cases.filter(c=>c.category===i).length,3);
});
test('Восстановление пропускает повреждённые записи',()=>{
 const valid=row(cases[0]);
 assert.deepEqual(sanitize([null,valid,{...valid,id:'invalid'},{...valid,answer:9},{...valid,time:0}]),[valid]);
 assert.deepEqual(sanitize({}),[]);
});
test('Рейтинг пересчитывается по последней попытке',()=>{
 const a=cases[0], b=cases[1];
 const stats=summarize([row(a),row(a),row(b),row(b,false)]);
 assert.equal(stats.points,10);
 assert.equal(stats.accuracy,50);
 assert.equal(stats.total,2);
 assert.equal(stats.byCategory[b.category].right,0);
 assert.equal(summarize([]).accuracy,0);
 assert.equal(summarize(cases.map(c=>row(c))).points,120);
});
test('Шесть разных задач, новые до ошибок, ошибки до решённых',()=>{
 const rows=cases.slice(0,10).map((c,i)=>row(c,i!==3));
 const list=training(rows);
 assert.equal(new Set(list).size,6);
 assert.ok(list.slice(0,2).every(c=>cases.indexOf(c)>=10));
 assert.equal(list[2],cases[3]);
});
