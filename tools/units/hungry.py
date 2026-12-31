from lib import *
write_unit('L2-food-u02','yummy-food',('I Am Hungry','Tớ đói rồi'),
 ['I am hungry, so I eat some {food}.','I am thirsty, so I drink some {drink}.','What do you eat for {meal}?'],
 ['hungry','thirsty','eat','drink','rice','bread','water','juice','breakfast','lunch','full'],'hungry-rice',
 ('Eat well and drink water every day. Bye-bye!','Ăn ngon và uống nước mỗi ngày nhé. Tạm biệt!'),
 [story([('wave','Hi! I am Momo. It is lunchtime!','Chào bạn! Tớ là Momo. Đến giờ ăn trưa rồi!'),
   ('hungry',[('pip','Are you hungry, Momo?','Momo đói không?'),('momo','Yes! I am hungry. My tummy says grr.','Có! Tớ đói rồi. Bụng tớ kêu ục ục.')]),
   ('eat-rice',[('pip','What do you eat?','Momo ăn gì thế?'),('momo','I am hungry, so I eat some rice.','Tớ đói, nên tớ ăn cơm.')]),
   ('thirsty',[('pip','It is so hot today!','Hôm nay nóng quá!'),('momo','Yes, it is hot. I am thirsty.','Ừ, trời nóng. Tớ khát nước.')]),
   ('drink-water',[('pip','What do you drink?','Momo uống gì thế?'),('momo','I am thirsty, so I drink some water.','Tớ khát, nên tớ uống nước.')]),
   ('happy','Now I am full and happy. Thank you for the yummy food!','Giờ tớ no và vui rồi. Cảm ơn vì đồ ăn ngon nhé!')]),
  pick('pick','listening:hungry',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ([('pip','Are you hungry or thirsty?'),('momo','I am thirsty. I want some water.')],['hungry','thirsty'],'thirsty'),
   ([('pip','What do you eat?'),('momo','I am hungry, so I eat some rice.')],['drink-water','eat-rice'],'eat-rice'),
   ([('pip','What do you drink?'),('momo','I am thirsty, so I drink some water.')],['drink-water','eat-bread'],'drink-water'),
   ([('pip','What do you eat for breakfast?'),('momo','I eat some bread for breakfast.')],['eat-rice','eat-bread'],'eat-bread')]),
  sort_act('math:sort',('Do we eat it or drink it? Put each one in the right place.','Mình ăn hay uống nhỉ? Bé đặt mỗi thứ vào đúng chỗ nhé!'),
   [('eat','plate',('to eat','để ăn')),('drink','cup',('to drink','để uống'))],
   [('e1','rice','eat',None),('e2','bread','eat',None),('e3','banana','eat',None),('d1','water-glass','drink',None),('d2','juice','drink',None),('d3','milk','drink',None)],
   ('We eat rice, bread and bananas. We drink water, juice and milk.','Mình ăn cơm, bánh mì và chuối. Mình uống nước, nước cam và sữa.')),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('I am hungry,',),('so I eat',),('some rice.','rice')],('I am hungry, so I eat some rice.','Tớ đói, nên tớ ăn cơm.')),
   ([('I am thirsty,',),('so I drink',),('some juice.','juice')],('I am thirsty, so I drink some juice.','Tớ khát, nên tớ uống nước cam.'))]),
  say([('I am hungry, so I eat some rice.','Tớ đói, nên tớ ăn cơm.'),('I am thirsty, so I drink some water.','Tớ khát, nên tớ uống nước.'),
   ('I eat some bread for breakfast.','Bữa sáng tớ ăn bánh mì.')]),
  missing('math:pattern-missing',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['apple','banana','apple',None,'apple','banana'],['banana','carrot','apple'],'banana',
    ('Apple, banana, apple, banana, apple, banana! The banana was missing.','Táo, chuối, táo, chuối, táo, chuối! Còn thiếu quả chuối.')),
   (['rice','water-glass','water-glass','rice',None,'water-glass'],['rice','water-glass','bread'],'water-glass',
    ('Rice, water, water, rice, water, water! The water was missing.','Cơm, nước, nước, cơm, nước, nước! Còn thiếu cốc nước.'))]),
  puzzle('puzzle','math:puzzle',('Put the picture back together.','Bé ghép lại bức tranh nhé!'),[
   ('eat-bread',3,('I eat some bread for breakfast.','Bữa sáng tớ ăn bánh mì.')),
   ('eat-rice',4,('I am hungry, so I eat some rice.','Tớ đói, nên tớ ăn cơm.'))]),
  count('math:count-10',[
   (('How many glasses of juice? Tap and count.','Bé chạm và đếm xem có mấy cốc nước cam nào?'),'juice',7,[7,6,8],('Seven glasses of orange juice!','Bảy cốc nước cam!')),
   (('How many bowls of rice? Tap and count.','Bé chạm và đếm xem có mấy bát cơm nào?'),'rice',9,[9,10,8],('Nine bowls of rice! One, two, three, four, five, six, seven, eight, nine.','Chín bát cơm! Một, hai, ba, bốn, năm, sáu, bảy, tám, chín.'))]),
 ],[],'2026.12.31-2',level=2,unit='u02')
