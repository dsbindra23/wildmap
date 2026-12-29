export const legs = [
 ['WM101','SFO','JFK','07:00','15:30',269],
 ['WM102','SFO','MIA','08:00','16:30',237],
 ['WM103','SEA','JFK','07:00','15:20',249],
 ['WM104','SEA','MIA','07:00','16:00',298],
 ['WM201','SFO','DEN','06:00','09:30',69],
 ['WM202','SEA','DEN','06:00','09:45',82],
 ['WM203','DEN','JFK','10:45','16:30',94],
 ['WM204','DEN','MIA','10:45','16:45',79],
 ['WM301','SFO','ORD','06:00','12:00',95],
 ['WM302','SEA','ORD','06:00','12:10',105],
 ['WM303','ORD','JFK','14:30','17:45',88],
 ['WM304','ORD','MIA','14:30','18:40',97]
].map(([id,from,to,start,end,dollars])=>{
 const stamp=(code,time)=>'2027-01-12T'+time+({SFO:'-08',SEA:'-08',DEN:'-07',ORD:'-06'}[code]??'-05')+':00';
 return {id,from,to,depart:stamp(from,start),arrive:stamp(to,end),price:dollars*100,currency:'USD'};
});
