from lib import *
P=lambda q,a:[('momo',q),('mom',a)]
write_unit('L3-food-u01','yummy-food',('Can I Have Some More Rice, Please?','Cho con thêm cơm được không ạ?'),
 ['Can I have some more rice, please?','Yes, here you are.','Thank you, Mom! You are welcome.'],
 ['can I have','some more','please','here you are','thank you','rice','water','bread','juice','dinner'],'please',
 ('Please and thank you are magic words! Bye-bye!','"Please" và "thank you" là những từ kỳ diệu! Tạm biệt nhé!'),
 [story([('family-dinner','It is dinner time. My family eats together at the table.','Đến giờ ăn tối rồi. Cả nhà tớ cùng ngồi ăn bên bàn.'),
   ('ask-rice',[('momo','Mom, can I have some more rice, please?','Mẹ ơi, cho con thêm cơm được không ạ?'),('mom','Yes, here you are, Momo.','Được chứ, của con đây, Momo.')]),
   ('ask-water',[('momo','I am thirsty. Can I have some water, please?','Con khát nước. Cho con xin ít nước được không ạ?'),('mom','Yes, here is a big glass of water.','Được chứ, đây là một cốc nước to.')]),
   ('ask-bread',[('momo','Can I have some more bread, please?','Cho con thêm bánh mì được không ạ?'),('mom','Yes, you can. Here you are.','Được con ạ. Của con đây.')]),
   ('say-thanks',[('momo','Thank you, Mom!','Con cảm ơn mẹ!'),('mom','You are welcome, Momo.','Không có gì, Momo.')]),
   ('eat-rice','Yum! Dinner with my family is the best!','Ngon quá! Bữa tối cùng cả nhà là tuyệt nhất!')]),
  pick('pick','listening:please',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('Can I have some more rice, please?','Yes, here you are.'),['ask-water','ask-rice','ask-juice'],'ask-rice'),
   (P('Can I have some juice, please?','Yes, here you are.'),['ask-juice','ask-bread'],'ask-juice'),
   (P('Can I have some water, please?','Yes, here is a glass of water.'),['ask-rice','ask-bread','ask-water'],'ask-water'),
   (P('Can I have some more bread, please?','Yes, you can.'),['ask-bread','ask-water'],'ask-bread')]),
  build('grammar:can-i-please',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('Can I have',),('some more rice,',),('please?',)],('Can I have some more rice, please?','Cho con thêm cơm được không ạ?')),
   ([('Can I have',),('some water,',),('please?',)],('Can I have some water, please?','Cho con xin ít nước được không ạ?')),
   ([('Yes,',),('here',),('you are.',)],('Yes, here you are.','Được chứ, của con đây.'))]),
  say([('Can I have some more rice, please?','Cho con thêm cơm được không ạ?'),('Yes, here you are.','Được chứ, của con đây.'),('Thank you, Mom!','Con cảm ơn mẹ!')]),
  missing('math:pattern-abc',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['rice','water-glass','bread','rice',None,'bread'],['bread','water-glass','juice'],'water-glass',('Rice, water, bread! Rice, water, bread!','Cơm, nước, bánh mì! Cơm, nước, bánh mì!')),
   (['juice','juice','rice','juice','juice',None],['water-glass','juice','rice'],'rice',('Juice, juice, rice!','Nước cam, nước cam, cơm!'))]),
  count('math:take-10',[
   (('There are ten oranges. The family eats four. Tap them, then count what is left.','Có mười quả cam. Cả nhà ăn bốn quả. Bé chạm vào chúng, rồi đếm xem còn mấy quả nào.'),'orange',6,[5,6,7],('Ten take away four is six.','Mười bớt bốn còn sáu.'),{'minus':4}),
   (('There are six cups of juice. Momo and Dad drink two. Tap them, then count what is left.','Có sáu cốc nước cam. Momo và bố uống hai cốc. Bé chạm vào chúng, rồi đếm xem còn mấy cốc nào.'),'juice',4,[4,3,5],('Six take away two is four.','Sáu bớt hai còn bốn.'),{'minus':2})],id='take'),
  count('math:add-10',[
   (('Mom has five bowls of rice. Grandma brings three more. How many bowls now?','Mẹ có năm bát cơm. Bà mang thêm ba bát. Giờ có mấy bát cơm nào?'),'rice',8,[7,8,9],('Five and three make eight!','Năm thêm ba là tám!'),{'plus':3})],id='add'),
  count('math:count-20',[
   (('So many apples at the market! Tap and count.','Ở chợ có thật nhiều táo! Bé chạm và đếm nhé.'),'apple',18,[17,18,19],('Eighteen apples!','Mười tám quả táo!'))]),
 ],[],'2027.01.01-14',level=3,unit='u01')
