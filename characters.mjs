import * as THREE from 'three';

// Sculpt each articulated part in local space, baking the facets into just
// two draw calls (solid surfaces and self-lit inlays). +Z is the front.
const V = (p) => new THREE.Vector3(...p);
const light = (hex) => 0x1000000 + hex;
const { PI, sin, cos } = Math;
const BLACK = 0x101021, COAL = 0x201d30, ROCK = 0x333246, SLATE = 0x49485d;
const BRONZE = 0x91502a, GOLD = 0xe99a3d;
const LAVA = light(0xf8330a), FIRE = light(0xff780e), HOT = light(0xffdb66), SUN = light(0xfff8c1);
const STEEL = 0x778db1, WHITE = 0xf9f1df, SKIN = 0xffbd96;
const origin = [0,0,0];
const TAU = 2*PI;
const {damp} = THREE.MathUtils;
const unit = n=>Math.max(0,Math.min(1,n));
function smooth(a,b,v) {
  const x = unit((v-a)/(b-a));
  return x*x*(3-2*x);
}
// A keyframed anticipation, hold and release. All timing is in action time.
function arc(t,start,peak,hold,end) {
  return smooth(start,peak,t)*(1-smooth(hold,end,t));
}

function palette() {
  return [
    new THREE.MeshStandardMaterial({ vertexColors:true, flatShading:true, side:THREE.DoubleSide, roughness:0.72, metalness:0.1 }),
    new THREE.MeshBasicMaterial({ vertexColors:true, side:THREE.DoubleSide, toneMapped:false })
  ];
}

class Sculpt {
  constructor() {
    this.batches = [{p:[],c:[]},{p:[],c:[]}];
    this.mat = new THREE.Matrix4();
    this.color = new THREE.Color();
  }

  frame(p, angles, fn, scale=[1,1,1]) {
    const prev = this.mat;
    this.mat = prev.clone().multiply(new THREE.Matrix4().compose(
      V(p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...angles)), V(scale)
    ));
    fn(this);
    this.mat = prev;
  }

  both(fn) {
    for (const sign of [1,-1]) this.frame(origin, origin, () => fn(sign), [sign,1,1]);
  }

  tri(color,a,b,c,f=1) {
    const batch = this.batches[color >>> 24];
    this.color.setHex(color & 0xffffff).multiplyScalar(f);
    for (const pt of [a,b,c]) {
      const p = V(pt).applyMatrix4(this.mat);
      batch.p.push(p.x,p.y,p.z);
      batch.c.push(this.color.r,this.color.g,this.color.b);
    }
  }

  // Lathe through a stack of irregular elliptical rings. Each row contains
  // [height, xRadius, zRadius?, xOffset?, zOffset?, colorToNextRing?].
  loft(color, rows, n=8, rough=0) {
    const rings = rows.map(([y,rx,rz=rx,x=0,z=0],k) =>
      Array.from({length:n}, (_,i) => {
        const a = (i+0.5) * PI*2/n;
        const j = 1 + rough*sin(i*43.1 + k*132.8);
        return [x+rx*j*sin(a), y+rough*rx*cos(i*11.8+k*2.9)*0.45, z+rz*j*cos(a)];
      }));
    for (let i=0; i<n; ++i) {
      const j = (i+1)%n;
      const shade = color >= 0x1000000 ? 1 : 0.95 + 0.13*sin(i*13.2);
      for (let k=1; k<rings.length; ++k) {
        const c = rows[k-1][5] ?? color, a = rings[k-1], b = rings[k];
        this.tri(c, a[i], a[j], b[j], shade);
        this.tri(c, b[j], b[i], a[i], shade*(1-rough));
      }
      for (const k of [0,rings.length-1]) {
        const [y,,,x=0,z=0] = rows[k];
        this.tri(k===0 ? color : rows[k][5] ?? color, [x,y,z], rings[k][i], rings[k][j], shade);
      }
    }
  }

  rod(c, a, b, r, end=r, n=6) {
    const v = V(b).sub(V(a));
    const height = v.length();
    const turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());
    const prev = this.mat;
    this.mat = prev.clone().multiply(new THREE.Matrix4().compose(V(a),turn,new THREE.Vector3(1,1,1)));
    this.loft(c, [[0,r],[height,end]], n);
    this.mat = prev;
  }

  line(c, r, pts, n=4) {
    for (let i=1;i<pts.length;i++) this.rod(c,pts[i-1],pts[i],r,r,n);
  }

  rock(c, [x,y,z], [w,h,d], rough=0.05, n=7) {
    this.loft(c, [[y-h,w*.52,d*.55,x,z],[y-h*.48,w*.94,d*.91,x,z],
                  [y+h*.43,w,d,x,z],[y+h,w*.57,d*.6,x,z]], n, rough);
  }

  // Faceted, convex plate, viewed from +Z or -Z.
  plate(c, contour, peak) {
    for (let i=0;i<contour.length;i++) {
      this.tri(c,contour[i],contour[(i+1)%contour.length],peak,1-0.06*(i%3));
    }
  }

  diamond(c, [x,y,z], w,h,d) {
    this.plate(c, [[x,y+h,z],[x-w,y,z],[x,y-h,z],[x+w,y,z]], [x,y,z+d]);
  }

  finish(group, materials) {
    this.batches.forEach(({p,c},i) => {
      if (!p.length) return;
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
      geometry.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
      geometry.computeVertexNormals();
      const mesh = new THREE.Mesh(geometry,materials[i]);
      mesh.castShadow = mesh.receiveShadow = i===0;
      group.add(mesh);
    });
  }
}

function joint(parent, pos) {
  const g = new THREE.Group();
  g.position.set(...pos);
  parent.add(g);
  return g;
}
function part(parent, pos, materials, draw) {
  const g = joint(parent,pos);
  const s = new Sculpt();
  draw(s);
  s.finish(g,materials);
  return g;
}

// A basalt spine with a tapered seam of magma showing through the front.
function spine(s, [x,y,z], [dx,dy,dz], w, hot=true) {
  s.frame([x,y,z],origin,()=>{
    s.loft(COAL,[
      [0,w*.85,w*.92,0,0,BLACK],
      [dy*.22,w,w*.82,dx*.16,dz*.14,ROCK],
      [dy*.64,w*.59,w*.46,dx*.53,dz*.58,COAL],
      [dy,w*.03,w*.03,dx,dz]
    ],5,.055);
    const a = [dx*.08,dy*.12,w*.87+dz*.07], b = [dx*.27,dy*.4,w*.64+dz*.32];
    const c = [dx*.64,dy*.73,w*.37+dz*.67];
    s.tri(hot ? LAVA : BRONZE,[a[0]-w*.24,a[1],a[2]],b,[dx*.35,dy*.19,w*.77+dz*.12]);
    s.tri(hot ? FIRE : GOLD,[b[0]-w*.13,b[1],b[2]],c,[a[0]+w*.16,a[1],a[2]]);
  });
}

function colossusBoot(s) {
  s.loft(BLACK,[
    [.01,.69,.92,0,.25],[.28,.82,1,0,.24,ROCK],[.56,.75,.78,0,.15,COAL],
    [.74,.59,.55,0,0,LAVA],[.86,.56,.55]
  ],7,.06);
  for (let i=-1;i<=1;i++) s.rock(ROCK,[i*.4,.28,1.04-Math.abs(i)*.06],[.25,.25,.4],.08,5);
}

function colossusShin(s) {
  s.loft(BLACK,[
    [.08,.65,.64,0,0,SLATE],[.64,.72,.73,0,.09,BLACK],
    [.74,.63,.62,0,.09,LAVA],[.83,.59,.58]
  ],7,.06);
  s.rock(ROCK,[0,.56,.53],[.66,.58,.47],.09);
  s.diamond(BRONZE,[0,.49,.93],.54,.57,.2);
  s.diamond(COAL,[0,.51,.99],.42,.46,.22);
  s.diamond(FIRE,[0,.55,1.2],.1,.19,.05);
  spine(s,[.39,.37,.22],[.39,.84,-.09],.33,false);
}

function colossusBody(s) {
  // Waist, belt and interlocking rib plates.
  s.loft(COAL,[
    [-.54,.87,.7,0,0,BLACK],[-.22,1.25,.86,0,0,BRONZE],[-.01,1.16,.89,0,0,GOLD],
    [.07,1.13,.86,0,0,BLACK],[.42,1.05,.76,0,0,LAVA],[.56,1.28,.87,0,0,COAL],
    [1.13,1.72,1.05,0,0,FIRE],[1.33,1.88,1.07,0,0,ROCK],[1.98,1.93,.98,0,-.13,BLACK],
    [2.27,1.24,.86,0,-.22]
  ],10,.04);
  s.both(()=>{
    s.rock(ROCK,[.9,-.1,.33],[.58,.48,.57],.1);
    for(let i=0; i<3; i++) {
      s.frame([0,.12+i*.32,.84+i*.095],origin,()=>{
        const w = 1.1+i*.19;
        s.plate(i===0 ? ROCK : COAL,
          [[.03,.19,.04],[w,.62,-.35],[w-.12,.16,-.38],[.21,-.13,.07]], [.52,.19,.14]);
        s.line(i===0 ? GOLD : LAVA,.037,[[.12,.18,.09],[.55,.34,.1],[w,.63,-.34]]);
      });
    }
    // Deep collar. Points direct attention inward to the heart.
    s.plate(SLATE, [[.29,1.78,1.05],[1.2,2.24,.55],[1.9,1.99,.49],[1.57,1.29,.68],[.56,.89,1.15]], [.99,1.61,1.18]);
    s.plate(COAL, [[.48,1.45,1.24],[1.2,1.72,1.08],[1.71,1.87,.87],[1.43,1.35,1.02],[.66,.97,1.22]], [1.03,1.49,1.29]);
    s.line(GOLD,.072,[[.59,.95,1.23],[1.41,1.37,1.04],[1.77,1.91,.86]]);
    s.line(LAVA,.055,[[.49,1.32,1.29],[1.03,1.53,1.31],[1.18,1.74,1.14],[1.61,1.88,.94]]);
    s.line(FIRE,.025,[[.73,1.44,1.3],[1.03,1.53,1.33],[1.18,1.74,1.16]]);
    spine(s,[.79,1.81,-.46],[.66,1.36,-.48],.49);
    spine(s,[.39,1.68,-.82],[.24,1.13,-.66],.37,false);
    // Basalt ridge down the back.
    s.line(FIRE,.055,[[.12,.25,-.8],[.61,1.05,-1],[.42,1.34,-1.05],[.89,1.94,-.96]]);
  });
  s.diamond(GOLD,[0,-.08,.84],.52,.4,.23);
  s.diamond(BLACK,[0,-.08,.93],.41,.33,.25);
  s.diamond(FIRE,[0,-.08,1.16],.11,.14,.06);
}

function furnace(s) {
  s.diamond(BRONZE,origin,.77,.91,.3);
  s.diamond(GOLD,[0,0,.1],.68,.81,.28);
  s.diamond(BLACK,[0,0,.18],.56,.69,.24);
  s.diamond(LAVA,[0,0,.27],.47,.56,.25);
  s.diamond(FIRE,[0,0,.38],.36,.44,.22);
  s.diamond(HOT,[0,0,.5],.22,.34,.18);
  s.diamond(SUN,[0,0,.62],.1,.22,.13);
}

function colossusMask(s) {
  s.rock(BLACK,origin,[.88,.86,.75],.04,8);
  s.rock(COAL,[0,.28,0],[.92,.68,.7],.09);
  s.both(()=>{
    // Swept cheek guards, gold brow, recessed eyes.
    s.plate(ROCK,[[.08,-.26,.84],[.78,.09,.54],[.94,-.24,.45],[.53,-.78,.51],[.26,-.64,.76]], [.54,-.28,.83]);
    s.line(GOLD,.05,[[.26,-.63,.79],[.53,-.46,.82],[.75,-.16,.69]]);
    s.plate(BLACK,[[.03,.21,.82],[.85,.23,.61],[.62,-.13,.75],[.13,-.28,.86]], [.41,0,.83]);
    s.plate(LAVA,[[.055,-.02,.88],[.81,.19,.67],[.59,-.09,.8],[.18,-.26,.92]], [.33,-.06,.95]);
    s.tri(SUN,[.14,-.075,.98],[.72,.12,.79],[.23,-.185,.99]);
    s.plate(BRONZE,[[0,.06,.92],[.91,.36,.52],[1,.71,.23],[.19,.5,.7]], [.52,.43,.8]);
    s.plate(SLATE,[[.01,.27,.92],[.74,.49,.76],[.87,.92,.25],[.15,.81,.6]], [.49,.73,.78]);
    s.line(GOLD,.064,[[.04,.046,.94],[.7,.3,.76],[.96,.5,.48]]);
    spine(s,[.65,.34,.04],[.79,1.28,-.41],.4);
    spine(s,[.41,.62,-.22],[.28,1.1,-.31],.31,false);
    spine(s,[.65,-.27,-.15],[.74,.86,-.62],.35,false);
  });
  s.diamond(GOLD,[0,.46,.78],.28,.59,.25);
  s.diamond(FIRE,[0,.49,.86],.2,.42,.25);
  s.diamond(HOT,[0,.49,1.02],.11,.24,.15);
  spine(s,[0,.67,.26],[0,1.17,-.25],.32);
  s.diamond(BLACK,[0,-.46,.82],.45,.53,.32);
  s.diamond(BRONZE,[0,-.36,.9],.24,.43,.29);
  s.diamond(ROCK,[0,-.35,.99],.17,.38,.27);
  s.both(()=>s.line(FIRE,.029,[[.29,-.36,1],[.26,-.6,.99],[.14,-.8,.95]]));
}

function colossusShoulder(s,side) {
  s.rod(COAL,origin,[.41,-1.22,.28],.71,.44,8);
  s.rod(LAVA,[.3,-.86,.2],[.4,-1.19,.28],.57,.48,8);
  s.loft(BLACK,[
    [-.68,.76,.71,0,0,BRONZE],[-.56,1,.85,0,0,GOLD],[-.46,1.08,.89,0,0,COAL],
    [-.16,1.15,.99,0,0,LAVA],[-.06,1.17,1,0,0,SLATE],[.44,1.02,.91,0,-.05,ROCK],
    [.71,.75,.64,-.1,-.08]
  ],8,.05);
  s.plate(ROCK,[[-.82,.21,.65],[.19,.53,.78],[.92,.21,.63],[.44,-.32,.97],[-.32,-.42,.94]],[.02,.17,1.12]);
  s.line(GOLD,.047,[[-.53,-.24,.91],[-.1,-.5,.98],[.38,-.37,.98],[.92,.09,.65]]);
  s.line(LAVA,.046,[[-.61,.15,.86],[-.23,.24,1.056],[-.08,.123,1.11],[.32,.23,1.036],[.58,.391,.762]]);
  s.diamond(BRONZE,[.03,.12,1.07],.37,.41,.1);
  s.diamond(FIRE,[.03,.12,1.1],.21,.26,.15);
  spine(s,[-.28,.35,-.18],[.13,1.16,-.55],.46);
  spine(s,[.19,.29,-.22],[.84,side===1 ? 1.54 : 1.28,-.57],.59);
  spine(s,[.67,.04,-.18],[1.05,side===1 ? .97 : 1.16,-.19],.47,false);
  spine(s,[.85,-.24,.22],[.85,.52,.07],.32);
  spine(s,[.39,.1,.45],[.39,.94,.05],.36);
}

function colossusFist(s) {
  s.frame(origin,[-.42,0,.14],()=>{
    s.loft(BLACK, [
      [-1.45,.57,.56,0,0,LAVA],[-1.31,.68,.64,0,0,GOLD],[-1.22,.78,.74,0,0,BRONZE],
      [-1.07,.83,.79,0,0,COAL],[-.55,.91,.88,0,0,ROCK],[-.33,.87,.81,0,0,GOLD],
      [-.24,.81,.77,0,0,BLACK],[.04,.55,.55]
    ],8,.055);
    s.line(LAVA,.06,[[-.57,-.44,.57],[-.21,-.88,.79],[.19,-.63,.84],[.71,-1.08,.43]]);
    s.line(FIRE,.043,[[-.22,-.85,.81],[.06,-1.22,.74]]);
    spine(s,[.53,-.78,0],[.76,.88,-.18],.36,false);
    s.rock(COAL,[0,-1.76,.06],[.85,.69,.75],.09);
    s.rock(LAVA,[0,-1.84,.41],[.73,.51,.38],.025);
    // Solid individual knuckles with a curled thumb.
    for(let i=0;i<4;i++) {
      const x = (i-1.5)*.39;
      const z = .74-x*x*.31, y = -1.98+x*.18;
      s.rock(i===1 ? SLATE : ROCK,[x,y,z],[.215,.48-Math.abs(x)*.16,.33],.13,5);
      if(i<3) s.rod(LAVA,[x+.196,y-.192,z+.134],[x+.196,y+.25,z+.119],.018,.053,4);
      s.rock(COAL,[x,y-.34,z-.21],[.25,.26,.37],.12,5);
    }
    s.rock(SLATE,[-.66,-1.62,.38],[.38,.36,.48],.14,5);
    s.rock(ROCK,[-.77,-1.92,.56],[.29,.36,.32],.12,5);
  });
}

// Authored in joint space. Each entry has a preparation pose and a contact
// pose. Body keys are [compression, pitch, yaw, roll, sway, advance, gaze].
// Arms are [raise, open, aim, elbow, inward twist], mirrored by the rig.
function pose(body, right, left=right) { return [...body,...right,...left]; }
const neutral = pose([0,0,0,0,0,0,0],[0,0,0,0,0]);
const moves = {
  rush:[
    pose([.18,-.13,.58,.1,.29,-.36,.16],[1.36,.28,.46,.83,-.12],[.37,.14,-.49,.44,-.22]),
    pose([.49,.4,-.38,-.09,-.24,.43,-.13],[.29,-.05,-.39,.32,-.26],[-.3,.48,.37,.53,0])
  ],
  stars:[
    pose([-.14,-.21,.09,-.08,-.13,-.12,-.31],[1.65,.67,.42,.52,-.09],[1.48,.81,.32,.64,-.1]),
    pose([.27,.21,-.07,.07,.09,.2,.16],[.74,.28,-.41,.23,-.41],[.58,.35,-.32,.37,-.25])
  ],
  pulse:[
    pose([-.08,-.12,.18,.17,-.34,-.16,.09],[.54,.48,.28,.72,-.33],[.14,.21,-.13,.56,-.2]),
    pose([.43,.18,-.05,-.11,.23,.12,.15],[.17,.32,.08,.22,.05],[.29,.48,.48,.47,-.18])
  ],
  ring:[
    pose([.16,.1,-.17,.04,-.23,-.14,.1],[.88,.74,.94,.18,.16],[.78,.76,.96,.33,.19]),
    pose([.25,.16,.07,-.02,.03,.26,-.03],[.68,.12,-.81,.68,-.49],[.56,.09,-.87,.76,-.61])
  ],
  wave:[
    pose([.42,.17,.04,-.03,.04,-.33,.21],[.36,.07,-.61,1.08,-.39]),
    pose([-.1,-.13,-.04,.02,0,.29,-.22],[.92,.56,.74,.05,.24])
  ],
  leap:[
    pose([-.11,-.18,.17,.08,0,-.07,-.21],[1.45,.39,.31,.57,-.15],[1.36,.38,.23,.65,-.2]),
    pose([.59,.29,0,0,0,.12,.14],[.21,.003,-.24,.41,-.26])
  ],
  recoil:[
    pose([.53,.31,-.07,.09,.05,-.06,.17],[-.14,.32,.24,.63,-.41],[-.02,.35,.19,.71,-.38]),
    pose([-.19,-.16,0,-.06,0,.3,-.19],[1.13,.95,.67,.36,.14])
  ],
  twins:[
    pose([.29,.23,-.08,.04,-.1,.19,.28],[.38,.74,.71,.6,-.33]),
    pose([-.17,-.28,-.06,.03,0,-.15,-.26],[1.55,.92,.55,.72,-.35])
  ],
  bombs:[
    pose([.19,.16,.39,.19,-.22,-.32,.24],[1.81,.12,.44,.19,-.4],[.06,.57,.48,.68,-.17]),
    pose([.28,.14,-.38,-.14,.18,.32,-.11],[.65,.31,-.67,.82,.04],[1.66,.58,.2,.53,.14])
  ],
  siege:[
    pose([-.1,-.18,.01,.03,0,-.18,-.4],[1.73,.53,-.22,.87,-.34]),
    pose([.53,.29,.1,0,-.08,.24,.12],[.13,.39,-.13,.36,-.2])
  ],
  cross:[
    pose([.23,.08,.63,-.08,.11,-.14,.11],[.61,.18,-.73,.87,-.7],[.36,.05,-.64,.54,-.5]),
    pose([.06,-.09,-.49,.14,-.24,.1,-.17],[.73,.61,.89,.19,.21],[.8,.76,.93,.29,.18])
  ],
  chain:[
    pose([.23,.13,-.28,.07,-.19,-.28,.06],[.12,.23,-.34,1.12,-.56],[.76,.27,-.52,.47,-.42]),
    pose([.06,.08,.26,-.12,.25,.29,-.07],[.81,.31,.08,.28,-.11],[1.18,.11,-.68,.1,-.11])
  ],
  vents:[
    pose([.22,.06,.21,-.04,.12,-.13,.18],[1.24,.37,-.14,.57,-.2],[.35,.16,.21,.66,-.24]),
    pose([.35,.29,-.11,.06,-.14,.16,.14],[.21,.13,-.05,.29,-.15],[.75,.46,.27,.44,-.26])
  ],
  cleave:[
    pose([.44,.24,.76,.24,.42,-.37,.04],[-.13,.38,.66,.19,.17],[.56,.33,-.44,.49,-.15]),
    pose([-.02,-.08,-.75,-.14,-.18,.52,-.1],[1.23,.13,-.45,.42,-.47],[-.29,.41,.5,.4,.21])
  ],
  burst:[
    pose([.47,.32,.12,.07,0,-.19,.44],[.52,.11,-.59,1.15,-.44]),
    pose([-.13,-.27,-.15,-.09,0,.27,-.29],[1.38,.67,.93,.23,.14])
  ],
  doom:[
    pose([-.16,-.29,0,0,0,-.15,-.32],[1.81,.2,.16,.62,-.24]),
    pose([.53,.38,0,0,0,.2,.31],[.28,.18,-.22,.41,-.27])
  ],
  jab:[
    pose([.08,-.04,.22,.03,.09,-.09,.09],[.15,.1,.13,.31,-.22],[.27,.22,-.25,.37,-.25]),
    pose([.12,.19,-.32,-.05,-.08,.24,-.06],[1.13,.09,-.41,.16,-.09],[-.07,.21,.24,.41,.12])
  ]
};

const UP = new THREE.Vector3(0,1,0);
function basaltLeg(rig,materials,sign) {
  const boot=part(rig,origin,materials,colossusBoot);
  boot.scale.x=sign;
  const shin=part(boot,[0,.78,0],materials,colossusShin);
  const thigh=part(rig,origin,materials,s=>s.loft(COAL,[[0,.562],[.6,.571],[1.19,.594]],7,.045));
  const axis=new THREE.Vector3();
  function bend(hip,compress,lift,tuck,fallen) {
    boot.position.set(sign*(1.04+.14*tuck),lift,(sign>0 ? .14:-.21)+tuck*sign*.38);
    boot.rotation.set(-.206*lift+.31*tuck,sign*.24,sign*.09*tuck,'YXZ');
    shin.rotation.x=.067+.48*compress+.49*lift+.57*fallen;
    shin.rotation.z=-.11*compress;
    // Connect the moving hip to a planted greave even as the torso lunges.
    thigh.position.set(0,.632,.059).applyQuaternion(shin.quaternion).add(shin.position);
    thigh.position.x*=sign;
    thigh.position.applyQuaternion(boot.quaternion).add(boot.position);
    axis.set(sign*.68,.04,-.11).applyQuaternion(hip.quaternion).add(hip.position).sub(thigh.position);
    thigh.scale.y=Math.max(.42,axis.length());
    thigh.quaternion.setFromUnitVectors(UP,axis.normalize());
  }
  return bend;
}

export function createBoss() {
  const materials=palette(), root=new THREE.Group(), rig=joint(root,origin);
  rig.scale.setScalar(.826);
  const body=part(rig,[0,2.27,0],materials,colossusBody);
  const head=part(body,[0,2.47,.78],materials,colossusMask);
  const heart=part(body,[0,1.18,1.1],materials,furnace);
  heart.rotation.x=-.3;
  const limbs=[1,-1].map(sign=>{
    const mirror=joint(body,[sign*2.1,1.86,0]);
    mirror.scale.x=sign;
    const shoulder=part(mirror,origin,materials,s=>colossusShoulder(s,sign));
    const wrist=part(shoulder,[.39,-1.02,.25],materials,colossusFist);
    const leg=basaltLeg(rig,materials,sign);
    return {sign,shoulder,wrist,leg};
  });
  const sample=new Float32Array(neutral.length);
  let fallen=0, open=0, heat=0, recoil=0, lastIndex=0,lastAttack=0,jabSide=1;
  function update(t,dt,state={}) {
    const {casting,dead=false,stage=1,exposed=false}=state;
    const attack=unit(state.attack||0), hit=unit(state.hit||0);
    const air=unit(state.airborne||0);
    const cast=state.castKey||(casting?'stars':'');
    const key=cast||(attack ? state.impactKey==='auto' ? 'jab' : state.impactKey||'jab' : '');
    const p=unit(state.progress??(casting ? .66:0)), follow=1-attack;
    if(cast) {lastIndex=state.hitIndex??0;}
    if(key==='jab'&&attack>lastAttack+.18) jabSide*=-1;
    lastAttack=attack;
    const jab=key==='jab', jump=key==='leap', pulse=key==='pulse', vent=key==='vents';
    const [ready,contact]=moves[key]||moves.jab;
    fallen=unit(fallen+dt*(dead ? .895:-3.55));
    open=damp(open,exposed?1:0,5.1,dt);
    heat=damp(heat,(stage-1)/3,2.81,dt);
    recoil=damp(recoil,hit,hit>recoil?32:12,dt);
    const life=1-smooth(0,.39,fallen);
    const collapse=smooth(.14,.91,fallen), sag=arc(fallen,.03,.36,.44,.71);
    const tremor=sin(t*27)*sag;
    const breath=((1-heat)*sin(t*1.99)+heat*sin(t*2.43))*life, idle=sin(t*1.35)*life;
    // Pulse receives a fresh cast clock per footfall. Eruptions instead
    // use three accents on a single sequence clock.
    const index=cast ? (state.hitIndex??0) : lastIndex;
    const beat=vent ? p*4.27 : 0;
    const ventIndex=beat<2.35?0:beat<3.31?1:2;
    const mirror=(((pulse&&index%2)||(vent&&ventIndex===1))?-1:1)*(jab?jabSide:1);
    let aim=0, slam=0, carry=0, compress=0, foot=0;
    if(cast) {
      const mark=vent?2.35+.96*ventIndex:1;
      const local=vent ? unit((beat-(ventIndex?mark-.96:0))/(ventIndex ? .96:2.35)) : p;
      const wind=smooth(jump?.07:0,jump ? .32:key==='siege'?.175:pulse&&index ? .56:.52,local);
      const release=smooth(jump ? .863:pulse ? .704:vent ? .728:.819,1,local);
      const effort=.83+.17*smooth(.49,.82,local)+.013*sin(14*t)*wind;
      aim=wind*(1-release)*effort;
      slam=release;
      compress=arc(local,0,.13,.185,.39)*(jump ? .45:.134);
      if(jump) compress=.59*arc(local,0,.095,.113,.173);
      if(key==='siege')aim*=.96+.065*sin(12*local*PI);
      if(key==='twins')compress=.32*arc(local,0,.2,.47,.73);
      if(pulse) foot=arc(local,.075,.51,.743,1);
      if((pulse&&index)||(vent&&ventIndex)) {
        // Follow through the previous contact while shifting weight onto
        // that foot to load the opposite leg.
        carry=1-smooth(.018,.36,local);
      }
    } else if(attack) {
      if(jab) {
        aim=arc(follow,0,.138,.149,.355);
        slam=arc(follow,.124,.374,.456,1);
      } else {
        const recoilTime=jump ? .38:.19;
        slam=(1-smooth(recoilTime,1,follow))*(1+.066*sin(PI*follow/recoilTime)*(follow<recoilTime));
        compress=(jump ? .123:.064)*arc(follow,0,.15,.19,.62)-.064*arc(follow,.45,.71,.77,1);
      }
    }
    const action=(aim+slam+carry)*life;
    for(let i=0;i<sample.length;i++) {
      // Reflect the authored keys *before* damping. At a footfall the
      // outgoing contact belongs to the opposite side of the incoming pose.
      const swapped=i<7 ? i : i<12 ? i+5 : i-5;
      const current=mirror===1 ? i : swapped;
      const prior=mirror===1 ? swapped : i;
      const direction=i>=2&&i<=4 ? mirror : 1;
      const opposite=i>=2&&i<=4 ? -mirror : 1;
      const target=((ready[current]*aim+contact[current]*slam)*direction+contact[prior]*carry*opposite)*life;
      // Stop abruptly at contact, then let the joints settle under weight.
      const rate=cast&&(p>.78||pulse||vent)?42:attack?35:cast?19:11;
      sample[i]=damp(sample[i],target,rate,dt);
    }
    const [squat,pitch,turn,tilt,sway,advance,gaze]=sample;
    const drive=action;
    const shiver=(key==='doom'||key==='burst')?aim*.023*sin(33*t):0;
    const drop=squat+compress*life+.38*sag+collapse*1.02;
    body.position.set(
      sway+.054*idle+.033*tremor,
      2.27+.081*breath-drop+.082*open+.045*air,
      advance+.03*breath-.092*recoil-.15*open-.24*collapse);
    body.rotation.set(
      .024+.024*breath+pitch-.055*recoil-.102*open+.625*collapse+.18*sag,
      .057*idle+turn+shiver+.043*tremor,
      .018*idle+tilt+.06*collapse,'YXZ');
    head.rotation.set(
      -.422+.039*sin(t*2.19)*life-.57*pitch+gaze+.053*recoil+.63*collapse,
      -.072*idle-.77*turn+.09*tremor,
      -.495*tilt+.092*collapse);
    heart.position.z=1.1+.057*drive+.032*breath-.13*open;
    heart.scale.setScalar(1+.043*breath+.103*drive-.132*open-.16*collapse);
    for(const {sign,shoulder,wrist,leg} of limbs) {
      const leading=sign===mirror;
      const i=sign===1?7:12;
      const loose=sin(t*1.93+sign)*life;
      const tuck=(sign===1 ? .712:.439)*air;
      const lift=(leading?foot*.98:0)+tuck;
      leg(body,drop,lift,air,collapse);
      shoulder.rotation.set(
        -.07+.069*loose-sample[i]+.123*collapse-.06*open,
        sample[i+2]+.309*open+.017*idle,
        .055+.035*breath+sample[i+1]+.173*open+.084*air+.169*collapse,'YXZ');
      wrist.rotation.set(
        -.045-.071*loose-sample[i+3]-1.24*collapse-.214*sag-.171*open,
        sample[i+4]-.024*idle,
        -.087+.037*sin(t*2.15+1.7)*life-.036*drive,'YXZ');
    }
    materials[0].emissive.setHex(0xff4212).multiplyScalar(
      (.136*recoil+.052*heat+.062*drive+.029*open+.041*air)*life);
    materials[1].color.setRGB(1,1-.183*heat,1-.34*heat).multiplyScalar(
      (1+.129*breath+.49*drive+.412*heat+.39*open)*(1-.985*smooth(.16,.91,fallen)));
  }
  update(0,0);
  return {root,update};
}

// Saturated capes and head silhouettes keep each job legible from above.
const looks = {
  tank:   {cloth:0x1472eb, trim:0x6ed8ff, dark:0x162956, armor:0xc5e6f4, hair:0x173eae, gem:light(0x79ecff)},
  healer: {cloth:0x14bb85, trim:0x83ffbe, dark:0x145254, armor:0xfffadf, hair:0xffdd9a, gem:light(0x73ffc1)},
  blade:  {cloth:0xf83624, trim:0xff7530, dark:0x561634, armor:0x463546, hair:0x401f35, gem:light(0xff9849)},
  mage:   {cloth:0x9b47ed, trim:0xf0a6ff, dark:0x351d68, armor:0x50498e, hair:0xc3a4ff, gem:light(0xdfa8ff)}
};

function heroSkirt(s,role,c) {
  if (role==='mage'||role==='healer') {
    s.loft(c.armor,[
      [.07,.43,.33,0,-.04,GOLD],[.135,.422,.33,0,-.04,c.dark],
      [.18,.4,.32,0,-.04,c.armor],[.61,.221,.19]
    ],9);
  }
}

function heroChest(s,c) {
  s.loft(c.dark,[
    [.44,.32,.24,0,0,c.cloth],[.56,.3,.215],[.63,.295,.216,0,0,GOLD],
    [.69,.297,.218,0,0,c.armor],[.97,.37,.247,0,0,c.armor],[1.12,.25,.21]
  ]);
  s.rock(c.cloth,[0,1.104,0],[.346,.124,.296],.016,9);
  s.loft(GOLD,[[.99,.348,.262],[1.034,.36,.277]]);
  s.diamond(GOLD,[0,1.01,.26],.098,.126,.06);
  s.diamond(c.gem,[0,1.01,.3],.065,.079,.066);
  s.diamond(GOLD,[0,.644,.228],.102,.088,.035);
}

function pauldron(s,role,c) {
  s.rock(c.dark,[-.01,-.032,0],[.184,.132,.211],.03,6);
  s.loft(GOLD,[
    [-.072,.218,.233,.024],[-.023,.219,.232,.023,0,c.armor],
    [.101,.18,.189,.006,0,c.armor],[.141,.092,.131,-.012]
  ],6);
  if(role==='tank') s.rod(WHITE,[.074,.042,-.025],[.247,.225,-.059],.11,.018,5);
  if(role==='blade') s.rod(GOLD,[.096,.014,-.064],[.288,.158,-.103],.094,.008,5);
}

function heroCape(s,role,c) {
  if(role==='blade') {
    s.both((sign)=>{
      const end = sign===1 ? [.65,-.404,-.93] : [.37,-.48,-.72];
      s.plate(c.cloth,[[.0,.014,0],[.218,.032,.04],[.385,-.237,-.45],end,[.119,-.369,-.398]],[.245,-.24,-.354]);
      s.line(c.trim,.024,[[.113,-.093,-.129],[.132,-.351,-.411],end],4);
    });
    return;
  }
  s.both(()=>{
    const edge = [[.245,0,.084],[.387,-.4,-.151],[.474,-.831,-.293],[.124,-.936,-.372],[0,-.896,-.354]];
    s.plate(c.cloth,[[0,.023,-.046],...edge],[.245,-.49,-.252]);
    s.line(role==='healer' ? WHITE : GOLD,.028,edge);
    s.tri(c.dark,[0,.021,-.05],[.11,-.915,-.37],[0,-.896,-.36]);
    s.tri(c.dark,[.203,-.073,-.061],[.452,-.817,-.31],[.359,-.831,-.331]);
  });
  s.frame([0,-.45,-.269],[.312,0,0],()=>{
    s.diamond(GOLD,origin,.172,.273,-.017);
    s.diamond(c.dark,[0,0,-.018],.114,.186,-.026);
    s.diamond(c.gem,[0,0,-.035],.064,.127,-.04);
    if(role==='tank') s.both(()=>s.tri(WHITE,[.06,.057,-.035],[.284,.152,-.016],[.103,-.029,-.034]));
  });
}

function knightHelm(s,c) {
  s.loft(STEEL,[
    [-.305,.315,.297,0,0,c.dark],[-.227,.376,.348,0,0,STEEL],[-.153,.381,.35,0,0,BLACK],
    [.001,.392,.372,0,0,GOLD],[.067,.4,.372,0,0,c.armor],[.249,.329,.319,0,0,c.armor],
    [.345,.158,.158]
  ],10);
  s.both(()=>{
    s.plate(c.armor,[[.234,.011,.307],[.385,.006,.072],[.368,-.258,.058],[.146,-.289,.326]], [.289,-.134,.298]);
    s.tri(c.gem,[.041,-.055,.367],[.251,-.018,.323],[.111,-.103,.374]);
    s.rod(GOLD,[.364,.055,.049],[.504,.268,-.139],.082,.014,5);
  });
  s.line(GOLD,.04,[[0,-.242,.345],[0,.088,.365],[0,.326,.178],[0,.347,-.156],[0,.05,-.366]]);
  // Cobalt horsehair crest over the silver helmet.
  s.rod(GOLD,[0,.294,0],[0,.416,-.032],.098,.087);
  s.loft(c.cloth,[
    [.37,.08,.078,0,-.053],[.47,.12,.176,0,-.097],[.544,.103,.109,0,-.142]
  ],6);
  s.plate(c.cloth,[[-.105,.485,-.123],[-.118,.361,-.388],[.031,.17,-.614],[.122,.406,-.351],[.086,.491,-.147]], [0,.546,-.31]);
  s.line(c.trim,.028,[[0,.475,.017],[0,.55,-.19],[0,.481,-.364],[.035,.184,-.611]]);
}

function heroHead(s,role,c) {
  if(role==='tank') return knightHelm(s,c);
  s.rock(SKIN,[0,-.028,.058],[.32,.306,.301],.012,9);
  s.rock(c.hair,[0,.045,-.088],[.375,.341,.337],.05,9);
  s.both(()=>{
    s.rock(BLACK,[.121,-.052,.328],[.041,.073,.028],0,6);
    s.rock(c.gem,[.121,-.056,.35],[.024,.035,.012],0,5);
    s.rod(c.hair,[.249,.1,.208],[.318,-.328,.156],.119,.017,5);
    s.tri(c.hair,[.021,.27,.205],[.382,.039,.218],[.104,.048,.374]);
  });
  if (role==='healer') {
    // A laurel, pale side braids and a long blonde tail.
    s.rock(WHITE,[0,.206,0],[.388,.207,.375],.024,8);
    s.rod(c.hair,[0,-.024,-.268],[0,-.571,-.454],.236,.133,7);
    s.rod(GOLD,[0,-.375,-.389],[0,-.431,-.409],.187,.177,7);
    s.both(()=>{
      s.rod(WHITE,[.21,.128,-.21],[.299,-.601,-.344],.144,.016,6);
      s.line(GOLD,.035,[[0,.152,.375],[.371,.168,.117],[.366,.146,-.118],[0,.093,-.411]]);
      s.rod(c.cloth,[.313,.135,-.122],[.528,.341,-.31],.095,.01,5);
      s.rod(c.trim,[.318,.175,-.018],[.459,.415,-.115],.085,.004,5);
    });
    s.diamond(GOLD,[0,.071,-.414],.118,.154,-.04);
    s.diamond(c.gem,[0,.071,-.449],.072,.097,-.049);
  }
  if(role==='blade') {
    // Windswept locks and a knotted headband.
    for(let i=-2;i<=2;i++) {
      const k = i*.107;
      s.rod(i%2===0 ? c.hair : c.dark,[k,.22-Math.abs(k)*.53,.017],
        [k*2.13+.117,.458-Math.abs(k)*1.51,-.359],.166,.008,5);
    }
    s.loft(c.cloth,[[.01,.391,.414,0,-.03],[.103,.404,.41,0,-.022]],10);
    s.rock(c.trim,[.164,.057,-.411],[.1,.091,.081]);
    s.rod(c.cloth,[.153,.047,-.421],[.474,-.053,-.882],.103,.01,5);
    s.rod(c.trim,[.16,.052,-.404],[.109,-.274,-.806],.073,.014,5);
    s.diamond(GOLD,[0,.043,.377],.081,.09,.021);
  }
  if(role==='mage') {
    // Broad luminous brim, tilted peak and hanging north star.
    s.frame([0,.124,0],[.056,0,.104],()=>{
      s.loft(c.dark,[
        [-.054,.615,.543,0,0,GOLD],[-.014,.634,.557,0,0,c.armor],
        [.066,.378,.364,0,0,c.cloth],[.188,.332,.318,0,0,c.dark],
        [.411,.213,.195,.064,-.04,c.dark],[.607,.107,.088,.208,-.07,c.dark],
        [.579,.008,.008,.428,-.092]
      ],10);
      s.loft(GOLD,[[.165,.359,.337],[.194,.349,.327]],10);
      s.diamond(GOLD,[0,.15,-.353],.119,.131,-.044);
      s.diamond(c.gem,[0,.15,-.386],.064,.081,-.049);
      s.rod(GOLD,[.424,.576,-.093],[.452,.389,-.095],.015);
      s.diamond(HOT,[.451,.342,-.096],.058,.077,-.032);
    });
    s.both(()=>s.rod(c.hair,[.24,.027,-.242],[.244,-.535,-.326],.134,.047));
  }
}

function guardianShield(s,c) {
  s.frame([.223,.18,.05],[.039,1.813,-.056],()=>{
    const edge = [[0,.505,0],[-.385,.346,0],[-.333,-.128,0],[0,-.558,0],[.333,-.128,0],[.385,.346,0],[0,.505,0]];
    s.plate(c.dark,edge.slice(0,-1),[0,.031,-.07]);
    s.plate(c.cloth,edge.slice(0,-1),[0,.021,.156]);
    s.line(GOLD,.048,edge,5);
    s.diamond(GOLD,[0,.028,.161],.182,.314,.049);
    s.diamond(c.gem,[0,.028,.204],.098,.169,.046);
    s.both(()=>s.tri(WHITE,[.096,.108,.17],[.317,.25,.043],[.193,-.015,.121]));
  });
}

function heroSword(s,c,curved) {
  s.frame(origin,[curved ? .38 : .21,0,curved ? -.77 : -.45],()=>{
    s.rod(BRONZE,[0,-.22,0],[0,.166,0],.049);
    s.rock(c.gem,[0,-.21,0],[.061,.074,.065]);
    s.rod(GOLD,[-.221,.14,0],[.221,.14,0],.048);
    s.both(()=>s.rod(GOLD,[.116,.147,0],[.26,.242,0],.056,.011,5));
    s.diamond(c.gem,[0,.153,.054],.088,.092,.029);
    s.diamond(c.gem,[0,.153,-.054],.088,.092,-.029);
    s.loft(WHITE,[
      [.165,.108,.054],[.286,.153,.065],[curved ? .628 : .931,.104,.049,curved ? .055 : 0],
      [curved ? .927 : 1.239,.001,.001,curved ? .243 : 0]
    ],4);
    s.line(c.gem,.033,[[0,.23,-.041],[curved ? .043 : 0,curved ? .64 : .905,-.03],
                       [curved ? .219 : 0,curved ? .889 : 1.137,0]]);
  });
}

function magicStaff(s,c,healer) {
  s.frame(origin,[.073,0,-.166],()=>{
    s.rod(c.dark,[0,-.512,0],[0,.936,0],.04,.048,7);
    s.rod(GOLD,[0,-.536,0],[0,-.376,0],.021,.058);
    s.rod(GOLD,[0,.704,0],[0,.993,0],.044,.101);
    s.rock(c.gem,[0,.91,0],[.085,.088,.096],.01,6);
    if(healer) {
      s.both(()=>{
        s.line(GOLD,.033,[[0,.918,0],[.176,1.114,0],[.113,1.271,0]]);
        s.rod(WHITE,[.05,.949,0],[.317,1.209,.028],.092,.002);
        s.rod(c.cloth,[.024,.843,0],[.261,1.04,-.023],.061,.005);
      });
      s.loft(c.gem,[[.981,.002],[1.19,.121],[1.394,.004]],5);
    } else {
      s.line(GOLD,.051,[[.144,.973,0],[.21,1.122,0],[.147,1.291,0],[.033,1.371,0],[-.13,1.345,0]],5);
      s.line(GOLD,.058,[[.166,.997,0],[0,.936,0],[-.126,.993,0],[-.177,1.107,0]],5);
      s.loft(c.gem,[[1.014,.003],[1.153,.103],[1.296,.002]],5);
      s.diamond(HOT,[-.171,1.338,0],.058,.077,.033);
    }
  });
}

// Legs are posed from the boot up. In a run the foot travels back through
// the rig at ground speed while it bears weight. The opposite foot recovers
// through a higher, longer arc. Both feet stay level during torso turns.
const DOWN = new THREE.Vector3(0,-1,0);
const HIP = .588, THIGH=.283, SHIN=.274;
function heroLeg(parent,materials,c,sign) {
  const upper = part(parent,origin,materials,s=>{
    s.rod(c.dark,origin,[0,-THIGH,0],.141,.109,7);
    s.rock(c.armor,[0,-THIGH,.017],[.114,.105,.125],.025,6);
  });
  const lower = part(parent,origin,materials,s=>{
    s.rod(BLACK,origin,[0,-SHIN,0],.136,.116);
    s.rod(GOLD,[0,-.026,0],[0,-.079,0],.142,.14);
  });
  const boot = part(parent,origin,materials,s=>{
    s.rock(c.dark,origin,[.139,.118,.126],.016,6);
    s.rock(c.dark,[0,-.044,.094],[.149,.087,.159],.026,7);
  });
  const reach = new THREE.Vector3(), knee = new THREE.Vector3();
  // The pole vector always bends the knee toward the forward hemisphere,
  // including backpedalling and sharply diagonal strafes.
  function solve(x,y,z,tx,ty,tz,yaw,toe) {
    upper.position.set(x,y,z);
    boot.position.set(tx,ty,tz);
    boot.rotation.set(toe,yaw,0,'YXZ');
    reach.subVectors(boot.position,upper.position);
    const d = Math.min(THIGH+SHIN-.0001,Math.max(.04,reach.length()));
    reach.normalize();
    const along = (THIGH*THIGH - SHIN*SHIN + d*d)/(2*d);
    knee.set(sin(yaw*.7)+sign*.18,0,1);
    knee.addScaledVector(reach,-knee.dot(reach)).normalize();
    knee.multiplyScalar(Math.sqrt(Math.max(0, THIGH*THIGH-along*along))).addScaledVector(reach,along);
    lower.position.copy(upper.position).add(knee);
    upper.quaternion.setFromUnitVectors(DOWN,knee.normalize());
    knee.subVectors(boot.position,lower.position);
    // Only the trailing leg can briefly overextend at a change of direction.
    lower.scale.y = Math.max(1,knee.length()/SHIN);
    lower.quaternion.setFromUnitVectors(DOWN,knee.normalize());
  }
  return solve;
}

function heroArm(chest,materials,role,c,sign) {
  const side = joint(chest,[.359*sign,1.012,0]);
  side.scale.x = sign;
  const pad = part(side,origin,materials,s=>pauldron(s,role,c));
  const arm = part(side,origin,materials,s=>{
    s.rod(c.dark,origin,[.072,-.241,.044],.141,.113,6);
    s.rock(c.dark,[.072,-.238,.037],[.107,.105,.102],.02,6);
  });
  const elbow = part(arm,[.072,-.241,.044],materials,s=>{
    s.rod(c.armor,origin,[.057,-.112,.197],.14,.108,7);
    s.rod(GOLD,[.049,-.086,.146],[.06,-.122,.201],.123,.111,7);
    s.rock(BLACK,[.064,-.143,.25],[.119,.113,.118],.01,6);
  });
  const weapon = part(elbow,[.064,-.143,.25],materials,s=>{
    if(role==='healer'||role==='mage') {
      if(sign===1) magicStaff(s,c,role==='healer');
    } else if(sign===-1 && role==='tank') guardianShield(s,c);
    else heroSword(s,c,role==='blade');
  });
  const inv = new THREE.Quaternion(), target = new THREE.Euler(0,0,0,'YXZ');
  function pose(lift,splay,reach,bend,toolPitch,toolYaw,toolRoll) {
    arm.rotation.set(-lift,reach,splay,'YXZ');
    elbow.rotation.x = -bend;
    pad.rotation.set(-lift*.27,reach*.24,splay*.58,'YXZ');
    // Express tool orientation in chest space. This keeps the grip fixed
    // to the palm even as the forearm folds during an overhead strike.
    inv.multiplyQuaternions(arm.quaternion,elbow.quaternion).invert();
    weapon.quaternion.setFromEuler(target.set(toolPitch,toolYaw,toolRoll)).premultiply(inv);
  }
  const short=role==='blade',sword=short||role==='tank'&&sign===1;
  pose.grip=weapon;
  const tip=sword?
    new THREE.Vector3(short?.237:0,short?.92:1.23,0).applyEuler(new THREE.Euler(short?.38:.21,0,short?-.77:-.45)):
    role==='tank'?new THREE.Vector3(.43,.2,.05):new THREE.Vector3(0,1.18,0).applyEuler(new THREE.Euler(.073,0,-.166));
  pose.tip=joint(weapon,tip.toArray());
  return pose;
}

export function createHero(role) {
  const c = looks[role];
  const materials = palette();
  const root = new THREE.Group(), tumble = joint(root,[0,.78,0]);
  const pelvis = joint(tumble,[0,HIP-.78,0]);
  const spine = joint(pelvis,origin);
  const chest = part(spine,[0,-HIP,0],materials,s=>heroChest(s,c));
  const head = part(chest,[0,1.478,0],materials,s=>heroHead(s,role,c));
  const cape = part(chest,[0,1.102,-.226],materials,s=>heroCape(s,role,c));
  const healer=role==='healer', caster = healer||role==='mage', blade=role==='blade', tank=role==='tank';
  const skirt = caster ? part(pelvis,[0,-HIP,0],materials,s=>heroSkirt(s,role,c)) : null;
  const limbs = [1,-1].map(sign=>({
    sign,leg:heroLeg(tumble,materials,c,sign),arm:heroArm(chest,materials,role,c,sign)
  }));
  const phase = ['tank','healer','blade','mage'].indexOf(role)*1.77;
  const tumbleAxis = new THREE.Vector3();
  // During a roll or collapse the weapon or a knee may touch first. Keep the
  // entire pose above the local ground without detaching the hand from its grip.
  const contactParts=[];
  tumble.traverse(part=>{
    if(part.isMesh)contactParts.push([part,part.geometry.attributes.position.array]);
  });
  function keepClear(){
    root.updateWorldMatrix(true,true);
    let floor=root.matrixWorld.elements[13],low=floor;
    for(const [part,pts] of contactParts){
      const m=part.matrixWorld.elements;
      for(let k=0;k<pts.length;k+=3){
        const y=m[1]*pts[k]+m[5]*pts[k+1]+m[9]*pts[k+2]+m[13];
        if(y<low)low=y;
      }
    }
    tumble.position.y+=floor-low;
  }
  let distance=0, pace=0, dirX=0, dirZ=1, fallen=0, bind=0, recoil=0;
  let flutter=0, drift=0, lastAttack=0, leading=-1, land=0, lastRoll=0,lastKnock=0;
  let brace=0,slide=0,bankTurn=0;
  function update(t,dt,state={}) {
    const {moving=false,dead=false,trapped=false,skill=-1,moveYaw=0,knockYaw=0}=state;
    const speed = unit(state.speed ?? (moving?1:0));
    const hit = unit(state.hit||0), knock=unit(state.knock||0), dodge=unit(state.dodge||0);
    const attack = unit(state.attack||0);
    if (attack>lastAttack+.14) leading*=-1;
    lastAttack=attack;
    // Blend out of running into a planted stance. Interpolate the direction
    // as a vector, so crossing the ±π boundary never reverses the feet.
    pace = damp(pace,dead||trapped||knock||dodge ? 0 : speed,17,dt);
    if (speed>.02) {
      dirX = damp(dirX,sin(moveYaw),21,dt);
      dirZ = damp(dirZ,cos(moveYaw),21,dt);
    }
    distance = Number.isFinite(state.stride) ? state.stride : distance+dt*speed*5.75;
    fallen=unit(fallen+dt*(dead ? 1.72 : -2.54));
    bind=damp(bind,trapped ? 1 : 0,13,dt);
    recoil=damp(recoil,hit,hit>recoil?42:13,dt);
    const collapse=smooth(.22,.87,fallen), buckle=arc(fallen,0,.26,.35,.79);
    const life=1-smooth(0,.55,fallen);
    const roll=sin(PI*dodge), fling=sin(knock*PI);
    if (!dodge && lastRoll) land=1;
    if(!knock&&lastKnock)land=1.42;
    land=damp(land,0,10,dt); lastRoll=dodge;lastKnock=knock;
    // The party leans into the wave before leaving the ground, then flexes
    // the legs when landing. Lateral momentum trails a change in direction.
    brace=damp(brace,state.brace&&!moving&&!dead&&!knock&&!dodge?1:0,12,dt);
    bankTurn=damp(bankTurn,unit(Math.abs(state.turn||0))*Math.sign(state.turn||0)*speed,8,dt);
    slide=damp(slide,dirX*pace,6.5,dt);
    const run=pace*(1-roll)*(1-fling)*life;
    const cycle=(distance/2.04+phase*.1)%1;
    const gait=cos(TAU*(cycle-.146))*run, swing=sin(TAU*(cycle-.146))*run;
    const breath=sin(t*(blade?3.33:2.76)+phase)*life, settle=sin(t*1.64+phase)*life;
    // Skills share an impact at 35% of the clock. The torso leads by
    // several frames, and the wrist continues through the contact point.
    const u=1-attack, power=skill===3, auto=skill<0;
    const weight=(auto ? .69:power?1.08:1)*life*(1-bind)*(1-roll)*(1-fling);
    const load=arc(u,0,.18,.205,.355)*weight;
    const drive=arc(u,.16,.35,.43,.95)*weight;
    const sweep=arc(u,.215,.435,.54,1)*weight;
    const active=arc(u,0,.24,.46,.98)*weight;
    const guard=tank&&(skill===1||skill===2);
    const blessing=healer&&skill===1, ward=skill===2&&(tank||caster);
    const castLift=(caster&&skill>0||ward||power) ? arc(u,.04,.33,.57,1)*weight : 0;
    const surge=power ? arc(u,.26,.51,.61,.91)*weight : 0;
    const twin=blade&&(skill===1||power);
    const reverse=twin ? arc(u,.39,.61,.69,.98)*weight : 0;
    const side=blade ? (auto?leading:1) : guard ? -1 : 1;
    const turn=(caster ? .24:guard ? .31:blade ? .84:.62)*side;
    const bodyTurn=turn*(.78*load-drive+1.77*reverse)+(caster ? .39*surge : 0);
    const lunge=(caster ? .04:guard ? .085:.169)*drive-.085*load;
    const spin=blade&&power&&life>.01?TAU*smooth(.235,.77,u):0;
    const hop=blade&&power?.22*arc(u,.22,.405,.52,.769)*life:caster?.137*surge:0;
    const sink=(guard ? .109:caster ? .046:.079)*active+.045*load+.117*land+.07*recoil+.076*brace;
    const strideDrop=.037*run*cos(2*TAU*(cycle-.146));
    const weightX=.043*gait+.011*settle-.016*side*load-.05*side*drive;
    const weightZ=.049*dirZ*run+lunge-.026*recoil;
    const hipY=HIP+.012*breath-strideDrop-sink-.08*bind-.21*buckle-.105*roll;
    const forceX=sin(knockYaw)*fling,forceZ=cos(knockYaw)*fling;
    pelvis.position.set(weightX,hipY-.78,weightZ);
    tumble.position.y=.78+.165*roll+(.536+(blade?0:.165))*roll**4-.403*collapse+.197*buckle+.043*arc(fallen,.84,.925,.927,1)+hop;
    if(dodge) {
      const yaw=state.dodgeYaw||0;
      tumbleAxis.set(cos(yaw),0,-sin(yaw));
      tumble.setRotationFromAxisAngle(tumbleAxis,TAU*smooth(0,1,1-dodge));
    } else {
      tumble.rotation.set(1.49*collapse+.26*forceZ+.031*land,spin,-.26*forceX-.115*collapse);
    }
    spine.rotation.set(
      .027+.026*breath+.188*dirZ*run+.096*run+.203*drive-.154*load-.17*castLift
        -.204*recoil+.22*bind+.292*buckle+.26*roll+.161*forceZ+.224*brace+.14*land,
      .176*swing*dirZ+.245*dirX*run+bodyTurn+.026*settle+.081*recoil+.088*bankTurn,
      -.202*dirX*run+.047*gait+.102*side*(drive-load)-.19*forceX+.055*bind*sin(t*13)-.17*bankTurn,'YXZ');
    head.rotation.set(
      -.085-.62*spine.rotation.x+.023*breath+.094*load+.14*bind+.19*roll+.124*buckle,
      -.68*spine.rotation.y-.062*settle,
      -.69*spine.rotation.z-.079*recoil);
    // Cloth lags behind the spine. Preserve momentum for a few frames
    // after stopping, and trail to the outside of a turn.
    flutter=damp(flutter,.44*run+.21*active+.29*fling+.081*land,7.8,dt);
    drift=damp(drift,bodyTurn*.52-dirX*run*.34,8.5,dt);
    cape.rotation.set(
      .034+.045*sin(t*4+phase)+flutter+.093*gait-(blade?1.57:.254)*roll,
      -.56*bodyTurn+drift-.23*slide+.34*bankTurn,.051*settle+drift-.067*swing);
    cape.scale.y=blade?1:1-.116*active-.035*load;
    if(skirt) {
      skirt.position.y=-HIP+.081*active+.045*bind+.169*buckle+.045*run;
      skirt.rotation.set(.07*dirZ*run+.03*breath,.063*swing+.17*bodyTurn,-.111*dirX*run);
    }
    for(const {leg,arm,sign} of limbs) {
      const step=(cycle+(sign===1?0:.5))%1;
      const stance=.323, recovery=unit((step-stance)/(1-stance));
      const footPath=step<stance ? .5*stance-step
        : -.5*stance+stance*smooth(.01,.96,recovery);
      const extent=2.04*footPath*run;
      const lift=.23*sin(PI*recovery)**2*run;
      const toe=run*(.48*arc(step,.218,.452,.51,.683)-.124*arc(step,.7,.833,.879,1));
      const yaw=.069*sign+.659*dirX*run;
      const spread=(tank ? .198:blade ? .182:.161)+.037*active+.095*brace+.049*land;
      const footX=sign*spread+extent*dirX*.78+.074*sign*run-.078*forceX;
      const footZ=sign*.047+extent*dirZ+.081*active*sign*side+.22*roll-.135*forceZ;
      leg(weightX+sign*.15,hipY-.78,weightZ,
          footX,.131-.78+lift+.165*Math.abs(toe)+.206*roll+.11*fling,
          footZ,yaw,toe+.35*fling+.65*roll);

      // Independent upper arm, forearm and weapon curves. Mirrored local
      // spaces allow a blade to lead with either hand.
      const lead=sign===side;
      let raise=.037*breath-.49*sign*swing*dirZ+.116*run;
      let out=.087+.035*breath+.086*run-.14*swing*dirX;
      let reach=0, bend=.2*run+.041*settle;
      let pitch=-.126*sign*swing*dirZ+.032*breath, yawTool=0, bank=.034*gait;
      if(caster) {
        if(sign===1) {
          // Bolts thrust forward. A prayer reaches out to a teammate, a
          // ward traces a protective arch, and a finisher opens both arms.
          raise+=.56*load+.88*drive+.69*castLift-.47*surge;
          out+=.33*load+.39*castLift+.73*surge;
          reach-=.43*sweep+.36*ward*drive;
          bend+=.39*load-.61*sweep;
          pitch+=-.43*load+1.03*sweep-.97*castLift;
          bank+=.16*drive-.44*load-.84*surge;
          yawTool-=.355*drive;
          if(blessing) {
            raise-=.63*drive;
            pitch+=.34*sweep;
            bank-=.54*drive;
          } else if(ward) {
            bank+=(healer ? -.61 : .92)*sweep;
            pitch+=(healer ? -.18 : .46)*drive;
          } else if(skill===1) {
            bank+=.64*load-.92*sweep;
            out+=.41*drive;
          }
        } else {
          raise+=.7*drive+.547*castLift-.475*surge;
          out+=.61*castLift+.206*load+.67*surge;
          reach-=.37*load+(blessing ? .68*drive : 0);
          bend+=.5*load-.318*drive;
        }
      } else if(tank && sign===-1) {
        const protect=guard||power;
        raise+=protect ? .69*active+.18*drive:.344*load;
        bend+=protect ? .312*load-.677*drive:.167*active;
        reach-=protect?1.07*drive:.218*load;
        yawTool-=protect?1.614*active:.35*load;
        pitch-=guard&&skill===1 ? .36*drive:.097*active;
        bank+=.123*drive;
      } else {
        const cut=lead?drive:reverse, follow=lead?sweep:reverse;
        const gather=lead?load:twin?drive:.46*active;
        const cross=blade&&skill===2;
        raise+=.95*cut+.406*gather+.31*castLift+(cross ? .86*drive:0);
        bend+=.458*gather-.541*follow;
        out+=.461*gather+.201*cut+(cross ? .49*load:0);
        reach+=.446*gather-.827*follow-(cross ? .77*sweep:0);
        pitch+=-.944*gather+1.49*follow-.45*castLift+(cross ? .919*sweep:0);
        yawTool+=.841*gather-.954*follow-(cross ? .659*sweep:0);
        bank+=-.42*gather+.69*follow+(cross ? .785*sweep:0);
        if(tank&&ward) {
          raise+=.58*drive;
          pitch+=.427*drive;
          bank+=1.48*drive;
        }
      }
      if(tank&&sign===-1){
        raise+=brace*.9;bend+=brace*.32;reach-=brace*.93;yawTool-=1.66*brace;
      }else{
        raise+=brace*(caster?.23:.37);
        out+=brace*.28-.07*land;
        bend+=brace*.41;
      }
      arm(raise+.29*roll-.677*collapse+.38*fling+.185*bind,
          out+.53*fling+.206*recoil+.257*buckle-.16*bind,
          reach-.61*bind,bend+.39*roll+.11*recoil+.35*bind,
          pitch-.119*collapse-.213*fling,yawTool,bank+(blade ? .81:.23)*roll);
    }
    if(roll>0||fallen>0||land>.025||brace>.1||power&&attack)keepClear();
    materials[0].emissive.setHex(0xff6b58).multiplyScalar(hit*.46);
    materials[1].color.setScalar((1+.079*breath+.57*drive+.18*reverse)*(1-collapse*.88));
  }
  update(0,0);
  return {root,update,hands:limbs.map(l=>({grip:l.arm.grip,tip:l.arm.tip}))};
}

// The two kiln wardens are horned rock beasts with four separately
// planted claws. Their head and tail counterbalance the lunging forequarters.
export function createWarden(sign) {
  const materials=palette(),root=new THREE.Group(),rig=joint(root,origin);
  const hot=sign<0 ? light(0xff7245) : light(0xdb95ff);
  const ore=sign<0 ? 0x8d3828 : 0x5b3b86;
  const back=part(rig,[0,1,0],materials,s=>{
    s.rock(COAL,[0,.04,-.12],[.67,.49,.84],.05);
    s.rock(ore,[0,.21,.23],[.77,.38,.52]);
    s.rock(SLATE,[0,.29,-.28],[.65,.34,.69]);
    for(let i=0;i<3;i++){
      spine(s,[0,.28-i*.065,.29-.45*i],[0,.81-i*.14,-.51],.29-i*.03);
      s.line(hot,.036,[[-.44,.37,.16-i*.38],[0,.56,.09-i*.38],[.44,.37,.16-i*.38]]);
    }
    s.both(()=>{
      s.rock(ROCK,[.59,.19,.05],[.33,.42,.61]);
      s.rod(BRONZE,[.74,.23,.42],[.94,.33,.19],.18,.17);
      spine(s,[.67,.26,.14],[.51,.55,-.48],.27);
      s.diamond(hot,[.68,.24,.6],.12,.22,.07);
      s.line(hot,.041,[[.66,.25,-.23],[.7,.09,.14],[.56,.17,.49]]);
    });
  });
  const head=part(back,[0,.29,.55],materials,s=>{
    s.rock(BLACK,[0,.01,.13],[.54,.39,.47]);
    s.rock(ore,[0,.1,.24],[.48,.29,.4]);
    s.rock(ROCK,[0,-.13,.49],[.38,.2,.33]);
    s.rock(hot,[0,-.26,.51],[.32,.052,.29]);
    s.rock(BLACK,[0,-.34,.41],[.36,.09,.34]);
    s.both(()=>{
      s.rod(GOLD,[.34,.19,.13],[.68,.37,.27],.23,.135);
      s.rod(0xffdfa1,[.68,.37,.27],[.8,.74,.54],.145,.007,5);
      s.rod(GOLD,[.32,-.32,.67],[.39,-.08,.82],.079,.007,5);
      s.rod(COAL,[.05,.06,.62],[.49,.28,.48],.116,.18,5);
      s.rod(SUN,[.085,.01,.642],[.386,.107,.597],.067,.025,5);
    });
    s.diamond(GOLD,[0,.32,.51],.21,.29,.19);
    s.diamond(hot,[0,.32,.62],.135,.19,.15);
  });
  const tail=part(back,[0,.07,-.7],materials,s=>{
    s.rod(BLACK,origin,[0,.18,-.51],.22,.12);
    s.rod(ore,[0,.18,-.51],[0,.48,-.85],.17,.09);
    s.rock(hot,[0,.48,-.85],[.12,.18,.14]);
  });
  const limbs=[];
  for(const side of [-1,1])for(const front of [-1,1]){
    const claw=part(rig,origin,materials,s=>{
      s.rock(ROCK,[0,.235,0],[.255,.23,.28]);
      s.rock(ore,[0,.45,-.04],[.236,.122,.26]);
      s.rock(hot,[0,.374,0],[.26,.038,.24]);
      for(const d of [-1,0,1])s.rod(0xffd09c,[.127*d,.19,.133],[.14*d,.065,.4],.093,.019,5);
    });
    const link=part(rig,origin,materials,s=>{
      s.rod(COAL,origin,[0,1,0],.16,.23);
      s.rock(SLATE,[0,.73,0],[.27,.29,.31]);
    });
    limbs.push({claw,link,side,front,axis:new THREE.Vector3()});
  }
  let blink=0,step=0,pace=0;
  function update(t,dt,{age,moving,progress=0,impact=0,hit=0}){
    const arrive=smooth(0,.56,age);
    const wind=arc(progress,0,.51,.76,1);
    const charge=Math.max(smooth(.74,1,progress),smooth(0,.73,impact));
    pace=damp(pace,moving?1:0,15,dt);
    step+=dt*pace*14;
    const breath=sin(t*3.2+sign);
    rig.scale.setScalar(.83+.17*arrive);
    rig.position.y=-1.6*(1-arrive)+.125*sin(PI*arrive);
    back.position.set(.08*pace*sin(step),1+.031*breath-.2*wind-.154*charge+.064*pace*cos(2*step),-.27*wind+.46*charge-.13*hit);
    back.rotation.set(-.27*wind+.215*charge-.11*hit,.086*sin(step)*pace,.054*pace*cos(step));
    head.rotation.set(.064+.39*wind-.32*charge+.06*breath,.084*sin(t*2.72),.13*wind*sign);
    tail.rotation.set(.19*breath-.42*wind,.52*sin(t*2.1)+.22*pace*sin(step-1),0);
    for(const {claw,link,side,front,axis} of limbs){
      const cycle=step+(side===front?PI:0);
      claw.position.set(side*(.549+.153*wind),Math.max(0,sin(cycle))*.237*pace,
        front*.56+.24*pace*cos(cycle)+.255*charge);
      claw.rotation.y=.115*side;
      link.position.copy(claw.position);link.position.y+=.39;
      axis.set(back.position.x+side*.541,back.position.y+.067,back.position.z+front*.46).sub(link.position);
      link.scale.y=axis.length();
      link.quaternion.setFromUnitVectors(UP,axis.normalize());
    }
    blink=damp(blink,hit,28,dt);
    materials[0].emissive.setRGB(.5*blink+.16*wind,.21*blink,.1*blink);
    materials[1].color.setRGB(1+.56*wind,1+.74*wind,1+.61*wind);
  }
  return {root,update};
}
