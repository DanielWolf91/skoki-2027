const average=values=>values.reduce((sum,value)=>sum+value,0)/values.length;
const metrics={
  takeoff:{name:'Rytm wybicia',unit:'%',score:jump=>jump.timing*100},
  flight:{name:'Stabilność w locie',unit:'',score:jump=>jump.flight},
  landing:{name:'Telemark',unit:'%',score:jump=>jump.landing==='Telemark'?100:0}
};
export function coachSuggestion(history) {
  const jumps=history.flatMap(entry=>entry.technique?[entry.technique]:[]).slice(-3);
  if(jumps.length<3) return null;
  const scores=Object.fromEntries(Object.entries(metrics).map(([id,value])=>[id,average(jumps.map(value.score))]));
  const weaknesses={takeoff:Math.max(0,(86-scores.takeoff)/30),flight:Math.max(0,(scores.flight-.10)*5),
    landing:(100-scores.landing)/125};
  const metric=Object.keys(weaknesses).sort((a,b)=>weaknesses[b]-weaknesses[a])[0];
  const early=jumps.filter(jump=>jump.lead>30).length;
  const crosswind=jumps.filter(jump=>jump.crosswind>=.6&&jump.flight>.10).length;
  const note=metric==='takeoff'?(early>=2?'W co najmniej dwóch ostatnich startach ruch na progu zaczął się za wcześnie.':'Przećwicz powtarzalność ruchu przy krawędzi progu.'):
    metric==='flight'?(crosswind>=2?'Największy błąd lotu powtarza się przy bocznym wietrze.':'Przećwicz spokojne wejście w środek zielonej strefy.'):
      'Przećwicz ustawienie nart do telemarku przed kontaktem ze śniegiem.';
  return {metric,note,baseline:scores[metric]};
}
export const coachMetric=id=>metrics[id];
export function evaluateCoachPlan(plan,jump) {
  return {...plan,result:metrics[plan.metric].score(jump)};
}
