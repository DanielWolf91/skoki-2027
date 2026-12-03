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

export const careerExchangeRate=4.25;
export const continentalRules='https://assets.fis-ski.com/f/252177/x/898b0ee5d6/cocj-men-2024-e_clean.pdf#page=7';
export const worldCupRules='https://assets.fis-ski.com/f/252177/x/2d9d6fc3b4/wcrglj-men-2024-e_markedup.pdf#page=15';
const continentalEuro=[1058,847,635,423,370,317,265,212];
const worldCupEuro=[15000,11500,9000,7000,6000,5000,4400,4000,3600,3200,3000,2800,2600,2400,2250,
  2100,1950,1800,1650,1500,1400,1300,1200,1100,1000,900,800,700,600,500];
const clubPrizes=[[190,145,100,65],[235,165,110,65],[280,205,130,70]];
const championshipBonuses={world:[60000,40000,25000],olympic:[140000,90000,60000],flying:[45000,30000,18000]};
export const careerPrizeType=(chapter)=>chapter===5?'Premia za medal':chapter<3?'Nagroda klubowa':'Nagroda za konkurs';

export function careerPayout(place,chapter=0,tied=1,medals) {
  if(chapter<3) return clubPrizes[chapter][place===1?0:place&&place<=8?1:place?2:3];
  if(!place) return 0;
  const table=chapter===3?continentalEuro:chapter===4?worldCupEuro:championshipBonuses[medals]??championshipBonuses.world;
  const shared=table.slice(place-1,place-1+tied).reduce((sum,value)=>sum+value,0)/tied;
  return Math.round(shared*(chapter===5?1:careerExchangeRate));
}
