from lib import *
write_unit('L1-family-u02','my-family',('Good Morning, Grandma!','Cháu chào bà ạ!'),
 ['Good morning, {person}.','Thank you, {person}.','Good night, {person}.'],
 ['good morning','good night','hello','thank you','grandma','grandpa','mom','dad'],'good-morning',
 ('Good night, everyone. I love my family!','Chúc cả nhà ngủ ngon. Tớ yêu gia đình tớ!'),
 [story([('wave','Good morning! I am Momo. The sun is up!','Chào buổi sáng! Tớ là Momo. Mặt trời lên rồi!'),
   ('grandma','Good morning, Grandma!','Cháu chào bà buổi sáng ạ!'),
   ('grandpa','Hello, Grandpa!','Cháu chào ông ạ!'),
   ('dad','Here is my breakfast. Thank you, Dad!','Bữa sáng của tớ đây. Con cảm ơn bố ạ!'),
   ('mom','It is night. Good night, Mom!','Tối rồi. Con chúc mẹ ngủ ngon ạ!'),
   ('sleepy','Good night! Sleep tight.','Chúc ngủ ngon! Ngủ thật say nhé.')]),
  pick('pick','vocab:family',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ('Good morning, Grandma!',['dad','grandma'],'grandma'),
   ('Thank you, Dad!',['dad','baby'],'dad'),
   ('Hello, Grandpa!',['grandpa','mom'],'grandpa'),
   ('Good night, Mom!',['grandma','mom'],'mom')]),
  say([('Good morning, Grandma!','Cháu chào bà buổi sáng ạ!'),('Thank you, Dad!','Con cảm ơn bố ạ!'),('Good night, Mom!','Con chúc mẹ ngủ ngon ạ!')]),
  pick('when','logic:greetings',('When do we say it? Listen and tap.','Mình nói câu này lúc nào nhỉ? Bé nghe rồi chạm nhé!'),[
   ('Good morning! The sun is up.',['sleepy','sunny'],'sunny',('The sun is up. Good morning!','Mặt trời lên rồi. Chào buổi sáng!')),
   ('Good night! I go to bed.',['sleepy','jump'],'sleepy',('I go to bed. Good night!','Tớ đi ngủ. Chúc ngủ ngon!')),
   ('Thank you for the gift!',['gift','sleepy'],'gift',('A gift for me! Thank you!','Quà cho tớ! Cảm ơn ạ!'))]),
  count('math:count-5',[
   (('How many people? Tap and count.','Bé chạm và đếm xem có mấy người nào?'),'family',4,[4,3,5],('Four people. I love my family!','Bốn người. Tớ yêu gia đình tớ!')),
   (('How many hearts? Tap and count.','Bé chạm và đếm xem có mấy trái tim nào?'),'heart',5,[3,5,4],('Five hearts for my family!','Năm trái tim cho cả nhà!'))]),
  nextrow([
   ([('heart','pink'),('star','yellow'),('heart','pink'),('star','yellow')],[('heart','pink'),('star','yellow'),('circle','blue')],'a',('Heart, star, heart, star, heart!','Tim, sao, tim, sao, tim!')),
   ([('circle','red'),('circle','red'),('square','blue'),('circle','red'),('circle','red')],[('circle','red'),('square','blue'),('star','yellow')],'b',('Circle, circle, square! Circle, circle, square!','Tròn, tròn, vuông! Tròn, tròn, vuông!'))]),
 ],[],'2026.12.31-9',level=1,unit='u02')
