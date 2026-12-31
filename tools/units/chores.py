from lib import *
write_unit('L2-family-u02','my-family',('I Help at Home','Tớ giúp việc nhà'),
 ['I help {person} {job}.','I put my toys away.','First I ___, then I ___.'],
 ['help','wash','dishes','water','plants','put away','toys','set the table','dinner'],'helper',
 ('I am a good helper. My family is happy! Bye-bye!','Tớ là người giúp việc giỏi. Cả nhà tớ vui lắm! Tạm biệt!'),
 [story([('wave','Hi! I am Momo. I like to help my family!','Chào bạn! Tớ là Momo. Tớ thích giúp đỡ gia đình!'),
   ('help-dishes',[('pip','What are you doing, Momo?','Momo đang làm gì thế?'),('momo','I help Mom wash the dishes.','Tớ giúp mẹ rửa bát.')]),
   ('help-plants',[('pip','Who are you helping now?','Giờ Momo giúp ai thế?'),('momo','I help Dad water the plants.','Tớ giúp bố tưới cây.')]),
   ('toys-away',[('pip','Wow, your room is so clean!','Ồ, phòng Momo sạch quá!'),('momo','I put my toys away in the box.','Tớ cất đồ chơi vào hộp.')]),
   ('set-table',[('pip','Is it time for dinner?','Đến giờ ăn tối rồi à?'),('momo','Yes! I set the table for dinner.','Đúng rồi! Tớ dọn bàn ăn tối.')]),
   ('happy','I am a good helper!','Tớ là người giúp việc giỏi!')]),
  pick('pick','listening:help',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ([('pip','How do you help Mom?'),('momo','I help Mom wash the dishes.')],['help-plants','help-dishes'],'help-dishes'),
   ([('pip','How do you help Dad?'),('momo','I help Dad water the plants.')],['help-plants','set-table'],'help-plants'),
   ([('pip','Where are your toys?'),('momo','I put my toys away in the box.')],['toys-away','help-dishes'],'toys-away'),
   ([('pip','What do you do before dinner?'),('momo','I set the table for dinner.')],['toys-away','set-table'],'set-table')]),
  order('math:sequence',('What comes first? Tap the pictures in order.','Việc nào làm trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('set-table','set the table'),('eat-rice','eat'),('help-dishes','wash the dishes')],
    ('First I set the table, then I eat, then I wash the dishes.','Đầu tiên tớ dọn bàn, rồi tớ ăn, sau đó tớ rửa bát.'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('I help Mom',),('wash',),('the dishes.','plate')],('I help Mom wash the dishes.','Tớ giúp mẹ rửa bát.')),
   ([('I put',),('my toys',),('away.','teddy')],('I put my toys away.','Tớ cất đồ chơi đi.'))]),
  say([('I help Mom wash the dishes.','Tớ giúp mẹ rửa bát.'),('I help Dad water the plants.','Tớ giúp bố tưới cây.'),('I set the table for dinner.','Tớ dọn bàn ăn tối.')]),
  missing('math:pattern-missing',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['plate','cup','plate',None,'plate','cup'],['cup','plate','rice'],'cup',('Plate, cup, plate, cup, plate, cup! The cup was missing.','Đĩa, cốc, đĩa, cốc, đĩa, cốc! Còn thiếu cái cốc.')),
   (['teddy','ball','ball','teddy',None,'ball'],['teddy','ball','car'],'ball',('Teddy, ball, ball, teddy, ball, ball! The ball was missing.','Gấu, bóng, bóng, gấu, bóng, bóng! Còn thiếu quả bóng.'))]),
  puzzle('puzzle','math:puzzle',('Put the picture back together.','Bé ghép lại bức tranh nhé!'),[
   ('toys-away',3,('I put my toys away.','Tớ cất đồ chơi đi.')),
   ('help-plants',4,('I help Dad water the plants.','Tớ giúp bố tưới cây.'))]),
  count('math:count-10',[
   (('How many cups? Tap and count.','Bé chạm và đếm xem có mấy cái cốc nào?'),'cup',8,[8,7,9],('Eight cups on the table for dinner.','Tám cái cốc trên bàn ăn tối.')),
   (('How many flowers? Tap and count.','Bé chạm và đếm xem có mấy bông hoa nào?'),'flower',10,[10,9,8],('Ten flowers! I water them all.','Mười bông hoa! Tớ tưới hết luôn.'))]),
 ],[],'2026.12.31-12',level=2,unit='u02')
