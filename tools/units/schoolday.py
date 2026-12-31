from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-school-u03','at-school',('My Day at School','Một ngày ở trường'),
 ['In the morning, I go to school.','Then we {do}.','After lunch, we take a nap.'],
 ['morning','afternoon','lunch','nap','sing','songs','teacher','say hello','pick up','then','after'],'school-day',
 ('I love my school. See you tomorrow! Bye-bye!','Tớ yêu trường tớ. Hẹn gặp lại ngày mai! Tạm biệt!'),
 [story([('wave','Hi! I am Momo. Come to school with me!','Chào bạn! Tớ là Momo. Đến trường cùng tớ nhé!'),
   ('school',[('pip','Where are you going, Momo?','Momo đi đâu thế?'),('momo','In the morning, I go to school. I say hello to my teacher.','Buổi sáng, tớ đi học. Tớ chào cô giáo.')]),
   ('class-sing',[('pip','What do you do in class?','Ở lớp Momo làm gì?'),('momo','Then we sing songs together. La, la, la!','Rồi bọn tớ cùng hát. La, la, la!')]),
   ('eat-rice',[('pip','Is it time for lunch?','Đến giờ ăn trưa chưa?'),('momo','Yes! At noon, we eat lunch. I eat rice.','Rồi! Buổi trưa, bọn tớ ăn trưa. Tớ ăn cơm.')]),
   ('nap-time',[('pip','What do you do after lunch?','Ăn trưa xong Momo làm gì?'),('momo','After lunch, we take a nap. Shh!','Ăn trưa xong, bọn tớ ngủ trưa. Suỵt!')]),
   ('go-home',[('pip','Who picks you up?','Ai đón Momo?'),('momo','In the afternoon, Mom picks me up. Bye-bye, school!','Buổi chiều, mẹ đón tớ. Tạm biệt trường nhé!')])]),
  pick('pick','listening:school-day',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What do you do after lunch?','After lunch, we take a nap.'),['class-sing','nap-time','go-home'],'nap-time'),
   (P('What do you do in class?','We sing songs together.'),['class-sing','eat-rice'],'class-sing'),
   (P('Who picks you up?','Mom picks me up.'),['nap-time','go-home','class-sing'],'go-home'),
   (P('What do you eat at noon?','I eat rice for lunch.'),['eat-rice','nap-time'],'eat-rice')]),
  order('logic:day-routine',('What comes first? Tap the pictures in order.','Cái gì đến trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('class-sing','sing'),('eat-rice','lunch'),('nap-time','nap')],('We sing, then we eat lunch, and then we take a nap.','Bọn tớ hát, rồi ăn trưa, rồi ngủ trưa.')),
   ([('nap-time','nap'),('go-home','home')],('After my nap, Mom picks me up.','Ngủ trưa dậy, mẹ đón tớ.'))]),
  missing('math:pattern-abc',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['book','ball','teddy','book','ball',None],['teddy','book','ball'],'teddy',('Book, ball, teddy! Book, ball, teddy!','Sách, bóng, gấu! Sách, bóng, gấu!')),
   (['book','book','ball','book',None,'ball'],['ball','book','teddy'],'book',('Book, book, ball! Book, book, ball!','Sách, sách, bóng! Sách, sách, bóng!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('After lunch,',),('we take',),('a nap.',)],('After lunch, we take a nap.','Ăn trưa xong, bọn tớ ngủ trưa.')),
   ([('In the morning,',),('I go',),('to school.',)],('In the morning, I go to school.','Buổi sáng, tớ đi học.'))]),
  say([('In the morning, I go to school.','Buổi sáng, tớ đi học.'),('Then we sing songs together.','Rồi bọn tớ cùng hát.'),
   ('After lunch, we take a nap.','Ăn trưa xong, bọn tớ ngủ trưa.')]),
  count('math:count-10',[
   (('How many pencils? Tap and count.','Bé chạm và đếm xem có mấy cây bút chì nào?'),'pencil',8,[8,9,7],('Eight pencils for my class!','Tám cây bút chì cho lớp tớ!')),
   (('How many books? Tap and count.','Bé chạm và đếm xem có mấy quyển sách nào?'),'book',6,[5,6,7],('Six books on the shelf!','Sáu quyển sách trên giá!'))]),
 ],[],'2027.01.01-4',level=2,unit='u03')
