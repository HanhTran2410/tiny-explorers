from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-home-u02','my-home',('There Are Three Cups','Có ba cái cốc'),
 ['There is one {thing} on the table.','There are {number} {things} on the table.','How many {things} are there?'],
 ['there is','there are','how many','cup','cups','plate','plates','apple','apples','table','more'],'there-are',
 ('Dinner is ready. There are five cups for five people! Bye-bye!','Bữa tối xong rồi. Có năm cái cốc cho năm người! Tạm biệt!'),
 [story([('wave',"Hi! I am Momo. Let's look at our kitchen table!",'Chào bạn! Tớ là Momo. Mình cùng nhìn bàn ăn nhà tớ nhé!'),
   ('table-cup-1',[('pip','What is on the table?','Trên bàn có gì?'),('momo','There is one cup on the table.','Có một cái cốc trên bàn.')]),
   ('table-plate-2',[('pip','How many plates are there?','Có bao nhiêu cái đĩa?'),('momo','There are two plates on the table.','Có hai cái đĩa trên bàn.')]),
   ('table-apple-3',[('pip','How many apples are there?','Có bao nhiêu quả táo?'),('momo','There are three red apples. Yummy!','Có ba quả táo đỏ. Ngon quá!')]),
   ('table-cup-5',[('pip','Now there are five cups! Why?','Giờ có năm cái cốc! Sao thế?'),('momo','Grandma and Grandpa are coming for dinner!','Ông bà sắp đến ăn tối đấy!')]),
   ('happy','Dinner is ready!','Bữa tối xong rồi!')]),
  pick('pick','listening:there-is',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('How many cups are there?','There are three cups.'),['table-cup-2','table-cup-3','table-cup-4'],'table-cup-3'),
   (P('How many apples are there?','There is one apple.'),['table-apple-2','table-apple-1'],'table-apple-1'),
   (P('How many plates are there?','There are four plates.'),['table-plate-5','table-plate-3','table-plate-4'],'table-plate-4'),
   (P('How many apples are there?','There are five apples.'),['table-apple-5','table-apple-4'],'table-apple-5')]),
  pick('more','math:more',('Which table has more? Tap it.','Bàn nào có nhiều hơn? Bé chạm vào nhé!'),[
   ('Which table has more apples?',['table-apple-2','table-apple-4'],'table-apple-4',('Four apples is more than two apples.','Bốn quả táo nhiều hơn hai quả táo.')),
   ('Which table has more cups?',['table-cup-5','table-cup-3'],'table-cup-5',('Five cups is more than three cups.','Năm cái cốc nhiều hơn ba cái cốc.')),
   ('Which table has more plates?',['table-plate-1','table-plate-3'],'table-plate-3',('Three plates is more than one plate.','Ba cái đĩa nhiều hơn một cái đĩa.'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('There are',),('three cups','cup'),('on the table.',)],('There are three cups on the table.','Có ba cái cốc trên bàn.')),
   ([('There is',),('one apple','apple'),('on the table.',)],('There is one apple on the table.','Có một quả táo trên bàn.'))]),
  missing('math:pattern-missing',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['cup','plate','cup','plate',None,'plate'],['apple','cup','plate'],'cup',('Cup, plate, cup, plate!','Cốc, đĩa, cốc, đĩa!')),
   (['plate','plate','apple','plate','plate',None],['apple','plate','cup'],'apple',('Plate, plate, apple! Plate, plate, apple!','Đĩa, đĩa, táo! Đĩa, đĩa, táo!'))]),
  say([('There is one cup on the table.','Có một cái cốc trên bàn.'),('There are three apples on the table.','Có ba quả táo trên bàn.'),
   ('How many plates are there?','Có bao nhiêu cái đĩa?')]),
  count('math:count-10',[
   (('How many cups are there? Tap and count.','Có bao nhiêu cái cốc? Bé chạm và đếm nhé!'),'cup',8,[8,7,9],('There are eight cups!','Có tám cái cốc!')),
   (('How many apples are there? Tap and count.','Có bao nhiêu quả táo? Bé chạm và đếm nhé!'),'apple',10,[9,10,8],('There are ten apples!','Có mười quả táo!'))]),
 ],[],'2027.01.01-2',level=2,unit='u02')
