import test from 'node:test';
import assert from 'node:assert/strict';
await import('../chart-visibility.js');
const {createStore} = globalThis.ChartVisibility;
const people = [{id:1,personId:'a'},{id:2,personId:'a'},{id:3,personId:'b'}];
const seats = [{id:10,employeeId:1},{id:11,employeeId:2,managerId:10},{id:12,employeeId:3,managerId:10},{id:13,employeeId:null}];
test('hides all seats for one person in only the selected scope and timeframe, retaining reports and vacancies',()=>{
    const store=createStore();
    store.hide(people[0],'All','current');
    assert.deepEqual(store.filterPositions(seats,people,'All','current').map(p=>p.id),[12,13]);
    assert.deepEqual(store.filterPositions(seats,people,'All','future'),seats);
    assert.deepEqual(store.filterPositions(seats,people,'Sales','current'),seats);
    assert.equal(seats[2].managerId,10);
});
test('persists hiding across reload and supports individual and scoped restore all',()=>{
    let saved;const storage={getItem:()=>saved,setItem:(key,value)=>{saved=value;}};
    let store=createStore(storage);store.hide(people[0],'All','current');store.hide(people[2],'All','current');store.hide(people[0],'Sales','current');
    store=createStore(storage);assert.equal(store.keys('All','current').length,2);
    store.restore('person:a','All','current');assert.deepEqual(store.filterPositions(seats,people,'All','current').map(p=>p.id),[10,11,13]);
    store.restoreAll('All','current');assert.deepEqual(store.filterPositions(seats,people,'All','current'),seats);assert.equal(store.keys('Sales','current').length,1);
});
test('malformed storage fails open and write failure preserves visibility',()=>{
    const store=createStore({getItem:()=>'{broken',setItem(){throw Error('quota');}});
    assert.deepEqual(store.keys('All','current'),[]);
    assert.throws(()=>store.hide(people[0],'All','current'));
    assert.deepEqual(store.filterPositions(seats,people,'All','current'),seats);
});
