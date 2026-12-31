from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-garden-u02','nature-garden',('Day and Night','Ngày và đêm'),
 ['In the morning, the sun comes up.','In the evening, the sun goes down.','At night, I see the moon and the stars.'],
 ['morning','day','evening','night','sun','moon','stars','owl','comes up','goes down'],'day-night',
 ('Good night, moon. Good night, stars. Bye-bye!','Chúc trăng ngủ ngon. Chúc sao ngủ ngon. Tạm biệt!'),
 [story([('wave','Hi! I am Momo. Let us watch my garden from morning to night.','Chào bạn! Tớ là Momo. Mình cùng ngắm khu vườn của tớ từ sáng đến tối nhé.'),
   ('morning-sun',[('pip','Good morning, Momo! What do you see?','Chào buổi sáng Momo! Cậu thấy gì thế?'),('momo','In the morning, the sun comes up. Wake up, garden!','Buổi sáng, mặt trời mọc. Dậy thôi khu vườn ơi!')]),
   ('play-day',[('pip','What do you do in the day?','Ban ngày Momo làm gì?'),('momo','In the day, I play in the garden with the butterflies and the bees.','Ban ngày, tớ chơi trong vườn với bướm và ong.')]),
   ('evening-sun',[('pip','Look! The sky is orange.','Nhìn kìa! Bầu trời màu cam.'),('momo','In the evening, the sun goes down. Bye-bye, sun!','Buổi chiều tối, mặt trời lặn. Tạm biệt mặt trời!')]),
   ('night-sky',[('pip','It is dark now. What do you see?','Trời tối rồi. Momo thấy gì?'),('momo','At night, I see the moon and the stars. The owl is awake!','Buổi tối, tớ thấy trăng và sao. Bác cú mèo thức dậy rồi!')]),
   ('sleepy','Now it is time to sleep. Good night!','Giờ đến giờ đi ngủ rồi. Chúc ngủ ngon!')]),
  pick('pick','listening:day-night',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What do you see?','In the morning, the sun comes up.'),['morning-sun','night-sky'],'morning-sun'),
   (P('What do you see?','At night, I see the moon and the stars.'),['play-day','night-sky','evening-sun'],'night-sky'),
   (P('What do you see?','In the evening, the sun goes down.'),['evening-sun','morning-sun','play-day'],'evening-sun'),
   (P('What do you do in the day?','In the day, I play in the garden.'),['night-sky','play-day'],'play-day')]),
  sort_act('logic:day-night',('Day or night? Put each one in the right place.','Ban ngày hay ban đêm? Bé đặt mỗi thứ vào đúng chỗ nhé!'),
   [('day','sun',('day','ban ngày')),('night','moon',('night','ban đêm'))],
   [('d1','butterfly','day',None),('d2','bee','day',None),('d3','sunglasses','day',None),('n1','owl','night',None),('n2','star','night',None),('n3','bed-icon','night',None)],
   ('Butterflies, bees and sunglasses in the day. Owls, stars and bed at night.','Bướm, ong và kính râm là ban ngày. Cú mèo, ngôi sao và giường ngủ là ban đêm.')),
  order('logic:day-order',('What comes first? Tap the pictures in order.','Cái gì đến trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('morning-sun','morning'),('play-day','day'),('night-sky','night')],('Morning, day, and then night.','Buổi sáng, ban ngày, rồi đến ban đêm.')),
   ([('evening-sun','evening'),('night-sky','night')],('The sun goes down, and then I see the moon.','Mặt trời lặn, rồi tớ thấy mặt trăng.'))]),
  missing('math:pattern-missing',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['sun','moon','sun','moon','sun',None],['star','moon','sun'],'moon',('Sun, moon, sun, moon! Day, night, day, night!','Mặt trời, mặt trăng! Ngày, đêm, ngày, đêm!')),
   (['moon','star','star','moon',None,'star'],['moon','owl','star'],'star',('Moon, star, star! Moon, star, star!','Trăng, sao, sao! Trăng, sao, sao!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('At night,',),('I see',),('the moon.','moon')],('At night, I see the moon.','Buổi tối, tớ thấy mặt trăng.')),
   ([('In the morning,',),('the sun',),('comes up.','sun')],('In the morning, the sun comes up.','Buổi sáng, mặt trời mọc.'))]),
  say([('In the morning, the sun comes up.','Buổi sáng, mặt trời mọc.'),('In the evening, the sun goes down.','Buổi chiều tối, mặt trời lặn.'),
   ('At night, I see the moon and the stars.','Buổi tối, tớ thấy trăng và sao.')]),
  count('math:count-10',[
   (('How many stars? Tap and count.','Bé chạm và đếm xem có mấy ngôi sao nào?'),'star',10,[10,9,7],('Ten stars in the night sky!','Mười ngôi sao trên bầu trời đêm!')),
   (('How many butterflies? Tap and count.','Bé chạm và đếm xem có mấy con bướm nào?'),'butterfly',6,[5,6,7],('Six butterflies in the day!','Sáu con bướm ban ngày!'))]),
 ],[],'2026.12.31-17',level=2,unit='u02')
