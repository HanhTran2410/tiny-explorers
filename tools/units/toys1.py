from lib import *
write_unit('L1-home-u02','my-home',('I Play with My Toys','Tớ chơi đồ chơi'),
 ['I {verb} my {toy}.','My {toy} is big / small.'],
 ['hug','kick','read','push','teddy','ball','book','car','big','small','toys'],'my-toys',
 ('I love my toys. Now I put them away. Bye-bye!','Tớ yêu đồ chơi của tớ. Giờ tớ cất chúng đi. Tạm biệt!'),
 [story([('wave','Hi! I am Momo. Let us play with my toys!','Chào bạn! Tớ là Momo. Cùng chơi đồ chơi của tớ nhé!'),
   ('hug-teddy','I hug my teddy.','Tớ ôm gấu bông.'),
   ('kick-ball','I kick my ball.','Tớ đá quả bóng.'),
   ('read-book','I read my book.','Tớ đọc sách.'),
   ('push-car','I push my car. Vroom!','Tớ đẩy ô tô. Brừm!'),
   ('happy','I love my toys!','Tớ yêu đồ chơi của tớ!')]),
  pick('pick','vocab:toys',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ('I hug my teddy.',['read-book','hug-teddy'],'hug-teddy'),
   ('I push my car.',['push-car','kick-ball'],'push-car'),
   ('I read my book.',['hug-teddy','read-book'],'read-book'),
   ('I kick my ball.',['kick-ball','push-car'],'kick-ball')]),
  say([('I hug my teddy.','Tớ ôm gấu bông.'),('I kick my ball.','Tớ đá quả bóng.'),('I read my book.','Tớ đọc sách.')]),
  odd('math:big-small',('Which ball is small?','Quả bóng nào nhỏ?'),[
   ([('circle','red','big'),('circle','red','small'),('circle','red','big')],'b',('This ball is small. The others are big.','Quả bóng này nhỏ. Mấy quả kia to.')),
   ([('circle','blue','small'),('circle','blue','small'),('circle','blue','big'),('circle','blue','small')],'c',('This ball is big! The others are small.','Quả bóng này to! Mấy quả kia nhỏ.'))]),
  count('math:count-5',[
   (('How many balls? Tap and count.','Bé chạm và đếm xem có mấy quả bóng nào?'),'ball',5,[4,5,3],('Five balls! One, two, three, four, five.','Năm quả bóng! Một, hai, ba, bốn, năm.')),
   (('How many teddies? Tap and count.','Bé chạm và đếm xem có mấy con gấu bông nào?'),'teddy',3,[3,2,4],('Three teddies. I hug them all!','Ba con gấu bông. Tớ ôm hết luôn!'))]),
  missing('math:pattern',('What comes next? Find it and put it in the box.','Tiếp theo là gì? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['teddy','ball','teddy','ball','teddy',None],['ball','car','teddy'],'ball',('Teddy, ball, teddy, ball, teddy, ball!','Gấu, bóng, gấu, bóng, gấu, bóng!')),
   (['car','book','car','book',None],['book','car','ball'],'car',('Car, book, car, book, car!','Ô tô, sách, ô tô, sách, ô tô!'))]),
 ],[],'2026.12.31-7',level=1,unit='u02')
