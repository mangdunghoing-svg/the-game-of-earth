"""Tileable PBR surface textures (colour + normal.xy/roughness), generated from noise. python3 make_textures.py"""
import numpy as np, sys
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
from scipy.spatial import cKDTree
S=1024; OUT='../assets/tex/'
def rng(s): return np.random.default_rng(s)
def fbm(seed,beta=2.0,lo=1,hi=512,an=(1,1)):
    r=rng(seed); f=np.fft.fft2(r.standard_normal((S,S)))
    ky=np.fft.fftfreq(S)[:,None]*S*an[0]; kx=np.fft.fftfreq(S)[None]*S*an[1]; k=np.hypot(kx,ky); k[0,0]=1
    a=k**(-beta/2); a[(k<lo)|(k>hi)]=0; a[0,0]=0
    n=np.real(np.fft.ifft2(f*a)); n-=n.mean(); return n/n.std()
def n01(x,lo=-2,hi=2): return np.clip((x-lo)/(hi-lo),0,1)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def voronoi(seed,n):
    p=rng(seed).random((n,2))*S; q=np.concatenate([p+[dx*S,dy*S] for dx in(-1,0,1) for dy in(-1,0,1)])
    yy,xx=np.mgrid[0:S,0:S]; d,i=cKDTree(q).query(np.stack([xx.ravel(),yy.ravel()],1),k=2,workers=2)
    return d[:,0].reshape(S,S),d[:,1].reshape(S,S),(i[:,0]%n).reshape(S,S)
def blur(x,s): return nd.gaussian_filter(x,s,mode='wrap')
def mix(a,b,t): return a+(b-a)*t[...,None]
def col(h): return np.array([int(h[i:i+2],16)/255 for i in(0,2,4)])
def flat(c): return np.ones((S,S,3))*np.asarray(c)
def save(name,c,h,rough,strength=1.0):
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*strength; gy=(np.roll(h,-1,0)-np.roll(h,1,0))*strength
    l=np.sqrt(gx*gx+gy*gy+1); n=np.stack([-gx/l*.5+.5, gy/l*.5+.5, np.clip(rough,0,1)],-1)
    Image.fromarray((np.clip(c,0,1)*255).astype('uint8')).save(OUT+name+'_c.webp',quality=82,method=5)
    Image.fromarray((np.clip(n,0,1)*255).astype('uint8')).save(OUT+name+'_n.webp',quality=88,method=5); print(name,flush=True)
yy,xx=np.mgrid[0:S,0:S]; U=xx/S; V=yy/S
def asphalt():
    d1,d2,i=voronoi(1,26000); d3,_,j=voronoi(2,9000); r=rng(3)
    v=r.random(26000)[i]; st=ss(3.4,1.2,d1); v2=r.random(9000)[j]; big=ss(4.5,2.,d3)*(v2>.55)
    base=.17+.018*fbm(4,2.2,2,60)+.012*fbm(5,1,60,500); g=base+st*(v-.42)*.17+big*(v2-.6)*.22
    c=np.stack([g*1.0,g*1.0,g*1.025],-1); h=st*2.0*(.5+v)+big*2.2+fbm(6,1.2,80,500)*.35
    cr=np.abs(fbm(7,2.6,2,90)); ck=ss(.02,.0,cr)*ss(.4,1.4,fbm(8,2.5,1,8)); c*=(1-.5*ck)[...,None]; h-=ck*4
    save('asphalt',c,h,.86+.06*fbm(9,2,2,80)*.4-big*.12,.5)
def concrete():
    n=fbm(11,2.4,1,200); f=fbm(12,1,60,500); d,_,i=voronoi(13,900); pit=ss(3.2,.8,d)*(rng(14).random(900)[i]>.5)
    st=fbm(15,2.4,2,120,(.25,2)); g=.60+.035*n+.02*f+.02*st-pit*.16; c=np.stack([g*1.01,g,g*.965],-1)
    cr=ss(.018,0,np.abs(fbm(16,2.6,1,50)))*ss(.8,1.6,fbm(17,2.5,1,6)); c*=(1-.45*cr)[...,None]
    save('concrete',c,f*.35+n*.5-pit*3-cr*3,.84+.04*n,.45)
def paver():
    # Korean interlocking sidewalk blocks 200x100mm, herringbone rows, 2m tile
    im=Image.new('F',(S,S),0); idm=np.zeros((S,S),int); h=np.zeros((S,S)); w=S//10; hh=S//20; k=0
    for r in range(20):
        off=(r%2)*(w//2)
        for q in range(10):
            x0=q*w+off; X=(xx-x0)%S; Y=yy-r*hh; m=(X<w)&(Y>=0)&(Y<hh); idm[m]=k; k+=1
            e=np.minimum(np.minimum(X,w-1-X),np.minimum(Y,hh-1-Y)); h[m]=ss(.5,4.5,e)[m]
    r=rng(21); pal=np.array([col('a39d94'),col('8f8a83'),col('b0a89c'),col('9b7f74'),col('a8a29a')]); ch=pal[r.choice(5,k,p=[.42,.24,.18,.06,.10])]; jit=(r.random(k)-.5)*.09
    c=ch[idm]+jit[idm][...,None]+(.03*fbm(22,1.2,20,500)+.025*fbm(23,2.4,1,30))[...,None]; c=mix(c,flat(col('4b4843')),(1-h)*.8)
    d,_,i=voronoi(24,30000); sp=ss(2.2,.8,d)*(rng(25).random(30000)[i]-.5); c+=sp[...,None]*.12
    save('paver',c,h*5+fbm(26,1.2,40,500)*.3+(jit[idm])*6,.82+.05*fbm(27,2,2,60)*.5,.5)
def grass():
    r=rng(31); im=Image.new('RGB',(S*3,S*3),(40,48,22)); hi=Image.new('L',(S*3,S*3),0); d=ImageDraw.Draw(im); dh=ImageDraw.Draw(hi)
    N=42000; P=r.random((N,2))*S; A=r.random(N)*6.283; L=14+r.random(N)*30; T=r.random((N,3))
    for i in np.arange(N):
        z=i/N; g=.35+.65*z; base=np.array([92,112,48]) if T[i,0]<.72 else np.array([146,132,82]) if T[i,0]<.9 else np.array([70,92,40]); cc=tuple(int(v) for v in np.clip(base*g*(.8+.4*T[i,1]),0,255))
        x,y=P[i]; dx,dy=np.cos(A[i])*L[i],np.sin(A[i])*L[i]
        for ox in(0,S,2*S):
            for oy in(0,S,2*S):
                X,Y=x+ox,y+oy
                if S-60<X<2*S+60 and S-60<Y<2*S+60: d.line([X,Y,X+dx*.6,Y+dy*.6+2,X+dx,Y+dy],fill=cc,width=3 if T[i,2]>.5 else 2); dh.line([X,Y,X+dx,Y+dy],fill=int(60+195*z),width=3)
    c=np.asarray(im.crop((S,S,2*S,2*S)).filter(ImageFilter.GaussianBlur(.6)))/255.; h=np.asarray(hi.crop((S,S,2*S,2*S)).filter(ImageFilter.GaussianBlur(1)))/255.
    c=c*(1+.10*fbm(32,2.5,1,12))[...,None]; save('grass',c,h*7,.9*np.ones((S,S)),.35)
def soil():
    r=rng(41); n=fbm(42,2.2,1,300); f=fbm(43,1,40,500); g=.27+.05*n+.03*f; c=np.stack([g*1.16,g*.96,g*.74],-1); h=n*2+f*1.2
    im=Image.fromarray((np.clip(np.tile(c,(1,1,1)),0,1)*255).astype('uint8')); big=Image.new('RGB',(S*3,S*3)); [big.paste(im,(i*S,j*S)) for i in range(3) for j in range(3)]; d=ImageDraw.Draw(big); hh=Image.new('L',(S*3,S*3),0); dh=ImageDraw.Draw(hh)
    pal=[(122,86,48),(98,66,38),(146,108,60),(82,58,36),(160,124,74),(112,72,40)]
    for i in range(5200):
        x,y=r.random(2)*S; a=r.random()*6.283; L=9+r.random()*15; w=L*(.28+.25*r.random()); q=pal[r.integers(6)]; sh=.55+.45*i/5200; cc=tuple(int(v*sh) for v in q)
        t=np.linspace(0,np.pi*2,12); px=np.cos(t)*L*(1-.15*np.cos(t)); py=np.sin(t)*w; X=px*np.cos(a)-py*np.sin(a); Y=px*np.sin(a)+py*np.cos(a)
        for ox in(0,S,2*S):
            for oy in(0,S,2*S):
                if S-40<x+ox<2*S+40 and S-40<y+oy<2*S+40:
                    pts=[(X[k]+x+ox,Y[k]+y+oy) for k in range(12)]; d.polygon(pts,fill=cc); d.line([(x+ox-np.cos(a)*L,y+oy-np.sin(a)*L),(x+ox+np.cos(a)*L,y+oy+np.sin(a)*L)],fill=tuple(int(v*.7) for v in cc)); dh.polygon(pts,fill=int(90+165*i/5200))
    c=np.asarray(big.crop((S,S,2*S,2*S)))/255.; h=h+np.asarray(hh.crop((S,S,2*S,2*S)).filter(ImageFilter.GaussianBlur(1)))/255.*5; save('soil',c,h,.93*np.ones((S,S)),.4)
def brick():
    R=16; Cn=5; bw=S/Cn; bh=S/R; row=np.floor(yy/bh).astype(int); X=(xx+ (row%2)*bw/2+ fbm(50,2,2,40)*.5)%S; q=np.floor(X/bw).astype(int)%Cn; fx=X%bw; fy=yy%bh; e=np.minimum(np.minimum(fx,bw-fx),np.minimum(fy,bh-fy)); h=ss(2.2,6.5,e+fbm(51,1.5,20,300)*.5)
    r=rng(52); K=row*Cn+q; j=r.random(R*Cn); pal=np.array([col('8c4a38'),col('7a3f31'),col('9a5743'),col('6b372d'),col('a4644c')]); c=pal[r.choice(5,R*Cn)][K]*(.88+.24*j[K])[...,None]; c*=(1+.07*fbm(53,1.4,10,400)+.05*fbm(54,2.4,1,20))[...,None]
    m=flat(col('a39a8d'))*(1+.05*fbm(55,1,60,500))[...,None]; c=mix(m,c,h); save('brick',c,h*5+fbm(56,1.1,50,500)*.5+j[K]*1.2,.86+.05*(1-h),.5)
def granite():
    # polished/flamed granite cladding: speckle + panel joints are drawn in the façade shader
    d,_,i=voronoi(61,60000); r=rng(62); v=r.random(60000)[i]; g=flat(col('b9aea1')); pal=np.array([col('d8d0c4'),col('a89c8e'),col('6b645d'),col('c7a894')]); k=np.digitize(v,[.45,.78,.9]); c=mix(g,pal[k],.62*ss(3.2,1.0,d)); c*=(1+.03*fbm(63,2.5,1,10))[...,None]
    save('granite',c,fbm(64,1,80,500)*.35+v*.3,.52+.1*v,.4)
def stucco():
    n=fbm(71,1.3,30,420); m=fbm(72,2.4,1,30); st=fbm(73,2.3,3,200,(.12,2.5)); g=.80+.018*n+.02*m+.018*st; c=np.stack([g*1.0,g*.985,g*.95],-1); save('stucco',c,n*1.3,.9+.02*m,.5)
def metal():
    x=(U*8)%1; rib=ss(.0,.10,x)*ss(.42,.32,x); st=fbm(81,2.4,2,150,(.08,3)); g=.70+.02*st+.012*fbm(82,2,1,30); c=np.stack([g*.98,g,g*1.02],-1)*(1-.12*(ss(.0,.03,x)*ss(.12,.06,x)))[...,None]; sc=nd.gaussian_filter1d(rib,2,axis=1,mode='wrap'); save('metal',c,sc*14,.42+.05*st,.5)
def roof():
    n=fbm(91,2.4,1,120); f=fbm(92,1,60,500); wear=ss(.5,1.6,fbm(93,2.2,2,120)); c=flat(col('4d7a5c'))*(1+.07*n+.03*f)[...,None]; c=mix(c,flat(col('8f918a')),wear*.75); pud=ss(.6,1.5,fbm(94,2.8,1,8)); c*=(1-.18*pud)[...,None]; save('roof',c,f*.4-wear*.8+n*.4,.72+.15*wear-.2*pud,.5)
def wood():
    P=8; ph=S/P; row=np.floor(yy/ph).astype(int); r=rng(101); off=r.random(P)*S; X=(xx+off[row])%S; q=np.floor(X/(S/2)).astype(int); K=row*2+q; fy=yy%ph; fx=X%(S/2); e=np.minimum(np.minimum(fy,ph-fy),np.minimum(fx,S/2-fx)); g=fbm(102,2.0,2,400,(1,.07)); ph2=r.random(P*2)[K]; ring=np.sin((g*1.6+ph2*20)*6)*.5+.5
    c=mix(flat(col('a87f56')),flat(col('c69c6d')),ring*.6+.2)*(.86+.28*ph2)[...,None]; c*=(1+.05*fbm(103,1,30,500,(1,.1)))[...,None]; h=ss(.5,2.5,e); c=mix(flat(col('4a3524')),c,h); save('wood',c,h*2.2+ring*.25,.42+.12*ring,.5)
def tile():
    P=4; t=S/P; fx=xx%t; fy=yy%t; e=np.minimum(np.minimum(fx,t-fx),np.minimum(fy,t-fy)); h=ss(1.2,3.5,e); K=(yy//t*P+xx//t).astype(int); r=rng(111); g=.80+.03*(r.random(P*P)[K]-.5)+.022*fbm(112,2.6,2,200)+.01*fbm(113,1,60,500); vein=ss(.05,0,np.abs(fbm(114,2.6,2,100)))*.07; g=g-vein; c=np.stack([g,g*.99,g*.965],-1); c=mix(flat(col('9b968d')),c,h); save('tile',c,h*3,.22+.5*(1-h),.5)
def rock():
    n=fbm(121,2.0,2,400); d,d2,i=voronoi(122,160); ed=ss(.0,14,d2-d); g=.43+.06*n+.05*(rng(123).random(160)[i]-.5); c=np.stack([g*1.03,g,g*.94],-1); c*=(.72+.28*ed)[...,None]; li=ss(.9,1.7,fbm(124,2.2,3,200)); c=mix(c,flat(col('6f7352')),li*.5); save('rock',c,n*4+ed*7,.9*np.ones((S,S)),.5)
def sand():
    d,_,i=voronoi(131,50000); v=rng(132).random(50000)[i]; n=fbm(133,2.3,1,100); w=np.sin((V*14+.18*fbm(134,2.6,1,10))*6.283); g=.66+.05*(v-.5)+.03*n+.02*w; c=np.stack([g*1.06,g*.96,g*.78],-1); save('sand',c,w*2.2+v*.6+n,.93*np.ones((S,S)),.5)
def curb():
    n=fbm(141,1.2,20,500); d,_,i=voronoi(142,70000); v=rng(143).random(70000)[i]; g=.62+.16*(v-.5)+.02*n; j=ss(1,4,np.minimum(xx%(S/2),S/2-xx%(S/2))); g=g*(.55+.45*j); c=np.stack([g,g*.995,g*.98],-1); save('curb',c,j*4+v*.8,.75*np.ones((S,S)),.5)
def plaster():
    n=fbm(151,2.4,1,60); f=fbm(152,1.4,40,300); g=.88+.01*n+.008*f; c=np.stack([g,g*.99,g*.965],-1); save('plaster',c,f*.5,.88*np.ones((S,S)),.4)
def snowtex():
    n=fbm(161,2.4,1,200); f=fbm(162,.8,100,512); d,_,i=voronoi(163,40000); v=rng(164).random(40000)[i]; g=.93+.012*n+.012*f; c=np.stack([g*.975,g*.99,g*1.01],-1); save('snow',c,n*3+f*.5+v*.7,.62+.2*(v>.985)*-1+.05*n,.4)
A=dict(asphalt=asphalt,concrete=concrete,paver=paver,grass=grass,soil=soil,brick=brick,granite=granite,stucco=stucco,metal=metal,roof=roof,wood=wood,tile=tile,rock=rock,sand=sand,curb=curb,snow=snowtex)
for k in (sys.argv[1:] or A): A[k]()
