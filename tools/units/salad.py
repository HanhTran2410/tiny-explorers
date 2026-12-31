from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-food-u03','yummy-food',("Let's Make a Fruit Salad",'Mình làm salad trái cây nhé'),
 ['First, we wash the fruit.','Then Mom cuts the fruit into small pieces.','We mix the fruit in a big bowl.'],
 ['fruit salad','wash','cut','mix','bowl','pieces','first','then','last','yummy'],'fruit-salad',
 ('Fruit salad is yummy and healthy. Bye-bye!','Salad trái cây vừa ngon vừa tốt. Tạm biệt nhé!'),
 [story([('wave',"Hi! I am Momo. Let's make a fruit salad with apples, bananas and oranges!",'Chào bạn! Tớ là Momo. Mình làm salad trái cây với táo, chuối và cam nhé!'),
   ('wash-fruit',[('pip','What do we do first?','Mình làm gì trước?'),('momo','First, we wash the fruit with water.','Đầu tiên, mình rửa trái cây bằng nước.')]),
   ('cut-fruit',[('pip','Can you cut the fruit?','Momo cắt trái cây được không?'),('momo','No, a knife is sharp. Mom cuts the fruit into small pieces.','Không, dao sắc lắm. Mẹ cắt trái cây thành miếng nhỏ.')]),
   ('mix-salad',[('pip','What do we do next?','Tiếp theo mình làm gì?'),('momo','We put the fruit in a big bowl, and then we mix it.','Mình cho trái cây vào bát to, rồi trộn đều.')]),
   ('eat-salad',[('pip','Is it ready?','Xong chưa?'),('momo','Yes! Last, we eat our fruit salad. Yummy!','Xong rồi! Cuối cùng, mình ăn salad trái cây. Ngon quá!')]),
   ('happy','I can make a fruit salad!','Tớ làm được salad trái cây rồi!')]),
  pick('pick','listening:salad',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What do we do first?','First, we wash the fruit.'),['mix-salad','wash-fruit'],'wash-fruit'),
   (P('Who cuts the fruit?','Mom cuts the fruit into small pieces.'),['cut-fruit','eat-salad','wash-fruit'],'cut-fruit'),
   (P('What do we do next?','We mix the fruit in a big bowl.'),['eat-salad','mix-salad','cut-fruit'],'mix-salad'),
   (P('What do we do last?','Last, we eat our fruit salad.'),['wash-fruit','eat-salad'],'eat-salad')]),
  order('logic:salad-order',('What comes first? Tap the pictures in order.','Cái gì làm trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('wash-fruit','wash'),('cut-fruit','cut'),('mix-salad','mix')],('Wash, cut, and then mix!','Rửa, cắt, rồi trộn!')),
   ([('mix-salad','mix'),('eat-salad','eat')],('We mix the fruit, and then we eat it.','Mình trộn trái cây, rồi mình ăn.'))]),
  sort_act('logic:fruit-veg',('Only fruit goes in the salad! Put fruit in the bowl and vegetables in the basket.','Chỉ trái cây mới cho vào salad! Bé đặt trái cây vào bát, rau củ vào giỏ nhé!'),
   [('fruit','bowl',('fruit','trái cây')),('veg','basket',('vegetables','rau củ'))],
   [('f1','apple','fruit',None),('f2','banana','fruit',None),('f3','orange','fruit',None),('v1','carrot','veg',None),('v2','broccoli','veg',None),('v3','corn','veg',None)],
   ('Apples, bananas and oranges go in the fruit salad. Carrots, broccoli and corn are vegetables.','Táo, chuối và cam cho vào salad trái cây. Cà rốt, súp lơ và ngô là rau củ.')),
  missing('math:pattern-abc',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['apple','banana','orange','apple','banana',None],['banana','orange','apple'],'orange',('Apple, banana, orange! Apple, banana, orange!','Táo, chuối, cam! Táo, chuối, cam!')),
   (['banana',None,'orange','banana','apple','orange'],['apple','orange','carrot'],'apple',('Banana, apple, orange! Banana, apple, orange!','Chuối, táo, cam! Chuối, táo, cam!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('First,',),('we wash',),('the fruit.','apple')],('First, we wash the fruit.','Đầu tiên, mình rửa trái cây.')),
   ([('We mix the fruit',),('in a',),('big bowl.','bowl')],('We mix the fruit in a big bowl.','Mình trộn trái cây trong bát to.'))]),
  say([('First, we wash the fruit.','Đầu tiên, mình rửa trái cây.'),('Mom cuts the fruit into small pieces.','Mẹ cắt trái cây thành miếng nhỏ.'),
   ('We mix the fruit in a big bowl.','Mình trộn trái cây trong bát to.')]),
  count('math:count-10',[
   (('How many bananas? Tap and count.','Bé chạm và đếm xem có mấy quả chuối nào?'),'banana',6,[6,5,7],('Six bananas for the salad!','Sáu quả chuối cho món salad!')),
   (('How many oranges? Tap and count.','Bé chạm và đếm xem có mấy quả cam nào?'),'orange',9,[8,9,10],('Nine oranges! Wash them first.','Chín quả cam! Rửa sạch trước nhé.'))]),
 ],[],'2026.12.31-22',level=2,unit='u03')
