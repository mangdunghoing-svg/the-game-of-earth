// 브이월드(국토교통부) 실제 3D 건물: 공식 웹지엘 3D지도 API 3.0이 그린 화면을 실시간으로 받아 게임 화면에 겹친다.
// 건물 자료는 복사하거나 저장하지 않는다. API가 매 프레임 그린 색과 거리만 그 자리에서 합성한다.
import * as THREE from 'three'; import { U, COMMON } from './materials.js'; import { clamp } from './geo.js';
const FAR = 20000, wait = ms => new Promise(r => setTimeout(r, ms));
// 위쪽 절반 = 건물 색, 아래쪽 절반 = 거리(24비트 로그)
const STAGE = `uniform sampler2D colorTexture;uniform sampler2D depthTexture;varying vec2 v_textureCoordinates;
void main(){vec2 u=v_textureCoordinates;if(u.y>=.5){gl_FragColor=vec4(texture2D(colorTexture,vec2(u.x,(u.y-.5)*2.)).rgb,1.);return;}
float r=texture2D(depthTexture,vec2(u.x,u.y*2.)).r;float a=czm_currentFrustum.x,b=czm_currentFrustum.y;
#ifdef LOG_DEPTH
float z=exp2(r*czm_log2FarDepthFromNearPlusOne)-1.+a;
#else
float z=a*b/(b-r*(b-a));
#endif
if(r>=1.||r<=0.){gl_FragColor=vec4(1.);return;}float n=clamp(log2(1.+z)/log2(1.+${FAR}.),0.,.995);float v=floor(n*16777215.);float h=floor(v/65536.);v-=h*65536.;float m=floor(v/256.);gl_FragColor=vec4(vec3(h,m,v-m*256.)/255.,1.);}`;
const READ = /* glsl */`uniform sampler2D uVW;uniform vec2 uVWs;
float vwZ(ivec2 p){vec3 c=floor(texelFetch(uVW,p,0).rgb*255.+.5);float n=dot(c,vec3(65536.,256.,1.))/16777215.;return n>.997?1e6:exp2(n*log2(1.+${FAR}.))-1.;}`;
export const VW = { uVW: { value: null }, uVWs: { value: new THREE.Vector2(1, 1) }, uVWon: { value: 0 }, uVWr: { value: new THREE.Vector2(1, 1) } };
export const VW_READ = READ;
export class VWorld {
  constructor(g) { this.g = g; this.on = false; this.state = 'off'; this.off = 0; this.offT = null; this.k = 1; this.fr = null; this.dir = new THREE.Vector3(); this.up = new THREE.Vector3(); }
  get key() { return this.g.config.vworldKey; }
  /** 브이월드 지도를 숨은 창(같은 사이트의 문서)에서 연다 */
  async open(lat, lon) {
    if (this.state === 'ready') return true; if (this.state === 'opening') return this.pr; this.state = 'opening';
    return this.pr = (async () => {
      try {
        const box = this.box = document.createElement('div'); box.setAttribute('aria-hidden', 'true'); box.style.cssText = 'position:fixed;inset:0;overflow:hidden;z-index:-1;pointer-events:none'; const f = this.fr = document.createElement('iframe'); f.tabIndex = -1; f.title = '브이월드 3D 지도'; f.style.cssText = 'border:0;position:absolute;left:0;top:0;width:640px;height:720px'; const u = new URL('vworld.html', document.baseURI); if (this.g.config.vworldMock) u.searchParams.set('mock', '1'); else u.searchParams.set('key', this.key); f.src = u; box.append(f); document.body.prepend(box);
        await new Promise((r, j) => { f.onload = r; f.onerror = j; setTimeout(() => j(new Error('브이월드 서버가 응답하지 않습니다')), 25000); }); const w = this.w = f.contentWindow; w.boot(lon, lat); const t0 = performance.now(); while (!(w.ws3d?.viewer?.scene && (w.__ready || performance.now() - t0 > 6000))) { if (performance.now() - t0 > 25000) throw new Error(w.__err || '브이월드 지도가 열리지 않습니다'); await wait(60); } this.setup(); this.state = 'ready'; return true;
      } catch (e) { console.warn('vworld', e); this.err = String(e.message || e); this.close(); this.state = 'fail'; return false; }
    })();
  }
  close() { this.on = false; this.box?.remove(); this.box = this.fr = this.w = this.v = this.layer = null; if (this.tex) { this.tex.dispose(); this.tex = null; } if (this.mesh) this.mesh.visible = false; VW.uVWon.value = 0; this.state = 'off'; }
  setup() {
    const w = this.w, C = this.C = w.Cesium || w.ws3d.common, v = this.v = w.ws3d.viewer, s = this.s = v.scene; v.useDefaultRenderLoop = false; v.resolutionScale = 1; if ('useBrowserRecommendedResolution' in v) v.useBrowserRecommendedResolution = true; if ('targetFrameRate' in v) v.targetFrameRate = undefined; s.requestRenderMode = false; s.globe.show = false; for (const k of ['skyBox', 'skyAtmosphere', 'sun', 'moon']) if (s[k]) s[k].show = false; if (s.fog) s.fog.enabled = false; s.backgroundColor = new C.Color(0, 0, 0, 1); s.highDynamicRange = false; const c = s.screenSpaceCameraController; c.enableInputs = false; c.enableCollisionDetection = false; const L = s.imageryLayers || s.globe.imageryLayers; for (let i = 0; i < (L?.length || 0); i++) L.get(i).show = false; if (s.postProcessStages.fxaa) s.postProcessStages.fxaa.enabled = false;
    this.stage = s.postProcessStages.add(new C.PostProcessStage({ fragmentShader: STAGE })); this.pick(); this.quad(); this.resize();
  }
  /** 공식 레이어 이름으로 '3차원 입체모형(전체)'만 켠다 */
  pick() {
    const s = this.s, w = this.w, p = s.primitives; try { const e = w.map3d?.getLayerElement?.('3차원 입체모형(all)'); if (e) { if (typeof e.show === 'function') e.show(); else if ('show' in e) e.show = true; } } catch { } const url = o => String(o._url || o.url || o.resource?.url || ''); let best = null; for (let i = 0; i < p.length; i++) { const o = p.get(i), u = url(o); if (/LoDALL/i.test(u) || o.isVwMock) { best = o; break; } if (/LoD/i.test(u) && !best) best = o; } for (let i = 0; i < p.length; i++) { const o = p.get(i); if (best) o.show = o === best; } if (best && best !== this.layer) { this.layer = best; const q = this.g.q; if ('maximumScreenSpaceError' in best) { best.maximumScreenSpaceError = q.vwSSE || 24; best.maximumMemoryUsage = q.vwMem || 768; best.skipLevelOfDetail = best.skipLevelOfDetail; } } return best;
  }
  quad() {
    if (this.mesh) { this.mesh.visible = true; return; } const u = { ...U, ...VW, iPV: { value: new THREE.Matrix4() }, uCF: { value: new THREE.Vector3() }, uZW: { value: new THREE.Vector2() }, uTan: { value: new THREE.Vector2() }, uSunC: { value: new THREE.Color() }, uCM: { value: new THREE.Matrix3() }, uShop: { value: 0 }, uGY: { value: 0 }, uInP: { value: new THREE.Vector4() } }; const g = new THREE.PlaneGeometry(2, 2);
    const m = this.mat = new THREE.ShaderMaterial({ uniforms: u, depthTest: true, depthWrite: true, depthFunc: THREE.LessEqualDepth, vertexShader: 'varying vec2 vUv;varying vec3 vW;void main(){vUv=uv;vW=vec3(0.);gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: COMMON.replace('varying vec3 vW;', 'vec3 vW;') + READ + /* glsl */`varying vec2 vUv;uniform vec2 uZW,uTan,uVWr;uniform vec3 uSunC;uniform mat3 uCM;uniform float uShop,uGY;uniform vec4 uInP;
      vec3 P(ivec2 p,float z){vec2 q=((vec2(p)+.5)/uVWs)*2.-1.;return uCM*vec3(q*uTan*z,-z)+uCam;}
      void main(){ivec2 S=ivec2(uVWs);ivec2 p=ivec2(clamp(vUv,vec2(0.),vec2(.99999))*uVWs);float z=vwZ(p);if(z>9e5)discard;vW=P(p,z);if(dot(uInP.xy,uInP.xy)>.5&&dot(vW.xz,uInP.xy)-uInP.z<2.5&&z<uInP.w)discard;
        ivec2 a=ivec2(min(p.x+1,S.x-1),p.y),b=ivec2(max(p.x-1,0),p.y),c=ivec2(p.x,min(p.y+1,S.y-1)),d=ivec2(p.x,max(p.y-1,0));float za=vwZ(a),zb=vwZ(b),zc=vwZ(c),zd=vwZ(d);vec3 dx=abs(za-z)<abs(zb-z)?P(a,za)-vW:vW-P(b,zb),dy=abs(zc-z)<abs(zd-z)?P(c,zc)-vW:vW-P(d,zd);vec3 n=cross(dx,dy);float nl=length(n);n=nl>1e-9?n/nl:normalize(uCam-vW);
        vec3 t=texelFetch(uVW,p+ivec2(0,S.y),0).rgb;/* 항공사진 특유의 과한 색과 새까만 그늘만 눅여 게임 빛과 어울리게 보여 준다 */float Y=dot(t,vec3(.299,.587,.114));t=mix(vec3(Y),t,mix(.40,.80,smoothstep(.12,.60,Y)));t.b=min(t.b,max(t.r,t.g)*1.16+.02);t=pow(max(t,0.),vec3(.80))*.90+.045;vec3 al=pow(t,vec3(2.2));float l=dot(al,vec3(.2126,.7152,.0722));
        float up=clamp(n.y,0.,1.),sm=uSnow>0.?snowMask(vW,n.y):0.;al=mix(al*(1.-.28*uWet),vec3(.84,.88,.93),sm);
        vec3 amb=(skyL(normalize(n+vec3(0.,.75,0.)))*.62+skyL(vec3(0.,1.,0.))*.18+uFogC*.30*(1.-uNight*.8));float nd=dot(n,uSunDir);float sun=smoothstep(-.12,.9,nd)*.8+.10*step(0.,nd);vec3 o=al*(amb*.95+uSunC*.3183*sun*1.05);
        o+=al*(lampL(vW,n)+uNight*uCity*vec3(.040,.036,.038)*(.55+.45*n.y)*(1.+.8*smoothstep(60.,4.,vW.y-uLampY)));
        /* 밤: 창문 불빛. 벽 방향은 동서/남북 둘 중 하나로만 골라 무늬가 깨지지 않게 한다 */ if(uNight>.02&&abs(n.y)<.45){bool ew=abs(n.x)>abs(n.z);vec2 w=vec2(ew?vW.z:vW.x,vW.y-uGY),cs=vec2(2.9,3.4);vec2 id=floor(w/cs),f=fract(w/cs);float pl=floor((ew?vW.x:vW.z)/14.)+(ew?500.:0.);vec2 px=vec2(z*uTan.y*2./uVWs.y)/cs*1.6;float aa=clamp(max(px.x,px.y)*.8,.02,.5),fa=smoothstep(.30,.50,aa);vec2 e=smoothstep(vec2(.14,.26)-aa,vec2(.14,.26)+aa,f)*smoothstep(vec2(.86,.80)+aa,vec2(.86,.80)-aa,f);float r=h21(id+pl*17.3),k=uLit*.6;float on=mix(step(r,k)*e.x*e.y,k*.13,fa);vec3 wc=mix(vec3(1.,.80,.55),vec3(.95,.97,1.),mix(step(.5,h21(id*1.3+pl)),.5,fa));o+=wc*on*uNight*(.16+.30*mix(h21(id+3.),.5,fa))*(.45+1.8*min(l,.4))*smoothstep(2.8,3.6,w.y);}
        o=airFog(o,vW);float zz=z;if(uShop>.5&&vW.y-uGY<3.5&&vW.y-uGY>-3.&&z<90.)zz+=3.2;gl_FragDepth=clamp((uZW.x+uZW.y/zz)*.5+.5,0.,.9999999);gl_FragColor=vec4(o,1.);}` });
    const q = this.mesh = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = -1000; q.castShadow = q.receiveShadow = false; q.layers.set(1); this.g.scene.add(q);
  }
  /** 화면 크기: 게임과 같은 해상도(느리면 줄임). 세로는 색+거리 두 장 */
  resize() {
    if (!this.v || !this.g.post) return; const q = this.g.q, k = (q.vwRes || 1) * this.k, w = Math.max(64, Math.round(this.g.post.w * k)), h = Math.max(64, Math.round(this.g.post.h * k)); if (this.W === w && this.H === h && this.tex) return; this.W = w; this.H = h; this.fr.style.width = w + 'px'; this.fr.style.height = h * 2 + 'px'; this.v.resize(); this.tex?.dispose(); const t = this.tex = new THREE.Texture(this.s.canvas); t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.flipY = true; t.premultiplyAlpha = false; t.colorSpace = THREE.NoColorSpace; VW.uVW.value = t; VW.uVWs.value.set(w, h);
  }
  /** 우리 지형과 브이월드 지형의 높이 차이를 발밑 다섯 점에서 재서 맞춘다 */
  async level(px, pz) {
    if (this.lv) return; this.lv = true; try {
      const C = this.C, W = this.g.world, F = W.frame, P = [[0, 0], [25, 0], [-25, 0], [0, 25], [0, -25]].map(a => [px + a[0], pz + a[1]]), tp = this.s.terrainProvider; let d = null; for (const lv of this.tl ? [this.tl] : [15, 14, 13, 12, 11]) { const c = P.map(a => { const [la, lo] = F.toLL(...a); return C.Cartographic.fromDegrees(lo, la); }); const r = await Promise.race([Promise.resolve().then(() => C.sampleTerrain(tp, lv, c)).catch(e => { this.lvErr = String(e?.message || e); return null; }), wait(8000).then(() => null)]); if (r && r.every(a => Number.isFinite(a.height))) { d = P.map((a, i) => W.height(...a) - r[i].height).sort((a, b) => a - b)[2]; this.tl = lv; break; } } if (F !== W.frame) return; if (d !== null && Math.abs(d) < 60) { this.offT = d; if (this.fresh) { this.off = d; this.fresh = false; } }
    } catch (e) { this.lvErr = String(e.message || e); } finally { this.lv = false; }
  }
  /** 새 장소로 옮겼을 때 */
  moved() { this.fresh = true; this.lp = null; }
  ready() { return this.state === 'ready' && !!this.layer && (this.layer.tilesLoaded ?? true) && !this.fresh; }
  /** 첫 화면이 뜨기 전에 주변 건물을 미리 받아 둔다: 네 방향을 돌아가며 본다 */
  warm() { const c = this.g.camera, q = c.quaternion.clone(), y = c.position.y, [x, z] = [c.position.x, c.position.z]; this.wi = ((this.wi || 0) + 1) % 4; c.position.y = this.g.world.height(x, z) + 6; c.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.wi * Math.PI / 2); c.updateMatrixWorld(); try { this.render(); } finally { c.quaternion.copy(q); c.position.y = y; c.updateMatrixWorld(); } }
  /** 게임 카메라와 똑같은 자리에서 브이월드를 한 장 그린다 */
  render() {
    const g = this.g; if (!this.v || !this.on) { VW.uVWon.value = 0; if (this.mesh) this.mesh.visible = false; return; } if (!this.layer || !this.layer.show) this.pick(); this.resize(); const cam = g.camera, C = this.C, s = this.s, dt = g.dt, p = cam.position, [px, pz] = g.playerPos(); const now = performance.now(); if (!this.lp || Math.hypot(px - this.lp[0], pz - this.lp[1]) > 18 || this.offT === null && now - this.lt > 4000) { this.lp = [px, pz]; this.lt = now; this.level(px, pz); } if (this.offT !== null) this.off += (this.offT - this.off) * (1 - Math.exp(-dt * 1.2));
    const [la, lo] = g.world.frame.toLL(p.x, p.z), o = C.Cartesian3.fromDegrees(lo, la, p.y - this.off, undefined, this._o), M = C.Transforms.eastNorthUpToFixedFrame(o, undefined, this._M ??= new C.Matrix4()), f = this.dir.set(0, 0, -1).applyQuaternion(cam.quaternion), u = this.up.set(0, 1, 0).applyQuaternion(cam.quaternion), V = (a, k) => C.Cartesian3.normalize(C.Matrix4.multiplyByPointAsVector(M, new C.Cartesian3(a.x, -a.z, a.y), new C.Cartesian3()), new C.Cartesian3()); this._o = o; const K = s.camera, a = this.W / this.H, th = Math.tan(cam.fov * Math.PI / 360); K.setView({ destination: o, orientation: { direction: V(f), up: V(u) } }); const Fr = K.frustum; Fr.near = .25; Fr.far = Math.min(9000, Math.max(2500, g.world.radius * 6)); Fr.aspectRatio = a; Fr.fov = a > 1 ? 2 * Math.atan(th * a) : cam.fov * Math.PI / 180;
    s.render(C.JulianDate.now()); this.tex.needsUpdate = true; const m = this.mat.uniforms, e = cam.projectionMatrix.elements; m.uZW.value.set(-e[10], e[14]); m.uTan.value.set(th * cam.aspect, th); m.uCM.value.setFromMatrix4(cam.matrixWorld); m.uSunC.value.copy(g.sky.sunCol); m.uShop.value = g.settings.vwShop ? 1 : 0; const h = g.shops.inside; h ? m.uInP.value.set(h.nx, h.nz, h.nx * h.x + h.nz * h.z, h.d + 14) : m.uInP.value.set(0, 0, 0, 0); m.uGY.value = g.world.height(px, pz); this.mesh.visible = true; VW.uVWon.value = 1; const db = g.post; VW.uVWr.value.set(this.W / db.w, this.H / db.h);
  }
  /** 게임 건물을 감추고(그림자·부딪힘만 남김) 브이월드 건물로 바꾸거나 되돌린다 */
  set(on) { on = on && this.state === 'ready'; if (this.on === on) return; this.on = on; for (const c of this.g.world.chunks.values()) this.swap(c); if (!on) { VW.uVWon.value = 0; if (this.mesh) this.mesh.visible = false; } this.g.ui?.credit?.(on); }
  swap(c) { if (c.bld) c.bld.material = this.on ? this.g.hooks.ghost : this.g.hooks.facade; const keep = !this.on || this.g.settings.vwShop; c.g.traverse(m => { if (m.userData.shop) m.visible = keep || this.g.shops.inside && c === this.inC; if (m.userData.adFrame || m.userData.onBld) m.visible = !this.on; }); }
  /** 가게 안에 들어가면 그 구역의 가게만 다시 보이게 */
  update() { if (!this.on || this.g.settings.vwShop) return; const h = this.g.shops.inside, c = h ? this.g.world.near9(h.x, h.z).find(k => k.shops?.includes(h)) : null; if (c !== this.inC) { const o = this.inC; this.inC = c; if (o && this.g.world.chunks.get(o.key) === o) this.swap(o); if (c) this.swap(c); } else if (c) this.swap(c); }
  reflect(on) { if (!this.on) return; VW.uVWon.value = on ? 0 : 1; if (this.mesh) this.mesh.visible = !on; for (const c of this.g.world.chunks.values()) if (c.bld) c.bld.material = on ? this.g.hooks.facade : this.g.hooks.ghost; }
}
