from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
A=['S.#..','..#.#','#...#','#.#.G']
write_unit('L2-play-u02','playground',('Hide and Seek','Trốn tìm'),
 ['Where are you?','I am {behind / next to / in front of} the tree.','One, two, three ... ten! Ready or not, here I come!'],
 ['hide','seek','find','behind','next to','in front of','tree','ready','here I come','count'],'hide-seek',
 ('Hide and seek is so much fun. Let us play again tomorrow! Bye-bye!','Trốn tìm vui quá. Mai mình lại chơi nhé! Tạm biệt!'),
 [story([('wave',"Hi! I am Momo. Let's play hide and seek with Pip!",'Chào bạn! Tớ là Momo. Mình chơi trốn tìm với Pip nào!'),
   ('count-ten',[('pip','One, two, three, four, five, six, seven, eight, nine, ten! Ready or not, here I come!','Một, hai, ba, bốn, năm, sáu, bảy, tám, chín, mười! Tớ đi tìm đây!'),('momo','Shh! I am hiding.','Suỵt! Tớ đang trốn.')]),
   ('behind-tree',[('pip','Where are you, Momo?','Momo ở đâu rồi?'),('momo','I am behind the tree. Can you see my tail?','Tớ ở sau cái cây. Cậu có thấy đuôi tớ không?')]),
   ('next-to-tree',[('pip','Now where are you?','Giờ Momo ở đâu?'),('momo','I am next to the tree.','Tớ ở cạnh cái cây.')]),
   ('in-front-tree',[('pip','And where are you now?','Còn bây giờ Momo ở đâu?'),('momo','I am in front of the tree. You can see me!','Tớ ở trước cái cây. Cậu thấy tớ rồi!')]),
   ('found-you',[('pip','I found you, Momo!','Tớ tìm thấy Momo rồi!'),('momo','Yay! Hide and seek is so much fun!','Yeah! Trốn tìm vui quá!')])]),
  pick('pick','listening:position',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('Where are you, Momo?','I am behind the tree.'),['next-to-tree','behind-tree','in-front-tree'],'behind-tree'),
   (P('Where are you, Momo?','I am in front of the tree.'),['in-front-tree','next-to-tree','behind-tree'],'in-front-tree'),
   (P('Where are you, Momo?','I am next to the tree.'),['behind-tree','in-front-tree','next-to-tree'],'next-to-tree'),
   (P('What is Pip doing?','Pip is counting to ten.'),['found-you','count-ten'],'count-ten')]),
  order('logic:hide-order',('What happens first? Tap the pictures in order.','Chuyện gì xảy ra trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('count-ten','count'),('behind-tree','hide'),('found-you','find')],('Pip counts to ten. Momo hides. Then Pip finds Momo!','Pip đếm đến mười. Momo trốn. Rồi Pip tìm thấy Momo!')),
   ([('count-ten','count'),('found-you','find')],('First Pip counts, and then Pip finds Momo.','Pip đếm trước, rồi Pip tìm thấy Momo.'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('I am',),('behind',),('the tree.',)],('I am behind the tree.','Tớ ở sau cái cây.')),
   ([('I am',),('in front of',),('the tree.',)],('I am in front of the tree.','Tớ ở trước cái cây.'))]),
  say([('I am behind the tree.','Tớ ở sau cái cây.'),('I am next to the tree.','Tớ ở cạnh cái cây.'),
   ('Ready or not, here I come!','Tớ đi tìm đây!')]),
  maze('maze','math:maze',('Help Momo find a place to hide. Move Momo along the path.','Bé giúp Momo tìm chỗ trốn nhé. Bé di Momo theo con đường!'),[
   (A,'behind-tree',('I am behind the tree. Shh! Pip cannot see me.','Tớ ở sau cái cây. Suỵt! Pip không thấy tớ đâu.'))]),
  count('math:count-10',[
   (('Count with Pip! How many birds? Tap and count.','Bé đếm cùng Pip nhé! Có mấy chú chim nào?'),'bird',10,[10,9,8],('One, two, three, four, five, six, seven, eight, nine, ten! Ready or not, here I come!','Một, hai, ba, bốn, năm, sáu, bảy, tám, chín, mười! Tớ đi tìm đây!')),
   (('How many butterflies are hiding? Tap and count.','Có mấy con bướm đang trốn? Bé chạm và đếm nhé!'),'butterfly',7,[6,7,8],('Seven butterflies! I found them all.','Bảy con bướm! Tớ tìm thấy hết rồi.'))]),
 ],[],'2026.12.31-16',level=2,unit='u02')
