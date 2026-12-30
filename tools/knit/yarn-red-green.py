from PIL import Image
import numpy as np, colorsys
def rgb2hsv(a):
 mx=a.max(-1);mn=a.min(-1);d=mx-mn;h=np.zeros_like(mx);m=d>1e-6
 r,g,b=a[...,0],a[...,1],a[...,2]
 i=m&(mx==r);h[i]=((g-b)[i]/d[i])%6;i=m&(mx==g)&(mx!=r);h[i]=(b-r)[i]/d[i]+2;i=m&(mx==b)&(mx!=r)&(mx!=g);h[i]=(r-g)[i]/d[i]+4
 return h*60,np.where(mx>0,d/np.maximum(mx,1e-6),0),mx
def hsv2rgb(h,s,v):
 h=(h%360)/60;i=np.floor(h).astype(int);f=h-i;p=v*(1-s);q=v*(1-s*f);t=v*(1-s*(1-f));o=np.zeros(h.shape+(3,))
 for k,(a,b,c) in enumerate([(v,t,p),(q,v,p),(p,v,t),(p,q,v),(t,p,v),(v,p,q)]):
  m=i%6==k;o[m]=np.stack([a,b,c],-1)[m]
 return o
def mk(src,dst,hue,lo,hi,sm,sa,vm):
 im=np.asarray(Image.open(src).convert('RGBA')).astype(float)/255;h,s,v=rgb2hsv(im[...,:3]);hh=(h-lo)%360;m=(hh<=(hi-lo)%360)&(s>.02)
 n=hsv2rgb(np.where(m,hue,h),np.where(m,np.clip(s*sm+sa,0,1),s),np.where(m,v*vm,v))
 im[...,:3]=n;Image.fromarray((im*255).round().astype('uint8')).save(dst,'WEBP',quality=90,method=6)
for k in('yarn','ball'):
 mk(f'knit/{k}-1.webp',f'knit/{k}-10.webp',357,300,352 if k=='ball' else 20,1.75,.06,.95)
 mk(f'knit/{k}-2.webp',f'knit/{k}-11.webp',138,50,130,.95,.06,.84)
o=Image.new('RGB',(9*200,410),'#fffdf8')
for i,n in enumerate(['10','1','4','9','2','11','0','7','8']):
 for r,k in enumerate(('yarn','ball')):
  m=Image.open(f'knit/{k}-{n}.webp').convert('RGBA').resize((195,195));o.paste(m,(i*200,r*205),m)
o.save('/tmp/y.png')
im=np.asarray(Image.open('knit/ball-2.webp').convert('RGBA')).astype(float)/255;h,s,v=rgb2hsv(im[...,:3]);g=np.asarray(Image.open('knit/ball-11.webp').convert('RGBA')).astype(float)/255
yy,xx=np.mgrid[0:240,0:240]
for cx,cy in((76,134),(154,134)):
 d=np.hypot((xx-cx)/1.15,yy-cy);m=(d<19);skin=hsv2rgb(np.full(h.shape,138.),np.full(h.shape,.42),np.clip(v*.84,0,.78))
 w=np.clip((19-d)/5,0,1)*m;w=w*((h<50)|(h>130)|(d<13));g[...,:3]=g[...,:3]*(1-w[...,None])+skin*w[...,None]
 b=np.exp(-(d/9.5)**2)*.62;g[...,:3]=g[...,:3]*(1-b[...,None])+np.array([.98,.62,.66])*b[...,None]
Image.fromarray((g.clip(0,1)*255).round().astype('uint8')).save('knit/ball-11.webp','WEBP',quality=90,method=6);Image.open('knit/ball-11.webp').resize((480,480)).save('/tmp/b11.png')
