from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-family-u03','my-family',('Whose Hat Is This?','Mũ này của ai?'),
 ['Whose {thing} is this?',"It is {person}'s {thing}."],
 ['whose','this','hat','bag','glasses','bottle','walking stick',"Mom's","Dad's","Grandma's","Grandpa's","the baby's"],'whose',
 ('Everyone has their own things. Bye-bye!','Ai cũng có đồ của riêng mình. Tạm biệt nhé!'),
 [story([('wave','Hi! I am Momo. Look at all these things! Whose are they?','Chào bạn! Tớ là Momo. Nhìn bao nhiêu đồ này! Của ai nhỉ?'),
   ('whose-dad',[('pip','Whose hat is this?','Mũ này của ai?'),("momo","It is Dad's hat. Dad wears it every day.",'Mũ của bố. Ngày nào bố cũng đội.')]),
   ('whose-mom',[('pip','Whose bag is this?','Túi này của ai?'),("momo","It is Mom's bag. It is pink.",'Túi của mẹ. Túi màu hồng.')]),
   ('whose-grandma',[('pip','Whose glasses are these?','Kính này của ai?'),("momo","They are Grandma's glasses. She reads with them.",'Kính của bà. Bà đeo kính để đọc sách.')]),
   ('whose-grandpa',[('pip','Whose walking stick is this?','Cây gậy này của ai?'),("momo","It is Grandpa's walking stick.",'Gậy của ông.')]),
   ('whose-baby',[('pip','Whose bottle is this?','Bình sữa này của ai?'),("momo","It is the baby's bottle. The baby drinks milk.",'Bình sữa của em bé. Em bé uống sữa.')])]),
  pick('pick','listening:whose',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('Whose bottle is this?',"It is the baby's bottle."),['whose-dad','whose-baby','whose-mom'],'whose-baby'),
   (P('Whose hat is this?',"It is Dad's hat."),['whose-dad','whose-grandma','whose-baby'],'whose-dad'),
   (P('Whose glasses are these?',"They are Grandma's glasses."),['whose-grandpa','whose-grandma'],'whose-grandma'),
   (P('Whose bag is this?',"It is Mom's bag."),['whose-mom','whose-grandpa'],'whose-mom')]),
  missing('math:pattern-missing',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['dad-hat','handbag','dad-hat','handbag',None,'handbag'],['glasses','dad-hat','handbag'],'dad-hat',('Hat, bag, hat, bag!','Mũ, túi, mũ, túi!')),
   (['glasses','cane','baby-bottle','glasses','cane',None],['baby-bottle','glasses','cane'],'baby-bottle',('Glasses, stick, bottle! Glasses, stick, bottle!','Kính, gậy, bình sữa! Kính, gậy, bình sữa!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('It is',),("Dad's",),('hat.','dad-hat')],("It is Dad's hat.",'Mũ của bố.')),
   ([('It is',),("the baby's",),('bottle.','baby-bottle')],("It is the baby's bottle.",'Bình sữa của em bé.'))]),
  say([('Whose hat is this?','Mũ này của ai?'),("It is Dad's hat.",'Mũ của bố.'),("It is the baby's bottle.",'Bình sữa của em bé.')]),
  puzzle('puzzle','math:puzzle',('Put the picture back together.','Bé ghép lại bức tranh nhé!'),[
   ('whose-grandma',3,("They are Grandma's glasses.",'Kính của bà.')),
   ('whose-dad',4,("It is Dad's hat.",'Mũ của bố.'))]),
  count('math:count-10',[
   (('How many bottles? Tap and count.','Bé chạm và đếm xem có mấy bình sữa nào?'),'baby-bottle',6,[6,5,7],('Six bottles for the baby!','Sáu bình sữa cho em bé!')),
   (('How many people in the family? Tap and count.','Nhà Momo có mấy người? Bé chạm và đếm nhé!'),'family',5,[4,5,6],('Five people in my family. I love them!','Nhà tớ có năm người. Tớ yêu cả nhà!'))]),
 ],[],'2027.01.01-1',level=2,unit='u03')
