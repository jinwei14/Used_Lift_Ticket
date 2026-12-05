// Original alpine poster drawn in ticket-sized coordinates.
(() => {
  const canvas = document.querySelector('#alpine');
  const ctx = canvas.getContext('2d');
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  const ink = '#292a2a';
  function shape(points, fill, stroke = '', width = 2) {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (const point of points.slice(1)) ctx.lineTo(...point);
    if (fill) { ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.lineWidth = width; ctx.strokeStyle = stroke; ctx.stroke(); }
  }
  function circle(x, y, radius, fill, stroke = '') {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
  }
  function pine(x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    shape([[-2,0],[-2,-7],[-11,-6],[-6,-16],[-9,-15],[-3,-25],[-5,-24],[0,-36],[6,-23],[3,-24],[10,-14],[6,-15],[13,-5],[2,-7],[2,0]], '#295253', ink, 1.2);
    ctx.restore();
  }
  ctx.fillStyle = '#a5dcff';
  ctx.fillRect(0,0,560,300);
  circle(367,70,36,'#ffd84d',ink);
  for (const [x,y] of [[52,43],[203,32],[479,60]]) {
    shape([[x,y],[x+8,y],[x+13,y-6],[x+24,y-6],[x+30,y-13],[x+41,y-13],[x+49,y-6],[x+55,y-6],[x+61,y]],'#fff8e9',ink,1.5);
  }
  shape([[-10,176],[46,127],[65,136],[125,81],[167,116],[214,63],[255,112],[274,101],[324,150],[407,97],[437,126],[488,70],[576,160],[576,300],[-10,300]],'#d4e3df',ink);
  shape([[131,158],[209,73],[188,116],[201,109],[177,147]],'#80b1bd');
  shape([[410,166],[489,73],[470,124],[481,115],[451,156]],'#80b1bd');
  shape([[-5,199],[55,163],[85,175],[158,101],[178,111],[237,48],[256,77],[268,76],[308,125],[327,111],[396,179],[451,149],[565,204],[565,300],[-5,300]],'#fdf7df',ink,2.5);
  shape([[237,49],[215,110],[223,99],[202,144],[221,127],[204,163],[245,117],[255,124],[269,103],[308,126],[268,76],[256,78]],'#70a5b2',ink,1.5);
  shape([[158,102],[139,149],[147,138],[136,164],[166,131],[180,134],[192,112],[177,112]],'#9ebebe');
  shape([[327,112],[307,151],[319,143],[307,164],[330,147],[354,159]],'#87b1b8');
  shape([[-5,226],[68,188],[118,190],[198,165],[256,176],[310,156],[369,169],[454,142],[565,161],[565,310],[-5,310]],'#b9d7cb',ink);
  shape([[-5,247],[73,225],[124,224],[193,195],[265,182],[336,186],[412,164],[491,167],[565,145],[565,310],[-5,310]],'#fff9e9',ink);
  for (let i=0;i<23;i++) {
    const x=i*25-8;
    pine(x,237 - x*.13 + Math.sin(i*1.6)*7,.36+(i%4)*.08);
  }
  shape([[-5,279],[60,256],[124,250],[191,230],[278,223],[340,233],[415,214],[480,203],[565,199],[565,310],[-5,310]],'#d0e5dc',ink);
  for (const [x,y,s] of [[21,284,1.3],[43,279,.9],[70,269,.63],[432,249,.8],[459,244,1.0],[518,231,1.22],[542,226,.8]]) pine(x,y,s);
  shape([[152,301],[215,271],[280,259],[295,250],[281,246],[249,246],[278,242],[315,244],[324,252],[311,260],[248,277],[209,301]],'#fff9e9');
  // Cable, hanger and orange gondola in the foreground.
  shape([[-8,111],[568,3]],null,ink,3);
  const x=335, y=47;
  ctx.save();
  ctx.translate(x,y);
  shape([[-9,-2],[10,-6]],null,ink,6);
  shape([[0,-3],[0,8],[7,15],[7,22]],null,ink,4);
  shape([[-20,24],[26,20],[36,32],[36,59],[26,66],[-19,70],[-31,60],[-31,38]],'#ff713e',ink,3);
  shape([[-22,34],[-10,33],[-10,48],[-26,49]],'#bfe6ed',ink);
  shape([[-5,33],[12,31],[14,46],[-5,48]],'#c9edf3',ink);
  shape([[17,31],[25,30],[30,36],[30,44],[19,46]],'#75a1af',ink);
  shape([[-29,55],[34,49]],null,ink,2);
  ctx.restore();
})();
