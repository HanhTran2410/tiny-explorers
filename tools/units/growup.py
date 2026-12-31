from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
Q='What do you want to be when you grow up?'
QV='Khi lớn lên, Momo muốn làm nghề gì?'
write_unit('L2-jobs-u03','jobs-helpers',('When I Grow Up','Khi tớ lớn lên'),
 ['What do you want to be when you grow up?','I want to be a {job}.','I want to be a {job} because I want to {verb}.'],
 ['grow up','want to be','because','farmer','doctor','firefighter','chef','teacher','grow','help','cook','teach'],'grow-up',
 ('When I grow up, I want to help people. Bye-bye!','Khi lớn lên, tớ muốn giúp đỡ mọi người. Tạm biệt nhé!'),
 [story([('wave','Hi! I am Momo. Today I dress up. Guess what I want to be!','Chào bạn! Tớ là Momo. Hôm nay tớ hóa trang. Bạn đoán xem tớ muốn làm nghề gì nhé!'),
   ('farmer',[('pip',Q,QV),('momo','I want to be a farmer because I want to grow carrots.','Tớ muốn làm nông dân vì tớ muốn trồng cà rốt.')]),
   ('doctor',[('pip','Do you want to be a doctor too?','Momo cũng muốn làm bác sĩ à?'),('momo','Yes! I want to be a doctor because I want to help sick people.','Đúng! Tớ muốn làm bác sĩ vì tớ muốn giúp người bị ốm.')]),
   ('chef',[('pip','What about a chef?','Còn đầu bếp thì sao?'),('momo','I want to be a chef because I want to cook yummy food.','Tớ muốn làm đầu bếp vì tớ muốn nấu món ăn ngon.')]),
   ('teacher',[('pip','And a teacher?','Còn cô giáo?'),('momo','I want to be a teacher because I want to read stories to children.','Tớ muốn làm cô giáo vì tớ muốn đọc truyện cho các bạn nhỏ.')]),
   ('happy','So many jobs! What do you want to be when you grow up?','Nhiều nghề quá! Còn bạn, lớn lên bạn muốn làm gì?')]),
  pick('pick','listening:want-to-be',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P(Q,'I want to be a farmer because I want to grow carrots.'),['chef','farmer','doctor'],'farmer'),
   (P(Q,'I want to be a firefighter because I want to put out fires.'),['firefighter','teacher'],'firefighter'),
   (P(Q,'I want to be a chef because I want to cook yummy food.'),['farmer','chef'],'chef'),
   (P(Q,'I want to be a doctor because I want to help sick people.'),['teacher','firefighter','doctor'],'doctor')]),
  sort_act('logic:helper-sort',('Who uses it? Put each thing with the right helper.','Ai dùng đồ này? Bé đặt mỗi đồ vào đúng người nhé!'),
   [('doc','doctor-bag',('doctor','bác sĩ')),('cook','chef-hat',('chef','đầu bếp'))],
   [('d1','stethoscope','doc',None),('d2','bandage','doc',None),('c1','pan','cook',None),('c2','pot','cook',None),('c3','carrot','cook',None)],
   ('A doctor uses a stethoscope and a bandage. A chef cooks carrots in a pan and a pot.',
    'Bác sĩ dùng ống nghe và băng dán. Đầu bếp nấu cà rốt bằng chảo và nồi.')),
  missing('math:pattern-missing',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['doctor-bag','fire-helmet','chef-hat','doctor-bag',None,'chef-hat'],['chef-hat','fire-helmet','doctor-bag'],'fire-helmet',('Doctor, firefighter, chef!','Bác sĩ, lính cứu hỏa, đầu bếp!')),
   (['carrot','carrot','corn','carrot','carrot',None],['carrot','corn','broccoli'],'corn',('Carrot, carrot, corn! A farmer grows them.','Cà rốt, cà rốt, ngô! Nông dân trồng chúng đấy.'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('I want',),('to be',),('a farmer.',)],('I want to be a farmer.','Tớ muốn làm nông dân.')),
   ([('I want to be a chef',),('because I want',),('to cook.',)],('I want to be a chef because I want to cook.','Tớ muốn làm đầu bếp vì tớ muốn nấu ăn.'))]),
  say([('What do you want to be when you grow up?','Khi lớn lên bạn muốn làm nghề gì?'),('I want to be a doctor.','Tớ muốn làm bác sĩ.'),('I want to be a doctor because I want to help people.','Tớ muốn làm bác sĩ vì tớ muốn giúp mọi người.')]),
  count('math:count-10',[
   (('The farmer grows carrots. How many carrots? Tap and count.','Bác nông dân trồng cà rốt. Bé chạm và đếm xem có mấy củ nào?'),'carrot',9,[9,8,10],('Nine carrots from the farm!','Chín củ cà rốt từ nông trại!')),
   (('How many helmets? Tap and count.','Bé chạm và đếm xem có mấy chiếc mũ cứu hỏa nào?'),'helmet',6,[6,7,5],('Six helmets for six firefighters!','Sáu chiếc mũ cho sáu chú lính cứu hỏa!'))]),
 ],[],'2027.01.01-7',level=2,unit='u03')
