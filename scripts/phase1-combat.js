/* One turn owns the controls, from the wind-up to the end of the counterattack. */
(() => {
  const $=id=>document.getElementById(id);
  const scene=$('battleScene'),effect=$('forestImpact'),modal=$('battleBagModal');
  const sleepId='sleepCandy',guardedShield=[117,91];
  const ogreReactionImages=[];
  for(const stance of ['normal','defesa'])for(const pose of ['apoio','impacto','retorno','assenta']){
    const image=new Image();
    image.src='assets/ogre-r18/refinamento-02/'+stance+'-'+pose+'.webp';
    ogreReactionImages.push(image);
  }
  const goldenReady=Promise.allSettled(['refinamento-04/corte','refinamento-02/descida','refinamento-02/guarda','refinamento-02/impacto','refinamento-02/subida'].map(pose=>{
    const image=new Image();
    image.src='assets/barreira-r20/'+pose+'.webp';
    return image.decode();
  }));
  const defenseReady=Promise.allSettled(['lower','defend','impact','dog-step','dog-cover','dog-impact','dog-recover'].map(pose=>{
    const image=new Image();
    image.src='assets/defense-r20/'+pose+'.webp';
    return image.decode();
  }));
  const ogreReactionReady=Promise.all(ogreReactionImages.map(image=>image.decode())).then(()=>true,()=>false);
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const current=()=>data.game.dailyBattle[todayKey];
  let busy=false;
  const story=message=>{$('gameStory').textContent=message;};
  const ready=b=>!!(window.forestWorld?.fighting&&b&&!b.won&&!b.escaped&&data.game.combat.hp>0);
  const sound=name=>forestMusic.effect(name);

  function refresh(){
    renderGame();
    const b=current(),disabled=busy||!ready(b)||!modal.hidden;
    for(const id of ['attackBtn','defendBtn','doubleBtn','bagBtn']){
      $(id).disabled=disabled||(id==='doubleBtn'&&!!b?.doubleUsed);
    }
    scene.classList.toggle('turn-locked',busy);
  }

  function cue(name){
    effect.dataset.cue='';
    void effect.offsetWidth;
    effect.dataset.cue=name;
    sound(name);
  }
  function hitNumber(damage,target){
    const number=$('damageNumber');
    number.dataset.target=target;
    number.textContent='−'+damage;
    number.classList.remove('damage-pop');void number.offsetWidth;number.classList.add('damage-pop');
  }
  function finish(b){
    b.hp=0;b.won=true;b.pendingEnemy=false;
    if(!b.rewardClaimed){
      data.game.diamonds+=2;
      b.rewardClaimed=true;
    }
    if(data.game.exploration.boss){
      const stage=Number(data.game.stage);
      if(!data.game.wonStages.includes(stage))data.game.wonStages.push(stage);
      data.game.exploration.arborianDefeated=true;
    }
    save();
    setHeroPose('victory',0);
    setEnemyPose('defeated',0);
    story('Vitória! Ibrahim e seu fiel escudeiro ganharam 2 diamantes.');
    window.forestWorld.resolveBattle(b);
  }
  function applyEnemyImpact(b,combat,damage){
    combat.hp=Math.max(0,combat.hp-damage);
    combat.guard=0;b.guardActive=false;b.pendingEnemy=false;delete b.counterDamage;
    save();
    hitNumber(damage,'hero');
    refresh();
  }
  function setDefense(b,phase){
    if(scene.dataset.goldenDefense&&phase==='impact')scene.dataset.goldenDefense='hit';
    const releasing=scene.dataset.goldenDefense&&phase==='return';
    if(releasing)scene.dataset.goldenDefense='release';
    if(!phase)delete scene.dataset.goldenDefense;
    delete scene.dataset.defenseRecoil;
    if(phase)scene.dataset.defense=phase;
    else delete scene.dataset.defense;
    renderTeamSprites(b);
    if(!phase)return;
    const fx=$('defenseFx').getBoundingClientRect();
    const shield=spritePoint($('heroSprite'),182,153,...guardedShield);
    scene.style.setProperty('--r20-shield-x',shield.x-fx.left+'px');
    scene.style.setProperty('--r20-shield-y',shield.y-fx.top+'px');
    if(releasing)forestMusic.goldenSound('dissipacao');
  }
  function aimOgreClub(){
    const art=$('ogreAttackArt'), hero=$('heroSprite').getBoundingClientRect();
    const arena=$('ogreStrikeFx').getBoundingClientRect();
    const matrix=art.getScreenCTM();
    if(!matrix||!hero.width||!arena.width)return;
    // Left edge of the club head and the struck side of Ibrahim's shield,
    // expressed in their source art coordinates.
    const shoulder={x:151,y:253},club={x:268,y:25};
    const shield=spritePoint($('heroSprite'),182,153,...(scene.dataset.goldenDefense?guardedShield:[120,99]));
    const contact=new DOMPoint(shield.x,shield.y);
    const target=contact.matrixTransform(matrix.inverse());
    const reach=Math.hypot(club.x-shoulder.x,club.y-shoulder.y);
    const dip=Math.max(0,target.y-shoulder.y-168);
    const vertical=target.y-shoulder.y-dip;
    const horizontal=-Math.sqrt(Math.max(0,reach**2-vertical**2));
    const angle=(Math.atan2(vertical,horizontal)-Math.atan2(club.y-shoulder.y,club.x-shoulder.x))*180/Math.PI;
    art.style.setProperty('--ogre-advance',String(target.x-shoulder.x-horizontal));
    art.style.setProperty('--ogre-dip',String(dip));
    art.style.setProperty('--ogre-contact',`${angle>180?angle-360:angle}deg`);
    scene.style.setProperty('--ogre-hit-x',`${100*(contact.x-arena.left)/arena.width}%`);
    scene.style.setProperty('--ogre-hit-y',`${100*(contact.y-arena.top)/arena.height}%`);
  }
  async function ogreTurn(b,combat,damage,guarded,recoverFromHit){
    const reactionReady=await ogreReactionReady;
    const loading=forestMusic.ogreAudioPending();
    if(loading)await loading;
    if(current()!==b||!ready(b))return;
    if(recoverFromHit){
      scene.dataset.ogreStrike='regroup';
      setEnemyPose('idle',0);
      story('O Ogro recupera o equilíbrio.');
      await wait(500);
    }
    scene.dataset.incoming='brace';
    setHeroPose(guarded?'defend':'idle',0);
    await $('heroSprite').decode().catch(()=>{});
    if(current()!==b||!ready(b))return;
    story('O Ogro ergueu sua clava.');
    scene.dataset.ogreStrike='prepare';
    setEnemyPose('attack',0);
    aimOgreClub();
    forestMusic.duck(1.1,.34);
    forestMusic.ogreSound('growl');
    await wait(360);

    scene.dataset.ogreStrike='swing';
    forestMusic.ogreSound('swing');
    await wait(204);
    forestMusic.ogreSound('step');
    await wait(36);

    aimOgreClub();
    scene.dataset.ogreStrike='impact';
    scene.dataset.incoming='impact';
    setHeroPose(guarded?'defend':'hurt',0);
    scene.toggleAttribute('data-ogre-reaction',reactionReady);
    effect.dataset.guard=guarded?'on':'';
    if(guarded){
      setDefense(b,'impact');
      setTimeout(()=>{
        if(current()!==b||scene.dataset.defense!=='impact'||scene.dataset.ogreStrike!=='impact')return;
        scene.dataset.defenseRecoil='';
        renderTeamSprites(b);
      },78);
    }
    applyEnemyImpact(b,combat,damage);
    forestMusic.ogreSound('shield');
    if(guarded)forestMusic.goldenSound('impacto-magico');
    story(guarded?'O escudo bloqueou 60% do golpe. Ibrahim perdeu '+damage+' de vida.':'A clava atingiu Ibrahim. −'+damage+' de vida.');
    await wait(480);

    scene.dataset.ogreStrike='return';
    if(guarded)setDefense(b,'return');
    await wait(520);
    delete scene.dataset.incoming;
    setEnemyPose('idle',0);
    if(guarded)setDefense(b,'');
    if(combat.hp)setHeroPose('idle',0);
    scene.dataset.ogreStrike='settle';
    effect.dataset.guard='';
    if(!combat.hp)window.forestWorld.resolveBattle(b);
  }

  async function enemyTurn(b,recoverFromHit=false){
    const combat=data.game.combat;
    if(b.sleepTurns>0){
      b.sleepTurns--;
      b.guardActive=false;
      b.pendingEnemy=false;
      save();refresh();
      cue('sleep');
      story(b.sleepTurns?'O inimigo dormiu e perdeu a vez.':'O inimigo perdeu a vez e despertou.');
      await wait(710);
      return;
    }
    const boss=data.game.exploration.boss,guarded=!!b.guardActive;
    if(guarded&&scene.dataset.defense!=='hold'){
      await Promise.all([defenseReady,forestMusic.defensePending(),forestMusic.goldenPending()]);
      scene.dataset.goldenDefense='hold';
      setDefense(b,'hold');
    }
    const raw=b.counterDamage??(boss?20+Math.floor(Math.random()*11):10+Math.floor(Math.random()*9));
    b.counterDamage=raw;
    b.pendingEnemy=true;
    save();
    const damage=Math.max(1,Math.round(raw*(guarded?.4:1)));
    if(!boss){await ogreTurn(b,combat,damage,guarded,recoverFromHit);return;}
    scene.dataset.motion='arborian-windup';
    scene.dataset.incoming='brace';
    if(guarded)setHeroPose('defend',0);
    setEnemyPose('attack',0);
    cue('leaves');
    story('Arborian reuniu a energia das raízes.');
    await wait(630);
    scene.dataset.incoming='impact';
    setHeroPose(guarded?'defend':'hurt',830);
    effect.dataset.guard=guarded?'on':'';
    cue('roots');
    if(guarded)setDefense(b,'impact');
    applyEnemyImpact(b,combat,damage);
    if(guarded){forestMusic.defenseStrike();forestMusic.goldenSound('impacto-magico');}
    story(guarded?'O escudo bloqueou 60% do golpe. Ibrahim perdeu '+damage+' de vida.':'Ibrahim perdeu '+damage+' de vida.');
    if(guarded){
      await wait(470);
      setDefense(b,'return');
      await wait(390);
      setDefense(b,'');
    }else await wait(860);
    delete scene.dataset.incoming;
    setEnemyPose('idle',0);
    if(!combat.hp)window.forestWorld.resolveBattle(b);
  }

  async function run(action,fromBag=false){
    const b=current();
    if(busy||!ready(b)||(!modal.hidden&&!fromBag))return;
    busy=true;refresh();
    try{await action(b);}
    finally{
      clearDouble();
      scene.dataset.motion='';
      delete scene.dataset.companionPose;
      delete scene.dataset.normalStrike;
      delete scene.dataset.ogreStrike;
      scene.removeAttribute('data-ogre-reaction');
      delete scene.dataset.incoming;
      delete scene.dataset.defense;
      delete scene.dataset.defenseRecoil;
      delete scene.dataset.goldenPose;
      delete scene.dataset.goldenDefense;
      effect.dataset.cue='';effect.dataset.guard='';
      busy=false;
      refresh();
    }
  }
  function normalAttack(){
    return run(async b=>{
      const loading=forestMusic.lightningPending();
      if(loading)await loading;
      if(current()!==b||!ready(b))return;
      const damage=attackDamage.normal;
      story('Ibrahim prepara o Corte Relâmpago.');
      if(data.game.exploration.boss)setEnemyPose('defend',0);
      scene.dataset.normalStrike='prepare';
      setHeroPose('ready',0);
      forestMusic.duck(2.5);
      sound('lightning');
      await wait(700);
      scene.dataset.normalStrike='swing';
      story('Corte Relâmpago!');
      setHeroPose('attack',0);
      await wait(500);

      scene.dataset.normalStrike='impact';
      setEnemyPose('hurt',0);
      story(gameEnemy()[0]+' recebeu '+damage+' de dano.');
      b.hp=Math.max(0,b.hp-damage);
      b.attacks=(b.attacks||0)+1;
      hitNumber(damage,'enemy');
      refresh();
      await wait(500);
      if(b.hp&&!data.game.exploration.boss)setEnemyPose('idle',0);
      await wait(100);

      scene.dataset.normalStrike='recover';
      setHeroPose('idle',0);
      await wait(700);
      delete scene.dataset.normalStrike;
      if(!b.hp){finish(b);return;}
      b.pendingEnemy=true;
      save();
      await enemyTurn(b,true);
    });
  }
  const doubleArt={hero:[182,153],dog:[185,121]};
  const doubleTip={hero:[134,74],dog:[134,71]};
  const doubleImages=['hero-brace','hero-step','hero-cut','hero-follow','hero-recover',
    'dog-coil','dog-prime','dog-spring','dog-strike','dog-land','dog-return','dog-step'].map(pose=>{
    const image=new Image();
    image.src='assets/double-r19/'+pose+'.webp';
    return image;
  });
  const doubleReady=Promise.allSettled(doubleImages.map(image=>image.decode()));

  function spritePoint(image,width,height,x,y){
    const box=image.getBoundingClientRect();
    const scale=Math.min(box.width/width,box.height/height);
    return {x:box.left+(box.width-width*scale)/2+x*scale,y:box.bottom-(height-y)*scale};
  }
  async function doubleTargets(){
    const art=new Image();
    art.src=enemyArt(gameEnemy(),'hurt');
    const enemy=$('enemySprite');
    try{
      await art.decode();
      const {naturalWidth:w,naturalHeight:h}=art;
      const canvas=document.createElement('canvas');
      canvas.width=w;canvas.height=h;
      const ctx=canvas.getContext('2d');
      ctx.drawImage(art,0,0);
      const alpha=ctx.getImageData(0,0,w,h).data;
      // Chest and lower flank. Advance inward past narrow protrusions such as a club or a branch.
      return [.57,.73].map(fraction=>{
        const y=Math.round(h*fraction),segment=Math.max(3,Math.round(w*.07));
        for(let x=Math.round(w*.08);x<w-segment;x++){
          let covered=0;
          for(let k=0;k<segment;k++)if(alpha[(y*w+x+k)*4+3]>170)covered++;
          if(covered>=segment*.92)return spritePoint(enemy,w,h,x+segment*.12,y);
        }
        return spritePoint(enemy,w,h,w*.34,y);
      });
    }catch{
      const box=enemy.getBoundingClientRect();
      return [.57,.73].map(y=>({x:box.left+box.width*.34,y:box.top+box.height*y}));
    }
  }
  function aimDouble(targets){
    const style=scene.style,fx=$('doubleAttackFx').getBoundingClientRect();
    const [sword,paws]=['hero','dog'].map((key,index)=>{
      const point=spritePoint($(key==='hero'?'heroSprite':'companionSprite'),...doubleArt[key],...doubleTip[key]);
      const target=targets[index],move=key==='hero'?'blade':'paws';
      style.setProperty('--'+move+'-x',target.x-point.x+'px');
      style.setProperty('--'+move+'-y',target.y-point.y+'px');
      return point;
    });
    style.setProperty('--blade-start-x',sword.x-fx.left+'px');
    style.setProperty('--blade-start-y',sword.y-fx.top+'px');
    style.setProperty('--lead-x',sword.x-fx.left-23+'px');
    style.setProperty('--lead-y',sword.y-fx.top+13+'px');
    const dog=$('gameCompanion').getBoundingClientRect();
    style.setProperty('--dog-energy-y',paws.y-dog.top+'px');
  }
  function doubleFrame(b,phase,hero,dog){
    if(phase)scene.dataset.double=phase;
    scene.dataset.doubleHero=hero;
    scene.dataset.doubleDog=dog;
    renderTeamSprites(b);
  }
  function doubleImpact(b,phase,hero,dog,target,damage){
    const fx=$('doubleAttackFx').getBoundingClientRect();
    scene.style.setProperty('--double-hit-x',target.x-fx.left+'px');
    scene.style.setProperty('--double-hit-y',target.y-fx.top+'px');
    doubleFrame(b,phase,hero,dog);
    setEnemyPose('hurt',0);
    b.hp=Math.max(0,b.hp-damage);
    hitNumber(damage,'enemy');
    refresh();
  }
  function clearDouble(){
    delete scene.dataset.double;
    delete scene.dataset.doubleHero;
    delete scene.dataset.doubleDog;
    delete scene.dataset.doubleCharge;
  }
  function doubleAttack(){
    return run(async b=>{
      if(b.doubleUsed)return;
      await Promise.all([doubleReady,forestMusic.doublePending()]);
      if(current()!==b||!ready(b))return;
      const total=attackDamage.double;
      const first=Math.max(1,Math.round(total*.43));
      story('Ibrahim e seu fiel escudeiro preparam um golpe combinado.');
      if(data.game.exploration.boss)setEnemyPose('defend',0);
      doubleFrame(b,'staging','brace','coil');
      const targets=await doubleTargets();
      if(current()!==b||!ready(b))return;
      aimDouble(targets);
      scene.dataset.double='charge';
      scene.dataset.doubleCharge='dog';
      forestMusic.duck(2.25,.76);
      forestMusic.doubleStrike();
      const started=performance.now();
      const at=ms=>wait(Math.max(0,started+ms-performance.now()));

      await at(580);
      doubleFrame(b,'approach','step','coil');
      await at(780);
      doubleFrame(b,null,'cut','coil');
      await at(940);
      doubleImpact(b,'blade','cut','coil',targets[0],first);
      await at(1040);
      doubleFrame(b,null,'follow','prime');
      await at(1190);
      doubleFrame(b,null,'recover','prime');
      await at(1480);
      delete scene.dataset.doubleCharge;
      doubleFrame(b,'leap','recover','spring');
      setEnemyPose('idle',0);
      await at(1600);
      doubleFrame(b,null,'recover','strike');
      await at(1740);
      doubleImpact(b,'paws','recover','strike',targets[1],total-first);
      await at(1850);
      doubleFrame(b,null,'recover','land');
      await at(2180);
      doubleFrame(b,'finish','','return');
      await at(2330);
      doubleFrame(b,null,'','step');
      await at(2480);
      doubleFrame(b,null,'','return');
      await at(2620);
      doubleFrame(b,null,'','step');
      await at(2780);
      doubleFrame(b,null,'','');
      await at(3100);
      clearDouble();
      b.doubleUsed=true;
      b.attacks=(b.attacks||0)+1;
      setHeroPose('idle',0);
      if(!b.hp){finish(b);return;}
      b.pendingEnemy=true;
      save();
      await enemyTurn(b,true);
    });
  }
  function positionGoldenBlade(progress){
    const arc=$('goldBarrierArc');
    const tip=arc.getPointAtLength(progress*arc.getTotalLength());
    const angle=Math.atan2(tip.y-92,tip.x-65);
    const grip={x:tip.x-40*Math.cos(angle),y:tip.y-40*Math.sin(angle)};
    const elbow={x:75+(grip.x-75)*.56,y:96+(grip.y-96)*.58+6};
    $('goldSleeve').setAttribute('d',`M 76 98 L ${elbow.x} ${elbow.y}`);
    $('goldForearm').setAttribute('d',`M ${elbow.x} ${elbow.y} L ${grip.x} ${grip.y}`);
    $('goldBlade').setAttribute('transform',`translate(${tip.x} ${tip.y}) rotate(${angle*180/Math.PI})`);
    arc.style.setProperty('--gold-draw',String(1-progress));
  }
  function drawGoldenArc(){
    const start=performance.now();
    return new Promise(resolve=>{
      function frame(now){
        const time=Math.max(0,Math.min(1,(now-start)/500));
        positionGoldenBlade(time*time*(3-2*time));
        if(time<1)requestAnimationFrame(frame);
        else resolve();
      }
      requestAnimationFrame(frame);
    });
  }
  function defend(){
    return run(async b=>{
      await Promise.all([defenseReady,goldenReady,forestMusic.defensePending(),forestMusic.goldenPending()]);
      if(current()!==b||!ready(b))return;
      b.guardActive=true;b.pendingEnemy=true;save();
      const pose=name=>{scene.dataset.goldenPose=name;renderTeamSprites(b);};
      scene.dataset.goldenDefense='prepare';
      pose('refinamento-04/corte');
      positionGoldenBlade(0);
      forestMusic.goldenSound('preparacao-corte-barreira');
      story('Ibrahim prepara a Barreira Dourada.');
      const start=performance.now();
      const until=ms=>wait(Math.max(0,start+ms-performance.now()));
      await until(400);
      scene.dataset.goldenDefense='sweep';
      await drawGoldenArc();
      delete scene.dataset.goldenPose;
      scene.dataset.goldenDefense='form';
      setDefense(b,'lower');
      setHeroPose('defend',0);
      story('Ibrahim ergueu o escudo atrás da Barreira Dourada.');
      const pulses=$('goldBarrierArc').getAnimations().map(animation=>animation.finished);
      await wait(220);
      setDefense(b,'hold');
      await Promise.allSettled(pulses);
      // Render the settled contour on its own frame before the opponent begins.
      await new Promise(resolve=>requestAnimationFrame(resolve));
      scene.dataset.goldenDefense='hold';
      await enemyTurn(b);
      if(scene.dataset.defense){
        setDefense(b,'return');
        await wait(300);
        setDefense(b,'');
      }
      setHeroPose('idle',0);
    });
  }

  const isHeal=id=>id==='medicine'||id==='injection';
  function heal(id){
    const combat=data.game.combat;
    combat.hp=id==='medicine'?Math.min(combat.hp+35,combat.maxHp):combat.maxHp;
  }
  const bagCategories=[
    ['mapas','Mapas','Nenhum mapa disponível.'],
    ['objetivo','Objetivo','Nenhum objetivo registrado nesta categoria.'],
    ['bestiario','Bestiário','Nenhuma entrada registrada.'],
    ['pedras','Pedras','Nenhuma pedra disponível.'],
    ['espolios','Espólios','Nenhum espólio disponível.'],
    ['pocoes','Poções','']
  ];
  function showBagCategory(category){
    const menu=$('bagCategories'),panel=$('bagCategory'),potions=$('bagPotionPanel');
    const previous=modal.dataset.category;
    modal.dataset.category=category?.[0]||'';
    menu.hidden=!!category;
    panel.hidden=!category;
    potions.hidden=category?.[0]!=='pocoes';
    $('bagCategoryTitle').textContent=category?.[1]||'';
    $('bagCategoryEmpty').textContent=category?.[2]||'';
    $('bagCategoryEmpty').hidden=!category?.[2];
    if(category)$('bagCategoryBack').focus({preventScroll:true});
    else if(previous)menu.querySelector(`[data-category="${previous}"]`)?.focus({preventScroll:true});
  }
  function navigateBagCategory(category){
    if(modal.dataset.category===(category?.[0]||''))return;
    showBagCategory(category);
    sound(category?'bag-open':'bag-close');
  }
  for(const category of bagCategories){
    const [id,label]=category,button=document.createElement('button');
    button.type='button';
    button.dataset.category=id;
    const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
    icon.setAttribute('viewBox','0 0 96 90');
    icon.setAttribute('aria-hidden','true');
    if(id==='bestiario'){
      const art=document.createElementNS(icon.namespaceURI,'image');
      art.setAttribute('width','96');
      art.setAttribute('height','90');
      art.setAttribute('href','assets/mochila-r20/bestiario-a.png');
      icon.append(art);
    } else {
      const use=document.createElementNS(icon.namespaceURI,'use');
      use.setAttribute('href','assets/mochila-categorias.svg#'+id);
      icon.append(use);
    }
    button.append(icon,label);
    button.addEventListener('click',()=>navigateBagCategory(category));
    $('bagCategories').append(button);
  }
  $('bagCategoryBack').addEventListener('click',()=>navigateBagCategory(null));
  function bag(mode,message=''){
    if(mode==='battle'&&(busy||!ready(current())))return;
    const map=mode==='map',inventory=data.game.inventory;
    const opening=modal.hidden;
    const combat=data.game.combat,b=current();
    modal.dataset.mode=mode;
    $('bagMessage').textContent=message;
    const meter=$('bagHealth');
    meter.setAttribute('aria-valuemax',combat.maxHp);
    meter.setAttribute('aria-valuenow',combat.hp);
    meter.querySelector('i').style.width=(combat.hp/combat.maxHp*100)+'%';
    meter.querySelector('.bag-health-track span').textContent=combat.hp+' / '+combat.maxHp;
    const items=$('battleBagItems');
    items.replaceChildren();
    for(const item of gameStore){
      const quantity=inventory[item.id]||0;
      const row=document.createElement('article');row.className='bag-item';
      const art=document.createElement('img');
      art.src=item.art;
      art.alt='';
      const copy=document.createElement('div');
      const name=document.createElement('strong');name.textContent=item.name;
      const count=document.createElement('span');
      count.className='bag-quantity';
      count.textContent='×'+quantity;
      name.append(count);
      const desc=document.createElement('small');desc.textContent=item.desc;
      copy.append(name,desc);
      const use=document.createElement('button');
      use.type='button';use.textContent='Usar';use.setAttribute('aria-label','Usar '+item.name);
      const unavailable=map&&!isHeal(item.id)
        ||item.id===sleepId&&b?.sleepTurns>0||isHeal(item.id)&&combat.hp>=combat.maxHp;
      use.disabled=!quantity||unavailable;
      use.addEventListener('click',()=>useItem(item,mode));
      row.append(art,copy,use);items.append(row);
    }
    modal.hidden=false;
    if(opening){
      showBagCategory(null);
      if(!map)refresh();
      modal.querySelector('.bag-close').focus();
      sound('bag-open');
    }
  }
  function useItem(item,mode){
    if(modal.hidden||modal.classList.contains('is-closing')||modal.dataset.mode!==mode)return;
    const id=item.id,inventory=data.game.inventory,combat=data.game.combat;
    if(!inventory[id]||isHeal(id)&&combat.hp>=combat.maxHp)return;
    if(mode==='map'){
      if(!window.forestWorld.walking||!isHeal(id))return;
      inventory[id]--;heal(id);save();renderShop();sound(id);
      bag('map',item.name+' usado.');
      modal.querySelector('.bag-close').focus();
      return;
    }
    return run(async b=>{
      if(id===sleepId&&b.sleepTurns>0)return;
      closeBattleBag();
      story('Ibrahim usou '+item.name+'.');
      cue(id);
      await wait(850);
      inventory[id]--;
      if(id===sleepId){
        b.sleepTurns=2;
        save();refresh();
        story('O inimigo adormeceu por duas rodadas.');
        return;
      }
      if(id==='smoke'){
        b.escaped=true;
        save();
        window.returnFromIbrahimEncounter();
        return;
      }
      heal(id);b.pendingEnemy=true;save();refresh();
      await enemyTurn(b);
    },true);
  }

  window.attackGuardian=normalAttack;
  window.doubleStrike=doubleAttack;
  window.defendGuardian=defend;
  window.openBattleBag=()=>bag('battle');
  window.openMapBag=()=>bag('map');
  window.closeBattleBag=()=>{
    if(modal.hidden||modal.classList.contains('is-closing'))return;
    const map=modal.dataset.mode==='map';
    const finish=()=>{
      modal.hidden=true;
      modal.classList.remove('is-closing');
      if(!map)refresh();
      $(map?'mapBagBtn':'bagBtn').focus({preventScroll:true});
    };
    modal.classList.add('is-closing');
    sound('bag-close');
    setTimeout(finish,170);
  };
  window.refreshForestBattle=refresh;
  window.resumeForestTurn=()=>{if(current()?.pendingEnemy)run(enemyTurn);};
  $('mapBagBtn').addEventListener('click',()=>window.forestWorld.openBag());
  modal.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.stopPropagation();if(modal.dataset.category)navigateBagCategory(null);else closeBattleBag();}
    if(e.key!=='Tab')return;
    const buttons=[...modal.querySelectorAll('button:not(:disabled)')].filter(button=>!button.closest('[hidden]'));
    const end=e.shiftKey?buttons[0]:buttons.at(-1);
    if(document.activeElement!==end)return;
    e.preventDefault();
    (e.shiftKey?buttons.at(-1):buttons[0]).focus();
  });
})();
