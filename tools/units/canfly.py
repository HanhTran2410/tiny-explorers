from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-animals-u03','animals',("A Fish Can Swim, but It Can't Fly",'Cá bơi được, nhưng không bay được'),
 ['A {animal} can {verb}.',"A {animal} can {verb}, but it can't {verb}."],
 ['can',"can't",'but','fly','swim','run','walk','climb','bird','fish','dog','duck'],'can-fly',
 ("I can't fly, but I can climb trees! Bye-bye!",'Tớ không bay được, nhưng tớ trèo cây giỏi lắm! Tạm biệt!'),
 [story([('wave','Hi! I am Momo. Animals can do many things. What can they do?','Chào bạn! Tớ là Momo. Con vật làm được nhiều thứ lắm. Chúng làm được gì nhỉ?'),
   ('bird',[('pip','I am a bird. What can I do?','Tớ là chim. Tớ làm được gì nào?'),('momo','A bird can fly. You can fly high in the sky!','Chim bay được. Cậu bay cao trên trời!')]),
   ('fish',[('pip','Can a fish fly?','Cá có bay được không?'),('momo',"No! A fish can swim, but it can't fly.",'Không! Cá bơi được, nhưng không bay được.')]),
   ('dog',[('pip','What can a dog do?','Chó làm được gì?'),('momo',"A dog can run and jump, but it can't fly.",'Chó chạy và nhảy được, nhưng không bay được.')]),
   ('duck',[('pip','What can a duck do?','Vịt làm được gì?'),('momo','A duck can swim, and it can fly, too!','Vịt bơi được, mà còn bay được nữa!')]),
   ('happy',"I can't fly, but I can climb trees!",'Tớ không bay được, nhưng tớ trèo cây giỏi lắm!')]),
  pick('pick','listening:can-cant',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('Which one can fly?','A bird can fly.'),['fish','bird','cow'],'bird'),
   (P("Which one can't fly?","A fish can't fly. It can swim."),['bird','duck','fish'],'fish'),
   (P('Which one can swim and fly?','A duck can swim and fly.'),['duck','dog'],'duck'),
   (P('Which one can run and jump?','A dog can run and jump.'),['fish','dog'],'dog')]),
  sort_act('logic:can-fly',("Can it fly? Put each animal in the right place.",'Con này có bay được không? Bé đặt mỗi con vào đúng chỗ nhé!'),
   [('fly','sky',('can fly','bay được')),('nofly','land',("can't fly",'không bay được'))],
   [('a1','bird','fly',None),('a2','butterfly','fly',None),('a3','bee','fly',None),('b1','cow','nofly',None),('b2','dog','nofly',None),('b3','crab','nofly',None)],
   ("A bird, a butterfly and a bee can fly. A cow, a dog and a crab can't fly.",'Chim, bướm và ong bay được. Bò, chó và cua không bay được.')),
  missing('math:pattern-missing',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['fish','bird','fish','bird',None,'bird'],['bird','fish','cow'],'fish',('Fish, bird, fish, bird! Swim, fly, swim, fly!','Cá, chim, cá, chim! Bơi, bay, bơi, bay!')),
   (['cow','cow','bee','cow','cow',None],['cow','dog','bee'],'bee',('Cow, cow, bee! Cow, cow, bee!','Bò, bò, ong! Bò, bò, ong!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('A fish',),('can swim,',),("but it can't walk.",)],("A fish can swim, but it can't walk.",'Cá bơi được, nhưng không đi được.')),
   ([('A bird',),('can fly',),('in the sky.',)],('A bird can fly in the sky.','Chim bay được trên trời.'))]),
  say([('A bird can fly.','Chim bay được.'),("A fish can swim, but it can't fly.",'Cá bơi được, nhưng không bay được.'),
   ('A duck can swim, and it can fly, too!','Vịt bơi được, mà còn bay được nữa!')]),
  count('math:count-10',[
   (('How many fish can swim? Tap and count.','Có mấy con cá đang bơi? Bé chạm và đếm nhé!'),'fish',10,[10,9,8],('Ten fish! Swim, swim, swim!','Mười con cá! Bơi, bơi, bơi!')),
   (('How many birds can fly? Tap and count.','Có mấy con chim đang bay? Bé chạm và đếm nhé!'),'bird',8,[7,8,9],('Eight birds! Fly, fly, fly!','Tám con chim! Bay, bay, bay!'))]),
 ],[],'2026.12.31-21',level=2,unit='u03')
