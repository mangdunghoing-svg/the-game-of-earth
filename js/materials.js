// 공용 재질: 지면·건물·눈·젖음·바퀴자국·가로등 빛·대기 원근감을 하나의 셰이더 규칙으로 묶는다.
import * as THREE from 'three';
export const U = {
  uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uLit: { value: .4 }, uCity: { value: .8 }, uNight: { value: 0 }, uDayL: { value: 1 },
  uWet: { value: 0 }, uRain: { value: 0 }, uSnow: { value: 0 }, uSnowRate: { value: 0 }, uSeason: { value: 1 }, uContour: { value: 0 },
  uSurfC: { value: null }, uSurfN: { value: null },
  uTrack: { value: null }, uTrackO: { value: new THREE.Vector4(0, 0, 96, 0) }, uSim: { value: null }, uSimO: { value: new THREE.Vector4(0, 0, 64, 0) }, uLamp: { value: null }, uLampO: { value: new THREE.Vector4(0, 0, 160, 0) }, uLampY: { value: 0 },
  uRefl: { value: null }, uReflM: { value: new THREE.Matrix4() }, uReflY: { value: 0 }, uReflOn: { value: 0 },
  uSkyA: { value: null }, uSkyB: { value: null }, uSkyT: { value: 0 }, uFog: { value: .00012 }, uFogH: { value: 0 }, uFogC: { value: new THREE.Color(.6, .7, .8) }, uClipY: { value: -1e5 }, uTempT: { value: null }, uTempO: { value: new THREE.Vector4(0, 0, 1, 0) },
};
export const LAYERS = ['asphalt', 'concrete', 'paver', 'grass', 'soil', 'brick', 'granite', 'stucco', 'metal', 'roof', 'wood', 'tile', 'rock', 'sand', 'curb', 'snow'];
export const L = Object.fromEntries(LAYERS.map((n, i) => [n, i]));
export async function loadSurfaces(renderer, size, base = 'assets/tex/', onp) {
  const mk = srgb => { const t = new THREE.DataArrayTexture(new Uint8Array(size * size * 4 * LAYERS.length), size, size, LAYERS.length); t.format = THREE.RGBAFormat; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; return t; };
  const C = mk(true), N = mk(false), cv = document.createElement('canvas'); cv.width = cv.height = size; const g = cv.getContext('2d', { willReadFrequently: true }); let n = 0;
  await Promise.all(LAYERS.flatMap((nm, i) => [[C, 'c'], [N, 'n']].map(async ([T, k]) => { const im = await createImageBitmap(await (await fetch(`${base}${nm}_${k}.webp`)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' }); g.drawImage(im, 0, 0, size, size); T.image.data.set(g.getImageData(0, 0, size, size).data, size * size * 4 * i); im.close(); onp?.(++n / 32); })));
  C.needsUpdate = N.needsUpdate = true; U.uSurfC.value = C; U.uSurfN.value = N;
}
export const COMMON = /* glsl */`
uniform float uTime,uLit,uCity,uNight,uDayL,uWet,uRain,uSnow,uSeason,uContour,uReflY,uReflOn,uSkyT,uFog,uFogH,uClipY,uLampY; uniform vec3 uCam,uSunDir,uFogC; uniform vec4 uTrackO,uSimO,uLampO; uniform mat4 uReflM;
uniform highp sampler2DArray uSurfC,uSurfN; uniform sampler2D uTrack,uSim,uLamp,uRefl,uSkyA,uSkyB; varying vec3 vW;
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);} float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);} vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);} float fbm3(vec2 p){return vn(p)*.55+vn(p*2.13+17.)*.29+vn(p*4.7+5.)*.16;}
vec3 sc(float l,vec2 u){return texture(uSurfC,vec3(u,l)).rgb;} vec3 sn(float l,vec2 u){vec3 q=texture(uSurfN,vec3(u,l)).rgb;return vec3(q.xy*2.-1.,q.z);}
void lay1(float l,vec2 u,out vec3 c,out vec3 n){c=sc(l,u)*(.86+.28*vn(u*.31+l*7.));n=sn(l,u);}
void lay(float l,vec2 u,out vec3 c,out vec3 n){float k=smoothstep(.35,.65,vn(u*.37+l*3.));vec2 v=mat2(.8,.6,-.6,.8)*u*.83+3.7;c=mix(sc(l,u),sc(l,v),k);n=mix(sn(l,u),sn(l,v),k);}
vec2 dirUV(vec3 d){return vec2(atan(d.x,-d.z)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5);}
vec3 skyL(vec3 d){d.y=max(d.y,.02);vec2 u=dirUV(normalize(d));return mix(textureLod(uSkyA,u,0.).rgb,textureLod(uSkyB,u,0.).rgb,uSkyT);}
// 눈: 절차적 노이즈로 쌓이는 두께(m)
float snowH(vec2 p){return uSnow*(.55+.9*fbm3(p*.21))+ (uSnow>0.?.010*(vn(p*3.1)-.5)+.004*(vn(p*11.)-.5):0.);}
float snowMask(vec3 w,float up){float d=uSnow*(.4+1.2*fbm3(w.xz*.35))+ .006*(vn(w.xz*5.)-.5);return smoothstep(.0015,.014,d)*smoothstep(.45,.82,up+.14*(vn(w.xz*2.+w.y)-.5));}
vec4 trackAt(vec2 p){vec2 u=(p-uTrackO.xy)/uTrackO.z+.5;if(min(u.x,u.y)<.004||max(u.x,u.y)>.996)return vec4(0);vec2 e=smoothstep(vec2(.5),vec2(.46),abs(u-.5));return texture2D(uTrack,u)*e.x*e.y;}
// 물막(m): 배수 시뮬레이션 영역 안에서는 실제 계산값, 밖에서는 노이즈 웅덩이
float filmAt(vec2 p){vec2 u=(p-uSimO.xy)/uSimO.z+.5;float far=uWet*.012*smoothstep(.56,.78,fbm3(p*.17+9.));float k=smoothstep(.5,.42,max(abs(u.x-.5),abs(u.y-.5)))*uSimO.w;return k>0.?mix(far,texture2D(uSim,u).r,k):far;}
vec2 ripple(vec2 p){if(uRain<=0.)return vec2(0);vec2 r=vec2(0);float am=clamp(uRain*.25+.25,0.,1.);for(int k=0;k<3;k++){float s=5.5+float(k)*2.7;vec2 q=p*s+float(k)*13.1,i=floor(q),f=fract(q)-.5;vec2 h=h22(i+float(k)*7.);if(h.x>am)continue;float t=fract(uTime*(.9+h.y*.5)+h.x*7.);vec2 d=f-(h-.5)*.4;float l=length(d),w=l-t*.55;r+=d/(l+1e-3)*sin(w*55.)*smoothstep(.09,0.,abs(w))*(1.-t)*.6;}return r;}
vec3 lampL(vec3 w,vec3 n){vec2 u=(w.xz-uLampO.xy)/uLampO.z+.5;if(min(u.x,u.y)<0.||max(u.x,u.y)>1.)return vec3(0);vec2 e=smoothstep(vec2(.5),vec2(.4),abs(u-.5));vec4 q=texture2D(uLamp,u);float h=w.y-uLampY;return q.rgb*e.x*e.y*smoothstep(9.,.5,h)*(.45+.55*clamp(n.y*.8+.4,0.,1.));}
vec3 airFog(vec3 c,vec3 w){vec3 v=w-uCam;float d=length(v);v/=max(d,1e-3);float hf=exp(-max(0.,(min(w.y,uCam.y)-uFogH))*.0035);float f=1.-exp(-d*uFog*mix(.35,1.,hf));vec3 fc=mix(uFogC,skyL(vec3(v.x,.03+max(0.,v.y)*.5,v.z)),.75);return mix(c,fc,clamp(f,0.,1.));}
`;
export function makeHooks(csm) {
  const H = { csm };
  H.world = (mat, o = {}) => {
    if (mat.userData.hooked) return mat; mat.userData.hooked = 1; if (csm) csm.setupMaterial(mat); const base = mat.onBeforeCompile;
    mat.onBeforeCompile = (s, r) => {
      base?.call(mat, s, r); for (const k in U) s.uniforms[k] = U[k]; if (o.uniforms) Object.assign(s.uniforms, o.uniforms);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;\n' + (o.vp || '')).replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 q_=vec4(transformed,1.);
        #ifdef USE_BATCHING
          q_=batchingMatrix*q_;
        #endif
        #ifdef USE_INSTANCING
          q_=instanceMatrix*q_;
        #endif
        vW=(modelMatrix*q_).xyz; }` + (o.v || ''));
      if (o.vb) s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + o.vb); if (o.vn) s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + o.vn);
      let f = s.fragmentShader; f = f.replace('#include <common>', '#include <common>\n' + COMMON + (o.fp || '')).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n if(vW.y<uClipY)discard; vec3 nW=vec3(0,1,0); float film_=0.; float glow_=1.; vec3 add_=vec3(0); float noLamp_=0.;');
      f = f.replace('#include <map_fragment>', '#include <map_fragment>\n' + (o.map || '')); if (o.rough) f = f.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + o.rough); if (o.metal) f = f.replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n' + o.metal);
      const snow = o.noSnow ? '' : ` nW=inverseTransformDirection(normal,viewMatrix); { float sm=snowMask(vW,nW.y)*${(o.snow ?? 1).toFixed(2)}; diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.35*uWet*${(o.wet ?? 1).toFixed(2)}),vec3(.86,.89,.94),sm); roughnessFactor=mix(mix(roughnessFactor,roughnessFactor*.55,uWet*${(o.wet ?? 1).toFixed(2)}),.7,sm); metalnessFactor*=1.-sm; }`;
      f = f.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + (o.normal || snow)); f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + (o.emi || ''));
      f = f.replace('#include <aomap_fragment>', '#include <aomap_fragment>\n nW=inverseTransformDirection(normal,viewMatrix); reflectedLight.indirectDiffuse+=(lampL(vW,nW)+uNight*uCity*vec3(.040,.036,.038)*(.55+.45*nW.y)*(1.+.8*smoothstep(60.,4.,vW.y-uLampY)))*(1.-noLamp_)*diffuseColor.rgb;' + (o.ao || ''));
      f = f.replace('#include <opaque_fragment>', ` outgoingLight+=add_;
        #ifdef PLANAR
        if(film_>0.&&uReflOn>.5){ float dy=abs(vW.y-uReflY); vec3 V=normalize(uCam-vW); vec4 rc=uReflM*vec4(vW.x,uReflY,vW.z,1.); vec2 ru=rc.xy/rc.w+nW.xz*vec2(.06,.10); float ok=smoothstep(1.2,.3,dy); if(ok>0.&&min(ru.x,ru.y)>0.&&max(ru.x,ru.y)<1.){ vec3 rl=texture2D(uRefl,ru).rgb; float F=.03+.97*pow(1.-clamp(dot(V,nW),0.,1.),5.); outgoingLight=mix(outgoingLight,rl,clamp(F*film_*ok,0.,1.)); } }
        #endif
        outgoingLight=airFog(outgoingLight,vW);
        #include <opaque_fragment>`);
      s.fragmentShader = f; if (o.debug) console.log(f);
    };
    const key = o.key || 'w'; mat.customProgramCacheKey = () => key + (o.noSnow ? 'n' : '') + (o.snow ?? '') + (o.wet ?? ''); return mat;
  };

  // ---------- 지면 ----------
  const landscape = kind => /* glsl */`
    vec2 P=vW.xz; vec3 c=vec3(.5),n=vec3(0,0,.9); float camD=distance(uCam,vW); vec3 gN=normalize(vNw); float film=0.,vegM=0.,roadM=0.,curbM=0.;
    ${kind === 'ground' ? `
    vec4 mk=texture2D(uMask,vMuv); float nz=(fbm3(P*1.7)-.5); roadM=smoothstep(.42,.58,mk.r+nz*.12); float pv=smoothstep(.40,.60,mk.g+nz*.10); float hard=smoothstep(.12,.35,mk.g+nz*.2); vegM=smoothstep(.22,.42,mk.b+nz*.16)*(1.-roadM)*(1.-hard); float wood=smoothstep(.75,.92,mk.b);
    vec3 a,b,d,e; lay(${L.concrete}.,P*.21,c,n); c*=.80+.35*fbm3(P*.08); c=mix(c,c*vec3(.86,.82,.74),smoothstep(.5,.8,fbm3(P*.33+4.))); 
    if(pv>0.){ lay1(${L.paver}.,P*.5,a,b); c=mix(c,a*1.02,pv);n=mix(n,b,pv);}
    if(vegM>0.){ lay(${L.grass}.,P*.42,a,b); vec3 dry=vec3(dot(a,vec3(.34,.52,.14)))*vec3(1.42,1.18,.72); a=mix(dry,a,uSeason*(.55+.45*fbm3(P*.11))); a*=.82+.4*fbm3(P*.045); lay(${L.soil}.,P*.34,d,e); d=mix(vec3(dot(d,vec3(.3,.5,.2))),d,.55)*vec3(1.02,.98,.90); float w2=max(wood,(1.-uSeason)*.35*smoothstep(.45,.7,fbm3(P*.23))); a=mix(a,d,w2); b=mix(b,e,w2); c=mix(c,a,vegM);n=mix(n,b,vegM); float wdF=wood*vegM*smoothstep(90.,380.,camD); if(wdF>0.){ vec3 cn=mix(vec3(.185,.160,.130),vec3(.085,.135,.050),uSeason)*(.55+.9*fbm3(P*.11)); cn=mix(cn,vec3(.060,.088,.050)*(.7+.6*fbm3(P*.13+3.)),smoothstep(.46,.60,fbm3(P*.011+5.))*.8); c=mix(c,cn,wdF*.92); } }
    if(vLand.y>.02){ lay(${L.soil}.,P*.5,a,b); a=a*vec3(.8,.78,.8); float fr=sin(P.x*4.2+sin(P.y*.02)*6.); a*=.82+.18*fr; b.x+=.5*cos(P.x*4.2); c=mix(c,a,vLand.y);n=mix(n,b,vLand.y); }
    if(vLand.x>.02||vLand.w>.05){ lay(${L.sand}.,P*.3,a,b); float w3=max(vLand.x,smoothstep(.05,.2,vLand.w)); a*=mix(1.,.55,smoothstep(.2,.6,vLand.w)); c=mix(c,a,w3);n=mix(n,b,w3);}
    float st=max(vLand.z,smoothstep(.80,.66,gN.y+nz*.1)*(1.-roadM)*(1.-pv)); if(st>.01){ lay(${L.rock}.,P*.16+vW.y*.11,a,b); c=mix(c,a,st);n=mix(n,b,st);}
    if(roadM>0.){ lay(${L.asphalt}.,P*.33,a,b); float ag=fbm3(P*.031+3.); a=a*1.35+mix(.045,.14,ag)*vec3(1.,.99,.97); float pat=smoothstep(.66,.70,fbm3(floor(P*.09)+.5)); a*=1.-.16*pat; c=mix(c,a,roadM);n=mix(n,b,roadM);}` : kind === 'side' ? `
    vec3 a,b; lay1(${L.paver}.,P*.5,c,n); c*=.86+.3*fbm3(P*.07); if(vK>.5){ vec2 cu=abs(gN.x)>abs(gN.z)?vec2(P.y,vW.y):vec2(P.x,vW.y); lay(${L.curb}.,gN.y>.5?P*.5:cu*.5,c,n); c*=1.05; curbM=1.; if(gN.y<.5) c*=.72+.28*smoothstep(0.,.1,fract(vW.y)); }` : `
    vec3 a,b; if(vK<.5){ lay(${L.asphalt}.,P*.33,c,n); c=c*1.35+.07; roadM=1.; float X=abs(vBu.x); float ln=smoothstep(.09,.06,abs(fract(vBu.x/3.3)-.5)*3.3-.0)*step(fract(vBu.y/8.),.375); c=mix(c,vec3(.75),ln*.8); } else if(vK<1.5) lay1(${L.paver}.,P*.5,c,n); else if(vK<2.5){ vec2 cu=abs(gN.y)>.5?P:vec2(P.x+P.y,vW.y); lay(${L.concrete}.,cu*.2,c,n);} else if(vK<3.5){ lay(${L.metal}.,vBu*.5,c,n); float bar=step(.12,fract(vBu.x*2.))*step(vBu.y,.9)*step(.12,vBu.y); if(bar>.5)discard; c=vec3(.52,.55,.56); n=vec3(0,0,.5);} else { c=vec3(.34,.31,.29); n=vec3(0,0,.35);} `}
    // 눈
    vec3 tr=trackAt(P).rgb; float up=gN.y; float sm=snowMask(vW,up); float dS=0.; vec2 sg=vec2(0);
    if(uSnow>0.){ float e2=.045; float h0=snowH(P); ${kind === 'ground' || kind === 'side' || kind === 'bridge' ? `vec3 tx=trackAt(P+vec2(e2,0)).rgb,tz=trackAt(P+vec2(0,e2)).rgb;` : ''} float dep=min(uSnow*1.05,.16); float t0=tr.r*dep+tr.g*.012; sg=vec2(snowH(P+vec2(e2,0))-h0-((tx.r*dep+tx.g*.012)-t0),snowH(P+vec2(0,e2))-h0-((tz.r*dep+tz.g*.012)-t0))/e2; float rest=max(0.,uSnow*(1.-tr.r*.93)); sm*=mix(1.,smoothstep(.002,.02,rest+.004*vn(P*30.)),smoothstep(.15,.6,tr.r)); dS=tr.r; if(roadM>.5) sm*=mix(1.,smoothstep(.0,.03,uSnow*(.35+fbm3(P*.6))),.85); if(vegM>.3&&uSnow<.03) sm*=.75+.25*vn(P*18.); }
    // 물막
    float wetK=uWet*(1.-sm); if(kind_>2.5&&gN.y<.5) wetK*=.6; film=filmAt(P)*smoothstep(.9,.97,gN.y)*(1.-sm)*(1.-vegM*.8); float fl=smoothstep(.0022,.0105,film); c*=mix(1.,.56,max(wetK*.85,fl)); float ro=mix(n.z,n.z*.42,wetK); ro=mix(ro,.035,fl);
    vec2 nn=n.xy*mix(1.,.0,fl)*smoothstep(140.,20.,camD); if(fl>.01&&camD<45.) nn+=ripple(P)*fl*.55;
    vec3 sC=sc(${L.snow}.,P*.4)*mix(1.,.80,dS)*vec3(.97,.985,1.); c=mix(c,sC,sm); ro=mix(ro,mix(.72,.45,dS),sm); nn=mix(nn,-sg*.9*smoothstep(70.,14.,camD)+sn(${L.snow}.,P*.7).xy*.35,sm);
    if(sm>.4&&camD<30.){ float gl=step(.9975,h21(floor(P*260.)+floor(uCam.xz*6.))); ro=mix(ro,.08,gl*.8); }
    if(uContour>0.5&&kind_<.5){ float iv=camD>900.?20.:camD>260.?10.:2.; float q=vW.y/iv,w=fwidth(q); float ln=1.-smoothstep(0.,1.5*w+.0,abs(fract(q-.5)-.5)); float q5=q/5.; float l5=1.-smoothstep(0.,2.4*fwidth(q5),abs(fract(q5-.5)-.5)); c=mix(c,vec3(.85,.42,.08),max(ln*.55,l5*.95)); }
    vec2 lu=abs((P-uLampO.xy)/uLampO.z); add_+=c*uNight*uCity*vec3(1.,.82,.6)*.16*max(roadM,curbM+.6*step(.5,kind_)*step(kind_,1.5))*smoothstep(.38,.5,max(lu.x,lu.y))*(.6+.4*sin(P.x*.2)*sin(P.y*.2)); diffuseColor.rgb=c; film_=clamp(max(fl,wetK*.30*smoothstep(.93,.99,gN.y)),0.,1.);`;
  const groundNormal = `{ vec3 T=normalize(abs(gN.z)>.999?vec3(1.,0.,0.):vec3(gN.y,-gN.x,0.)),B2=normalize(cross(T,gN)); vec3 w=normalize(gN+T*nn.x*.9-cross(gN,T)*nn.y*.9); normal=normalize((viewMatrix*vec4(w,0.)).xyz); }`;
  const land = (kind, extra = {}) => { const m = new THREE.MeshStandardMaterial({ roughness: .9, metalness: 0, ...extra.mat }); m.defines = { ...(m.defines || {}), PLANAR: 1 }; const kid = { ground: 0, side: 1, bridge: 2 }[kind]; return H.world(m, { key: 'land_' + kind, uniforms: extra.uniforms, vp: `varying vec3 vNw; ${kind === 'ground' ? 'attribute vec4 aLand; varying vec4 vLand; varying vec2 vMuv; uniform float uCS;' : 'attribute vec4 aK; varying float vK; attribute vec2 aUv; varying vec2 vBu;'}`, v: `\n vNw=normalize(mat3(modelMatrix)*normal); ${kind === 'ground' ? 'vLand=aLand; vMuv=vec2(position.x,position.z)/uCS;' : 'vK=aK.x; vBu=aUv;'}`, fp: `varying vec3 vNw; const float kind_=${kid}.; ${kind === 'ground' ? 'uniform sampler2D uMask; varying vec4 vLand; varying vec2 vMuv;' : 'varying float vK; varying vec2 vBu;'}`, map: landscape(kind), rough: 'roughnessFactor=ro;', normal: groundNormal }); };
  H.side = land('side'); H.bridge = land('bridge', { mat: { side: THREE.DoubleSide } });
  const gProto = {}; H.ground = (mask, S) => { const m = land('ground', { uniforms: { uMask: { value: mask }, uCS: { value: S } } }); return m; };
  H.mark = H.world(new THREE.MeshStandardMaterial({ roughness: .7, transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false }), { key: 'mark', vp: 'attribute float aM; varying float vM; attribute vec2 aUv; varying vec2 vMU;', v: '\n vM=aM; vMU=aUv;', fp: 'varying float vM; varying vec2 vMU;', map: `float wr=smoothstep(.22,.55,fbm3(vW.xz*2.6)+.35*vn(vW.xz*17.)); vec3 lc=vM<.5?vec3(.80):vM<1.5?vec3(.80,.52,.08):vec3(.84); diffuseColor.rgb=lc*(1.-.4*uWet); vec3 tq=trackAt(vW.xz).rgb; float sm=snowMask(vW,1.)*(1.-.8*tq.r); diffuseColor.a=mix(.35,.93,wr)*(1.-sm)*smoothstep(420.,160.,distance(uCam,vW)); float fl=smoothstep(.0022,.0105,filmAt(vW.xz)); film_=fl;`, rough: 'roughnessFactor=mix(mix(.62,.3,uWet),.05,fl);', noSnow: true, normal: ' ' });

  // 브이월드 건물을 볼 때: 게임 건물은 그림자만 남긴다
  H.ghost = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); H.ghost.shadowSide = THREE.DoubleSide;
  // ---------- 건물 외벽 ----------
  H.facade = H.world(new THREE.MeshStandardMaterial({ roughness: .8, metalness: 0, shadowSide: THREE.DoubleSide }), {
    key: 'facade', vp: 'attribute vec2 aDim; attribute vec4 aB; varying vec2 vF; varying vec2 vDim; flat varying vec4 vB; varying vec3 vNw;', v: '\n vF=uv; vDim=aDim; vB=aB; vNw=normalize(mat3(modelMatrix)*normal);',
    fp: /* glsl */`varying vec2 vF; varying vec2 vDim; flat varying vec4 vB; varying vec3 vNw;
    float bx(vec2 p,vec4 r,vec2 a){vec2 q=smoothstep(r.xy-a,r.xy+a,p)*smoothstep(r.zw+a,r.zw-a,p);return q.x*q.y;}
    vec3 pal(float s,int k){ if(k==0){return s<.3?vec3(.93,.90,.84):s<.55?vec3(.86,.84,.80):s<.75?vec3(.80,.74,.66):vec3(.72,.73,.74);} return s<.2?vec3(.55,.60,.66):s<.4?vec3(.62,.48,.38):s<.6?vec3(.45,.50,.46):s<.8?vec3(.70,.60,.45):vec3(.40,.44,.52); }
    // 창문 안쪽 방 (시차 인테리어)
    vec3 room(vec2 p,vec2 sz,vec3 rd,vec2 id,float sd,out float lit){ float dep=3.6+2.*h21(id+sd); vec3 o=vec3(p,0.); vec3 iv=1./(abs(rd)+1e-4)*sign(rd+1e-6); float tx=((rd.x>0.?sz.x:0.)-p.x)*iv.x,ty=((rd.y>0.?sz.y:0.)-p.y)*iv.y,tz=dep/max(rd.z,1e-3); float t=min(tz,min(abs(tx),abs(ty))); vec3 h=o+rd*t; float r=h21(id*1.7+sd*9.); vec3 wl=mix(vec3(.78,.74,.68),vec3(.62,.66,.70),r); wl=mix(wl,vec3(.80,.70,.58),step(.8,r)); vec3 c; if(t>=tz-1e-3){ c=wl; vec2 q=h.xy/sz; float sh=bx(q,vec4(.12,.0,.46,.72),vec2(.01)); c=mix(c,vec3(.36,.25,.17)*(.7+.6*h21(floor(q*vec2(9.,11.))+id)),sh*step(.35,h11(r*17.))); c=mix(c,vec3(.25,.35,.42)+.3*h11(r*31.),bx(q,vec4(.58,.45,.86,.74),vec2(.01))); } else if(abs(ty)<=abs(tx)){ c=rd.y>0.?vec3(.9):mix(vec3(.45,.32,.22),vec3(.55,.55,.53),step(.5,r)); if(rd.y>0.) c+=vec3(1.6)*bx(h.xz/vec2(sz.x,dep),vec4(.3,.35,.7,.55),vec2(.02)); } else c=wl*.85; float cur=h21(id+sd*3.3); float cp=step(cur,.42)*step(fract(cur*13.)*sz.y*.9+.2,p.y); float hr=h21(id+floor(sd*50.)); lit=step(hr,mix(.05,uLit,uNight)); c*=mix(.35,1.,exp(-h.z*.22)); vec3 cc=mix(vec3(.85,.82,.76),vec3(.55,.6,.66),h21(id+4.))*(.86+.14*sin(p.x*42.)); c=mix(c,cc,cp*.94); return c; }`,
    map: /* glsl */`
    vec3 N=normalize(vNw),T=vec3(N.z,0.,-N.x); float style=vB.x*255.; float sd=vB.y; float flg=vB.w*255.; float nf=vB.z*255.; bool blank=mod(flg,2.)>.5,pil=mod(floor(flg/2.),2.)>.5,nearF=mod(floor(flg/4.),2.)>.5,roadF=mod(floor(flg/8.),2.)>.5; vec3 c=vec3(.7),n=vec3(0.,0.,.85); float met=0.,ro=.85,glass=0.; vec3 emi=vec3(0); float camD=distance(uCam,vW); vec2 wm=vec2(vF.x*vDim.x,vF.y*vDim.y); 
    if(style>100.5){ vec3 a; lay(${L.roof}.,vW.xz*.3+vW.y*.2,c,n); c=mix(vec3(.30,.14,.11),vec3(.16,.18,.21),step(.5,sd)); float rw=fract(vW.y*3.4); c*=.72+.45*rw; n=vec3(0.,(rw-.5)*.6,.7); ro=.7; }
    else if(style>99.5){ float bst=floor(flg/8.); if(sd<.52&&bst<3.5||sd<.18){ lay(${L.roof}.,vW.xz*.22,c,n);} else { lay(${L.concrete}.,vW.xz*.2,c,n); c*=.86; } ro=n.z; }
    else { vec2 cell=floor(vF),f=fract(vF),p=f*vDim; vec2 aa=max(fwidth(wm),vec2(.004)); float far=smoothstep(.35,1.1,max(aa.x/vDim.x,aa.y/vDim.y)*2.); vec3 a,b; vec4 wn=vec4(.6,.9,vDim.x-.6,min(2.4,vDim.y-.45)); float frame=.07; vec3 fc=vec3(.85); float hasW=blank?0.:1.; float mull=2.; vec3 gt=vec3(.06,.08,.09); float gm=0.;
      if(style<.5){ lay1(${L.brick}.,wm*vec2(.9,.9),c,n); c=mix(vec3(dot(c,vec3(.35,.5,.15))),c,.62)*1.06; c*=mix(vec3(1.05,1.,.95),vec3(.72,.70,.74),step(.62,sd)); wn=vec4(.75,.95,min(vDim.x-.75,.75+1.9),2.25); }
      else if(style<1.5){ lay(${L.granite}.,wm*.6,c,n); vec2 g=abs(fract(wm/vec2(.9,.6))-.5); float jt=smoothstep(.487,.497,max(g.x-.0,g.y)); c*=mix(vec3(1.),vec3(.90,.86,.82),sd); c*=1.-.45*jt*(1.-far); wn=vec4(.75,.95,min(vDim.x-.75,.75+1.9),2.25); }
      else if(style<2.5){ lay(${L.stucco}.,wm*.25,c,n); c*=pal(sd,0)*1.05; vec3 ac=pal(fract(sd*7.),1); float band=step(vF.y,2.)+step(nf-1.02,vF.y); c=mix(c,ac*(.8+.2*c),clamp(band,0.,1.)); if(blank||mod(cell.x,4.)>2.5&&sd>.5) c=mix(c,ac,.55); wn=vec4(.22,.95,vDim.x-.22,min(2.45,vDim.y-.22)); mull=4.; frame=.05; float sl=smoothstep(.16,.13,p.y); c*=1.-.25*sl; float rail=bx(p,vec4(.22,.30,vDim.x-.22,1.0),aa); if(hasW>.5){ c=mix(c,vec3(.55,.58,.6)*(.75+.25*step(.3,fract(p.x*7.))),rail*.0);} }
      else if(style<3.5){ lay(sd<.4?${L.tile}.:sd<.7?${L.stucco}.:${L.granite}.,wm*.4,c,n); c*=mix(vec3(.92,.90,.86),vec3(.62,.60,.60),step(.55,fract(sd*5.))); wn=vec4(.12,.85,vDim.x-.12,vDim.y-.42); mull=2.; }
      else if(style<4.5){ c=mix(vec3(.18,.22,.26),vec3(.35,.38,.40),sd); n=vec3(0.,0.,.35); met=.7; wn=vec4(.035,.28,vDim.x-.035,vDim.y-.06); frame=.03; mull=1.; gm=.62; gt=mix(vec3(.10,.17,.22),vec3(.16,.20,.20),fract(sd*3.)); fc=vec3(.25); }
      else if(style<5.5){ lay(sd<.5?${L.granite}.:${L.concrete}.,wm*.35,c,n); c*=mix(vec3(1.),vec3(.66,.64,.62),step(.5,fract(sd*9.))); wn=vec4(.42,.75,vDim.x-.42,vDim.y-.5); mull=2.; gm=.35; gt=vec3(.08,.12,.15); }
      else if(style<6.5){ lay(${L.metal}.,wm*.5,c,n); c*=pal(fract(sd*3.),sd<.5?0:1)*1.1; wn=vec4(1.4,vDim.y-1.6,vDim.x-1.4,vDim.y-.6); }
      else if(style<7.5){ if(sd<.5) lay(${L.stucco}.,wm*.5,c,n); else lay1(${L.brick}.,wm*.9,c,n); if(sd>=.5) c=mix(vec3(dot(c,vec3(.35,.5,.15))),c,.62)*1.06; c*=mix(vec3(1.),pal(fract(sd*11.),0),.6); wn=vec4(.9,.95,min(vDim.x-.9,2.6),2.1); }
      else { lay(${L.stucco}.,wm*.25,c,n); c*=vec3(.90,.84,.74); c=mix(c,vec3(.62,.36,.25),smoothstep(.62,.6,p.y)*.8); wn=vec4(.25,.95,vDim.x-.25,2.7); mull=3.; }
      // 물때
      c*=1.-.22*smoothstep(.55,.95,fbm3(vec2(wm.x*1.4,wm.y*.13+sd*40.)))*(1.-.5*uDayL*0.); c*=.93+.14*vn(wm*.2+sd*9.);
      float g0=0.; if(vF.y<1.&&vF.y>-.001){ if(pil){ // 필로티 주차장
          float col=step(abs(f.x-.5),.5-.16/vDim.x); g0=col*step(p.y,vDim.y-.45); vec3 rd=normalize(vW-uCam); vec3 r=vec3(dot(rd,T),rd.y,max(.02,-dot(rd,N))); float lt; float dp=9.; float t=min(dp/r.z,min(abs(((r.y>0.?vDim.y-.45:0.)-p.y)/(r.y+1e-4)),60.)); vec3 h=vec3(p,0.)+r*t; vec3 pc=vec3(.32)*(.6+.4*h21(floor(h.xz)))*exp(-h.z*.16); pc+=vec3(.9,.85,.7)*.25*smoothstep(.5,0.,abs(fract(h.z*.2)-.5))*step(vDim.y-.6,h.y)*(1.+uNight); c=mix(c,pc*.6,g0); hasW=0.; n=mix(n,vec3(0.,0.,.9),g0); add_+=pc*.05*g0*uNight; }
        else if((style>2.5&&style<5.5)&&roadF){ wn=vec4(.08,.12,vDim.x-.08,min(2.9,vDim.y-.5)); mull=2.; frame=.05; gt=vec3(.05); if(h21(cell+sd)<.22){ hasW=0.; float sh=bx(p,wn,aa); c=mix(c,vec3(.52,.54,.55)*(.8+.2*sin(p.y*60.)),sh); n.y+=.5*cos(p.y*60.)*sh*(1.-far); ro=.5; } }
        else if(style<1.5||style>6.5){ if(mod(cell.x+floor(sd*7.),4.)<.5){ wn=vec4(vDim.x*.5-.55,.02,vDim.x*.5+.55,2.2); mull=1.; } } }
      if(vF.y<0.) hasW=0.; 
      if(hasW>.5&&wn.z-wn.x>.3){ float inn=bx(p,wn,aa); vec4 gr=wn+vec4(frame,frame,-frame,-frame); float mW=(gr.z-gr.x)/mull; float mx=abs(fract((p.x-gr.x)/mW+.0)-.0); float md=min(fract((p.x-gr.x)/mW),1.-fract((p.x-gr.x)/mW))*mW; float ml=mull>1.5?smoothstep(.022-aa.x,.022+aa.x,md):1.; float gl=bx(p,gr,aa)*ml; if(style>1.5&&style<2.5) gl*=1.-smoothstep(.03+aa.y,.03,abs(p.y-1.25)); 
        vec3 rd=normalize(vW-uCam); vec3 r=normalize(vec3(dot(rd,T),rd.y,max(.05,-dot(rd,N)))); float lit; vec3 rm=room(p-vec2(0.,0.),vDim,r,cell+floor(sd*90.),sd,lit); if(far>.98) lit=mix(.05,uLit,uNight);
        vec3 wc=mix(vec3(1.,.80,.55),vec3(.95,.97,1.),step(.5,h21(cell*1.3+sd))); float day=uDayL*.10; vec3 inl=rm*(day+lit*wc*mix(.10,1.05,uNight)); 
        // 창틀 음영
        float sh=smoothstep(.0,.16,min(p.x-wn.x,wn.w-p.y)); c=mix(c,c*.55,(1.-far)*bx(p,wn+vec4(-.05,-.09,.05,.05),aa)*(1.-inn)); c=mix(c,fc*(style<4.?1.:.6),inn); n=mix(n,vec3(0.,0.,.5),inn); glass=gl; c=mix(c,gt,gl); add_+=inl*gl*(1.-gm*.75)*mix(.7,1.,sh); ro=mix(n.z,.045+.05*h21(cell),gl); met=mix(met,gm,gl); n=mix(n,vec3((h22(cell+sd*20.)-.5)*.018,.05),gl); }
      else ro=mix(n.z,ro,step(.51,abs(ro-.85)*0.)); if(style<2.5&&hasW>.5&&nearF==false) c*=.97; }
    diffuseColor.rgb=c; noLamp_=glass; float ao=mix(.55,1.,smoothstep(-.1,1.6,vF.y*vDim.y)); if(style<99.5) diffuseColor.rgb*=ao; metalnessFactor_=met;`.replace('metalnessFactor_=met;', ''),
    rough: 'roughnessFactor=ro;', metal: 'metalnessFactor=met;', normal: /* glsl */`{ vec3 gN=N; vec3 T1=abs(gN.y)>.9?vec3(1.,0.,0.):T; vec3 B1=abs(gN.y)>.9?vec3(0.,0.,-1.):vec3(0.,1.,0.); float fd=smoothstep(110.,18.,camD); vec3 w=normalize(gN+(T1*n.x+B1*n.y)*.8*fd); float sm=snowMask(vW,gN.y)*(1.-glass); if(gN.y<.5) sm=smoothstep(.02,.09,uSnow)*.0; diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.3*uWet*(gN.y>.5?1.:.6)*(1.-glass)),sc(${L.snow}.,vW.xz*.3),sm); roughnessFactor=mix(mix(roughnessFactor,roughnessFactor*.6,uWet*(1.-glass)),.7,sm); metalnessFactor*=1.-sm; normal=normalize((viewMatrix*vec4(w,0.)).xyz); }`,
  });
  return H;
}
