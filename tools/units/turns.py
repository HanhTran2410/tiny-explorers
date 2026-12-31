from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-play-u03','playground',("Let's Take Turns",'Mình chơi lần lượt nhé'),
 ['Can I play with you?','It is your turn.','Now it is my turn!'],
 ['turn','my turn','your turn','wait','first','next','play with','together','share','slide'],'take-turns',
 ('We take turns, and we play together. Bye-bye!','Bọn tớ chơi lần lượt và chơi cùng nhau. Tạm biệt nhé!'),
 [story([('wave',"Hi! I am Momo. I am at the playground with my ball.",'Chào bạn! Tớ là Momo. Tớ ra sân chơi với quả bóng của tớ.'),
   ('ask-play',[('pip','Can I play with you, Momo?','Tớ chơi cùng Momo được không?'),('momo',"Yes, of course! Let's play together.",'Được chứ! Mình cùng chơi nào.')]),
   ('wait-turn',[('pip','Can I go down the slide first?','Tớ trượt cầu trượt trước được không?'),('momo','Yes, it is your turn, Pip. I wait for my turn.','Được, đến lượt Pip đấy. Tớ chờ đến lượt tớ.')]),
   ('my-turn',[('pip','Now it is your turn, Momo!','Giờ đến lượt Momo rồi!'),('momo','Thank you! It is my turn. Whee!','Cảm ơn cậu! Đến lượt tớ. Vèo!')]),
   ('on-seesaw',[('pip','What do we play now?','Giờ mình chơi gì?'),('momo','We play on the seesaw together. Up and down!','Mình cùng chơi bập bênh. Lên rồi xuống!')]),
   ('happy','Taking turns is fun, and playing together is more fun!','Chơi lần lượt thật vui, chơi cùng nhau còn vui hơn!')]),
  pick('pick','listening:turns',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('Whose turn is it?','It is my turn. Whee!'),['wait-turn','my-turn','ask-play'],'my-turn'),
   (P('What does Pip ask?','Pip asks: Can I play with you?'),['ask-play','on-seesaw'],'ask-play'),
   (P('Who goes down the slide first?','Pip goes first. I wait for my turn.'),['my-turn','wait-turn'],'wait-turn'),
   (P('What do you play together?','We play on the seesaw together.'),['on-seesaw','ask-play','my-turn'],'on-seesaw')]),
  order('logic:turn-order',('What happens first? Tap the pictures in order.','Chuyện gì xảy ra trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('ask-play','ask'),('wait-turn','your turn'),('my-turn','my turn')],('Pip asks to play. Pip goes first. Then it is my turn!','Pip xin chơi cùng. Pip trượt trước. Rồi đến lượt tớ!')),
   ([('wait-turn','wait'),('my-turn','my turn')],('First I wait, and then it is my turn.','Tớ chờ trước, rồi đến lượt tớ.'))]),
  missing('math:pattern-abc',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['ball','car','ball','car','ball',None],['car','ball','teddy'],'car',('Ball, car! My turn, your turn!','Bóng, xe! Lượt tớ, lượt cậu!')),
   (['teddy','ball','ball','teddy',None,'ball'],['ball','teddy','book'],'ball',('Teddy, ball, ball! Teddy, ball, ball!','Gấu, bóng, bóng! Gấu, bóng, bóng!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('Can I',),('play',),('with you?',)],('Can I play with you?','Tớ chơi cùng cậu được không?')),
   ([('Now',),('it is',),('my turn!',)],('Now it is my turn!','Giờ đến lượt tớ!'))]),
  say([('Can I play with you?','Tớ chơi cùng cậu được không?'),('It is your turn.','Đến lượt cậu đấy.'),('Now it is my turn!','Giờ đến lượt tớ!')]),
  count('math:count-10',[
   (('How many balls? Tap and count.','Bé chạm và đếm xem có mấy quả bóng nào?'),'ball',8,[8,7,9],('Eight balls! We share them.','Tám quả bóng! Bọn tớ chia nhau chơi.')),
   (('How many kites? Tap and count.','Bé chạm và đếm xem có mấy con diều nào?'),'kite',6,[6,5,7],('Six kites in the sky!','Sáu con diều trên trời!'))]),
 ],[],'2027.01.01-5',level=2,unit='u03')
