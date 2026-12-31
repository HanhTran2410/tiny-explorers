from lib import *
write_unit('L2-animals-u02','animals',('Where Do Animals Live?','Con vật sống ở đâu?'),
 ['Where does the {animal} live?','The {animal} lives in the {place}.','The {animal} lives on a {place}.'],
 ['live','lives','water','farm','nest','tree','doghouse','land','sky','crab','swim','fly'],'animal-homes',
 ('Every animal has a home. Bye-bye!','Con vật nào cũng có một ngôi nhà. Tạm biệt!'),
 [story([('wave','Hi! I am Momo. Let us find where the animals live!','Chào bạn! Tớ là Momo. Cùng tìm xem các con vật sống ở đâu nhé!'),
   ('live-sea',[('pip','Where does the fish live?','Cá sống ở đâu nhỉ?'),('momo','The fish lives in the water. It can swim.','Cá sống dưới nước. Cá biết bơi.')]),
   ('live-farm',[('pip','Where does the cow live?','Bò sống ở đâu nhỉ?'),('momo','The cow lives on a farm. It eats green grass.','Bò sống ở trang trại. Bò ăn cỏ xanh.')]),
   ('live-nest',[('pip','Where does the bird live?','Chim sống ở đâu nhỉ?'),('momo','The bird lives in a nest in the tree.','Chim sống trong tổ trên cây.')]),
   ('live-doghouse',[('pip','Where does the dog live?','Chó sống ở đâu nhỉ?'),('momo','The dog lives in a doghouse. Woof, woof!','Chó sống trong chuồng chó. Gâu gâu!')]),
   ('happy','Every animal has a home, and I have a home too!','Con vật nào cũng có nhà, và tớ cũng có nhà nữa!')]),
  pick('pick','listening:live',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ([('pip','Where does the fish live?'),('momo','The fish lives in the water.')],['live-farm','live-sea'],'live-sea'),
   ([('pip','Where does the bird live?'),('momo','The bird lives in a nest in the tree.')],['live-nest','live-doghouse'],'live-nest'),
   ([('pip','Where does the cow live?'),('momo','The cow lives on a farm.')],['live-farm','live-nest'],'live-farm'),
   ([('pip','Where does the dog live?'),('momo','The dog lives in a doghouse.')],['live-sea','live-doghouse'],'live-doghouse')]),
  sort_act('math:sort',('Where do they live? Put each animal in the right place.','Con vật sống ở đâu? Bé đặt mỗi con vào đúng chỗ nhé!'),
   [('land','land',('on the land','trên mặt đất')),('water','water',('in the water','dưới nước')),('sky','sky',('in the sky','trên trời'))],
   [('l1','cow','land',None),('l2','dog','land',None),('w1','fish','water',None),('w2','crab','water',None),('s1','bird','sky',None),('s2','butterfly','sky',None)],
   ('The cow and the dog walk on the land. The fish and the crab swim in the water. The bird and the butterfly fly in the sky.',
    'Bò và chó đi trên mặt đất. Cá và cua bơi dưới nước. Chim và bướm bay trên trời.')),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('The fish','fish'),('lives',),('in the water.','water')],('The fish lives in the water.','Cá sống dưới nước.')),
   ([('The cow','cow'),('lives',),('on a farm.','land')],('The cow lives on a farm.','Bò sống ở trang trại.'))]),
  say([('The fish lives in the water.','Cá sống dưới nước.'),('The bird lives in a nest in the tree.','Chim sống trong tổ trên cây.'),
   ('The cow lives on a farm.','Bò sống ở trang trại.')]),
  puzzle('puzzle','math:puzzle',('Put the picture back together.','Bé ghép lại bức tranh nhé!'),[
   ('live-doghouse',3,('The dog lives in a doghouse.','Chó sống trong chuồng chó.')),
   ('live-sea',4,('The fish and the crab live in the water.','Cá và cua sống dưới nước.'))]),
  count('math:count-10',[
   (('How many crabs? Tap and count.','Bé chạm và đếm xem có mấy con cua nào?'),'crab',6,[6,5,7],('Six crabs live in the sea!','Sáu con cua sống ở biển!')),
   (('How many fish? Tap and count.','Bé chạm và đếm xem có mấy con cá nào?'),'fish',9,[9,8,10],('Nine fish! One, two, three, four, five, six, seven, eight, nine.','Chín con cá! Một, hai, ba, bốn, năm, sáu, bảy, tám, chín.'))]),
 ],[],'2026.12.31-1',level=2,unit='u02')
