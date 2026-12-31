from lib import *
write_unit('L2-school-u02','at-school',('Can I Have the Red Crayon?','Cho tớ mượn bút sáp đỏ nhé?'),
 ['Can I have the {color} crayon, please?','Yes, here you are.','Thank you! You are welcome.'],
 ['can I have','please','here you are','thank you','you are welcome','crayon','draw','picture','share'],'sharing',
 ('Sharing is fun. Thank you, my friend! Bye-bye!','Chia sẻ thật vui. Cảm ơn bạn nhé! Tạm biệt!'),
 [story([('wave',"Hi! I am Momo. I am at school today. Let's draw pictures with Pip!",'Chào bạn! Tớ là Momo. Hôm nay tớ ở trường. Mình cùng Pip vẽ tranh nào!'),
   ('give-crayon',[('pip','Can I have the red crayon, please?','Cho tớ mượn bút sáp đỏ nhé?'),('momo','Yes, here you are.','Ừ, của cậu đây.')]),
   ('say-thanks',[('pip','Thank you, Momo! I am drawing a big red heart.','Cảm ơn Momo! Tớ vẽ một trái tim đỏ thật to.'),('momo','You are welcome!','Không có gì đâu!')]),
   ('draw-sun',[('pip','What are you drawing, Momo?','Momo đang vẽ gì thế?'),('momo','I am drawing a big yellow sun with my yellow crayon.','Tớ đang vẽ ông mặt trời vàng thật to bằng bút sáp vàng.')]),
   ('pictures-wall',[('pip','I like your picture!','Tớ thích tranh của cậu!'),('momo','Thank you! I like your picture too.','Cảm ơn cậu! Tớ cũng thích tranh của cậu.')]),
   ('happy','We share our crayons. Sharing is fun!','Bọn tớ chia nhau bút sáp. Chia sẻ thật vui!')]),
  pick('pick','listening:please',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ([('pip','Can I have the red crayon, please?'),('momo','Yes, here you are.')],['give-crayon','draw-sun'],'give-crayon'),
   ([('pip','What are you drawing?'),('momo','I am drawing a big yellow sun.')],['pictures-wall','draw-sun'],'draw-sun'),
   ([('pip','Thank you, Momo!'),('momo','You are welcome!')],['say-thanks','draw-sun'],'say-thanks'),
   ([('pip','I like your picture!'),('momo','Thank you! I like your picture too.')],['give-crayon','pictures-wall'],'pictures-wall')]),
  missing('math:pattern-abc',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['crayon-red','crayon-yellow','crayon-blue','crayon-red','crayon-yellow',None],['crayon-red','crayon-blue','crayon-yellow'],'crayon-blue',('Red, yellow, blue! Red, yellow, blue!','Đỏ, vàng, xanh! Đỏ, vàng, xanh!')),
   (['crayon-blue','crayon-red',None,'crayon-blue','crayon-red','crayon-yellow'],['crayon-yellow','crayon-blue','crayon-red'],'crayon-yellow',('Blue, red, yellow! Blue, red, yellow!','Xanh, đỏ, vàng! Xanh, đỏ, vàng!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('Can I have',),('the red crayon,','crayon-red'),('please?',)],('Can I have the red crayon, please?','Cho tớ mượn bút sáp đỏ nhé?')),
   ([('Yes,',),('here',),('you are.',)],('Yes, here you are.','Ừ, của cậu đây.'))]),
  say([('Can I have the red crayon, please?','Cho tớ mượn bút sáp đỏ nhé?'),('Yes, here you are.','Ừ, của cậu đây.'),
   ('Thank you! You are welcome!','Cảm ơn! Không có gì!')]),
  puzzle('puzzle','math:puzzle',('Put the picture back together.','Bé ghép lại bức tranh nhé!'),[
   ('draw-sun',3,('I am drawing a big yellow sun.','Tớ đang vẽ ông mặt trời vàng thật to.')),
   ('pictures-wall',4,('I like your picture!','Tớ thích tranh của cậu!'))]),
  count('math:count-10',[
   (('How many crayons? Tap and count.','Bé chạm và đếm xem có mấy cây bút sáp nào?'),'crayon',9,[9,8,10],('Nine crayons! Let us share them.','Chín cây bút sáp! Mình chia nhau dùng nhé.')),
   (('How many crayons now? Tap and count.','Giờ có mấy cây bút sáp? Bé chạm và đếm nhé!'),'crayon',6,[5,6,7],('Six crayons: three for Momo and three for Pip!','Sáu cây bút sáp: ba cây cho Momo, ba cây cho Pip!'))]),
 ],[],'2026.12.31-15',level=2,unit='u02')
