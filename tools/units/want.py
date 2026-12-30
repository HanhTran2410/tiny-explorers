from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
A=['S..##','##.##','#...G','#.###']
B=['S...#.','###.#.','.#..#.','.#.##.','...G..']
C=['S..#...','.#.#.#.','.#...#.','.####..','...#.#G']
write_unit('L2-play-u01','playground',('I Want to Play','Tớ muốn chơi'),
 ['What do you want to play?','I want to go on the {thing}.','I want to {verb} a {thing}.'],
 ['want','slide','swing','seesaw','soccer','kite','go down','go on','fly','play','path','maze'],'want-play',
 ('I want to play again tomorrow. Bye-bye!','Ngày mai tớ lại muốn chơi nữa. Tạm biệt nhé!'),
 [story([('wave',"Hi! I am Momo. It is a sunny day. Let's go to the park!",'Chào bạn! Tớ là Momo. Trời nắng đẹp. Mình đi công viên nào!'),
   ('on-slide',[('pip','What do you want to play, Momo?','Momo muốn chơi gì?'),('momo','I want to go down the slide!','Tớ muốn chơi cầu trượt!')]),
   ('on-swing',[('pip','What do you want to play now?','Giờ Momo muốn chơi gì?'),('momo','I want to go on the swing. Up, up, up!','Tớ muốn chơi xích đu. Lên, lên, lên!')]),
   ('on-seesaw',[('pip','Can I play too?','Tớ chơi cùng được không?'),('momo',"Yes! Let's play on the seesaw together.",'Được chứ! Mình cùng chơi bập bênh nhé.')]),
   ('kick-ball',[('pip','What do you want to play next?','Tiếp theo Momo muốn chơi gì?'),('momo','I want to play soccer. Kick!','Tớ muốn đá bóng. Sút nào!')]),
   ('kite','I want to fly a kite. Look, it is so high!','Tớ muốn thả diều. Nhìn kìa, diều bay cao quá!'),
   ('happy','The park is so much fun. Hooray!','Công viên vui quá. Hoan hô!')]),
  pick('pick','listening:want',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What do you want to play?','I want to go down the slide.'),['on-swing','on-slide'],'on-slide'),
   (P('What do you want to play?','I want to fly a kite.'),['kite','kick-ball'],'kite'),
   (P('What do you want to play?','I want to play on the seesaw.'),['on-seesaw','on-slide'],'on-seesaw'),
   (P('What do you want to play?','I want to go on the swing.'),['kick-ball','on-swing'],'on-swing')]),
  maze('maze','math:maze',('Help Momo find the way. Move Momo along the path.','Bé giúp Momo tìm đường nhé. Bé di Momo theo con đường!'),[
   (A,'slide',('We are here! I want to go down the slide!','Đến nơi rồi! Tớ muốn chơi cầu trượt!')),
   (B,'swing',('We are here! I want to go on the swing!','Đến nơi rồi! Tớ muốn chơi xích đu!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('I want',),('to go',),('on the swing.',)],('I want to go on the swing.','Tớ muốn chơi xích đu.')),
   ([('I want',),('to fly',),('a kite.',)],('I want to fly a kite.','Tớ muốn thả diều.'))]),
  say([('I want to go down the slide.','Tớ muốn chơi cầu trượt.'),('I want to go on the swing.','Tớ muốn chơi xích đu.'),
   ('I want to fly a kite.','Tớ muốn thả diều.')]),
  maze('maze2','math:maze',('A bigger maze! Help Momo find the way to the kite.','Mê cung to hơn nè! Bé giúp Momo tìm đường đến chỗ con diều nhé!'),[
   (C,'kite',('We are here! I want to fly a kite. Look, it is so high!','Đến nơi rồi! Tớ muốn thả diều. Nhìn kìa, diều bay cao quá!'))]),
  count('math:count-10',[
   (('How many balls? Tap and count.','Bé chạm và đếm xem có mấy quả bóng nào?'),'soccer',8,[8,7,9],('Eight balls!','Tám quả bóng!')),
   (('How many kites? Tap and count.','Bé chạm và đếm xem có mấy con diều nào?'),'kite',10,[9,10,8],('Ten kites! One, two, three, four, five, six, seven, eight, nine, ten.','Mười con diều! Một, hai, ba, bốn, năm, sáu, bảy, tám, chín, mười.'))]),
 ],[],'2026.12.30-1',level=2,unit='u01')
