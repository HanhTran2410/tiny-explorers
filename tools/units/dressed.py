from lib import *
write_unit('L2-weather-u02','clothes-weather',('Getting Dressed','Tự mặc quần áo'),
 ['First, I put on my {clothes}.','Then I put on my {clothes}.','I put on my socks, and then I put on my shoes.'],
 ['first','next','then','last','put on','shirt','pants','socks','shoes','ready'],'dressed',
 ('I can get dressed all by myself! Bye-bye!','Tớ tự mặc quần áo được rồi! Tạm biệt nhé!'),
 [story([('wave','Good morning! I am Momo. It is time to get dressed.','Chào buổi sáng! Tớ là Momo. Đến giờ mặc quần áo rồi.'),
   ('put-shirt',[('pip','What do you put on first, Momo?','Momo mặc gì trước nào?'),('momo','First, I put on my green shirt.','Đầu tiên, tớ mặc áo màu xanh lá.')]),
   ('put-pants',[('pip','What do you put on next?','Tiếp theo Momo mặc gì?'),('momo','Next, I put on my blue pants.','Tiếp theo, tớ mặc quần màu xanh dương.')]),
   ('put-socks',[('pip','Can you put on your shoes now?','Giờ Momo đi giày được chưa?'),('momo','Not yet! I put on my socks, and then I put on my shoes.','Chưa đâu! Tớ đi tất trước, rồi mới đi giày.')]),
   ('put-shoes',[('pip','What do you put on last?','Cuối cùng Momo đi gì?'),('momo','Last, I put on my red shoes. I am ready!','Cuối cùng, tớ đi đôi giày đỏ. Tớ sẵn sàng rồi!')]),
   ('happy','Shirt, pants, socks and shoes. I can do it all by myself!','Áo, quần, tất và giày. Tớ tự làm được hết!')]),
  pick('pick','listening:dressed',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ([('pip','What do you put on first?'),('momo','First, I put on my shirt.')],['put-shirt','put-shoes'],'put-shirt'),
   ([('pip','What do you put on next?'),('momo','Next, I put on my pants.')],['put-socks','put-pants'],'put-pants'),
   ([('pip','What do you put on last?'),('momo','Last, I put on my shoes.')],['put-shoes','put-pants'],'put-shoes'),
   ([('pip','What do you put on before your shoes?'),('momo','I put on my socks before my shoes.')],['put-shirt','put-socks'],'put-socks')]),
  order('logic:dress-order',('What comes first? Tap the pictures in order.','Cái gì làm trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('put-shirt','shirt'),('put-pants','pants'),('put-shoes','shoes')],('First my shirt, next my pants, and last my shoes.','Đầu tiên là áo, tiếp theo là quần, cuối cùng là giày.')),
   ([('put-socks','socks'),('put-shoes','shoes')],('I put on my socks, and then I put on my shoes.','Tớ đi tất, rồi tớ đi giày.'))]),
  missing('math:pattern-clothes',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['shirt','pants','shirt','pants','shirt',None],['shoe','pants','sock'],'pants',('Shirt, pants, shirt, pants, shirt, pants!','Áo, quần, áo, quần, áo, quần!')),
   (['sock','sock','shoe','sock',None,'shoe'],['sock','shoe','shirt'],'sock',('Sock, sock, shoe! Sock, sock, shoe!','Tất, tất, giày! Tất, tất, giày!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('First,',),('I put on',),('my shirt.','shirt')],('First, I put on my shirt.','Đầu tiên, tớ mặc áo.')),
   ([('I put on my socks,','sock'),('and then I put on',),('my shoes.','shoe')],('I put on my socks, and then I put on my shoes.','Tớ đi tất, rồi tớ đi giày.'))]),
  say([('First, I put on my shirt.','Đầu tiên, tớ mặc áo.'),('Next, I put on my pants.','Tiếp theo, tớ mặc quần.'),
   ('I put on my socks, and then I put on my shoes.','Tớ đi tất, rồi tớ đi giày.')]),
  count('math:count-10',[
   (('How many socks? Tap and count.','Bé chạm và đếm xem có mấy chiếc tất nào?'),'sock',8,[8,7,9],('Eight socks! That is four pairs of socks.','Tám chiếc tất! Đủ bốn đôi tất đấy.')),
   (('How many shoes? Tap and count.','Bé chạm và đếm xem có mấy chiếc giày nào?'),'shoe',10,[9,10,6],('Ten shoes! That is five pairs of shoes.','Mười chiếc giày! Đủ năm đôi giày đấy.'))]),
 ],[],'2026.12.31-14',level=2,unit='u02')
