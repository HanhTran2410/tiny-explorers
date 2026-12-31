from lib import *
write_unit('L2-home-u01','my-home',('Rooms in My House','Các phòng trong nhà'),
 ['Where do you {verb}?','I {verb} in the {room}.'],
 ['bedroom','kitchen','bathroom','living room','sleep','cook','take a bath','watch TV','room'],'my-rooms',
 ('My house has many rooms. I love my home! Bye-bye!','Nhà tớ có nhiều phòng. Tớ yêu nhà tớ! Tạm biệt!'),
 [story([('wave','Hi! I am Momo. Come and see my house!','Chào bạn! Tớ là Momo. Vào xem nhà tớ nhé!'),
   ('in-living',[('pip','What room is this?','Đây là phòng gì thế?'),('momo','It is the living room. I watch TV in the living room.','Đây là phòng khách. Tớ xem ti vi ở phòng khách.')]),
   ('in-kitchen',[('pip','Where do you cook?','Momo nấu ăn ở đâu?'),('momo','I cook with Mom in the kitchen.','Tớ nấu ăn cùng mẹ trong bếp.')]),
   ('take-bath',[('pip','Where do you take a bath?','Momo tắm ở đâu?'),('momo','I take a bath in the bathroom.','Tớ tắm trong phòng tắm.')]),
   ('in-bedroom',[('pip','Where do you sleep?','Momo ngủ ở đâu?'),('momo','I sleep in my bed in the bedroom.','Tớ ngủ trên giường trong phòng ngủ.')]),
   ('happy','My house has many rooms!','Nhà tớ có nhiều phòng lắm!')]),
  pick('pick','listening:rooms',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ([('pip','Where do you sleep?'),('momo','I sleep in the bedroom.')],['in-kitchen','in-bedroom'],'in-bedroom'),
   ([('pip','Where do you cook?'),('momo','I cook in the kitchen.')],['in-kitchen','in-living'],'in-kitchen'),
   ([('pip','Where do you watch TV?'),('momo','I watch TV in the living room.')],['take-bath','in-living'],'in-living'),
   ([('pip','Where do you take a bath?'),('momo','I take a bath in the bathroom.')],['take-bath','in-bedroom'],'take-bath')]),
  sort_act('math:sort',('Which room does it go in? Put each thing in the right room.','Đồ này để ở phòng nào? Bé đặt mỗi thứ vào đúng phòng nhé!'),
   [('bed','bed-icon',('bedroom','phòng ngủ')),('kitchen','pot',('kitchen','nhà bếp')),('bath','tub',('bathroom','phòng tắm'))],
   [('b1','teddy','bed',None),('b2','blanket','bed',None),('k1','plate','kitchen',None),('k2','cup','kitchen',None),('t1','toothbrush','bath',None),('t2','rubber-duck','bath',None)],
   ('The teddy and the blanket go in the bedroom. The plate and the cup go in the kitchen. The toothbrush and the duck go in the bathroom.',
    'Gấu bông và chăn ở phòng ngủ. Đĩa và cốc ở nhà bếp. Bàn chải và vịt ở phòng tắm.')),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('I sleep',),('in the',),('bedroom.','bed-icon')],('I sleep in the bedroom.','Tớ ngủ trong phòng ngủ.')),
   ([('I cook',),('in the',),('kitchen.','pot')],('I cook in the kitchen.','Tớ nấu ăn trong bếp.'))]),
  say([('I sleep in the bedroom.','Tớ ngủ trong phòng ngủ.'),('I cook in the kitchen.','Tớ nấu ăn trong bếp.'),('I watch TV in the living room.','Tớ xem ti vi ở phòng khách.')]),
  puzzle('puzzle','math:puzzle',('Put the picture back together.','Bé ghép lại bức tranh nhé!'),[
   ('in-bedroom',3,('I sleep in the bedroom.','Tớ ngủ trong phòng ngủ.')),
   ('in-living',4,('I watch TV in the living room.','Tớ xem ti vi ở phòng khách.'))]),
  count('math:count-10',[
   (('How many teddies? Tap and count.','Bé chạm và đếm xem có mấy con gấu bông nào?'),'teddy',7,[7,6,8],('Seven teddies in my bedroom!','Bảy con gấu bông trong phòng ngủ của tớ!')),
   (('How many rubber ducks? Tap and count.','Bé chạm và đếm xem có mấy con vịt cao su nào?'),'rubber-duck',9,[9,10,8],('Nine rubber ducks in the bathroom!','Chín con vịt cao su trong phòng tắm!'))]),
 ],[],'2026.12.31-13',level=2,unit='u01')
