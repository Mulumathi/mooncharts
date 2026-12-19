# Data: tests branch candles.json (NSE) and tests-crypto branch crypto_candles.json (Binance), saved locally as /tmp/candles.json and /tmp/crypto.json.
import json, statistics as st
from collections import defaultdict
nse=json.load(open('/tmp/candles.json')); cr=json.load(open('/tmp/crypto.json'))
def days_of(rows, cut=None):
    d=defaultdict(list)
    for r in rows:
        if cut and r[0][11:]>=cut: continue
        d[r[0][:10]].append(r)
    out=[]
    for k in sorted(d):
        b=d[k]
        if len(b)<60: continue
        out.append(dict(d=k,b=b,O=b[0][1],H=max(x[2] for x in b),L=min(x[3] for x in b),C=b[-1][4]))
    return out
sets={'Nifty':days_of(nse['Nifty 50']['m5'],'15:30'),'BankNifty':days_of(nse['Bank Nifty']['m5'],'15:30'),
      'BTC':days_of(cr['BTCUSDT']['5m']),'ETH':days_of(cr['ETHUSDT']['5m'])}
def lv(p):
    H,L,C=p['H'],p['L'],p['C'];P=(H+L+C)/3;BC=(H+L)/2;TC=2*P-BC
    return dict(P=P,TC=max(TC,BC),BC=min(TC,BC),R1=2*P-L,S1=2*P-H,H3=C+(H-L)*1.1/4,L3=C-(H-L)*1.1/4,w=abs(TC-BC)/P,rg=H-L)
res={}
for nm,D in sets.items():
    # ---- 1. range expansion vs YESTERDAY, and whether width adds anything once yesterday's range is known
    rows=[]
    for i in range(21,len(D)):
        p,x=D[i-1],D[i]; v=lv(p)
        prg=(p['H']-p['L'])/D[i-2]['C']; trg=(x['H']-x['L'])/p['C']
        med=st.median((D[j]['H']-D[j]['L'])/D[j-1]['C'] for j in range(i-20,i))
        wr=sum(lv(D[j-1])['w']<v['w'] for j in range(i-20,i))/20
        rows.append(dict(exp=trg/prg, prr=prg/med, wr=wr, trr=trg/med))
    def g(sel): s=[r for r in rows if sel(r)]; return dict(n=len(s), today_vs_yesterday=round(st.median([r['exp'] for r in s]),2), today_vs_20d=round(st.median([r['trr'] for r in s]),2))
    a={'narrow CPR':g(lambda r:r['wr']<=.2),'wide CPR':g(lambda r:r['wr']>=.8),'all':g(lambda r:True)}
    # control: hold yesterday's range fixed (quiet yesterday), compare narrow vs wide width
    a['quiet yesterday + narrow CPR']=g(lambda r:r['prr']<.8 and r['wr']<=.3)
    a['quiet yesterday + wide CPR']=g(lambda r:r['prr']<.8 and r['wr']>=.7)
    a['big yesterday + narrow CPR']=g(lambda r:r['prr']>1.2 and r['wr']<=.3)
    a['big yesterday + wide CPR']=g(lambda r:r['prr']>1.2 and r['wr']>=.7)
    res.setdefault(nm,{})['1_range_expansion']=a
    # ---- 2. placebo test: does price react at real levels more than at fake lines the same distance away?
    out=defaultdict(lambda:[0,0])
    for i in range(1,len(D)):
        p,x=D[i-1],D[i]; v=lv(p); d=0.2*v['rg']; b=x['b']
        cand={'Pivot':v['P'],'R1':v['R1'],'S1':v['S1'],'H3':v['H3'],'L3':v['L3']}
        for k in ('P','R1','S1'):
            for s in (-0.35,0.35,-0.6,0.6): cand[f'fake {k}{s:+}']=v[k]+s*v['rg']
        for name,lvl in cand.items():
            side=1 if b[0][1]>lvl else -1 if b[0][1]<lvl else 0
            if not side: continue
            t=None
            for j,q in enumerate(b):
                if (side==1 and q[3]<=lvl) or (side==-1 and q[2]>=lvl): t=j;break
            if t is None: continue
            rev=None
            for q in b[t+1:]:
                up=q[2]>=lvl+d; dn=q[3]<=lvl-d
                if side==1:
                    if dn: rev=0;break
                    if up: rev=1;break
                else:
                    if up: rev=0;break
                    if dn: rev=1;break
            if rev is None: continue
            key=name if not name.startswith('fake') else 'fake lines (random)'
            out[key][0]+=1; out[key][1]+=rev
    res[nm]['2_bounce_vs_fake']={k:dict(touches=v[0],bounced_pct=round(100*v[1]/v[0],1)) for k,v in out.items()}
print(json.dumps(res,indent=1))
