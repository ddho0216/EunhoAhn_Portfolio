/* 안은호 포트폴리오 · 화면 동작
   모든 값은 트래픽 관제 사이트(traffic-event-prep)의 가상 데이터에서 가져왔습니다. */
const MON={"ddos":{"links":[{"id":"IDC_B_FS1_UP2","desc":"분당 → 중앙 백본 (B)","cap":100,"in":[1.18,1.21,1.22,1.23,1.2,1.17,1.21,1.17,1.15,1.19,1.21,1.13,1.14,1.2,6.76,5.69,6.84,7.33,6.59,7.9,1.26,1.19,1.22,1.19,1.25,1.19,1.21,1.26,1.28,1.26,1.24],"out":[3.41,3.42,3.37,3.46,3.35,3.28,3.36,3.22,3.41,3.29,3.42,3.37,3.3,3.38,3.21,3.31,3.33,3.31,3.29,3.38,3.44,3.41,3.44,3.42,3.49,3.42,3.5,3.47,3.61,3.72,3.65],"pin":[1.2,1.23,1.17,1.16,1.1,1.23,1.2,1.13,1.14,1.12,1.17,1.18,1.15,1.15,1.11,1.15,1.21,1.14,1.18,1.21,1.2,1.22,1.22,1.3,1.23,1.14,1.2,1.21,1.18,1.28,1.32],"pout":[3.39,3.43,3.47,3.46,3.33,3.38,3.42,3.33,3.31,3.41,3.36,3.33,3.2,3.33,3.3,3.27,3.33,3.42,3.5,3.42,3.32,3.38,3.4,3.4,3.53,3.48,3.45,3.59,3.74,3.68,3.65]},{"id":"IDC_B_FS1_UP1","desc":"분당 → 중앙 백본 (A)","cap":100,"in":[1.83,1.88,1.84,1.77,1.82,1.77,1.78,1.77,1.66,1.61,1.75,1.7,1.67,1.7,1.78,1.76,1.78,1.77,1.72,1.8,1.8,1.78,1.8,1.85,1.79,1.89,1.89,1.88,1.97,1.85,1.92],"out":[5.13,5.26,5.08,5.05,5.16,5.09,4.78,5.0,5.01,4.95,4.99,4.79,4.69,4.87,5.0,4.66,4.91,4.82,5.01,5.25,5.06,5.1,5.23,5.18,5.2,5.36,5.36,5.4,5.4,5.44,5.64],"pin":[1.86,1.81,1.87,1.81,1.81,1.79,1.79,1.78,1.81,1.81,1.72,1.76,1.79,1.73,1.68,1.71,1.71,1.73,1.73,1.81,1.77,1.85,1.75,1.8,1.83,1.88,1.91,1.85,1.94,1.84,1.98],"pout":[5.17,5.26,5.03,5.16,5.12,5.03,5.07,5.02,5.05,4.85,5.04,5.07,5.0,5.03,4.96,5.07,5.0,4.9,5.12,4.89,5.11,5.07,5.1,5.2,5.15,5.32,5.32,5.3,5.56,5.5,5.61]},{"id":"IDC_A_FS1_UP1","desc":"안산 → 중앙 백본 (Juniper)","cap":100,"in":[1.65,1.58,1.64,1.56,1.62,1.57,1.54,1.57,1.58,1.55,1.54,1.56,1.53,1.55,1.55,1.55,1.56,1.56,1.55,1.58,1.56,1.61,1.6,1.63,1.59,1.63,1.68,1.69,1.73,1.75,1.69],"out":[4.61,4.66,4.67,4.43,4.62,4.46,4.49,4.42,4.33,4.56,4.53,4.46,4.49,4.36,4.4,4.26,4.4,4.49,4.43,4.59,4.67,4.52,4.58,4.7,4.56,4.71,4.65,4.91,4.84,4.95,4.84],"pin":[1.67,1.64,1.61,1.56,1.61,1.56,1.55,1.48,1.49,1.55,1.56,1.59,1.53,1.54,1.47,1.52,1.52,1.57,1.6,1.58,1.57,1.54,1.57,1.63,1.62,1.55,1.66,1.69,1.63,1.73,1.74],"pout":[4.6,4.71,4.65,4.54,4.38,4.53,4.42,4.35,4.42,4.39,4.36,4.26,4.54,4.47,4.52,4.42,4.42,4.46,4.39,4.39,4.52,4.64,4.6,4.58,4.68,4.51,4.64,4.65,4.83,4.79,4.86]}],"t0":"2026-10-29 02:00","n":31},"drop":{"links":[{"id":"IDC_A_FS1_UP1","desc":"안산 → 중앙 백본 (Juniper)","cap":100,"in":[5.75,5.83,6.19,5.99,6.02,6.25,6.26,6.15,6.19,6.16,5.97,6.43,0.12,0.12,0.13,0.13,0.13,0.13,6.46,5.99,6.45,6.54,6.87,6.36,6.61,6.44,6.59],"out":[17.61,16.5,17.32,17.2,17.39,17.61,17.96,17.95,17.9,17.8,17.53,18.2,0.37,0.36,0.37,0.36,0.36,0.36,18.38,18.38,18.32,18.0,19.24,18.68,18.95,18.53,18.61],"pin":[6.06,6.02,6.23,5.85,6.03,6.28,5.87,6.4,5.84,6.19,6.14,6.36,6.21,5.79,6.43,6.45,6.37,6.32,6.5,6.37,6.56,6.53,6.64,6.68,6.37,6.62,6.64],"pout":[16.99,17.04,17.28,17.04,17.16,17.89,17.26,18.15,17.77,17.38,17.2,18.1,17.07,17.68,17.47,17.8,18.37,18.6,18.14,18.6,18.91,18.2,19.14,18.91,18.58,18.84,18.79]},{"id":"IDC_A_FR1_UP1","desc":"안산 → 중앙 백본 (Cisco)","cap":100,"in":[3.97,3.82,3.86,3.73,3.82,3.7,3.96,3.85,3.82,3.78,3.75,3.84,4.02,3.93,3.84,3.99,3.94,4.16,4.04,3.99,4.03,3.96,4.07,4.13,3.97,4.08,4.06],"out":[10.51,11.03,11.06,10.49,11.23,11.01,10.84,10.91,11.12,11.14,11.09,11.13,11.24,11.09,11.47,10.91,11.32,11.39,11.13,11.49,11.44,11.7,11.47,11.86,11.38,11.63,11.59],"pin":[3.83,3.71,3.73,3.78,3.81,3.82,3.71,3.78,3.73,3.76,3.95,3.95,3.8,4.01,3.85,4.01,3.82,3.88,3.82,4.06,4.04,3.95,4.06,4.06,4.12,4.02,4.24],"pout":[10.46,10.47,10.63,10.71,10.47,10.89,10.94,10.48,11.05,11.31,11.17,11.27,11.09,11.17,11.44,11.28,11.43,11.34,11.32,11.49,11.29,11.38,11.67,11.81,11.71,11.96,12.09]},{"id":"IDC_B_FS1_UP1","desc":"분당 → 중앙 백본 (A)","cap":100,"in":[6.67,7.03,6.74,6.49,6.92,6.96,6.77,6.87,6.79,7.05,7.0,6.8,7.03,6.93,7.34,7.26,7.1,7.17,7.36,7.17,7.37,7.53,7.2,7.62,7.61,7.44,7.35],"out":[19.26,19.39,19.49,19.61,19.72,20.05,19.71,19.44,19.77,20.19,19.24,19.31,20.46,20.77,19.71,20.33,20.2,20.32,20.63,20.05,20.2,20.62,20.77,20.45,21.35,20.94,21.05],"pin":[6.78,6.64,6.96,6.91,7.11,7.01,6.83,7.14,6.99,7.1,7.11,6.99,7.05,7.03,6.93,6.72,7.0,7.19,7.37,7.35,7.18,7.14,7.26,7.14,6.97,7.11,7.69],"pout":[19.33,19.31,18.91,19.5,18.81,19.39,19.47,19.87,20.57,20.12,20.54,20.28,20.54,20.9,19.93,19.97,20.63,20.43,20.59,20.48,20.41,21.41,20.37,21.21,21.24,20.45,20.88]}],"t0":"2026-10-21 13:20","n":27},"final":{"links":[{"id":"IDC_B_FS1_UP1","desc":"분당 → 중앙 백본 (A)","cap":100,"in":[12.13,12.13,12.67,12.4,13.1,13.21,12.87,14.38,15.57,15.89,17.29,18.1,18.7,18.99,19.63,19.05,19.34,19.07,19.33,20.11,19.51,18.81,18.41,17.34,19.25,20.42,20.37,20.09,19.86,19.56,20.12,20.41,20.28,19.88,20.36,16.59,15.86,15.48,15.09,14.4,15.15,14.07,13.87],"out":[34.97,33.81,34.02,37.72,38.24,39.29,41.0,47.14,54.73,61.3,67.97,75.64,86.36,83.27,86.41,85.01,84.13,76.64,84.83,88.0,87.97,75.67,67.95,71.08,80.51,87.05,90.27,88.61,88.71,79.65,86.08,88.14,88.97,90.28,86.37,59.71,47.57,43.82,42.41,41.71,40.71,39.23,39.37],"pin":[11.94,12.22,12.14,12.55,12.31,12.72,13.25,13.84,13.93,13.97,13.96,14.1,13.79,14.18,14.35,15.02,15.31,15.37,15.67,15.36,15.05,15.5,15.31,15.92,15.56,15.7,16.02,15.46,16.11,15.17,15.77,15.55,15.83,14.88,14.71,15.45,14.88,14.83,14.45,14.84,14.41,14.18,13.46],"pout":[33.59,34.38,35.1,34.46,36.65,36.58,38.46,38.55,39.59,38.46,39.52,39.35,40.3,42.41,43.09,41.33,42.33,43.05,43.99,42.26,42.68,44.78,42.83,44.34,45.01,45.33,44.87,44.67,45.71,45.11,44.14,44.57,44.64,45.54,44.39,44.39,42.4,42.02,41.78,41.32,40.05,41.28,40.32]},{"id":"IDC_A_FS1_UP1","desc":"안산 → 중앙 백본 (Juniper)","cap":100,"in":[10.89,10.85,11.54,11.45,11.74,11.48,12.69,12.93,13.68,14.56,14.99,15.71,16.89,16.69,16.35,17.52,16.42,16.71,17.66,17.41,17.92,16.4,16.19,16.56,17.17,18.24,18.17,17.56,17.53,17.8,17.72,18.03,18.01,17.68,17.97,15.02,13.27,13.12,12.97,12.53,13.12,12.31,11.92],"out":[31.52,30.96,32.84,33.05,33.6,34.43,35.31,41.72,47.38,54.63,61.9,67.3,72.05,73.93,76.33,75.56,73.9,65.81,77.72,77.2,78.08,66.78,61.08,59.44,69.36,78.92,77.31,80.59,77.34,70.98,79.26,81.63,79.72,78.57,77.43,52.78,42.44,37.74,36.8,36.17,38.12,35.4,35.83],"pin":[10.22,10.81,10.88,10.95,11.31,11.61,11.53,11.55,12.61,12.13,12.04,12.63,12.07,12.41,12.34,13.93,13.09,13.46,13.67,13.77,13.6,13.21,13.98,14.64,13.78,13.95,13.62,13.24,14.12,13.82,13.45,13.69,13.71,13.41,13.91,13.41,13.94,13.31,13.4,13.01,12.56,13.27,12.28],"pout":[29.35,29.19,31.18,31.62,31.75,33.82,32.62,33.59,35.14,34.74,35.33,35.88,36.35,35.16,37.42,37.65,37.84,38.64,37.24,39.04,39.28,40.07,40.73,39.31,40.17,39.9,39.47,39.13,41.02,39.22,40.16,40.34,40.65,40.22,39.87,40.1,39.28,38.34,38.14,37.2,35.88,35.11,34.47]},{"id":"IDC_B_FS2_IX1","desc":"국내 연동(IX)","cap":100,"in":[10.22,10.19,10.11,10.63,11.44,11.43,11.5,12.87,13.31,14.29,13.98,14.99,15.99,15.95,16.76,16.23,16.97,15.36,16.3,16.72,16.58,16.23,15.31,15.24,16.66,17.25,17.42,17.29,16.87,16.13,17.22,16.44,16.96,16.75,16.81,13.95,13.62,12.62,12.18,12.77,12.46,12.18,11.5],"out":[29.27,30.28,30.52,31.04,32.88,32.96,34.84,39.86,46.35,50.29,57.93,62.48,74.25,70.27,75.95,74.24,69.3,65.97,71.33,73.46,74.66,65.34,60.88,59.47,68.36,73.97,75.25,74.55,74.28,67.07,76.92,74.92,75.47,75.52,75.88,50.11,39.75,36.39,36.02,36.7,35.13,33.49,35.68],"pin":[9.76,10.59,10.02,10.7,11.03,11.19,10.77,11.28,11.02,11.9,11.96,11.8,12.16,12.5,12.24,12.59,12.97,12.18,12.77,12.38,13.34,13.21,12.88,12.93,13.52,13.05,13.28,13.3,13.46,13.36,13.42,13.08,12.98,13.95,12.99,12.46,12.73,12.08,12.37,12.23,12.38,11.63,11.38],"pout":[29.25,28.65,30.34,30.06,30.31,31.22,30.9,32.25,32.47,32.72,34.84,33.72,34.81,35.43,34.72,35.75,36.91,35.68,36.58,36.38,37.66,37.17,37.3,38.29,37.76,37.44,38.83,38.02,38.71,38.66,37.46,37.7,36.16,37.33,37.62,36.65,37.0,36.62,35.13,34.7,35.12,33.06,32.41]}],"t0":"2026-10-03 18:30","n":43}};
const D={
 ddos:[1.21,1.17,1.15,1.19,1.21,1.13,1.14,1.2,6.76,5.69,6.84,7.33,6.59,7.9,1.26,1.19,1.22,1.19,1.25,1.19,1.21,1.26,1.28,1.26,1.24],
 ddosp:[1.2,1.13,1.14,1.12,1.17,1.18,1.15,1.15,1.11,1.15,1.21,1.14,1.18,1.21,1.2,1.22,1.22,1.3,1.23,1.14,1.2,1.21,1.18,1.28,1.32],
 drop:[17.32,17.2,17.39,17.61,17.96,17.95,17.9,17.8,17.53,18.2,0.37,0.36,0.37,0.36,0.36,0.36,18.38,18.38,18.32,18,19.24,18.68,18.95,18.53,18.61],
 dropin:[6.19,5.99,6.02,6.25,6.26,6.15,6.19,6.16,5.97,6.43,0.12,0.12,0.13,0.13,0.13,0.13,6.46,5.99,6.45,6.54,6.87,6.36,6.61,6.44,6.59],
 red:[3.45,3.24,3.3,3.31,3.28,3.34,3.23,3.28,3.26,3.42,3.31,3.44,3.2,3.38,3.46,3.44,3.47,3.38,3.47,3.56,3.58,3.67,3.64,3.72,3.8],
 redp:[3.41,3.3,3.23,3.3,3.37,3.25,3.26,3.35,3.25,3.43,3.32,3.37,3.3,3.37,3.5,3.5,3.42,3.36,3.47,3.34,3.59,3.51,3.61,3.64,3.76],
 final:[33.3,32.1,33.6,33.6,33.9,35.1,35,33.8,34,37.7,38.2,39.3,41,47.1,54.7,61.3,68,75.6,86.4,83.3,86.4,85,84.1,76.6,84.8,88,88,75.7,68,71.1,80.5,87,90.3,88.6,88.7,79.6,86.1,88.1,89,90.3,86.4,59.7,47.6,43.8,42.4,41.7,40.7,39.2,39.4,39.5,37.2,37,35.5,36.4,34.9],
 fprev:[32.7,32.2,32.8,33.5,35,33.3,34.2,34.3,35.5,36.2,36.1,37.3,36.8,38.1,40.4,40.3,40.6,40.1,40.1,40.9,42.2,43.4,43.8,44,43.1,44,44,44.3,46.5,43.2,44.7,46.1,43.7,44.4,44.4,44.6,43.2,45,44.8,44.3,42.8,43.2,42,42,43.6,41.3,39.7,40.2,38.3,37.8,37.2,36.9,37.2,36.2,35.3],
 temp:[22.5,22.4,22.3,22.2,22.4,22.5,22.3,22.5,22.4,22.5,22.4,22.4,22.6,22.5,22.6,22.4,22.4,22.3,22.4,22.5,22.4,22.4,22.6,22.6,22.4,22.5,22.4,22.4,22.4,22.5,22.5,23.4,24.4,25.3,26.4,27.4,28.3,29.6,30.3,31.1,32.1,33.1,33.9,33.9,33.8,33.9,34.1,34.1,34,34.2,34.1,33.8,33.9,34,34.1,32.7,31.6,30.1,29,27.7,26.6,25.2,24.1,22.6,22.8,22.6,22.9,22.7,22.6,22.8,22.8,22.6,22.7,22.8,22.8,23,22.9,23,22.9,23.1,22.9,23,23.2,23,23]
};
const $=s=>document.querySelector(s);
const pad=n=>String(n).padStart(2,"0");
const at=(t0,i)=>{const d=new Date(t0.replace(" ","T"));d.setMinutes(d.getMinutes()+Math.round(i*5));return d};
const hmOf=(t0,i)=>{const d=at(t0,i);return pad(d.getHours())+":"+pad(d.getMinutes())};
const mdhmOf=(t0,i)=>{const d=at(t0,i);return pad(d.getMonth()+1)+"/"+pad(d.getDate())+" "+pad(d.getHours())+":"+pad(d.getMinutes())};
const niceMax=v=>{if(v<=0)return 1;const p=Math.pow(10,Math.floor(Math.log10(v))),m=v/p;return([1,1.5,2,2.5,3,4,5,6,8,10].find(x=>x>=m)||10)*p};
const EVENT={final:{a:12,b:35,name:"축구 결승"}};
/* 점들을 지나는 부드러운 곡선. 값 사이를 넘치거나 꺼지지 않게(단조 3차 보간) 그려서 데이터에 없는 굴곡이 생기지 않는다 */
function smooth(P){if(!P.length)return"";const n=P.length;let d=`M${P[0][0].toFixed(1)},${P[0][1].toFixed(1)}`;if(n<2)return d;
  const dx=[],m=[],t=[];for(let i=0;i<n-1;i++){dx[i]=P[i+1][0]-P[i][0];m[i]=dx[i]?(P[i+1][1]-P[i][1])/dx[i]:0}
  t[0]=m[0];t[n-1]=m[n-2];for(let i=1;i<n-1;i++)t[i]=m[i-1]*m[i]<=0?0:3*(dx[i-1]+dx[i])/((2*dx[i]+dx[i-1])/m[i-1]+(dx[i]+2*dx[i-1])/m[i]);
  for(let i=0;i<n-1;i++){const h=dx[i]/3;d+=`C${(P[i][0]+h).toFixed(1)},${(P[i][1]+t[i]*h).toFixed(1)} ${(P[i+1][0]-h).toFixed(1)},${(P[i+1][1]-t[i+1]*h).toFixed(1)} ${P[i+1][0].toFixed(1)},${P[i+1][1].toFixed(1)}`}
  return d}

/* ---------- 탐지 규칙 (사이트 lib.js 규칙을 단순하게 옮김) ---------- */
function detect(key,l,i){
  const a=l.in[i],b=l.out[i],pa=l.pin[i],pb=l.pout[i],u=Math.max(a,b)/l.cap;
  const ev=EVENT[key],inGame=ev&&i>=ev.a&&i<=ev.b;
  if(a>=3*pa&&a>2)return{kind:"crit",chip:"급증",title:`${l.id} in 급증`,msg:`어제 같은 시각 ${pa.toFixed(1)}G → ${a.toFixed(1)}G (${(a/pa).toFixed(1)}배) · 일정에 없음 · DDoS 의심`};
  if(a<.3*pa&&b<.3*pb)return{kind:"crit",chip:"급감",title:`${l.id} in·out 동시 급감`,msg:`out ${pb.toFixed(1)}G → ${b.toFixed(1)}G (평소의 ${Math.round(b/pb*100)}%) · 회선 확인 필요`};
  if(u>=.8)return inGame?{kind:"game",chip:"경기 겹침",title:`${l.id} 사용률 ${Math.round(u*100)}%`,msg:`${ev.name} 시간대라 ‘경기 겹침’으로 분류 · 분산 계획 확인`}:{kind:"crit",chip:"경고",title:`${l.id} 사용률 ${Math.round(u*100)}%`,msg:"용량 80% 초과"};
  return null;
}

/* ---------- 사이트와 같은 모양의 회선 그래프 (t에 소수가 오면 부드럽게 흐름) ---------- */
function drawLink(box,tip,root,l,t,o){
  const w=o.w||400,h=o.h||176,L=38,R=10,T=8,B=20,WIN=o.win,s=t-WIN,ymax=o.ymax;
  const X=i=>L+(i-s)/WIN*(w-L-R),Y=v=>T+(1-v/ymax)*(h-T-B);
  const vAt=(arr,x)=>{const a=Math.max(0,Math.floor(x)),b=Math.min(arr.length-1,a+1),f=x-a;return arr[a]+(arr[b]-arr[a])*Math.max(0,Math.min(1,f))};
  const pts=arr=>{const p=[];for(let i=Math.max(0,Math.floor(s));i<=Math.floor(t);i++)p.push([X(i),Y(arr[i])]);if(t>Math.floor(t))p.push([X(t),Y(vAt(arr,t))]);return p};
  const id="c"+(o.uid||"x");
  let g=`<defs><clipPath id="${id}"><rect x="${L}" y="0" width="${w-L-R}" height="${h}"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5a93d" stop-opacity=".28"/><stop offset="1" stop-color="#e5a93d" stop-opacity="0"/></linearGradient></defs>`;
  for(let k=0;k<=4;k++){const v=ymax*k/4,y=Y(v);g+=`<line x1="${L}" x2="${w-R}" y1="${y}" y2="${y}" stroke="#1f2a33"/><text x="${L-5}" y="${y+4}" text-anchor="end" font-size="10" fill="#7b8a98">${Number.isInteger(v)?v:v.toFixed(1)}</text>`}
  g+=`<g clip-path="url(#${id})">`;
  for(let i=Math.ceil(s);i<=t;i++){if(i%3||X(i)<L+16||X(i)>w-R-16)continue;g+=`<text x="${X(i)}" y="${h-5}" text-anchor="middle" font-size="10" fill="#7b8a98">${hmOf(o.t0,i)}</text>`}
  const ev=o.ev;if(ev&&ev.b>=s&&ev.a<=t){const x1=X(Math.max(ev.a,s)),x2=X(Math.min(ev.b,t));g+=`<rect x="${x1}" y="${T}" width="${Math.max(2,x2-x1)}" height="${h-T-B}" fill="#6ea8d9" opacity=".09"/><text x="${x1+4}" y="${T+11}" font-size="10" fill="#6ea8d9">${ev.name}</text>`}
  const wl=l.cap*.8;if(wl<=ymax)g+=`<line x1="${L}" x2="${w-R}" y1="${Y(wl)}" y2="${Y(wl)}" stroke="#e5604d" stroke-dasharray="4 3" opacity=".85"/><text x="${w-R-2}" y="${Y(wl)-3}" text-anchor="end" font-size="10" fill="#e5604d">80%</text>`;
  const po=pts(l.out),pi=pts(l.in);
  if(po.length>1){g+=`<path d="${smooth(po)}L${po[po.length-1][0]},${Y(0)}L${po[0][0]},${Y(0)}Z" fill="url(#${id}g)"/>`;
    g+=`<path d="${smooth(po)}" fill="none" stroke="#e5a93d" stroke-width="2"/><path d="${smooth(pi)}" fill="none" stroke="#4db6ac" stroke-width="2"/>`;
    const eo=po[po.length-1],ei=pi[pi.length-1];g+=`<circle cx="${eo[0]}" cy="${eo[1]}" r="3.5" fill="#e5a93d"/><circle cx="${ei[0]}" cy="${ei[1]}" r="3.5" fill="#4db6ac"/>`}
  g+=`</g><line class="xh" y1="${T}" y2="${h-B}" stroke="#d6dee6" opacity=".45" style="display:none"/><circle class="co" r="4" fill="#e5a93d" style="display:none"/><circle class="ci" r="4" fill="#4db6ac" style="display:none"/><rect class="ov" x="${L}" y="${T}" width="${w-L-R}" height="${h-T-B}" fill="transparent"/>`;
  box.innerHTML=`<svg viewBox="0 0 ${w} ${h}">${g}</svg>`;
  const svg=box.firstChild,ov=svg.querySelector(".ov"),xh=svg.querySelector(".xh"),co=svg.querySelector(".co"),ci=svg.querySelector(".ci");
  const move=e=>{const r=svg.getBoundingClientRect(),px=(e.clientX-r.left)*(w/r.width);
    const i=Math.min(Math.floor(t),Math.max(Math.ceil(s),Math.round(s+(px-L)/(w-L-R)*WIN)));
    xh.setAttribute("x1",X(i));xh.setAttribute("x2",X(i));xh.style.display="";
    co.setAttribute("cx",X(i));co.setAttribute("cy",Y(l.out[i]));co.style.display="";
    ci.setAttribute("cx",X(i));ci.setAttribute("cy",Y(l.in[i]));ci.style.display="";
    const rIn=`<span class="i">IN&nbsp; ${l.in[i].toFixed(2)} G</span>`,rOut=`<span class="o">OUT ${l.out[i].toFixed(2)} G</span> (${(Math.max(l.out[i],l.in[i])/l.cap*100).toFixed(0)}%)`;
    tip.innerHTML=`2026/${mdhmOf(o.t0,i)}<br>${l.in[i]>l.out[i]?rIn+"<br>"+rOut:rOut+"<br>"+rIn}`;
    tip.style.display="block";const pr=root.getBoundingClientRect();
    let left=e.clientX-pr.left+14;if(left+170>pr.width)left=e.clientX-pr.left-175;
    tip.style.left=left+"px";tip.style.top=Math.max(30,e.clientY-pr.top-20)+"px";o.onHover&&o.onHover(true)};
  ov.addEventListener("pointermove",move);ov.addEventListener("pointerdown",move);
  ov.addEventListener("pointerleave",()=>{xh.style.display=co.style.display=ci.style.display=tip.style.display="none";o.onHover&&o.onHover(false)});
}
const yOf=(l,a,b)=>{let mx=0;for(let i=Math.max(0,a);i<=Math.min(l.in.length-1,b);i++)mx=Math.max(mx,l.in[i],l.out[i]);return mx>=l.cap*.5?l.cap:niceMax(mx*1.15)};

/* ---------- 첫 화면: 그래프 3장이 부드럽게 흐르며 넘어감 ---------- */
(function hero(){
  const SL=[
    {key:"final",tab:"급증 감지",alertAt:12,cls:"game",on:"사용률 86% · 80% 넘음 · 축구 결승 시간대",
      log:{6:["","19:00 사용률 37% · 평소 수준"],12:["b","19:30 사용률 86% · 경기 시작과 함께 급증 → 경기 겹침"],16:["y","19:50 분산 계획대로 진행 중인지 확인"],21:["","20:15 최대 90% · 경고선 위 유지"]}},
    {key:"drop",tab:"트래픽 급감",alertAt:12,cls:"on",on:"out 17.5G → 0.4G · 평소의 2% · 회선 다운 의심",okAt:18,ok:"14:50 트래픽 복구 · 18.4G",
      log:{6:["","13:50 out 17.9G · 평소 수준"],12:["r","14:20 in·out 동시 급감 · 평소의 2%"],13:["y","14:21 회선 상태 · 로그 · 광 신호 세기 확인"],14:["y","14:25 발생 문자 · 연동망 문의"],18:["g","14:50 트래픽 복구 · 완료 문자"]}},
    {key:"ddos",tab:"DDoS 공격",alertAt:14,cls:"on",on:"in 1.1G → 6.8G · 어제 같은 시각의 6.1배 · DDoS 의심",okAt:20,ok:"03:40 블랙홀 후 정상화 · 1.26G",
      log:{8:["","02:40 in 1.2G · 평소 수준"],14:["r","03:10 in 급증 · 어제 같은 시각의 6.1배 · 일정 없음"],15:["y","03:13 발생 문자 · 대상 가상물산"],16:["","03:15 set routing-options static route … discard"],17:["y","03:18 상위 연동망에 블랙홀 요청"],20:["g","03:40 정상화 · 경과 문자"]}}
  ];
  const tabs=$("#hTabs"),wrap=$("#hSlides"),WIN=12,SPEED=1.6,HOLD=10;
  tabs.innerHTML=SL.map((s,k)=>`<button data-k="${k}"><b>0${k+1}</b>${s.tab}<i></i></button>`).join("");
  wrap.innerHTML=SL.map((s,k)=>{const l=MON[s.key].links[0];return `<div class="slide" id="hs${k}">
    <div class="c-head"><b>${l.id}</b>${l.desc} · ${l.cap}G<span class="clock mono"></span></div>
    <div class="alert"><i></i><span>정상 · 감시 중</span></div>
    <div class="c-meta"><div class="o"><span>OUT</span><b class="mono">-</b></div><div class="i"><span>IN</span><b class="mono">-</b></div><div class="u"><span>사용률</span><b class="mono">-</b></div></div>
    <div class="c-body" style="position:relative"><div class="svgbox"></div><div class="tip"></div></div>
    <div class="c-log mono"></div></div>`}).join("");
  let cur=-1,t=0,last=0,hover=false,lines=[],seen=-1,st=0,end=0,ymax=1,vis=true,drawn=0;
  const con=document.querySelector('.console');con.addEventListener('mouseenter',()=>hover=true);con.addEventListener('mouseleave',()=>hover=false);
  new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(con);
  function go(k){
    if(cur>=0&&cur!==k){const old=$("#hs"+cur);old.classList.remove("on");old.classList.add("out");setTimeout(()=>old.classList.remove("out"),650)}
    cur=k;const sl=SL[k],l=MON[sl.key].links[0];st=Math.max(sl.alertAt-8,0);end=sl.alertAt+HOLD;t=st;seen=Math.floor(t)-1;lines=[];
    ymax=sl.key==="final"?l.cap:yOf(l,st-WIN,end);
    const el=$("#hs"+k);el.classList.add("on");el.querySelector(".c-log").innerHTML="";
    const a=el.querySelector(".alert");a.className="alert";a.querySelector("span").textContent="정상 · 감시 중";
    tabs.querySelectorAll("button").forEach((b,j)=>{b.classList.toggle("on",j===k);b.querySelector("i").style.width=j<k?"100%":"0"});
  }
  function frame(now){
    const dt=Math.min(.05,(now-(last||now))/1000);last=now;
    if(!vis||document.hidden){requestAnimationFrame(frame);return}
    if(!hover&&cur>=0){t+=dt*SPEED;if(t>=end+1.2)go((cur+1)%SL.length)}
    if(now-drawn<33){requestAnimationFrame(frame);return}drawn=now;
    if(cur>=0){
      const sl=SL[cur],sc=MON[sl.key],l=sc.links[0],el=$("#hs"+cur),tt=Math.min(t,end),i=Math.floor(tt),fi=tt-i;
      el.querySelector(".clock").textContent=mdhmOf(sc.t0,i);
      const m=el.querySelectorAll(".c-meta b"),lerp=a=>a[i]+(a[Math.min(a.length-1,i+1)]-a[i])*fi;
      m[0].textContent=lerp(l.out).toFixed(1)+"G";m[1].textContent=lerp(l.in).toFixed(1)+"G";m[2].textContent=Math.round(Math.max(lerp(l.in),lerp(l.out))/l.cap*100)+"%";
      drawLink(el.querySelector(".svgbox"),el.querySelector(".tip"),el.querySelector(".c-body"),l,tt,{t0:sc.t0,win:WIN,w:560,h:220,ymax,ev:EVENT[sl.key],uid:"h"+cur});
      while(seen<i){seen++;const a=el.querySelector(".alert");
        if(seen===sl.alertAt){a.className="alert "+sl.cls;a.querySelector("span").textContent=sl.on}
        if(sl.okAt&&seen===sl.okAt){a.className="alert ok";a.querySelector("span").textContent=sl.ok}
        const lg=sl.log[seen];if(lg){lines.push(`<div class="${lg[0]}">${lg[1]}</div>`);el.querySelector(".c-log").innerHTML=lines.slice(-3).join("")}}
      tabs.querySelectorAll("button")[cur].querySelector("i").style.width=Math.min(100,(t-st)/(end+1.2-st)*100)+"%";
    }
    requestAnimationFrame(frame);
  }
  tabs.onclick=e=>{const b=e.target.closest("button");if(b)go(+b.dataset.k)};
  go(0);requestAnimationFrame(frame);
})();

/* ---------- 01 관제 보기: 가상 시계 + 위험이 바로 보이는 알림 ---------- */
(function monitor(){
  const WIN=12;let key="ddos",i=WIN,timer=null,playing=true,hover=false,badge=0,fired={};
  const grid=$("#mGrid"),toasts=$("#mToasts"),mon=$("#mon");
  function build(){grid.innerHTML=MON[key].links.map((l,k)=>`<div class="lc" id="mp${k}"><div class="lh"><span class="led"></span><b>${l.id}</b><span class="st">정상</span></div><div class="lb2"><div class="sub">${l.desc} · ${l.cap}G</div><div class="now"></div><div class="svgbox"></div></div><div class="tip"></div></div>`).join("")}
  function render(){
    const sc=MON[key];$("#mClock").textContent=mdhmOf(sc.t0,i);
    sc.links.forEach((l,k)=>{
      const root=$("#mp"+k);let st=null;for(let j=Math.max(0,i-WIN);j<=i;j++){const r=detect(key,l,j);if(r)st=r}
      root.className="lc"+(st?" "+st.kind:"");root.querySelector(".st").textContent=st?st.chip:"정상";
      root.querySelector(".now").innerHTML=`<span class="o">OUT ${l.out[i].toFixed(1)}G</span><span class="i">IN ${l.in[i].toFixed(1)}G</span><span class="m">${Math.round(Math.max(l.out[i],l.in[i])/l.cap*100)}%</span>`;
      drawLink(root.querySelector(".svgbox"),root.querySelector(".tip"),root,l,i,{t0:sc.t0,win:WIN,ymax:yOf(l,0,sc.n-1),ev:EVENT[key],uid:"m"+k,onHover:h=>hover=h});
      const r=detect(key,l,i);if(r&&!fired[l.id]){fired[l.id]=1;notify(r,mdhmOf(sc.t0,i))}
    });
  }
  function notify(r,t){
    badge++;const b=$("#mBadge");b.textContent=badge;b.style.display="grid";
    const bell=$("#mBell");bell.classList.remove("ring");void bell.offsetWidth;bell.classList.add("ring");
    if(r.kind==="crit"){mon.classList.remove("alarm");void mon.offsetWidth;mon.classList.add("alarm")}
    const el=document.createElement("div");el.className="toast"+(r.kind==="game"?" game":"");
    const go=`<button class="pri" data-case="${key==="ddos"?"ddos":key==="drop"?"link":"game"}">처리 창 열기</button>`;
    el.innerHTML=`<div class="tt"><span class="tag">${r.kind==="game"?"주의":"긴급"}</span>${r.title}<small>${t}</small></div><p>${r.msg}</p><div class="acts">${go}<button>닫기</button></div>`;
    el.querySelectorAll("button:not([data-case])").forEach(x=>x.onclick=()=>el.remove());
    toasts.prepend(el);while(toasts.children.length>2)toasts.lastChild.remove();
  }
  function tick(){if(!playing||hover)return;const n=MON[key].n;if(i>=n-1){setTimeout(()=>{if(i>=n-1&&playing)reset()},3500);return}i++;render()}
  function reset(){i=WIN;fired={};toasts.innerHTML="";mon.classList.remove("alarm");render()}
  function load(k){key=k;badge=0;$("#mBadge").style.display="none";document.querySelectorAll("[data-s]").forEach(b=>b.classList.toggle("on",b.dataset.s===k));build();reset()}
  function start(){clearInterval(timer);timer=setInterval(tick,+$("#mSpeed").value)}
  document.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>load(b.dataset.s));
  $("#mPlay").onclick=()=>{playing=!playing;$("#mPlay").textContent=playing?"❚❚ 멈춤":"▶ 재생"};
  $("#mSpeed").onchange=start;$("#mReset").onclick=reset;
  $("#mBell").onclick=()=>{badge=0;$("#mBadge").style.display="none"};
  load("ddos");
  let started=false;new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started){started=true;start()}}).observe(mon);
})();

/* ---------- 공용 선 그래프 (03·04) ---------- */
function chart(svg,o){
  const W=+svg.viewBox.baseVal.width,H=+svg.viewBox.baseVal.height,L=36,R=10,T=12,B=24,n=o.n;
  const x=i=>L+(W-L-R)*i/(n-1),y=v=>T+(H-T-B)*(1-(v-o.min)/(o.max-o.min));
  let h="";
  o.ticks.forEach(v=>{h+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#273040"/><text x="${L-6}" y="${y(v)+4}" fill="#6b7482" font-size="11" text-anchor="end">${v}${o.unit||""}</text>`});
  (o.xl||[]).forEach(([i,t])=>{h+=`<text x="${x(i)}" y="${H-6}" fill="#6b7482" font-size="11" text-anchor="${i===n-1?"end":i===0?"start":"middle"}">${t}</text>`});
  (o.bands||[]).forEach(b=>{const[a,c,fill,t,tc,ts]=b;h+=`<rect x="${x(a)}" y="${T}" width="${Math.max(0,x(c)-x(a))}" height="${H-T-B}" fill="${fill}"/>`;if(t)h+=`<text x="${(x(a)+x(c))/2}" y="${T+(H-T-B)/2}" fill="${tc||"#fff"}" font-size="${ts||15}" font-weight="800" text-anchor="middle" dominant-baseline="middle">${t}</text>`});
  (o.lines||[]).forEach(([v,c,t])=>{h+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="${c}" stroke-dasharray="4 4"/>${t?`<text x="${W-R}" y="${y(v)-5}" fill="${c}" font-size="11" text-anchor="end">${t}</text>`:""}`});
  (o.series||[]).forEach(s=>{const pts=s.d.map((v,i)=>[x(i),y(v)]),p=smooth(pts);
    if(s.fill)h+=`<path d="${p}L${x(s.d.length-1)},${y(o.min)}L${x(0)},${y(o.min)}Z" fill="${s.fill}"/>`;
    h+=`<path d="${p}" fill="none" stroke="${s.c}" stroke-width="${s.w||2}" ${s.dash?'stroke-dasharray="4 3"':""} stroke-linejoin="round"/>`});
  (o.marks||[]).forEach(([i,c,t,anchor])=>{const a=anchor||"start",dx=a==="end"?-5:5;h+=`<line x1="${x(i)}" x2="${x(i)}" y1="${T}" y2="${H-B}" stroke="${c}" stroke-dasharray="3 3"/><text x="${x(i)+dx}" y="${T+12}" fill="${c}" font-size="12" font-weight="700" text-anchor="${a}">${t}</text>`});
  if(o.dot!=null){const s=o.series[o.series.length-1];h+=`<circle cx="${x(o.dot)}" cy="${y(s.d[o.dot])}" r="4.5" fill="${s.c}" stroke="#0b0e13" stroke-width="2"/>`}
  svg.innerHTML=h;
}
const minis={
 drop:s=>chart(s,{n:25,min:0,max:24,ticks:[0,10,20],unit:"G",xl:[[0,"13:30"],[10,"14:20"],[16,"14:50"],[24,"15:30"]],bands:[[10,15,"rgba(229,83,75,.22)","급감 25분","#ff9b93",17]],series:[{d:D.drop,c:"#e5a93d",fill:"rgba(229,169,61,.08)"},{d:D.dropin,c:"#4db6ac"}]}),
 temp:s=>chart(s,{n:85,min:20,max:36,ticks:[20,25,30,35],unit:"°",xl:[[0,"12:00"],[36,"15:00"],[72,"18:00"]],lines:[[27,"#f0a63a"],[30,"#ff7a45"],[33,"#e5534b"]],series:[{d:D.temp,c:"#e6e9ef",fill:"rgba(229,83,75,.07)"}],marks:[[38,"#ff7a45","30°C 넘음 · 알림 15:10"]]}),
 final:s=>chart(s,{n:55,min:0,max:100,ticks:[0,50,80,100],unit:"%",xl:[[0,"18:00"],[54,"22:30"]],bands:[[18,41,"rgba(90,162,240,.10)"]],lines:[[80,"#e5534b"]],series:[{d:D.fprev,c:"#5d6675"},{d:D.final,c:"#f0a63a",fill:"rgba(240,166,58,.08)"}],marks:[[18,"#9cc6ee","경기 시작 19:30","end"],[41,"#9cc6ee","경기 끝 21:25","start"]]}),
 ddos:s=>chart(s,{n:25,min:0,max:9,ticks:[0,3,6,9],unit:"G",xl:[[0,"02:30"],[8,"03:10"],[14,"03:40"],[24,"04:30"]],bands:[[8,13,"rgba(229,83,75,.2)","공격 25분","#ff9b93",16]],lines:[[3.4,"#8a93a0"]],series:[{d:D.ddosp,c:"#5d6675",dash:1},{d:D.ddos,c:"#4db6ac",fill:"rgba(77,182,172,.1)"}],marks:[[10,"#f0a63a","블랙홀 03:15"]]})
};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&minis[e.target.dataset.k]){minis[e.target.dataset.k](e.target);io.unobserve(e.target)}}),{rootMargin:"0px 0px -10% 0px"});
document.querySelectorAll(".mini").forEach(s=>io.observe(s));

const kio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,to=+el.dataset.count,t0=performance.now();
  (function f(t){const p=Math.min(1,(t-t0)/900);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0);kio.unobserve(el)}));
document.querySelectorAll("[data-count]").forEach(e=>kio.observe(e));
addEventListener("scroll",()=>$("#top").classList.toggle("solid",scrollY>40),{passive:true});

/* ---------- 04 시나리오 4개 (카드를 누르면 가운데 플레이어와 자리가 바뀜) ---------- */
const sms=(center,title,st,rows)=>`<div class="bl">휴대폰 미리보기 · ${st} 문자</div><div class="sms">[TEP IDC]
[Web발신]
[주의_${center}_${st}] ${title}

${rows.map(r=>"■ "+r).join("\n")}</div>`;
const tm=(dev,lines)=>`<div class="bl">터미널 · ${dev}</div><div class="term mono">${lines}</div>`;
const gate=(t,rows,ok)=>`<div class="bl">근무자 확인 요청</div><div class="gate"><div class="gt">${t}</div><dl>${rows.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl><div class="gb"><span class="ok">${ok||"승인"}</span><span>거절</span><span>직접 하기</span></div></div>`;
const DDOS_SMS=st=>sms("분당","DDoS 공격 수신",st,["대상 : 가상물산(198.51.100.77)",`일시 : 10/29 03:10 ~${st==="완료"?" 03:40":""}`,"원인 : DDoS 공격 (TCP SYN)","공격량 : 최대 7.9Gbps",...(st==="발생"?[]:["조치 : 03:15 블랙홀, 03:18 상위망 요청"]),`서비스영향 : ${st==="발생"?"확인 중":"대상 IP 접속 불가 (블랙홀)"}`]);
const SC={
 ddos:{name:"DDoS 공격 수신",head:"DDoS 공격, 알림부터 블랙홀 해제까지",tags:["10단계","IDC_B_FS1_UP2"],img:"09-live-ddos",desc:"새벽 급증 → 블랙홀 → 상위망 요청 → 해제 예약",cl:"IN 트래픽 (Gbps) · 점선 = 어제 같은 시각",
  chart:(svg,p,k)=>chart(svg,{n:25,min:0,max:9,ticks:[0,3,6,9],xl:[[0,"02:30"],[8,"03:10"],[14,"03:40"],[24,"04:30"]],lines:[[3.4,"#5d6675","어제의 3배"]],marks:[[8,"#ff6b5e","급증"],...(k>=5?[[10,"#f0a63a","블랙홀"]]:[])],series:[{d:D.ddosp,c:"#5d6675",dash:1},{d:D.ddos.slice(0,p.i+1),c:"#4db6ac",fill:"rgba(77,182,172,.1)"}],dot:p.i}),
  steps:[
   {t:"03:10",i:8,h:"급증 알림 확인",d:"새벽 3시 10분, IDC_B_FS1_UP2의 in이 어제 같은 시각 1.1G에서 6.8G로 뛰었습니다. 3배를 넘으면 바로 빨간 알림이 뜹니다.",box:`<div class="bl">알림</div><ul class="check"><li class="r">IDC_B_FS1_UP2 · in 급증</li><li>어제 같은 시각 1.11G → 6.76G</li><li>6.1배 · 기준 3배</li><li class="x">원인 아직 모름</li></ul>`},
   {t:"03:11",i:8,h:"이벤트 일정인지 확인",d:"경기나 행사 때문에 오른 거라면 공격이 아닙니다. 일정표와 먼저 맞춰 봅니다.",box:`<div class="bl">일정 조회 · 10/29 03:00 전후</div><ul class="check"><li class="x">경기 · 행사 일정 없음</li><li class="x">작업 공지 없음</li><li>새벽 시간대 · 한 회선만 급증</li></ul><p style="color:#f0a63a;margin:10px 0 0">→ 공격 의심으로 판단</p>`},
   {t:"03:12",i:9,h:"대상 · 유형 · 공격량 파악",d:"어느 고객사 IP로 몰리는지, 어떤 종류의 패킷인지 확인합니다.",box:`<div class="bl">공격 구성 · 03:15 기준</div><div class="bars"><div>TCP SYN<i><b style="width:95%"></b></i>95%</div><div>목적지 443<i><b style="width:91%"></b></i>91%</div><div>60~80바이트<i><b style="width:93%"></b></i>93%</div><div>출발지 대역<i><b style="width:54%;background:#5aa2f0"></b></i>4,800개</div></div><p style="color:#97a0ae;margin:8px 0 0">대상: 가상물산 198.51.100.77</p>`},
   {t:"03:13",i:9,h:"발생 문자 보내기",d:"알림 후 8분 안에 보내야 합니다. 양식에 대상·시각·공격량이 자동으로 채워집니다.",box:DDOS_SMS("발생")},
   {t:"03:14",i:10,h:"차단 방법 고르기",d:"클린존에 가입한 고객이면 공격만 걸러 내고, 아니면 블랙홀로 대상 IP를 통째로 막습니다.",box:`<div class="bl">차단 방법</div><div class="cmp"><div><b>클린존</b><span>공격만 걸러 내고 정상 트래픽은 전달. 가입 고객만</span></div><div class="pick"><b>블랙홀 ✓</b><span>대상 IP로 가는 트래픽 전부 버림. 대상도 접속 불가</span></div></div><p style="color:#97a0ae;margin:10px 0 0">가상물산: 클린존 미가입 → 블랙홀</p>`},
   {t:"03:15",i:10,h:"우리 장비에서 블랙홀",d:"대상 IP 하나만 버리도록 경로를 넣습니다.",box:tm("IDC_B_FS1 (Juniper)",`<span class="p">admin@IDC_B_FS1#</span> set routing-options static route 198.51.100.77/32 discard
<span class="p">admin@IDC_B_FS1#</span> show | compare
<span class="c">+ route 198.51.100.77/32 discard;</span>
<span class="p">admin@IDC_B_FS1#</span> commit
commit complete`)},
   {t:"03:18",i:11,h:"상위 연동망에 블랙홀 요청",d:"우리 장비에서 버려도 회선까지는 공격이 들어옵니다. 들어오기 전에 막아 달라고 상위 사업자에 요청합니다.",box:`<div class="bl">요청 메일</div><div class="term">제목: [TEP IDC] 블랙홀 요청 198.51.100.77/32

대상: 198.51.100.77/32
커뮤니티: 65535:666 (RFC 7999 표준 블랙홀)
사유: DDoS 공격 수신, 최대 7.9Gbps
요청: 해당 IP 블랙홀 적용 부탁드립니다.</div>`},
   {t:"03:25",i:12,h:"경과 문자",d:"완료 전까지는 항상 '경과'로 보냅니다. 완료는 정말 다 끝났을 때만 씁니다.",box:DDOS_SMS("경과")},
   {t:"03:40",i:24,h:"정상화 확인 · 완료 문자",d:"회선 in이 평소 수준(1.26G)으로 돌아왔습니다. 블랙홀은 바로 풀지 않고 유지합니다.",box:DDOS_SMS("완료")},
   {t:"+48h",i:24,h:"블랙홀 해제 알림 설정",d:"공격이 다시 올 수 있어서 24~48시간 뒤에 풉니다. 잊지 않도록 해제 예정 시각을 알림에 걸어 둡니다.",box:`<div class="bl">내 업무 · 알림</div><ul class="check"><li>10/31 03:15 블랙홀 해제 예정</li><li>해제 전 트래픽 다시 확인</li><li>상위망 블랙홀도 함께 해제 요청</li><li class="x">시각이 지나면 "확인 필요"로 바뀌고 배지 숫자가 늘어남</li></ul>`}]},
 link:{name:"업링크 회선 다운",head:"안산 업링크 회선 다운, 원인 찾기부터 복구까지",tags:["9단계","IDC_A_FS1_UP1"],img:"10-live-linkdown",desc:"회선 확인 → 광값·CRC → 연동망 문의 → 원인별 조치",cl:"OUT / IN 트래픽 (Gbps)",
  chart:(svg,p,k)=>chart(svg,{n:25,min:0,max:24,ticks:[0,10,20],xl:[[0,"13:30"],[10,"14:20"],[16,"14:50"],[24,"15:30"]],marks:[[10,"#ff6b5e","다운"],...(k>=7?[[16,"#6fd3a0","복구"]]:[])],series:[{d:D.dropin.slice(0,p.i+1),c:"#4db6ac"},{d:D.drop.slice(0,p.i+1),c:"#e5a93d",fill:"rgba(229,169,61,.08)"}],dot:p.i}),
  steps:[
   {t:"14:20",i:10,h:"어느 장비·회선인지 확인",d:"알림이 오면 먼저 회선 설명을 봅니다. 관리자가 내린 건지(Admin) 선이 끊긴 건지(Link) 구분합니다.",box:tm("IDC_A_FS1 (Juniper)",`<span class="p">admin@IDC_A_FS1&gt;</span> show interfaces descriptions
Interface  Admin Link Description
xe-0/0/0   up    <span class="r">down</span> IDC_A_FS1_UP1 → 중앙 백본
xe-0/0/1   up    up   IDC_A_FS1_PAIR1
xe-0/0/4   up    up   가상물산 10G`)},
   {t:"14:21",i:10,h:"다운 전·후 트래픽 읽기",d:"그래프 값으로 영향 범위를 확인합니다.",box:`<div class="bl">그래프 값</div><ul class="check"><li class="r">out 18.2G → 0.37G (평소의 2%)</li><li class="r">in 6.4G → 0.12G</li><li>in·out 동시 급감 → 회선 문제 가능성 큼</li></ul>`},
   {t:"14:24",i:11,h:"발생 문자 보내기",d:"회선과 트래픽을 파악하면 기한 8분 안에 발생 문자를 보냅니다.",box:sms("안산","업링크 회선 다운","발생",["대상 : IDC_A_FS1 xe-0/0/0 (IDC_A_FS1_UP1)","일시 : 10/21 14:20 ~","원인 : 확인 중","서비스영향 : 확인 중","VOC : 파악중"])},
   {t:"14:25",i:11,h:"광 신호 세기 · CRC 확인",d:"빛이 들어오는지, 오류가 쌓이는지 봅니다.",box:tm("IDC_A_FS1 (Juniper)",`<span class="p">admin@IDC_A_FS1&gt;</span> show interfaces diagnostics optics xe-0/0/0
  Laser rx power   : <span class="r">-40.00 dBm</span>
  Laser tx power   : -2.31 dBm
<span class="c"># 정상 범위 약 -14.4 ~ +0.5 dBm → 빛이 안 들어옴</span>
<span class="p">admin@IDC_A_FS1&gt;</span> show interfaces extensive xe-0/0/0 | match CRC
  CRC/Align errors: 0`)},
   {t:"14:26",i:12,h:"ARP · ping 확인",d:"상대 장비와 연결이 되는지 확인합니다.",box:tm("IDC_A_FS1 (Juniper)",`<span class="p">admin@IDC_A_FS1&gt;</span> show arp | match xe-0/0/0
<span class="c">(결과 없음)</span>
<span class="p">admin@IDC_A_FS1&gt;</span> ping 10.100.1.2 rapid count 100
100 packets transmitted, 0 packets received, <span class="r">100% packet loss</span>`)},
   {t:"14:28",i:12,h:"연동망에 3가지 문의",d:"우리 쪽 확인이 끝나면 상대 쪽 작업·구간·보안 이슈를 묻습니다.",box:`<div class="bl">연동망 문의 결과</div><ul class="check"><li class="r">NOC 작업: 있음 · 상대 센터 포트 점검 (사전 공지 누락)</li><li class="x">구간 이슈: 없음</li><li class="x">보안 이슈: 없음</li></ul>`},
   {t:"14:30",i:13,h:"원인 판단 · 조치",d:"사이트에서는 원인 3가지 중 하나를 고르면 조치와 문자 내용이 달라집니다.",box:`<div class="bl">복구 원인 (사이트에서 선택)</div><div class="cmp three"><div class="pick"><b>상대 구간 작업 ✓</b><span>작업이 끝나면 자동 복구 → 대기</span></div><div><b>일시적인 오류</b><span>자동 복구 후 재발 감시</span></div><div><b>광 케이블·SFP 고장</b><span>현장에 예비 SFP 교체 요청</span></div></div>`},
   {t:"14:50",i:16,h:"복구 확인",d:"그래프가 돌아오면 광값과 ping을 다시 봅니다.",box:tm("IDC_A_FS1 (Juniper)",`<span class="p">admin@IDC_A_FS1&gt;</span> show interfaces diagnostics optics xe-0/0/0
  Laser rx power   : -3.12 dBm
<span class="p">admin@IDC_A_FS1&gt;</span> ping 10.100.1.2 rapid count 100
100 packets transmitted, 100 packets received, 0% packet loss`)},
   {t:"14:52",i:24,h:"완료 문자",d:"복구를 확인한 뒤에만 완료 문자를 보냅니다.",box:sms("안산","업링크 회선 다운","완료",["대상 : IDC_A_FS1 xe-0/0/0 (IDC_A_FS1_UP1)","일시 : 10/21 14:20 ~ 14:50","원인 : 상대 센터(IDC_S_FS1) 구간 작업","조치 : 상대 구간 작업 종료로 자동 복구","서비스영향 : 30분간 우회 경로로 전달","VOC : 없음"])}]},
 red:{name:"이중화로 무사히 넘기기",head:"장비가 꺼져도 짝 장비가 받아 내는 과정",tags:["9단계","IDC_B_FS7 ↔ FS8"],img:"11-live-redundancy",desc:"장비 전원 꺼짐 → 짝 장비 확인 → 고객 영향 없음",cl:"분당 업링크 OUT (Gbps) · 점선 = 어제 같은 시각",
  chart:(svg,p,k)=>chart(svg,{n:25,min:0,max:6,ticks:[0,2,4,6],xl:[[0,"02:30"],[8,"03:10"],[16,"03:50"],[24,"04:30"]],bands:[[8,Math.min(16,Math.max(8,p.i)),"rgba(229,83,75,.16)",p.i>=11?"FS7 꺼짐":"","#ff9b93",13]],series:[{d:D.redp,c:"#5d6675",dash:1},{d:D.red.slice(0,p.i+1),c:"#e5a93d",fill:"rgba(229,169,61,.08)"}],dot:p.i}),
  steps:[
   {t:"03:13",i:8,h:"꺼진 장비에 접속 시도",d:"새벽 3시 10분, IDC_B_FS7 장비 알림. 접속해 보니 응답이 없습니다.",box:tm("IDC_B_FS7 (Juniper)",`<span class="p">admin@jump&gt;</span> ssh IDC_B_FS7
<span class="r">ssh: connect to host IDC_B_FS7: Connection timed out</span>
<span class="c"># 전원 모듈 고장(가정)으로 장비가 꺼짐</span>`)},
   {t:"03:14",i:9,h:"짝 장비에서 같은 명령",d:"이중화 짝인 IDC_B_FS8에 들어가 고객 회선을 확인합니다.",box:tm("IDC_B_FS8 (Juniper)",`<span class="p">admin@IDC_B_FS8&gt;</span> show interfaces descriptions
Interface  Admin Link Description
xe-0/0/2   up    <span class="r">down</span> IDC_B_FS8_PAIR1 (짝 연결)
xe-0/0/4   up    up   가상물산 10G
xe-0/0/5   up    up   예시미디어 10G
xe-0/0/6   up    up   샘플게임즈 1G`)},
   {t:"03:15",i:10,h:"꺼지기 전·후 트래픽 비교",d:"짝 장비가 같은 고객 회선을 받아서 트래픽이 거의 같습니다.",box:`<div class="bl">트래픽 비교</div><ul class="check"><li>03:05 3.28G → 03:15 3.31G (+0.9%)</li><li>고객 회선 모두 FS8로 전달 중</li><li>→ 고객 영향 없음</li><li class="r">이중화가 없었다면 이 장비의 고객 회선이 모두 끊김</li></ul>`},
   {t:"03:16",i:10,h:"발생 문자 (고객 영향 없음)",d:"영향이 없어도 장비 장애는 전파합니다.",box:sms("분당","IDC_B_FS7 장비 전원 꺼짐 (고객 영향 없음)","발생",["대상 : IDC_B_FS7(IDC_B_R07)","일시 : 10/27 03:10 ~","원인 : 전원 이상","서비스영향 : 없음 (짝 장비 FS8 정상)","VOC : 없음"])},
   {t:"03:18",i:11,h:"조장 보고 · 전원 모듈 교체 요청",d:"교체는 사람이 해야 해서 요청만 올립니다.",box:`<div class="bl">교체 요청 (티켓)</div><ul class="check"><li>IDC_B_FS7 전원 모듈 · IDC_B_R07</li><li>현장 인력 투입 요청</li><li class="r">지금은 FS8 한 대로 버티는 중</li></ul>`},
   {t:"03:25",i:13,h:"짝 장비 ping 확인",d:"한 대로 버티는 동안 FS8이 괜찮은지 계속 봅니다.",box:tm("IDC_B_FS8 (Juniper)",`<span class="p">admin@IDC_B_FS8&gt;</span> ping 10.100.0.1 rapid count 100
100 packets transmitted, 100 packets received, 0% packet loss`)},
   {t:"03:50",i:16,h:"전원 복구 → 회선 목록 확인",d:"전원 모듈 교체로 FS7이 다시 켜졌습니다.",box:tm("IDC_B_FS7 (Juniper)",`<span class="p">admin@IDC_B_FS7&gt;</span> show interfaces descriptions
xe-0/0/2   up    up   IDC_B_FS7_PAIR1 (짝 연결)
xe-0/0/4   up    up   가상물산 10G
xe-0/0/5   up    up   예시미디어 10G`)},
   {t:"03:53",i:17,h:"두 장비 · 짝 연결 전체 확인",d:"복구 3분 뒤 전체 상태를 다시 봅니다.",box:`<div class="bl">짝 장비 상태</div><ul class="check"><li>IDC_B_FS7 정상</li><li>IDC_B_FS8 정상</li><li>짝 연결(PAIR1) Up</li></ul>`},
   {t:"03:55",i:24,h:"완료 문자",d:"전체 정상을 확인한 뒤에 보냅니다.",box:sms("분당","IDC_B_FS7 장비 전원 꺼짐 (고객 영향 없음)","완료",["대상 : IDC_B_FS7(IDC_B_R07)","일시 : 10/27 03:10 ~ 03:50","원인 : 전원 모듈 고장","조치 : 전원 모듈 교체","서비스영향 : 없음","VOC : 없음"])}]},
 auto:{name:"자동 대응 (규칙 기반)",head:"같은 DDoS를 규칙표대로 자동 진행, 위험한 일은 사람이 확인",tags:["7단계","사람 확인 포함"],img:"16-soar",desc:"규칙표대로 자동 진행, 차단·문자는 근무자 승인 뒤에만",cl:"IN 트래픽 (Gbps)",
  chart:(svg,p,k)=>chart(svg,{n:25,min:0,max:9,ticks:[0,3,6,9],xl:[[0,"02:30"],[8,"03:10"],[14,"03:40"],[24,"04:30"]],lines:[[3.4,"#5d6675","어제의 3배"]],marks:[[8,"#ff6b5e","자동 감지"],...(k>=3?[[10,"#f0a63a","승인 후 블랙홀"]]:[])],series:[{d:D.ddos.slice(0,p.i+1),c:"#4db6ac",fill:"rgba(77,182,172,.1)"}],dot:p.i}),
  steps:[
   {t:"03:10",i:8,h:"조건 감지 → 규칙 찾기",d:"in이 어제의 3배를 넘고 일정이 없으면 'DDoS 의심' 규칙이 걸립니다. AI 호출 없이 규칙표로만 움직입니다.",box:`<div class="bl">규칙표 (조건 → 행동)</div><ul class="check"><li>in ≥ 어제의 3배 → 급증 알림</li><li>+ 일정 없음 → DDoS 의심</li><li>+ 클린존 미가입 → 블랙홀 제안</li><li class="x">차단·문자 발송은 항상 사람 확인</li></ul>`},
   {t:"03:10",i:8,h:"맥락 붙이기",d:"대상 IP, 고객사, 클린존 가입 여부를 자동으로 찾아 붙입니다.",box:`<div class="bl">자동 조회</div><ul class="check"><li>대상: 198.51.100.77 (가상물산)</li><li>공격: TCP SYN 95% · 최대 7.9Gbps</li><li>클린존: 미가입</li><li>일정: 없음</li></ul>`},
   {t:"03:11",i:9,h:"발생 문자 · 확인 요청",d:"초안은 자동으로 만들지만 보내기 전에 근무자가 확인합니다.",box:gate("발생 문자를 보낼까요?",[["받는 곳","고객사 · 내부 전파"],["내용","[주의_분당_발생] DDoS 공격 수신"],["영향","보낸 뒤에는 되돌릴 수 없음"]],"보내기")},
   {t:"03:12",i:10,h:"블랙홀 · 확인 요청",d:"명령·근거·영향·되돌리는 방법을 같이 보여 주고 승인을 받습니다.",box:gate("블랙홀 차단을 실행할까요?",[["어디서","IDC_B_FS1"],["명령","set routing-options static route 198.51.100.77/32 discard"],["되돌리기","delete routing-options static route 198.51.100.77/32"],["영향","이 IP로 가는 정상 접속도 끊김 (24~48시간 유지)"]])},
   {t:"03:14",i:11,h:"상위 연동망 요청 · 확인 요청",d:"외부 조직에 보내는 요청도 사람이 확인합니다.",box:gate("상위 연동망에 블랙홀을 요청할까요?",[["어디로","상위 연동망 (외부 조직)"],["내용","198.51.100.77/32 · 커뮤니티 65535:666"],["영향","주소를 잘못 보내면 다른 고객 IP까지 막힘"]],"요청")},
   {t:"03:40",i:24,h:"정상화 감지 · 완료 문자",d:"트래픽이 평소로 돌아오면 완료 문자 초안을 만들고 확인을 받습니다.",box:gate("완료 문자를 보낼까요?",[["받는 곳","고객사 · 내부 전파"],["내용","[주의_분당_완료] DDoS 공격 수신 · 블랙홀 유지"],["근거","in 1.26G · 평소 수준"]],"보내기")},
   {t:"03:41",i:24,h:"감사 기록",d:"누가 언제 무엇을 승인했는지 모두 남깁니다. 기한이 지나도 자동으로 실행하지 않습니다.",box:`<div class="bl">감사 기록</div><div class="term mono">03:10 규칙 DDoS-1 감지 (자동)
03:11 발생 문자 · 근무자 승인
03:12 블랙홀 실행 · 근무자 승인
03:14 상위망 요청 · 근무자 승인
03:40 완료 문자 · 근무자 승인</div>`}]}
};
const WHO={a:["auto","자동","사이트가 자동으로 처리합니다."],c:["check","사람 확인","초안·명령은 자동으로 준비되고, 실행·발송은 제가 확인하고 승인합니다."],h:["human","사람","제가 직접 판단하거나 외부에 연락합니다."]};
const WMAP={"ddos": "a a a c h c h c c a", "link": "a a c a a h h a c", "red": "a a a c h a a a c", "auto": "a a c c c c a"};
Object.keys(WMAP).forEach(k=>WMAP[k].split(" ").forEach((w,i)=>{if(SC[k].steps[i])SC[k].steps[i].w=w}));
let SK="ddos",cur=0,ptimer=null;
function renderOthers(){const T=$("#pTabs");T.innerHTML=Object.keys(SC).filter(k=>SC[k].img).map(k=>`<button data-sc="${k}" class="${k===SK?"on":""}">${SC[k].name}</button>`).join("");const c={a:0,c:0,h:0};SC[SK].steps.forEach(s=>c[s.w||"a"]++);$("#pCnt").innerHTML=`이 장애: 자동 ${c.a} · 사람 확인 ${c.c} · 사람 ${c.h}`;return;$("#others").innerHTML=Object.keys(SC).filter(k=>k!==SK&&SC[k].img).map(k=>{const s=SC[k];return `<button class="oth" data-sc="${k}"><img src="img/${s.img}.jpg" alt="${s.name} 화면" loading="lazy"><div><b>${s.name}<em>여기서 재생 ↑</em></b><span>${s.desc}</span></div></button>`}).join("")}
function loadSC(k,scroll){
  if(!SC[k])return;const pl=$("#player");play(false);pl.classList.add("swap");
  setTimeout(()=>{SK=k;const s=SC[k];$("#pTitle").textContent=s.name;$("#pTag1").textContent=s.tags[0];$("#pTag2").textContent=s.tags[1];$("#sHead").textContent=s.head;$("#pCl").textContent=s.cl;
    $("#pSteps").innerHTML=s.steps.map((p,j)=>`<button data-k="${j}"><span class="n">${j+1}</span><span>${p.h}<span class="wtag ${WHO[p.w||"a"][0]}">${WHO[p.w||"a"][1]}</span><small class="mono">${p.t}</small></span></button>`).join("");
    show(0);renderOthers();pl.classList.remove("swap")},220);
  if(scroll)$("#scenario").scrollIntoView({behavior:"smooth"});
}
function show(k){
  const S=SC[SK].steps;cur=(k+S.length)%S.length;const p=S[cur];
  document.querySelectorAll("#pSteps button").forEach((b,j)=>b.className=j<cur?"done":j===cur?"on":"");
  $("#pSt").textContent=`단계 ${cur+1} / ${S.length} · ${p.t}`;const w=WHO[p.w||"a"];$("#pWho").innerHTML=`<span class="wtag ${w[0]}">${w[1]}</span> ${w[2]}`;$("#pH").textContent=p.h;$("#pD").textContent=p.d;$("#pBox").innerHTML=p.box;
  $("#pBar").style.width=((cur+1)/S.length*100)+"%";SC[SK].chart($("#pChart"),p,cur);
}
function play(on){clearInterval(ptimer);ptimer=null;$("#pPlay").textContent=on?"❚❚ 멈춤":"▶ 재생";if(on){ptimer=setInterval(()=>{if(cur===SC[SK].steps.length-1)return play(false);show(cur+1)},1600)}}
$("#pSteps").addEventListener("click",e=>{const b=e.target.closest("button");if(b){play(false);show(+b.dataset.k)}});
$("#pPrev").onclick=()=>{play(false);show(cur-1)};$("#pNext").onclick=()=>{play(false);show(cur+1)};
$("#pPlay").onclick=()=>{if(ptimer)play(false);else{if(cur===SC[SK].steps.length-1)show(0);play(true)}};
$("#pTabs").addEventListener("click",e=>{const b=e.target.closest("[data-sc]");if(b)loadSC(b.dataset.sc)});
document.addEventListener("click",e=>{const a=e.target.closest("[data-go]");if(a){e.preventDefault();loadSC(a.dataset.go,true)}});
loadSC("ddos",false);

/* ---------- 05 터미널 연습 (사이트 연습 모드를 옮김, 출력은 전부 가상) ---------- */
(function practice(){
  const V={
   juniper:{name:"Juniper",dev:"IDC_B_FS1",pr:"연습@IDC_B_FS1>",groups:[
    ["1. 회선 상태",[["show interfaces descriptions","포트별 Up/Down과 회선 이름"],["show interfaces terse","포트 상태와 IP를 짧게"]]],
    ["2. 광값 · CRC",[["show interfaces diagnostics optics xe-0/0/0","빛이 들어오는지 (수신 dBm)"],["show interfaces extensive xe-0/0/0 | match CRC","선로 오류가 쌓이는지"]]],
    ["3. 로그",[["show log messages | last 10","최근 장비 로그"],["show chassis alarms","장비 경보"]]],
    ["4. IP · 연결",[["show arp","연결된 상대 장비 MAC·IP"],["ping 10.100.1.2 rapid count 5","상대와 통신되는지"],["show bgp summary","BGP 이웃 상태"]]],
    ["5. 설정",[["show configuration routing-options","정적 경로 설정"]]],
    ["위험 명령 (실행 안 됨)",[["clear log messages","로그 지우기"],["request system reboot","장비 재부팅"]],1]],
    out:{
     "show interfaces descriptions":"Interface       Admin Link Description\nxe-0/0/0        up    up   IDC_B_FS1_UP1 → IDC_S_FS1 (중앙 백본 A)\nxe-0/0/1        up    up   IDC_B_FS1_UP2 → IDC_S_FS2 (중앙 백본 B)\nxe-0/0/2        up    up   IDC_B_FS1_PAIR1 → IDC_B_FS2\nxe-0/0/4        up    up   가상물산 10G\nxe-0/0/5        up    up   예시미디어 10G\nxe-0/0/6        up    down 샘플게임즈 1G (미사용)\nxe-0/0/7        down  down 예비 (관리자 down)",
     "show interfaces terse":"Interface        Admin Link Proto    Local\nxe-0/0/0         up    up   inet     10.100.1.1/30\nxe-0/0/1         up    up   inet     10.100.1.5/30\nxe-0/0/2         up    up   inet     10.100.9.1/30\nxe-0/0/4         up    up\nxe-0/0/5         up    up\nxe-0/0/6         up    down\nxe-0/0/7         down  down",
     "show interfaces diagnostics optics xe-0/0/0":"Physical interface: xe-0/0/0\n    Laser bias current          :  32.410 mA\n    Laser output power          :  0.5880 mW / -2.31 dBm\n    Module temperature          :  38 degrees C\n    Receiver signal average optical power : 0.4875 mW / -3.12 dBm\n# 10G LR 정상 수신 범위 약 -14.4 ~ +0.5 dBm → 정상",
     "show interfaces extensive xe-0/0/0 | match CRC":"    CRC/Align errors: 0, FIFO errors: 0\n# 0이면 정상. 계속 늘면 광 케이블·SFP 점검",
     "show log messages | last 10":"Oct 22 20:41:07 IDC_B_FS1 mib2d: SNMP_TRAP_LINK_UP: ifIndex 528, ifName xe-0/0/4\nOct 22 20:41:02 IDC_B_FS1 mib2d: SNMP_TRAP_LINK_DOWN: ifIndex 528, ifName xe-0/0/4\nOct 22 18:02:44 IDC_B_FS1 sshd: Accepted keyboard-interactive for (가상 계정)\nOct 22 09:00:11 IDC_B_FS1 rpd: BGP peer 10.100.1.2 (External AS 64510) Established",
     "show chassis alarms":"No alarms currently active",
     "show arp":"MAC Address       Address         Interface\n00:11:22:3a:aa:01 10.100.1.2      xe-0/0/0.0\n00:11:22:3b:aa:02 10.100.1.6      xe-0/0/1.0\n00:11:22:4c:aa:03 10.100.9.2      xe-0/0/2.0\nTotal entries: 3",
     "ping 10.100.1.2 rapid count 5":"PING 10.100.1.2: 56 data bytes\n!!!!!\n--- 10.100.1.2 ping statistics ---\n5 packets transmitted, 5 packets received, 0% packet loss\nround-trip min/avg/max = 0.412/0.488/0.611 ms",
     "show bgp summary":"Groups: 2 Peers: 2 Down peers: 0\nPeer            AS      InPkt  OutPkt  State|#Active/Received\n10.100.1.2      64510   88213   88190  Establ  42/42\n10.100.1.6      64510   88207   88195  Establ  41/42",
     "show configuration routing-options":"static {\n    route 0.0.0.0/0 next-hop 10.100.1.2;\n    route 100.0.0.0/24 next-hop 10.100.1.6;\n}"},
    danger:{"clear log messages":"실제 장비라면 장비 로그가 전부 지워집니다. 장애 원인을 나중에 확인할 수 없게 되므로 운영 중에는 치지 않습니다.","request system reboot":"실제 장비라면 장비가 재부팅되고, 이 장비를 지나는 모든 회선이 몇 분간 끊깁니다. 짝 장비가 없다면 고객 장애로 이어집니다.","clear interfaces statistics all":"실제 장비라면 모든 포트의 오류 카운터가 0이 됩니다. CRC가 늘고 있었는지 비교할 수 없게 됩니다."}},
   cisco:{name:"Cisco",dev:"IDC_B_FR1",pr:"연습@IDC_B_FR1#",groups:[
    ["1. 회선 상태",[["show interface description","포트별 상태와 설명"],["show interface status","연결 상태·속도"]]],
    ["2. 광값 · CRC",[["show interface ethernet1/1 transceiver details","수신 광 세기"],["show interface ethernet1/1 counters errors","FCS(CRC) 오류"]]],
    ["3. 로그",[["show logging last 10","최근 로그"]]],
    ["4. IP · 연결",[["show ip arp","ARP 표"],["ping 10.100.2.2 count 5","상대와 통신되는지"],["show ip bgp summary","BGP 이웃 상태"]]],
    ["5. 설정",[["show running-config interface ethernet1/1","포트 설정"]]],
    ["위험 명령 (실행 안 됨)",[["reload","장비 재부팅"],["clear counters","카운터 초기화"]],1]],
    out:{
     "show interface description":"-------------------------------------------------------------------------\nPort          Type   Speed   Description\n-------------------------------------------------------------------------\nEth1/1        eth    100G    IDC_B_FR1_UP1 → IDC_S_FS1\nEth1/2        eth    100G    IDC_B_FR1_PAIR1 → IDC_B_FR2\nEth1/17       eth    10G     모의커머스 10G\nEth1/18       eth    10G     예비",
     "show interface status":"Port          Name               Status    Vlan   Duplex  Speed   Type\nEth1/1        IDC_B_FR1_UP1      connected routed full    100G    QSFP-100G-LR4\nEth1/2        IDC_B_FR1_PAIR1    connected routed full    100G    QSFP-100G-LR4\nEth1/17       모의커머스 10G     connected 103    full    10G     10Gbase-LR\nEth1/18       예비               disabled  1      auto    auto    --",
     "show interface ethernet1/1 transceiver details":"Ethernet1/1\n    transceiver is present\n    type is QSFP-100G-LR4\n              Current     Alarm\n              Measurement High    Low\n  Rx Power    -2.84 dBm   4.50   -13.60\n  Tx Power    -1.12 dBm   4.50   -6.50\n# Rx가 Low 알람값(-13.6)보다 높으면 정상",
     "show interface ethernet1/1 counters errors":"Port          Align-Err    FCS-Err   Xmit-Err    Rcv-Err  UnderSize OutDiscards\nEth1/1        0            0         0           0        0          0",
     "show logging last 10":"2026 Oct 22 20:41:02 IDC_B_FR1 %ETHPORT-5-IF_DOWN_LINK_FAILURE: Interface Ethernet1/17 is down (Link failure)\n2026 Oct 22 20:41:07 IDC_B_FR1 %ETHPORT-5-IF_UP: Interface Ethernet1/17 is up in mode access\n2026 Oct 22 09:00:12 IDC_B_FR1 %BGP-5-ADJCHANGE: bgp-64500 neighbor 10.100.2.2 Up",
     "show ip arp":"IP ARP Table for context default\nAddress         Age       MAC Address     Interface\n10.100.2.2      00:12:41  0011.223c.aa01  Ethernet1/1\n10.100.9.6      00:08:12  0011.224d.aa02  Ethernet1/2",
     "ping 10.100.2.2 count 5":"PING 10.100.2.2 (10.100.2.2): 56 data bytes\n64 bytes from 10.100.2.2: icmp_seq=0 ttl=254 time=0.61 ms\n64 bytes from 10.100.2.2: icmp_seq=1 ttl=254 time=0.48 ms\n...\n--- 10.100.2.2 ping statistics ---\n5 packets transmitted, 5 packets received, 0.00% packet loss",
     "show ip bgp summary":"BGP router identifier 10.255.9.1, local AS number 64500\nNeighbor        V    AS MsgRcvd MsgSent   InQ OutQ Up/Down  State/PfxRcd\n10.100.2.2      4 64510   88201   88188     0    0  68d18h   42",
     "show running-config interface ethernet1/1":"interface Ethernet1/1\n  description IDC_B_FR1_UP1 -> IDC_S_FS1\n  mtu 9216\n  ip address 10.100.2.1/30\n  no shutdown"},
    danger:{"reload":"실제 장비라면 장비가 재시작됩니다. 다시 올라오는 데 몇 분이 걸리고, 그동안 이 장비의 회선이 모두 끊깁니다.","clear counters":"실제 장비라면 모든 포트 카운터가 0이 됩니다. 오류가 늘던 추세를 볼 수 없게 됩니다.","clear logging logfile":"실제 장비라면 로그가 지워져 장애 원인을 추적할 수 없게 됩니다."}},
   huawei:{name:"Huawei",dev:"IDC_B_AS1",pr:"<연습-IDC_B_AS1>",groups:[
    ["1. 회선 상태",[["display interface description","포트별 상태와 설명"],["display interface brief","포트 상태·사용률·오류"]]],
    ["2. 광값 · CRC",[["display transceiver interface XGigabitEthernet0/0/1 verbose","수신 광 세기"],["display interface XGigabitEthernet0/0/1 | include CRC","CRC 오류"]]],
    ["3. 로그",[["display logbuffer","최근 로그"],["display alarm active","현재 경보"]]],
    ["4. IP · 연결",[["display arp","ARP 표"],["ping -c 5 10.100.3.2","상대와 통신되는지"]]],
    ["5. 설정",[["display current-configuration interface XGigabitEthernet0/0/1","포트 설정"]]],
    ["위험 명령 (실행 안 됨)",[["reboot","장비 재부팅"],["reset logbuffer","로그 지우기"]],1]],
    out:{
     "display interface description":"PHY: Physical\n*down: administratively down\nInterface                     PHY     Protocol Description\nXGE0/0/1                      up      up       IDC_B_AS1_UP1 → IDC_B_FS3\nXGE0/0/2                      up      up       IDC_B_AS1_PAIR1 → IDC_B_AS2\nXGE0/0/5                      up      up       데모스트리밍 10G\nXGE0/0/6                      *down   down     예비",
     "display interface brief":"Interface                   PHY     Protocol  InUti OutUti   inErrors  outErrors\nXGigabitEthernet0/0/1       up      up        21%   38%      0         0\nXGigabitEthernet0/0/2       up      up        2%    2%       0         0\nXGigabitEthernet0/0/5       up      up        34%   61%      0         0\nXGigabitEthernet0/0/6       *down   down      0%    0%       0         0",
     "display transceiver interface XGigabitEthernet0/0/1 verbose":"XGigabitEthernet0/0/1 transceiver information:\n  Transceiver Type          :10GBASE_LR\n  Wavelength(nm)            :1310\n  Current RX Power (dBm)    :-3.40\n  Default RX Power High Threshold(dBm) :0.50\n  Default RX Power Low  Threshold(dBm) :-14.40\n  Current TX Power (dBm)    :-2.05",
     "display interface XGigabitEthernet0/0/1 | include CRC":"  CRC:                        0 packets, Giants:            0 packets",
     "display logbuffer":"Oct 22 2026 20:41:07 IDC_B_AS1 %%01IFNET/4/LINK_STATE(l)[12]:The line protocol IP on the interface XGigabitEthernet0/0/5 has entered the UP state.\nOct 22 2026 20:41:02 IDC_B_AS1 %%01IFNET/4/LINK_STATE(l)[11]:The line protocol IP on the interface XGigabitEthernet0/0/5 has entered the DOWN state.",
     "display alarm active":"Info: No alarm active.",
     "display arp":"IP ADDRESS      MAC ADDRESS     EXPIRE(M) TYPE        INTERFACE\n10.100.3.2      0011-225e-aa01  18        D-0         XGE0/0/1\n10.100.9.10     0011-225f-aa02  12        D-0         XGE0/0/2\nTotal:2",
     "ping -c 5 10.100.3.2":"  PING 10.100.3.2: 56  data bytes, press CTRL_C to break\n    Reply from 10.100.3.2: bytes=56 Sequence=1 ttl=254 time=1 ms\n    ...\n  --- 10.100.3.2 ping statistics ---\n    5 packet(s) transmitted\n    5 packet(s) received\n    0.00% packet loss",
     "display current-configuration interface XGigabitEthernet0/0/1":"#\ninterface XGigabitEthernet0/0/1\n description IDC_B_AS1_UP1 -> IDC_B_FS3\n undo portswitch\n ip address 10.100.3.1 255.255.255.252\n#\nreturn"},
    danger:{"reboot":"실제 장비라면 장비가 재시작되어 이 장비에 붙은 고객 회선이 모두 끊깁니다.","reset logbuffer":"실제 장비라면 로그 버퍼가 지워져 장애 원인을 볼 수 없게 됩니다.","reset counters interface":"실제 장비라면 포트 카운터가 0이 되어 오류 추세를 비교할 수 없게 됩니다."}}
  };
  let v="juniper",hist=[],hp=0;
  const out=$("#tOut"),inp=$("#tIn"),sug=$("#tSug");
  const esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
  const all=()=>[...Object.keys(V[v].out),...Object.keys(V[v].danger),"help","clear"];
  const dist=(a,b)=>{const m=[...Array(b.length+1)].map((_,i)=>[i]);for(let j=1;j<=a.length;j++)m[0][j]=j;for(let i=1;i<=b.length;i++)for(let j=1;j<=a.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(b[i-1]===a[j-1]?0:1));return m[b.length][a.length]};
  const print=h=>{out.insertAdjacentHTML("beforeend",h+"\n");out.scrollTop=out.scrollHeight};
  function run(c){
    c=c.trim().replace(/\s+/g," ");const x=V[v];print(`<span class="p">${esc(x.pr)}</span> ${esc(c)}`);if(!c)return;
    hist.push(c);hp=hist.length;
    if(c==="clear"){out.innerHTML="";return}
    if(c==="help"||c==="?"){print(`<span class="c">쓸 수 있는 명령:\n${Object.keys(x.out).map(k=>"  "+esc(k)).join("\n")}</span>`);return}
    if(x.out[c]){print(esc(x.out[c]).replace(/^(#.*)$/gm,'<span class="c">$1</span>'));return}
    if(x.danger[c]){print(`<span class="w">[연습] 실행하지 않았습니다.\n${esc(x.danger[c])}</span>`);return}
    const best=all().map(k=>[k,dist(c,k)]).sort((a,b)=>a[1]-b[1])[0];
    const err=v==="huawei"?"Error: Unrecognized command found at '^' position.":v==="cisco"?"% Invalid command at '^' marker.":"syntax error, expecting <command>.";
    print(`<span class="e">${esc(err)}</span>`+(best&&best[1]<=Math.max(4,c.length*.35)?`\n<span class="w">혹시 이 명령인가요? → ${esc(best[0])}</span>`:`\n<span class="c">help를 치면 쓸 수 있는 명령이 나옵니다.</span>`));
  }
  function setV(n){v=n;const x=V[v];document.querySelectorAll(".vb").forEach(b=>b.classList.toggle("on",b.dataset.v===v));
    $("#tDev").textContent=`장비 ${x.dev}`;$("#tPr").textContent=x.pr;out.innerHTML="";hist=[];hp=0;
    print(`<span class="c">${x.dev} (${x.name})에 연결됐습니다.\n오른쪽 목록을 누르거나 직접 입력해 보세요. help = 명령 목록</span>`);
    $("#tCheat").innerHTML=x.groups.map(([g,list,d])=>`<h4>${g}</h4>`+list.map(([c,t])=>`<button class="${d?"danger":""}" data-c="${esc(c)}"><code>${esc(c)}</code><span>${t}</span></button>`).join("")).join("");sug.textContent=""}
  document.querySelectorAll(".vb").forEach(b=>b.onclick=()=>setV(b.dataset.v));
  $("#tCheat").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(b){run(b.dataset.c);inp.focus({preventScroll:true})}});
  inp.addEventListener("keydown",e=>{
    if(e.key==="Enter"){run(inp.value);inp.value="";sug.textContent=""}
    else if(e.key==="Tab"){e.preventDefault();const m=all().filter(k=>k.startsWith(inp.value.trim()));if(m.length===1)inp.value=m[0];else if(m.length)sug.textContent=m.slice(0,4).join("   ")}
    else if(e.key==="ArrowUp"){e.preventDefault();if(hp>0){hp--;inp.value=hist[hp]}}
    else if(e.key==="ArrowDown"){e.preventDefault();if(hp<hist.length-1){hp++;inp.value=hist[hp]}else{hp=hist.length;inp.value=""}}
  });
  inp.addEventListener("input",()=>{const q=inp.value.trim();const m=q?all().filter(k=>k.startsWith(q)):[];sug.textContent=m.length&&m[0]!==q?"Tab → "+m.slice(0,3).join("   "):""});
  setV("juniper");
})();

/* ================== 추가 기능 ================== */
D.up2=[21.6,21.4,21.4,22.2,23.1,24,22.9,23.1,24.9,24.2,25.4,24.9,28.4,31.5,37,40.7,46.3,49.9,56,54.9,56.9,58.1,55.9,52.2,57.1,56.3,58.6,49.8,46.5,47.2,53.9,58.2,56.9,58.7,60.3,53.2,59.4,60.2,56.7,58.4,59.6,40.1,30.2,28.7,28.6,27.2,27.6,26.5,26,25.8,25,25.2,23.2,22.8,23.5];
const H=s=>String(s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));

/* ---------- 사용률 80% 처리 과정 (팝업용) ---------- */
SC.game={name:"사용률 80% · 경기 겹침",tags:["6단계","IDC_B_FS1_UP1"],cl:"분당 업링크 사용률 (%)",
 chart:(svg,p,k)=>chart(svg,{n:55,min:0,max:100,ticks:[0,50,80,100],unit:"%",xl:[[0,"18:00"],[18,"19:30"],[41,"21:25"],[54,"22:30"]],bands:[[18,41,"rgba(90,162,240,.10)"]],lines:[[80,"#e5534b","80%"]],
   series:[...(k>=3?[{d:D.final.map(v=>+(v*.8).toFixed(1)).slice(0,p.i+1),c:"#4db6ac"}]:[]),{d:D.final.slice(0,p.i+1),c:k>=3?"#5d6675":"#f0a63a",dash:k>=3?1:0,fill:k>=3?null:"rgba(240,166,58,.08)"}],dot:p.i}),
 steps:[
  {t:"19:30",i:18,h:"80% 경고 확인",d:"분당 업링크 사용률이 86%가 됐습니다. 알림 종류는 ‘경기 겹침’입니다.",box:`<div class="bl">알림</div><ul class="check"><li class="r">IDC_B_FS1_UP1 · 사용률 86%</li><li>축구 결승 19:30 – 21:25 시간대</li><li class="x">장애가 아니라 예상된 증가일 수 있음</li></ul>`},
  {t:"19:31",i:18,h:"일정·예상치와 비교",d:"경기 전에 세워 둔 예상치와 실제 값을 비교합니다. 예상 범위 안이면 계획대로 진행합니다.",box:`<div class="bl">이벤트 대비 기록</div><ul class="check"><li>축구 결승 · 예상 배율 1.8배</li><li>1주 전 같은 시각 46.5%</li><li class="r">조치 없으면 최대 90% 예상</li></ul>`},
  {t:"19:32",i:19,h:"분산 계획 확인",d:"경기 전에 정해 둔 대로, 트래픽 20%를 같은 센터의 B 업링크로 보내도록 했는지 확인합니다.",box:`<div class="bl">분산 계획</div><div class="cmp"><div class="pick"><b>분산 20% ✓</b><span>UP1 → UP2로 20%. 두 회선 모두 80% 아래</span></div><div><b>분산 30%</b><span>받는 UP2가 87%까지 올라 오히려 넘침</span></div></div>`},
  {t:"20:00",i:30,h:"분산 후 사용률 확인",d:"분산한 뒤 두 회선 모두 80% 아래로 흐르는지 계속 봅니다.",box:`<div class="bl">분산 후 (계산값)</div><ul class="check"><li>UP1 최대 72%</li><li>UP2 최대 78%</li><li>둘 다 80% 아래 유지</li></ul>`},
  {t:"20:05",i:31,h:"고객사 통보문",d:"분산으로 경로가 바뀌는 고객사에는 미리 알립니다.",box:`<div class="bl">통보문</div><div class="term">[TEP IDC] 축구 결승 트래픽 분산 안내

경기 시간(19:30~21:25) 동안 일부 트래픽을
분당 B 업링크로 나누어 보냅니다.
서비스 영향은 없으며, 경기 후 원래대로 돌립니다.</div>`},
  {t:"21:40",i:54,h:"경기 후 원복 · 기록",d:"경기가 끝나면 분산을 원래대로 돌리고, 예상과 실제를 기록해 다음 이벤트에 씁니다.",box:`<div class="bl">사후 기록</div><ul class="check"><li>실제 최대 90.3% (분산 전 기준)</li><li>분산 후 최대 72% · 78%</li><li>다음 결승 예상 배율 보정</li></ul>`}]};

/* ---------- 팝업: 이 페이지 안에서 처리 과정 보기 ---------- */
(function caseModal(){
  const m=$("#case"),body=$("#cBody");let key="ddos",k=0;
  const SEV={ddos:["긴급","급증 → DDoS 대응"],link:["긴급","급감 → 업링크 회선 다운 대응"],game:["주의","사용률 80% → 경기 겹침 대응"]};
  function draw(){
    const S=SC[key],p=S.steps[k];
    body.innerHTML=`<div class="p-prog"><i style="width:${(k+1)/S.steps.length*100}%"></i></div><div class="p-grid"><div class="p-steps">${S.steps.map((s,j)=>`<button data-k="${j}" class="${j<k?"done":j===k?"on":""}"><span class="n">${j+1}</span><span>${s.h}<small class="mono">${s.t}</small></span></button>`).join("")}</div>
      <div class="p-main"><div class="st mono">단계 ${k+1} / ${S.steps.length} · ${p.t}</div><h4>${p.h}</h4><p class="ds">${p.d}</p>
      <div class="p-cols"><div class="box"><div class="bl">${S.cl}</div><svg id="cChart" viewBox="0 0 440 210"></svg></div><div class="box">${p.box}</div></div>
      <div style="display:flex;gap:8px;margin-top:14px"><button class="pill" data-mv="-1">◀ 이전</button><button class="pill on" data-mv="1">다음 ▶</button></div></div></div>`;
    S.chart($("#cChart"),p,k);
  }
  window.openCase=function(kk){key=kk;k=0;const[s,t]=SEV[kk];$("#cSev").textContent=s;$("#cSev").className="sev"+(kk==="game"?" game":"");$("#cTitle").textContent=t;draw();m.classList.add("on");document.body.style.overflow="hidden"};
  const close=()=>{m.classList.remove("on");document.body.style.overflow=""};
  body.addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(b){k=+b.dataset.k;draw()}const mv=e.target.closest("[data-mv]");if(mv){k=Math.max(0,Math.min(SC[key].steps.length-1,k+ +mv.dataset.mv));draw()}});
  $("#cX").onclick=close;m.addEventListener("click",e=>{if(e.target===m)close()});
  addEventListener("keydown",e=>{if(e.key==="Escape")close()});
  document.addEventListener("click",e=>{const b=e.target.closest("[data-case]");if(b){e.preventDefault();openCase(b.dataset.case)}});
})();

/* ---------- 02 전후 비교 ---------- */
(function beforeAfter(){
  const chain=(cls,label,time,steps)=>`<div class="chain ${cls}"><b>${label}<small>${time}</small></b><div class="cs">${steps.map((x,i)=>`${i?`<i style="animation-delay:${i*120-60}ms">→</i>`:""}<span style="animation-delay:${i*120}ms">${x}</span>`).join("")}</div></div>`;
  const heat=()=>Array.from({length:48},(_,i)=>`<i class="${i===19?"h":i===18||i===27?"w":""}" style="animation-delay:${i*25}ms${i===19?",1.8s":""}"></i>`).join("");
  const B=[
   {n:"고객사 월간 자료",s:"회선별 한 달치",big:`<s>30분</s> → <em>5분</em>`,
    before:["회선 목록 찾기","회선마다 내려받기","엑셀로 계산","파일 묶기","메일 작성"],tb:"30분",after:["고객사·기간 선택","확인 후 발송"],ta:"5분",
    bt:"고객사 회선을 찾아 하나씩 내려받고, 엑셀로 최대·평균·95%값을 계산한 뒤 메일을 따로 썼습니다.",
    b:`<div class="mk-steps big"><div><b>1</b>고객사 회선 목록 찾기</div><div><b>2</b>회선마다 한 달치 내려받기</div><div><b>3</b>엑셀로 최대·평균·95% 계산</div><div><b>4</b>파일 묶기</div><div><b>5</b>메일 본문 직접 작성</div></div>`,
    at:"고객사와 기간만 고르면 회선별 CSV와 요약표가 만들어지고 메일 초안까지 한 번에 나옵니다.",
    a:`<div class="mk-files big"><div>IDC_B_FS1_UP1_2026-10.csv<span>8,928행</span></div><div>IDC_A_FS1_UP1_2026-10.csv<span>8,928행</span></div><div>IDC_B_FS2_IX1_2026-10.csv<span>8,928행</span></div><div>summary_2026-10.csv<span>최대·평균·95%</span></div><div class="btn1">zip + 메일 초안 만들기</div></div>`},
   {n:"서버실 온도·육안점검",s:"랙 46개",big:`<s>5분</s> → <em>1분</em>`,
    before:["관제실 출발","상면 이동·출입","랙 46개 순회","불빛 확인","기록·복귀"],tb:"5분",after:["화면에서 확인"],ta:"1분",
    bt:"서버실에 직접 올라가 랙을 돌며 온도를 적고, 장비 불빛을 보고 이상 여부를 판단했습니다.",
    b:`<div class="mk-path2">${[["관제실","출발"],["엘리베이터 · 출입 기록",""],["서버실 랙 46개 순회","온도 기록"],["장비 불빛 확인","육안점검"],["점검표 작성 · 복귀",""]].map((x,i)=>`<span style="animation-delay:${i*350}ms"><i>${i+1}</i>${x[0]}<small>${x[1]}</small></span>`).join("")}</div><div class="ba-time">상면으로 이동하는 시간만 최소 5분 이상 소요</div>`,
    at:"사이트에서 랙 46개의 입구 온도와 장비 LED를 한 화면에 봅니다. 30°C를 넘는 랙은 바로 빨갛게 표시됩니다.",
    a:`<div class="mk-heat big">${heat()}</div><div class="ba-time">자리에서 바로 확인 가능 · 1분 미만 소요</div>`},
   {n:"장애 전파 문자",s:"발생 · 경과 · 완료",big:`<s>10분</s> → <em>2분</em>`,
    before:["대상 찾기","시각 확인","공격량 찾기","복사·붙여넣기","오타 확인","발송"],tb:"10분",after:["자동 채움","확인 후 발송"],ta:"2분",
    extra:`정정 문자 100건 중 20건 → 2건 (90% 감소) <span class="est">예상</span>`,
    bt:"화면을 보며 대상·시각·공격량을 하나씩 복사해 붙였습니다. 급하면 시각을 잘못 쓰거나 공격량을 못 찾아 시간이 걸렸습니다.",
    b:`<div class="mk-type">[TEP IDC]
[주의_분당_발생] DDoS 공격 수신

■ 대상 : 가상물산(198.51.100.77)
■ 일시 : 10/29 <span class="typo">12:10</span> ~ <span class="tm">(실제 시각 11:10)</span>
■ 원인 : DDoS 공격
■ 공격량 : <span class="hunt">찾는 중…</span><span class="cur"></span> <span class="tm">1분 소요</span></div><div class="mk-alarm">시각 오타 발생 → 정정 문자 다시 발송 요망</div>`,
    at:"버튼을 누르면 장비 값으로 양식이 바로 채워지고, 한 번 더 누르면 근무자 휴대폰으로 문자가 나갑니다.",
    a:`<div class="smsdemo"><div><div class="sd-form" id="sdForm"></div><div class="sd-btns"><button id="sdFill" class="go">① 양식 채우기</button><button id="sdSend">② 문자 발송</button></div></div>
      <div class="iph"><div class="iph-s"><div class="iph-island"></div><div class="iph-bar"><span>11:10</span><span>●●● ▮</span></div><div class="iph-ban" id="sdBan"><b>메시지 · TEP IDC</b><br>[주의_분당_발생] DDoS 공격 수신</div><div class="iph-head"><i></i><b>TEP IDC</b></div><div class="iph-msgs"><div class="iph-time">오늘 오전 11:10</div><div class="iph-bub" id="sdBub"></div></div></div></div></div>`},
  ];
  const F=[["대상","가상물산(198.51.100.77)"],["일시","10/29 11:10 ~"],["원인","DDoS 공격 (TCP SYN)"],["공격량","최대 7.9Gbps"],["서비스영향","확인 중"]];
  const head="[TEP IDC]\n[주의_분당_발생] DDoS 공격 수신\n\n";
  function smsInit(){const f=$("#sdForm");if(!f)return;
    f.innerHTML=head+F.map(x=>`■ ${x[0]} : <span class="f" data-v="${x[1]}">______</span>`).join("\n");
    let filled=false;
    $("#sdFill").onclick=()=>{if(filled)return;filled=true;$("#sdFill").classList.remove("go");
      f.querySelectorAll(".f").forEach((s,i)=>setTimeout(()=>{s.outerHTML=`<mark>${s.dataset.v}</mark>`},i*260));
      setTimeout(()=>$("#sdSend").classList.add("go"),F.length*260)};
    $("#sdSend").onclick=()=>{if(!filled)return;$("#sdSend").classList.remove("go");$("#sdSend").textContent="발송 완료 ✓";
      $("#sdBan").classList.add("on");setTimeout(()=>{$("#sdBan").classList.remove("on");$("#sdBub").textContent=head+F.map(x=>`■ ${x[0]} : ${x[1]}`).join("\n");$("#sdBub").classList.add("on")},1400)};
  }
  function show(k){const x=B[k];
    $("#baList").innerHTML=B.map((b,j)=>`<button data-b="${j}" class="${j===k?"on":""}"><b>${b.n}</b><span>${b.s}</span></button>`).join("");
    const m=$("#baMetric");m.classList.add("chainm");
    m.innerHTML=`<div class="mv2">${x.big}</div>${chain("","전",x.tb,x.before)}${chain("after","후",x.ta,x.after)}${x.extra?`<div style="grid-column:2;font-size:13px;color:var(--sub)">${x.extra}</div>`:""}`;
    $("#baBt").textContent=x.bt;$("#baB").innerHTML=x.b;$("#baAt").textContent=x.at;$("#baA").innerHTML=x.a;smsInit();
  }
  $("#baList").addEventListener("click",e=>{const b=e.target.closest("[data-b]");if(b)show(+b.dataset.b)});
  show(0);
  window.BA_ITEMS=B;
  $("#baPrint").innerHTML="";
})();

/* ---------- 03 고객사 메일 → 자료 회신 ---------- */
(function mail(){
  const LINKS=[["IDC_B_FS1_UP1","분당 → 중앙 백본 (A)",100,90.3,4.6,19.9,44.0],["IDC_A_FS1_UP1","안산 → 중앙 백본",100,81.6,0.4,17.7,39.2],["IDC_B_FS2_IX1","국내 연동(IX)",100,76.9,3.9,16.8,37.2],["IDC_S_FS2_TOB1","서초 → 분당",200,126.7,12.6,52.2,116.6]];
  const bar=(t,r)=>`<div class="mb-bar"><b>${t}</b><span>${r}</span></div>`;
  const S=[
   {n:"메일 확인",h:()=>bar("받은편지함","noc@tep-idc.example · 오늘 08:52")+`<div class="mb-body"><dl class="mb-meta"><dt>보낸 사람</dt><dd>김데이터 &lt;data@yesi-media.example&gt;</dd><dt>받는 사람</dt><dd>TEP IDC 관제센터</dd></dl><p class="mb-subj">[예시미디어] 10월 회선 트래픽 자료 요청드립니다</p><div class="mb-text">안녕하세요, 예시미디어 인프라팀 김데이터입니다.

10월 1일부터 31일까지 저희 회선 트래픽 자료를 받을 수 있을까요?
5분 단위 원본과, 회선별 최대·평균·95% 값 요약 부탁드립니다.

감사합니다.</div></div>`},
   {n:"고객사 확인",h:()=>bar("고객사 확인","보낸 주소 도메인으로 자동 확인")+`<div class="mb-body"><span class="mb-chip">yesi-media.example → 예시미디어 · 회선 4개</span><table class="mb-tbl"><tr><th>회선</th><th>구간</th><th class="n">용량</th></tr>${LINKS.map(l=>`<tr><td class="mono">${l[0]}</td><td>${l[1]}</td><td class="n">${l[2]}G</td></tr>`).join("")}</table><div class="mb-text" style="margin-top:10px;color:var(--sub);font-size:13px">고객사마다 받을 회선·주기(주간·월간)·형식을 한 번 등록해 두면, 다음 요청부터는 고를 필요가 없습니다.</div></div>`},
   {n:"자료 정리",h:()=>bar("자료 정리","2026-10-01 ~ 10-31 · out 기준 · 단위 Gbps")+`<div class="mb-body"><table class="mb-tbl"><tr><th>회선</th><th class="n">최대</th><th class="n">최소</th><th class="n">평균</th><th class="n">95%값</th><th class="n">행 수</th></tr>${LINKS.map(l=>`<tr><td class="mono">${l[0]}</td><td class="n">${l[3]}</td><td class="n">${l[4]}</td><td class="n">${l[5]}</td><td class="n"><b>${l[6]}</b></td><td class="n">8,928</td></tr>`).join("")}</table><div class="mb-att">${LINKS.map(l=>`<span>${l[0]}_2026-10.csv</span>`).join("")}<span>summary_2026-10.csv</span></div><div class="mb-text" style="margin-top:8px;color:var(--sub);font-size:13px">95%값 = 한 달치 5분 값을 크기순으로 놓고 위 5%를 뺀 가장 큰 값. 순간 튀는 값을 빼고 실제로 쓰는 양을 볼 때 씁니다.</div></div>`},
   {n:"회신",h:()=>bar("회신 초안","보내기 전 확인")+`<div class="mb-body"><dl class="mb-meta"><dt>받는 사람</dt><dd>data@yesi-media.example</dd><dt>첨부</dt><dd>yesi-media_traffic_2026-10.zip (5개 파일)</dd></dl><p class="mb-subj">[TEP IDC] 10월 회선 트래픽 자료 송부</p><div class="mb-text">안녕하세요, TEP IDC 관제센터입니다.

요청하신 10월 1일~31일 회선 4개의 트래픽 자료를 보내드립니다.
· 5분 단위 원본 4개 (회선별 8,928행)
· 요약표 1개 (최대·최소·평균·95%값)

10월 중 가장 높은 값은 10월 3일 축구 결승 시간대였습니다.
문의 사항은 회신 주세요.</div></div>`}
  ];
  let k=0;
  function show(n){k=n;$("#mbSteps").innerHTML=S.map((s,j)=>`<button data-m="${j}" class="${j===k?"on":j<k?"done":""}"><i>${j+1}</i>${s.n}</button>`).join("")+(k<S.length-1?`<button class="nx" data-m="${k+1}">다음 단계 →</button>`:`<button class="nx" data-m="0">처음부터 ↺</button>`);$("#mbScreen").innerHTML=S[k].h()}
  $("#mbSteps").addEventListener("click",e=>{const b=e.target.closest("[data-m]");if(b)show(+b.dataset.m)});
  show(0);
  /* 자동으로 넘어감 (마우스를 올리면 멈춤) */
  let hover=false,started=false;const box=document.querySelector(".mailbox");
  box.addEventListener("mouseenter",()=>{hover=true;const l=$("#mbLoop");l.textContent="잠시 멈춤 · 마우스를 떼면 다시 반복";l.classList.add("pause")});box.addEventListener("mouseleave",()=>{hover=false;const l=$("#mbLoop");l.textContent="자동 반복 중 · 마우스를 올리면 멈춤";l.classList.remove("pause")});
  new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started){started=true;setInterval(()=>{if(!hover)show((k+1)%S.length)},3200)}}).observe(box);
})();


/* ---------- 03 15:10 서버실 온도 지도 ---------- */
(function heatmap(){const el=$("#heatMap");if(!el)return;el.innerHTML=Array.from({length:40},(_,i)=>`<i class="${i===17?"h":i===16||i===18?"w":""}"></i>`).join("")})();

/* ---------- 03 축구 결승: 분산? 증설? ---------- */
(function eventSim(){
  const OPT=[
   {k:"none",n:"아무 조치 안 함",s:"그대로 경기를 맞음",f:v=>[v,null],cls:"bad"},
   {k:"s20",n:"분산 20%",s:"UP1 → UP2로 20% 옮김",f:(v,i)=>[v*.8,D.up2[i]+v*.2],cls:"good"},
   {k:"s30",n:"분산 30%",s:"더 많이 옮기면?",f:(v,i)=>[v*.7,D.up2[i]+v*.3],cls:"bad"},
   {k:"up",n:"회선 증설",s:"100G → 200G",f:v=>[v/2,null],cls:""}];
  let cur="s20";
  function show(){
    const o=OPT.find(x=>x.k===cur),a=[],b=[];D.final.forEach((v,i)=>{const[r1,r2]=o.f(v,i);a.push(+r1.toFixed(1));b.push(+(r2==null?D.up2[i]:r2).toFixed(1))});
    const m1=Math.max(...a),m2=Math.max(...b),ok1=m1<80,ok2=m2<80;
    $("#esPick").innerHTML=OPT.map(x=>`<button data-o="${x.k}" class="${x.k===cur?"on ":""}${x.cls}"><b>${x.n}</b><span>${x.s}</span></button>`).join("");
    chart($("#esChart"),{n:55,min:0,max:100,ticks:[0,50,80,100],unit:"%",xl:[[0,"18:00"],[54,"22:30"]],bands:[[18,41,"rgba(90,162,240,.10)"]],lines:[[80,"#e5534b","80%"]],
      series:[{d:b,c:"#6ea8d9"},{d:a,c:"#f0a63a",fill:"rgba(240,166,58,.08)"}],marks:[[18,"#9cc6ee","경기 시작 19:30","end"],[41,"#9cc6ee","경기 끝 21:25","start"]]});
    $("#esLegend").innerHTML=`<span style="color:#f0a63a">━ UP1 (A)</span> &nbsp; <span style="color:#6ea8d9">━ UP2 (B · 분산 받는 쪽)</span>`;
    const verdict=cur==="none"?"80%를 넘어 눌림 · 고객 체감 저하 위험":cur==="s30"?"보내는 쪽은 줄었지만 받는 UP2가 넘침":cur==="up"?"충분하지만 회선 공사가 필요해 하루짜리 이벤트에는 과함":"두 회선 모두 80% 아래 · 무사히 통과";
    const pc=v=>v>=80?"#ff4d3d":v>=70?"#f0a63a":"#2fb5a5";
    const mv=cur==="s20"?"UP1 트래픽의 <b>20%</b>를 UP2로 보냄":cur==="s30"?"UP1 트래픽의 <b>30%</b>를 UP2로 보냄":cur==="up"?"UP1 용량을 <b>100G → 200G</b>로 늘림":"아무것도 옮기지 않음";
    $("#esPipes").innerHTML=`<div class="pipe-move">${mv} · 경기 중 최대 사용률</div><div class="pipe"><span>UP1 (A 회선)</span><div class="bar"><i style="width:${Math.min(100,m1)}%;background:${pc(m1)}"></i></div><b style="color:${pc(m1)}">${m1.toFixed(0)}%</b></div><div class="pipe"><span>UP2 (B 회선)</span><div class="bar"><i style="width:${Math.min(100,m2)}%;background:${pc(m2)}"></i></div><b style="color:${pc(m2)}">${m2.toFixed(0)}%</b></div>`;
    $("#esRes").innerHTML=`<div>UP1 최대<b class="${ok1?"ok":"bad"}">${m1.toFixed(1)}%</b></div><div>UP2 최대<b class="${ok2?"ok":"bad"}">${m2.toFixed(1)}%</b></div><div>판단<b class="${ok1&&ok2&&cur!=="up"?"ok":cur==="up"?"":"bad"}" style="font-size:15px;line-height:1.4">${verdict}</b></div>`;
  }
  $("#esPick").addEventListener("click",e=>{const b=e.target.closest("[data-o]");if(b){cur=b.dataset.o;show()}});
  show();
})();


/* ---------- 종이 포트폴리오 (PDF로 받기 전용 문서: A4 가로, 페이지마다 딱 맞게) ---------- */
(function printDoc(){
  const doc=document.createElement("div");doc.id="printDoc";document.body.appendChild(doc);
  const pg=(no,title,sub,body,cls="")=>`<section class="pp ${cls}">${no?`<div class="pp-h"><span>${no}</span><h2>${title}</h2>${sub?`<p>${sub}</p>`:""}</div>`:""}${body}<div class="pp-f">안은호 · IDC 트래픽 관제 포트폴리오 · eunhoahnportfolio.vercel.app</div></section>`;
  const svg=(id,vb)=>`<svg id="${id}" viewBox="${vb}"></svg>`;
  const who=w=>`<span class="pw ${WHO[w||"a"][0]}">${WHO[w||"a"][1]}</span>`;
  const B=window.BA_ITEMS||[];
  const chainP=(steps,cls)=>`<div class="pchain ${cls||""}">${steps.map((x,i)=>`${i?"<i>→</i>":""}<span>${x}</span>`).join("")}</div>`;
  const pages=[];
  // 1. 표지
  pages.push(`<section class="pp cover"><div class="cv-top"><img src="logo.svg" alt=""><b>안은호 · IDC 트래픽 관제</b></div>
    <div class="cv-mid"><small>IDC 트래픽 보안관제 2년 3개월 경력</small><h1>매일 손으로 해야 했던<br>관제 업무를<br><em>AI와 자동화했습니다.</em></h1><p>그래프 관제, 고객사 자료, 이벤트 전 트래픽 관리, 새벽 DDoS 공격 조치까지.<br>현장에서 했던 일들을 가상의 데이터로 옮겨 만들었습니다.</p></div>
    <div class="cv-kpi"><div><b><s>20분</s> → 3분</b><span>DDoS 조치부터 결과 기록까지</span></div><div><b>120대</b><span>장비 · 46랙 · 4센터 구현</span></div><div><b>4종</b><span>직접 대응해 볼 수 있는 장애</span></div><div><b><s>30분</s> → 5분</b><span>고객사 자료 요청 대응</span></div></div>
    <div class="cv-foot"><span>포트폴리오 eunhoahnportfolio.vercel.app</span><span>관제 사이트 traffic-event-prep.vercel.app</span><span>GitHub github.com/ddho0216</span><span>ddho0216@gmail.com</span></div></section>`);
  // 2. 01 관제 보기
  const flow=document.querySelector(".f1-svg");
  pages.push(pg("01","트래픽 이상이 탐지되면 즉시 알림을 줍니다","날짜별 상황을 고르면 그날 트래픽이 흘러가고, 장애가 생기는 순간 회선이 빨갛게 깜빡이며 알림이 뜹니다. 빠른 장애 처리는 서비스 영향을 최소화하는 길입니다.",
    `<div class="p2"><img src="img/01-monitor.jpg" alt=""><div class="prules"><div><b class="r">급증</b>어제 같은 시각보다 IN이 3배 넘게 오르면 알림. 일정에 없는 새벽 급증은 DDoS를 먼저 의심</div><div><b class="r">급감</b>IN과 OUT이 함께 평소의 30% 밑으로 떨어지면 알림. 회선·장비 문제 가능성</div><div><b class="b">사용률 80%</b>용량의 80%를 넘으면 경고. 경기 시간과 겹치면 ‘경기 겹침’으로 따로 분류</div></div></div>
    <div class="pflow"><b>장비의 이상이 화면까지 오는 길</b>${flow?flow.outerHTML.replace(/<circle[\s\S]*?<\/circle>/g,""):""}<div class="pft"><div><b>1분</b>트래픽 그래프 · 탐지 (SNMP 최소 단위)</div><div><b>수 초</b>링크 다운 · 장비 경보 (Trap · Syslog)</div><div><b>수 초 단위</b>스트리밍 방식 장비</div></div></div>`));
  // 3. 02 전후 비교
  pages.push(pg("02","실무에서 불편했던 부분들을 이렇게 바꿨습니다","자동화가 된다면 시간을 줄일 수 있는 업무가 많았습니다. 그 업무에 AI를 접목해 자동화했습니다.",
    `<div class="pba">${B.map(b=>`<div class="pba-r"><div class="pba-n"><b>${b.n}</b><span>${b.s}</span><em>${b.big}</em></div><div class="pba-s"><small>BEFORE · ${b.tb}</small>${chainP(b.before)}<p>${b.bt}</p></div><div class="pba-s a"><small>AFTER · ${b.ta}</small>${chainP(b.after,"a")}<p>${b.at}</p>${b.extra?`<p class="x">${b.extra}</p>`:""}</div></div>`).join("")}</div>`));
  // 4. 03 (1) 메일 · 회선 Down
  pages.push(pg("03","실제 업무를 바탕으로 관제 하루를 재현해 보았습니다","상황마다 무엇을 자동으로 처리하고, 무엇을 제가 직접 판단하는지 정리했습니다.",
    `<div class="p3"><div class="p3c"><div class="p3t"><span>09:00</span><b>고객사 트래픽 자료 요청 메일</b></div>
      <ol class="pol"><li><b>메일 확인</b> 예시미디어 · 10월 회선 자료 요청</li><li><b>고객사 자동 확인</b> 보낸 주소 → 예시미디어 · 회선 4개</li><li><b>자료 자동 정리</b> 회선별 5분 CSV 4개 + 최대·평균·95% 요약</li><li><b>회신</b> 초안 확인 후 발송</li></ol>
      <table class="ptbl"><tr><th>회선</th><th>최대</th><th>평균</th><th>95%값</th></tr><tr><td>IDC_B_FS1_UP1</td><td>90.3</td><td>19.9</td><td>44.0</td></tr><tr><td>IDC_A_FS1_UP1</td><td>81.6</td><td>17.7</td><td>39.2</td></tr><tr><td>IDC_B_FS2_IX1</td><td>76.9</td><td>16.8</td><td>37.2</td></tr><tr><td>IDC_S_FS2_TOB1</td><td>126.7</td><td>52.2</td><td>116.6</td></tr></table>
      <div class="pbig">30분 → <em>5분</em></div></div>
    <div class="p3c"><div class="p3t hot"><span>14:20</span><b>안산 센터 트래픽이 갑자기 Down</b></div><div class="pdark">${svg("ppDrop","0 0 520 210")}</div>
      <div class="p3w"><div class="auto"><small>AI가 바로 찾아 주는 것</small>장비·회선 (Link down) · 떨어진 폭 18.2G → 0.37G · 광 신호 -40 dBm · 영향 고객사 · 발생 문자 초안</div><div><small>제가 판단하는 것</small>연동망 문의 · 원인 판단(작업 대기 / 재발 감시 / 현장 교체) · 문자 발송</div></div>
      <div class="pstrip"><span>14:20 알림</span>→<span>14:21 원인 후보 자동 정리</span>→<span class="em">14:24 고객사 발생 문자 (4분)</span>→<span>14:28 연동망 문의</span>→<span>14:50 복구</span></div></div></div>`));
  // 5. 03 (2) 온도 · 경기
  pages.push(pg("03","실제 업무를 바탕으로 관제 하루를 재현해 보았습니다","",
    `<div class="p3"><div class="p3c"><div class="p3t hot"><span>15:10</span><b>랙 하나에서 온도 상승 알림 발생</b></div><div class="pdark">${svg("ppTemp","0 0 520 210")}</div>
      <table class="ptbl lanes2"><tr><th>시각</th><th>관제 (자리에서)</th><th>설비·전기팀 (현장)</th></tr><tr><td>15:10</td><td>30°C 경고 알림 확인</td><td></td></tr><tr><td>15:11</td><td>주변 랙과 비교 → 한 랙만 오름, 냉기 공급 문제</td><td></td></tr><tr class="k"><td>15:15</td><td><b>설비·전기팀에 바로 연락</b></td><td><b>현장 점검 · 냉각 복구</b></td></tr><tr><td>15:20</td><td>조장 보고 · 고객 영향 없음 확인</td><td></td></tr><tr><td>16:45</td><td>정상화 확인 · 기록</td><td></td></tr></table></div>
    <div class="p3c"><div class="p3t"><span>19:30</span><b>아시안게임 축구 결승 · 트래픽 분산</b></div><div class="pdark">${svg("ppFinal","0 0 520 210")}</div>
      <table class="ptbl"><tr><th>선택</th><th>UP1 최대</th><th>UP2 최대</th><th>판단</th></tr><tr><td>조치 안 함</td><td class="bad">90.3%</td><td>60.3%</td><td>80% 넘어 눌림</td></tr><tr class="k"><td><b>분산 20%</b></td><td class="ok">72%</td><td class="ok">78%</td><td><b>두 회선 모두 통과 (선택)</b></td></tr><tr><td>분산 30%</td><td>63%</td><td class="bad">87%</td><td>받는 쪽이 넘침</td></tr><tr><td>회선 증설</td><td>45%</td><td>60%</td><td>하루 이벤트에는 과함</td></tr></table></div></div>`));
  // 6. 04 DDoS
  const ds=SC.ddos.steps;
  pages.push(pg("04","DDoS 공격, 알림부터 블랙홀 해제까지","단계마다 자동으로 처리되는지, 제가 확인해야 하는지 표시했습니다. 자동: 사이트가 처리 · 사람 확인: 초안은 자동, 실행·발송은 승인 · 사람: 판단·외부 연락",
    `<div class="p4"><div class="pdark">${svg("ppDdos","0 0 440 210")}</div><table class="ptbl"><tr><th>시각</th><th>단계</th><th>누가</th><th>내용</th></tr>${ds.map(p=>`<tr><td class="mono">${p.t}</td><td><b>${p.h}</b></td><td>${who(p.w)}</td><td>${p.d}</td></tr>`).join("")}</table></div>`));
  // 7. 04 다른 시나리오
  pages.push(pg("04","다른 장애도 같은 방식으로 처리합니다","",
    `<div class="p4b">${["link","red","auto"].map(k=>`<div><b>${SC[k].name}</b><ol>${SC[k].steps.map(p=>`<li>${p.h} ${who(p.w)}</li>`).join("")}</ol></div>`).join("")}</div>`));
  // 8. 06 고민
  pages.push(pg("06","이 사이트를 만들면서 부딪힌 문제와 푼 방법","",
    `<div class="p6">${[...document.querySelectorAll(".sc")].map(c=>c.outerHTML).join("")}</div>`));
  // 9. 05 터미널 + 소개
  pages.push(pg("05","실제 가동 중인 운영 장비에 치기 전에, 먼저 연습해 볼 수 있습니다","위험한 명령은 실행되지 않고, 실제 장비였다면 어떻게 되는지 알려 줍니다.",
    `<table class="ptbl"><tr><th>목적</th><th>Juniper</th><th>Cisco</th><th>Huawei</th></tr><tr><td>회선 상태</td><td>show interfaces descriptions</td><td>show interface description</td><td>display interface description</td></tr><tr><td>광값</td><td>show interfaces diagnostics optics</td><td>show interface … transceiver details</td><td>display transceiver … verbose</td></tr><tr><td>CRC</td><td>show interfaces extensive | match CRC</td><td>show interface … counters errors</td><td>display interface … | include CRC</td></tr><tr><td>로그</td><td>show log messages</td><td>show logging</td><td>display logbuffer</td></tr><tr><td>연결</td><td>show arp · ping</td><td>show ip arp · ping</td><td>display arp · ping</td></tr></table>
    <div class="p7"><div><small>07 · 소개</small><h3>안은호</h3><p>SK브로드밴드 IDC DC운영팀에서 2년 3개월 동안 관제 업무를 맡았습니다.<br>매뉴얼대로 반복하던 일을 자동화해, 장애를 더 빨리 알아차리고 더 빨리 해소하는 방법을 찾고 있습니다.</p></div>
    <table class="ptbl"><tr><th colspan="2">이력 · 자격</th></tr><tr><td>2026.09 – 12</td><td>SKT ALEPH 네트워크 보안 과정 수강</td></tr><tr><td>2022 – 2025</td><td>SK브로드밴드 IDC 분당센터 · DC운영팀</td></tr><tr><td>자격증</td><td>네트워크관리사 · 정보처리기사</td></tr><tr><td>연락처</td><td>ddho0216@gmail.com · github.com/ddho0216</td></tr></table></div>`));
  doc.innerHTML=pages.join("");
  // 그래프 그리기
  minis.drop(doc.querySelector("#ppDrop"));minis.temp(doc.querySelector("#ppTemp"));
  chart(doc.querySelector("#ppFinal"),{n:55,min:0,max:100,ticks:[0,50,80,100],unit:"%",xl:[[0,"18:00"],[54,"22:30"]],bands:[[18,41,"rgba(90,162,240,.10)"]],lines:[[80,"#e5534b","80%"]],series:[{d:D.final,c:"#5d6675",dash:1},{d:D.final.map(v=>+(v*.8).toFixed(1)),c:"#f0a63a",fill:"rgba(240,166,58,.08)"}],marks:[[18,"#9cc6ee","경기 시작","end"],[41,"#9cc6ee","경기 끝","start"]]});
  SC.ddos.chart(doc.querySelector("#ppDdos"),SC.ddos.steps[9],9);
})();

/* ---------- PDF로 받기 (지금은 브라우저 인쇄 → PDF로 저장. 나중에 정리된 PDF 파일로 바꿀 예정) ---------- */
document.getElementById("pdfBtn").addEventListener("click",()=>{document.querySelectorAll("img[loading=lazy]").forEach(i=>i.loading="eager");document.querySelectorAll(".mini").forEach(s=>{if(!s.innerHTML&&minis[s.dataset.k])minis[s.dataset.k](s)});setTimeout(()=>window.print(),300)});

/* ---------- 인쇄용: 누르지 않아도 보이게 펼친 내용 ---------- */
(function printBlocks(){
  const el=$("#scPrint");if(!el)return;
  el.innerHTML=Object.keys(SC).filter(k=>SC[k].img).map(k=>{const s=SC[k];return `<div class="sp"><div class="sp-h">${s.name}</div><table class="ptbl"><tr><th>시각</th><th>단계</th><th>누가</th><th>내용</th></tr>${s.steps.map(p=>`<tr><td class="mono">${p.t}</td><td><b>${p.h}</b></td><td>${WHO[p.w||"a"][1]}</td><td>${p.d}</td></tr>`).join("")}</table></div>`}).join("");
})();

/* ---------- 발표 모드: 사이트 내용을 한 화면에 한 장씩 (← → · Space · Esc) ---------- */
(function present(){
  const stage=$("#stage"),slide=$("#stSlide");
  const q=s=>document.querySelector(s),evs=()=>[...document.querySelectorAll("#shift .ev")];
  const SL=[
    {t:"표지",dark:1,n:()=>[q(".hero")]},
    {t:"01 · 관제 보기",n:()=>[q("#monitor .sh"),q("#mon")]},
    {t:"01 · 장비의 이상이 화면까지 오는 길",n:()=>[q(".flow1")]},
    {t:"02 · 전후 비교",n:()=>[q("#before-after")]},
    {t:"03 · 09:00 고객사 자료 요청",lab:"03 · 관제 중에 생기는 일",n:()=>[evs()[0]]},
    {t:"03 · 14:20 회선 Down",lab:"03 · 관제 중에 생기는 일",n:()=>[evs()[1]]},
    {t:"03 · 15:10 온도 상승",lab:"03 · 관제 중에 생기는 일",n:()=>[evs()[2]]},
    {t:"03 · 19:30 축구 결승 분산",lab:"03 · 관제 중에 생기는 일",n:()=>[evs()[3]]},
    {t:"04 · 장애 시나리오",dark:1,n:()=>[q("#scenario")]},
    {t:"05 · 터미널 연습",n:()=>[q("#practice")]},
    {t:"06 · 고민",n:()=>[q("#story")]},
    {t:"07 · 소개",dark:1,n:()=>[q(".about")]}];
  let cur=0,moved=[],ro=null,on=false;
  function putBack(){moved.forEach(([node,ph])=>{ph.parentNode.insertBefore(node,ph);ph.remove()});moved=[];slide.innerHTML=""}
  function fit(){const v=stage.querySelector(".st-view"),W=v.clientWidth,H=v.clientHeight;slide.style.transform="none";const h=slide.scrollHeight,w=1240;const k=Math.min(W/w,H/h,1.6);slide.style.transform=`scale(${k})`}
  function show(i){
    putBack();cur=(i+SL.length)%SL.length;const d=SL[cur];
    stage.classList.toggle("dark",!!d.dark);slide.classList.toggle("dark",!!d.dark);
    if(d.lab){const l=document.createElement("div");l.className="st-label";l.textContent=d.lab;slide.appendChild(l)}
    d.n().filter(Boolean).forEach(node=>{const ph=document.createComment("pres");node.parentNode.insertBefore(ph,node);slide.appendChild(node);moved.push([node,ph])});
    $("#stT").innerHTML=`<b>${cur+1} / ${SL.length}</b>${d.t}`;
    $("#stDots").innerHTML=SL.map((_,k)=>`<i class="${k===cur?"on":""}" data-k="${k}" title="${SL[k].t}"></i>`).join("");
    requestAnimationFrame(()=>{fit();setTimeout(fit,300)});
  }
  function start(){on=true;document.body.classList.add("presenting");show(0);ro=new ResizeObserver(()=>fit());ro.observe(slide);addEventListener("resize",fit)}
  function end(){on=false;putBack();document.body.classList.remove("presenting");ro&&ro.disconnect();removeEventListener("resize",fit);if(document.fullscreenElement)document.exitFullscreen()}
  $("#presBtn").onclick=start;$("#stEnd").onclick=end;$("#stPrev").onclick=()=>show(cur-1);$("#stNext").onclick=()=>show(cur+1);
  $("#stFull").onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()};
  $("#stDots").addEventListener("click",e=>{const d=e.target.closest("[data-k]");if(d)show(+d.dataset.k)});
  addEventListener("keydown",e=>{if(!on)return;if(e.target.matches("input,textarea"))return;
    if(e.key==="ArrowRight"||e.key==="PageDown"||e.key===" "){e.preventDefault();show(cur+1)}
    else if(e.key==="ArrowLeft"||e.key==="PageUp"){e.preventDefault();show(cur-1)}
    else if(e.key==="Escape"&&!document.querySelector("#case.on")){end()}});
})();
