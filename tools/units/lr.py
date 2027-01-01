from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
A=['S..#....',
   '#.##.##.',
   '.....#G.']
B=['S.#....G',
   '#...#.#.',
   '..#...#.',
   '#...#...']
write_unit('L3-home-u01','my-home',('Left and Right','Bên trái và bên phải'),
 ['Where is your teddy bear?','My teddy bear is on the left, and my ball is on the right.','My teddy bear is under the blanket.'],
 ['left','right','on the left','on the right','shelf','teddy bear','ball','book','car','blanket','tidy'],'left-right',
 ('My room is tidy. Everything is in the right place. Bye-bye!','Phòng tớ gọn gàng rồi. Mọi thứ đều đúng chỗ. Tạm biệt nhé!'),
 [story([('wave','Let\'s tidy my room! I put my toys on the shelf.','Mình cùng dọn phòng nhé! Tớ xếp đồ chơi lên kệ.'),
   ('lr-teddy-ball',[('pip','Where is your teddy bear, Momo?','Gấu bông của Momo đâu?'),('momo','My teddy bear is on the left, and my ball is on the right.','Gấu bông ở bên trái, còn quả bóng ở bên phải.')]),
   ('lr-car-book',[('pip','Where is your green car?','Ô tô xanh của Momo đâu?'),('momo','My green car is on the left, and my book is on the right.','Ô tô xanh ở bên trái, còn quyển sách ở bên phải.')]),
   ('teddy-under-blanket',[('pip','Oh no! Where is your teddy bear now?','Ôi! Giờ gấu bông của Momo đâu rồi?'),('momo','Look! My teddy bear is under the blanket.','Nhìn kìa! Gấu bông nằm dưới chăn.')]),
   ('lr-ball-teddy',[('pip','What is on the left now?','Giờ bên trái là gì?'),('momo','Now my ball is on the left, and my teddy is on the right.','Giờ quả bóng ở bên trái, còn gấu bông ở bên phải.')]),
   ('lr-tidy','My room is clean and tidy. Hooray!','Phòng tớ sạch sẽ gọn gàng rồi. Hoan hô!')]),
  pick('pick','listening:left-right',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('Where is your teddy bear?','My teddy bear is on the left, and my ball is on the right.'),['lr-ball-teddy','lr-teddy-ball'],'lr-teddy-ball'),
   (P('Where is your book?','My book is on the left, and my car is on the right.'),['lr-car-book','lr-book-car'],'lr-book-car'),
   (P('Where is your ball?','My ball is on the left, and my teddy is on the right.'),['lr-teddy-ball','lr-ball-teddy','lr-car-book'],'lr-ball-teddy'),
   (P('Where is your car?','My car is on the left, and my book is on the right.'),['lr-book-car','lr-teddy-ball','lr-car-book'],'lr-car-book')]),
  build('grammar:left-right',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('My teddy bear',),('is on',),('the left.',)],('My teddy bear is on the left.','Gấu bông ở bên trái.')),
   ([('My ball',),('is on',),('the right.',)],('My ball is on the right.','Quả bóng ở bên phải.')),
   ([('My teddy bear',),('is under',),('the blanket.',)],('My teddy bear is under the blanket.','Gấu bông nằm dưới chăn.'))]),
  say([('Where is your teddy bear?','Gấu bông của bạn đâu?'),('My teddy bear is on the left.','Gấu bông ở bên trái.'),('My ball is on the right.','Quả bóng ở bên phải.')]),
  maze('maze','math:left-right',('Help Momo find the teddy bear. Go left or right?','Bé giúp Momo tìm gấu bông nhé. Đi sang trái hay sang phải?'),[
   (A,'teddy-under-blanket',('I found my teddy bear under the blanket!','Tớ tìm thấy gấu bông dưới chăn rồi!')),
   (B,'lr-tidy',('We are here! Now my toys are on the shelf.','Đến nơi rồi! Giờ đồ chơi đã lên kệ.'))]),
  count('math:take-10',[
   (('There are nine toys on the floor. Momo puts four in the box. Tap them, then count what is left.','Có chín đồ chơi trên sàn. Momo cất bốn cái vào hộp. Bé chạm vào chúng, rồi đếm xem còn mấy cái nào.'),'toy',5,[4,5,6],('Nine take away four is five.','Chín bớt bốn còn năm.'),{'minus':4}),
   (('There are seven balls. Three roll away! Tap them, then count what is left.','Có bảy quả bóng. Ba quả lăn mất! Bé chạm vào chúng, rồi đếm xem còn mấy quả nào.'),'ball',4,[3,4,5],('Seven take away three is four.','Bảy bớt ba còn bốn.'),{'minus':3})],id='take'),
  count('math:count-20',[
   (('So many books on the shelf! Tap and count.','Thật nhiều sách trên kệ! Bé chạm và đếm nhé.'),'book',13,[12,13,14],('Thirteen books!','Mười ba quyển sách!')),
   (('How many teddy bears? Tap and count.','Bé chạm và đếm xem có mấy chú gấu bông nào?'),'teddy',11,[10,11,12],('Eleven teddy bears!','Mười một chú gấu bông!'))]),
 ],[],'2027.01.01-13',level=3,unit='u01')
