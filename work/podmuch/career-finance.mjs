export function openLedger(state,label) {
  state.finance=[{season:state.season,week:state.week,label,amount:0,balance:state.budget}];
}

export function book(state,amount,label) {
  if(!amount) return;
  if(!Array.isArray(state.finance)) openLedger(state,'Saldo przeniesione z zapisu');
  state.budget+=amount;
  state.finance.push({season:state.season,week:state.week,label,amount,balance:state.budget});
  if(state.finance.length>160) state.finance.shift();
}
