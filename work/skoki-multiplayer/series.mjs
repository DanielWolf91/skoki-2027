export const roomCode=/^(?:[0-9]{4}|[A-HJ-NP-Z2-9]{6})$/;
const cupPoints=[100,80,60,50,45,40,36,32];

export function eventComplete(room,event) {
  return event<room.event||(event===room.event&&['between','finished'].includes(room.status));
}

export function eventStandings(room,event) {
  const rows=room.players.map(player=>{
    const jumps=room.results.filter(row=>row.player===player.id&&(row.event??0)===event);
    const scoring=jumps.filter(row=>row.round>0&&!row.missed);
    const points=Math.round(scoring.reduce((sum,row)=>sum+(row.points??0),0)*10)/10;
    return {...player,jumps,points,competed:scoring.length>0};
  });
  return rankRows(rows);
}

function rankRows(rows) {
  rows.sort((a,b)=>Number(b.competed)-Number(a.competed)||b.points-a.points);
  for(const [index,row] of rows.entries()) {
    const previous=rows[index-1];
    row.place=row.competed?(previous?.competed&&row.points===previous.points?previous.place:index+1):null;
  }
  return rows;
}

export function cupStandings(room) {
  const scores=new Map(room.players.map(player=>[player.id,0]));
  for(let event=0;event<room.hills.length;event++) {
    if(!eventComplete(room,event)) break;
    for(const row of eventStandings(room,event)) {
      if(row.place) scores.set(row.id,scores.get(row.id)+cupPoints[row.place-1]);
    }
  }
  return rankRows(room.players.map(player=>{
    const points=scores.get(player.id);
    return {...player,points,competed:points>0};
  }));
}
