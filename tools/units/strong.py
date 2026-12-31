from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-body-u02','me-and-my-body',('I Grow Big and Strong','Tớ lớn nhanh, khoẻ mạnh'),
 ['I {eat / drink / sleep / play} ..., so I grow big and strong.','Candy is yummy, but only a little.'],
 ['grow','big','strong','healthy','vegetables','water','sleep early','play outside','candy','only a little','every day'],'strong',
 ('Eat well, sleep well, play well. Bye-bye!','Ăn ngon, ngủ ngon, chơi vui. Tạm biệt nhé!'),
 [story([('wave','Hi! I am Momo. I want to grow big and strong. Do you know how?','Chào bạn! Tớ là Momo. Tớ muốn lớn nhanh và khoẻ mạnh. Bạn có biết làm thế nào không?'),
   ('eat-veggies',[('pip','What do you eat, Momo?','Momo ăn gì thế?'),('momo','I eat vegetables every day, like broccoli and carrots.','Ngày nào tớ cũng ăn rau, như súp lơ và cà rốt.')]),
   ('drink-water',[('pip','What do you drink?','Momo uống gì?'),('momo','I drink lots of water. Candy and juice are yummy, but only a little.','Tớ uống nhiều nước. Kẹo và nước ngọt ngon, nhưng chỉ một chút thôi.')]),
   ('kick-ball',[('pip','What do you do in the afternoon?','Buổi chiều Momo làm gì?'),('momo','I play outside, so my legs are strong.','Tớ chơi ngoài trời, nên chân tớ khoẻ.')]),
   ('in-bedroom',[('pip','When do you go to bed?','Momo đi ngủ lúc nào?'),('momo','I sleep early every night.','Tối nào tớ cũng ngủ sớm.')]),
   ('grow-strong',[('pip','Wow! You are so tall now!','Oa! Momo cao quá rồi!'),('momo','Yes! I grow big and strong!','Đúng thế! Tớ lớn nhanh và khoẻ mạnh!')])]),
  pick('pick','listening:healthy',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What do you eat every day?','I eat vegetables every day.'),['eat-veggies','kick-ball'],'eat-veggies'),
   (P('When do you go to bed?','I sleep early every night.'),['grow-strong','in-bedroom','drink-water'],'in-bedroom'),
   (P('What do you drink?','I drink lots of water.'),['drink-water','eat-veggies','in-bedroom'],'drink-water'),
   (P('Why are your legs strong?','I play outside, so my legs are strong.'),['in-bedroom','kick-ball'],'kick-ball')]),
  sort_act('logic:healthy',('Every day, or only a little? Put each food in the right place.','Ăn mỗi ngày hay chỉ một chút? Bé đặt mỗi món vào đúng chỗ nhé!'),
   [('daily','every-day',('every day','mỗi ngày')),('little','a-little',('only a little','chỉ một chút'))],
   [('e1','broccoli','daily',None),('e2','apple','daily',None),('e3','water-glass','daily',None),('l1','candy','little',None),('l2','chips','little',None),('l3','ice-cream','little',None)],
   ('Broccoli, apples and water every day. Candy, chips and ice cream only a little.','Súp lơ, táo và nước thì mỗi ngày. Kẹo, khoai tây chiên và kem thì chỉ một chút.')),
  missing('math:pattern-missing',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['carrot','broccoli','carrot','broccoli',None,'broccoli'],['apple','carrot','broccoli'],'carrot',('Carrot, broccoli, carrot, broccoli!','Cà rốt, súp lơ, cà rốt, súp lơ!')),
   (['apple','apple','water-glass','apple','apple',None],['water-glass','apple','candy'],'water-glass',('Apple, apple, water! Apple, apple, water!','Táo, táo, nước! Táo, táo, nước!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('I eat vegetables,','broccoli'),('so I grow',),('big and strong.',)],('I eat vegetables, so I grow big and strong.','Tớ ăn rau, nên tớ lớn nhanh và khoẻ mạnh.')),
   ([('Candy is yummy,','candy'),('but only',),('a little.',)],('Candy is yummy, but only a little.','Kẹo ngon, nhưng chỉ một chút thôi.'))]),
  say([('I eat vegetables every day.','Ngày nào tớ cũng ăn rau.'),('I sleep early every night.','Tối nào tớ cũng ngủ sớm.'),
   ('I grow big and strong!','Tớ lớn nhanh và khoẻ mạnh!')]),
  count('math:count-10',[
   (('How many carrots? Tap and count.','Bé chạm và đếm xem có mấy củ cà rốt nào?'),'carrot',9,[9,10,8],('Nine carrots! Crunch, crunch!','Chín củ cà rốt! Rộp, rộp!')),
   (('How many candies? Tap and count.','Bé chạm và đếm xem có mấy viên kẹo nào?'),'candy',3,[3,4,2],('Only three candies, just a little!','Chỉ ba viên kẹo thôi, một chút thôi nhé!'))]),
 ],[],'2026.12.31-20',level=2,unit='u02')
