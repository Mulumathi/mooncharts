"""Same trader, same 45% win rate, wins 1.5x the loss (a small real edge), 200 trades. Only the risk per trade changes."""
import random, statistics as st, json
random.seed(3)
out={}
for edge,(wr,pay) in {'small edge':(0.45,1.5),'no edge':(0.40,1.5)}.items():
  for risk in (0.01,0.02,0.05,0.10,0.20):
    half=0; ends=[]
    for _ in range(10000):
        eq=1; peak=1; hit=False
        for _ in range(200):
            eq*= 1+risk*pay if random.random()<wr else 1-risk
            if eq<=0.5: hit=True
        half+=hit; ends.append(eq)
    out[f'{edge} {int(risk*100)}%']=dict(lost_half_pct=round(100*half/10000,1),median_end_pct=round((st.median(ends)-1)*100))
print(json.dumps(out,indent=1)); json.dump(out,open('risk_sim.json','w'),indent=1)
