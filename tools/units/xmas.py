from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-party-u02','festivals-fun',('Merry Christmas!','Giáng sinh vui vẻ!'),
 ['I hang {color} balls on the tree.','I put a big star on top of the tree.','Merry Christmas!'],
 ['Christmas','tree','decorate','hang','balls','star','on top of','bell','gift','merry'],'xmas',
 ('Merry Christmas, everyone! Bye-bye!','Giáng sinh vui vẻ, mọi người! Tạm biệt!'),
 [story([('wave','Hi! I am Momo. It is Christmas soon. Let us decorate the tree!','Chào bạn! Tớ là Momo. Sắp đến Giáng sinh rồi. Mình cùng trang trí cây thông nhé!'),
   ('plain-tree',[('pip','Look at this big tree!','Nhìn cây thông to này!'),('momo','It is green and tall, but it has no decorations.','Cây xanh và cao, nhưng chưa có đồ trang trí.')]),
   ('hang-balls',[('pip','What are you doing, Momo?','Momo đang làm gì thế?'),('momo','I hang red and gold balls on the tree.','Tớ treo quả châu đỏ và vàng lên cây.')]),
   ('put-star',[('pip','What is the last thing?','Cái cuối cùng là gì?'),('momo','I put a big star on top of the tree. Jump!','Tớ gắn ngôi sao to lên ngọn cây. Nhảy nào!')]),
   ('merry-xmas',[('pip','Wow! The tree is so pretty!','Oa! Cây thông đẹp quá!'),('momo','Merry Christmas! There are gifts under the tree.','Giáng sinh vui vẻ! Có quà dưới gốc cây nữa.')]),
   ('happy','Merry Christmas, everyone!','Giáng sinh vui vẻ, mọi người!')]),
  pick('pick','listening:xmas',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What are you doing?','I hang red and gold balls on the tree.'),['plain-tree','hang-balls'],'hang-balls'),
   (P('What are you doing?','I put a big star on top of the tree.'),['put-star','hang-balls','merry-xmas'],'put-star'),
   (P('Where are the gifts?','The gifts are under the tree.'),['plain-tree','merry-xmas','put-star'],'merry-xmas'),
   (P('Does the tree have decorations?','No. It is green and tall, but it has no decorations.'),['plain-tree','merry-xmas'],'plain-tree')]),
  order('logic:decorate-order',('What comes first? Tap the pictures in order.','Cái gì làm trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('plain-tree','tree'),('hang-balls','balls'),('put-star','star')],('First the tree, then the balls, and last the star.','Đầu tiên là cây, rồi đến quả châu, cuối cùng là ngôi sao.')),
   ([('put-star','star'),('merry-xmas','Merry Christmas!')],('I put the star on top, and then I say Merry Christmas!','Tớ gắn ngôi sao lên ngọn, rồi tớ nói Giáng sinh vui vẻ!'))]),
  missing('math:pattern-missing',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['ball-red','ball-gold','ball-red','ball-gold','ball-red',None],['bell','ball-gold','ball-red'],'ball-gold',('Red, gold, red, gold, red, gold!','Đỏ, vàng, đỏ, vàng, đỏ, vàng!')),
   (['ball-red','bell','star','ball-red',None,'star'],['star','ball-red','bell'],'bell',('Ball, bell, star! Ball, bell, star!','Quả châu, chuông, ngôi sao! Quả châu, chuông, ngôi sao!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('I put',),('a big star','star'),('on top of the tree.',)],('I put a big star on top of the tree.','Tớ gắn ngôi sao to lên ngọn cây.')),
   ([('I hang',),('red balls','ball-red'),('on the tree.',)],('I hang red balls on the tree.','Tớ treo quả châu đỏ lên cây.'))]),
  say([('I hang red and gold balls on the tree.','Tớ treo quả châu đỏ và vàng lên cây.'),('I put a big star on top of the tree.','Tớ gắn ngôi sao to lên ngọn cây.'),
   ('Merry Christmas!','Giáng sinh vui vẻ!')]),
  puzzle('puzzle','math:puzzle',('Put the picture back together.','Bé ghép lại bức tranh nhé!'),[
   ('merry-xmas',3,('Merry Christmas! The tree is so pretty.','Giáng sinh vui vẻ! Cây thông đẹp quá.')),
   ('hang-balls',4,('I hang red and gold balls on the tree.','Tớ treo quả châu đỏ và vàng lên cây.'))]),
  count('math:count-10',[
   (('How many balls? Tap and count.','Bé chạm và đếm xem có mấy quả châu nào?'),'bauble',8,[8,9,7],('Eight balls for the tree!','Tám quả châu cho cây thông!')),
   (('How many gifts? Tap and count.','Bé chạm và đếm xem có mấy hộp quà nào?'),'gift',10,[10,8,9],('Ten gifts! Merry Christmas!','Mười hộp quà! Giáng sinh vui vẻ!'))]),
 ],[],'2026.12.31-19',level=2,unit='u02')
