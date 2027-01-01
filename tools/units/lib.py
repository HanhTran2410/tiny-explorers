"""Helpers that write a lesson's unit.json and its manifest entry. Run a unit script from this folder: python3 want.py"""
import json, os
from collections import deque
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','public')
COL={'red':'#e8564a','blue':'#4f9be8','yellow':'#f5c02e','green':'#5cbf6e','pink':'#ff6f91','orange':'#f59a2e'}
def t(en,vi=None): return {'en':en,'vi':vi} if vi else {'en':en}
def _page(pg):
    if len(pg)==2:  # (pose, [(who, en, vi), ...]): a dialogue page
        p,lines=pg
        return {'pose':p,'text':t(' '.join(l[1] for l in lines),' '.join(l[2] for l in lines)),'lines':[{'who':w,'text':t(e,v)} for w,e,v in lines]}
    p,e,v=pg; return {'pose':p,'text':t(e,v)}
def story(pages): return {'id':'story','type':'story','skill':'listening','pages':[_page(pg) for pg in pages]}
def pick(id,skill,instr,items):
    out=[]
    for it in items:
        if isinstance(it[0],list):  # a dialogue prompt: [(who, en), ...]
            d={'prompt':t(' '.join(l[1] for l in it[0])),'options':it[1],'answerId':it[2],'lines':[{'who':w,'text':t(e)} for w,e in it[0]]}
        else: d={'prompt':t(it[0]),'options':it[1],'answerId':it[2]}
        if len(it)>3: d['conclusion']=t(*it[3])
        out.append(d)
    return {'id':id,'type':'listen_pick','skill':skill,'instruction':t(*instr),'items':out}
def say(lines): return {'id':'say','type':'say_it','skill':'speaking','instruction':t('Listen and say it with Momo.','Bé nghe rồi nói theo Momo nhé!'),'lines':[t(e,v) for e,v in lines]}
def count(skill,items,id='count'):
    """items: (instruction, object, answer, options, conclusion[, {'plus': n} or {'minus': n}])."""
    out=[]
    for it in items:
        i,o,n,opts,c=it[:5]; d={'instruction':t(*i),'object':o,'count':n,'options':opts,'conclusion':t(*c)}
        if len(it)>5: d.update(it[5])
        assert n in opts and n+d.get('minus',0)<=20, it
        out.append(d)
    return {'id':id,'type':'count_tap','skill':skill,'items':out}
def sh(id,shape,color,size=None):
    d={'id':id,'shape':shape,'color':COL.get(color,color)}
    if size: d['size']=size
    return d
def nextrow(items):
    out=[]
    for row,opts,ans,c in items:
        out.append({'row':[sh('r%d'%(i+1),*r) for i,r in enumerate(row)],'options':[sh(chr(97+i),*o) for i,o in enumerate(opts)],'answerId':ans,'conclusion':t(*c)})
    return {'id':'next','type':'pattern','skill':'math:pattern','instruction':t('What comes next? Find it and put it in the box.','Tiếp theo là hình gì? Bé tìm rồi đặt vào ô trống nhé!'),'items':out}
def missing(skill,instr,items):
    """Find the missing part: items are (row of icons with None at the gap, option icons, answer icon, conclusion)."""
    out=[]
    for row,opts,ans,c in items:
        gap=row.index(None); rest=[r for r in row if r is not None]
        out.append({'row':[{'id':'r%d'%(i+1),'icon':r} for i,r in enumerate(rest)],'gap':gap,
                    'options':[{'id':chr(97+i),'icon':o} for i,o in enumerate(opts)],'answerId':chr(97+opts.index(ans)),'conclusion':t(*c)})
    return {'id':'missing','type':'pattern','skill':skill,'instruction':t(*instr),'items':out}
def grow(skill,instr,items):
    """A growing pattern: items are (icon, counts in the row with None at the gap, option counts, answer count, conclusion)."""
    out=[]
    for icon,row,opts,ans,c in items:
        gap=row.index(None); rest=[r for r in row if r is not None]
        out.append({'row':[{'id':'r%d'%(i+1),'icon':icon,'n':r} for i,r in enumerate(rest)],'gap':gap,
                    'options':[{'id':chr(97+i),'icon':icon,'n':o} for i,o in enumerate(opts)],'answerId':chr(97+opts.index(ans)),'conclusion':t(*c)})
    return {'id':'grow','type':'pattern','skill':skill,'instruction':t(*instr),'items':out}
def match(skill,instr,items):
    """Find the same shape: items are (target (shape, color), options [(shape, color), ...], answer id, conclusion)."""
    return {'id':'match','type':'pattern','skill':skill,'instruction':t(*instr),
            'items':[{'target':sh('t1',*tg),'options':[sh(chr(97+i),*o) for i,o in enumerate(opts)],'answerId':ans,'conclusion':t(*c)} for tg,opts,ans,c in items]}
def odd(skill,instr,items):
    return {'id':'odd','type':'odd_one_out','skill':skill,'instruction':t(*instr),'items':[{'options':[sh(chr(97+i),*o) for i,o in enumerate(opts)],'answerId':ans,'conclusion':t(*c)} for opts,ans,c in items]}
def find_it(id,skill,instr,items):
    return {'id':id,'type':'find_it','skill':skill,'instruction':t(*instr),'scene':'bedroom','items':[{'prompt':t(p),'target':tg,'conclusion':t(*c)} for p,tg,c in items]}
def build(skill,instr,items):
    return {'id':'build','type':'sentence_build','skill':skill,'instruction':t(*instr),'items':[{'cards':[dict(id='w%d'%i,text=c[0],**({'icon':c[1]} if len(c)>1 else {})) for i,c in enumerate(cards)],'sentence':t(*s)} for cards,s in items]}
def order(skill,instr,items):
    """Put picture cards in order: items are ([(pic, text), ...] in the right order, sentence)."""
    return {'id':'order','type':'sentence_build','skill':skill,'instruction':t(*instr),
            'items':[{'cards':[{'id':'p%d'%i,'text':txt,'pic':pic} for i,(pic,txt) in enumerate(cards)],'sentence':t(*s)} for cards,s in items]}
def sort_act(skill,instr,groups,items,concl):
    return {'id':'sort','type':'sort','skill':skill,'instruction':t(*instr),'groups':[{'id':g,'icon':ic,'label':t(*lb)} for g,ic,lb in groups],'items':[dict(id=i,icon=ic,group=g,**({'color':COL.get(c,c)} if c else {})) for i,ic,g,c in items],'conclusion':t(*concl)}
def puzzle(id,skill,instr,items):
    """items: (pic, 2|3|4 pieces, conclusion)."""
    return {'id':id,'type':'puzzle','skill':skill,'instruction':t(*instr),'items':[{'pic':p,'pieces':n,'conclusion':t(*c)} for p,n,c in items]}
def check_maze(g):
    """Fails unless the goal can be reached from the start; returns the number of steps."""
    R,C=len(g),len(g[0]); assert all(len(r)==C for r in g), g
    f=lambda ch:[(r,c) for r in range(R) for c in range(C) if g[r][c]==ch][0]
    s,goal=f('S'),f('G'); seen={s:0}; q=deque([s])
    while q:
        cur=q.popleft()
        for dr,dc in((1,0),(-1,0),(0,1),(0,-1)):
            n=(cur[0]+dr,cur[1]+dc)
            if 0<=n[0]<R and 0<=n[1]<C and g[n[0]][n[1]]!='#' and n not in seen: seen[n]=seen[cur]+1;q.append(n)
    assert goal in seen, g
    return seen[goal]
def maze(id,skill,instr,items):
    """items: (grid rows with # . S G, goal picture, conclusion)."""
    for g,_,_ in items: print('maze',' '.join(g),'->',check_maze(g),'steps')
    return {'id':id,'type':'maze','skill':skill,'instruction':t(*instr),'items':[{'grid':g,'goal':p,'conclusion':t(*c)} for g,p,c in items]}
def write_unit(uid,world,title,patterns,vocab,sticker,outro,acts,coming,cver,level=1,unit='u01'):
    u={'schemaVersion':1,'id':uid,'level':level,'world':world,'title':t(*title),'patterns':patterns,'vocab':vocab,'sticker':sticker,'outro':t(*outro),'activities':acts}
    p=f'content/L{level}/{world}/{unit}/unit.json'
    os.makedirs(os.path.dirname(f'{ROOT}/{p}'),exist_ok=True)
    json.dump(u,open(f'{ROOT}/{p}','w'),ensure_ascii=False,indent=2)
    mp=f'{ROOT}/content/manifest.json'; m=json.load(open(mp))
    entry={'id':uid,'level':level,'world':world,'title':t(*title),'path':p,'sticker':sticker}
    old=[x['id'] for x in m['units']]
    units=[x for x in m['units'] if x['id']!=uid]
    if uid in old: units.insert(old.index(uid),entry)  # a rewrite keeps its place on the map
    else:  # a new lesson goes after the last one of its level, before the next level starts
        at=max([i for i,x in enumerate(units) if x['level']<=level],default=-1)+1
        units.insert(at,entry)
    m['units']=units
    m['comingSoon']=[{'title':t(*c)} for c in coming]; m['contentVersion']=cver
    json.dump(m,open(mp,'w'),ensure_ascii=False,indent=2)
    print('wrote',p,len(acts),'activities')
