from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
Q="What did you do yesterday?"
write_unit('L3-school-u01','at-school',('What Did You Do Yesterday?','Hôm qua bạn đã làm gì?'),
 ['What did you do yesterday?','Yesterday, I painted a picture at school.','We played on the slide, and I jumped rope.'],
 ['yesterday','painted','played','jumped','watered','listened','cleaned up','helped','picture','story'],'yesterday',
 ('Yesterday was fun, and today is fun too! Bye-bye!','Hôm qua rất vui, và hôm nay cũng vui! Tạm biệt nhé!'),
 [story([('wave','Good morning! Let me tell you about yesterday at school.','Chào buổi sáng! Để tớ kể bạn nghe hôm qua ở trường nhé.'),
   ('draw-sun',[('pip',Q,'Hôm qua Momo đã làm gì?'),('momo','Yesterday, I painted a big yellow sun.','Hôm qua, tớ đã vẽ một ông mặt trời vàng thật to.')]),
   ('help-plants',[('pip','Did you help your teacher?','Momo có giúp cô giáo không?'),('momo','Yes! I watered the plants with my teacher.','Có! Tớ đã tưới cây cùng cô giáo.')]),
   ('on-slide',[('pip','What did you do at playtime?','Giờ ra chơi Momo đã làm gì?'),('momo','We played on the slide, and I jumped rope.','Bọn tớ đã chơi cầu trượt, và tớ đã nhảy dây.')]),
   ('read-book',[('pip','What did you do after lunch?','Sau bữa trưa Momo đã làm gì?'),('momo','I listened to a story about a little bear.','Tớ đã nghe kể chuyện về một chú gấu nhỏ.')]),
   ('toys-away','Then I cleaned up my toys and went home. What a fun day!','Rồi tớ đã dọn đồ chơi và về nhà. Một ngày thật vui!')]),
  pick('pick','listening:past',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P(Q,'Yesterday, I painted a big yellow sun.'),['help-plants','draw-sun','toys-away'],'draw-sun'),
   (P(Q,'I watered the plants with my teacher.'),['help-plants','on-slide'],'help-plants'),
   (P(Q,'I cleaned up my toys.'),['read-book','toys-away','draw-sun'],'toys-away'),
   (P(Q,'I listened to a story.'),['on-slide','read-book'],'read-book')]),
  pick('today','grammar:past',('Today or yesterday? Listen and tap the right picture.','Hôm nay hay hôm qua? Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What did you do yesterday?','Yesterday, I jumped rope.'),['jump-rope','on-slide'],'jump-rope'),
   (P('What do you do today?','Today, I play on the slide.'),['on-slide','jump-rope'],'on-slide')]),
  order('logic:order-4',('What did Momo do first? Tap the pictures in order.','Momo đã làm gì trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('draw-sun','painted'),('on-slide','played'),('read-book','listened'),('toys-away','cleaned up')],('First, I painted. Then, I played. Then, I listened to a story. Finally, I cleaned up.','Đầu tiên tớ vẽ. Rồi tớ chơi. Rồi tớ nghe kể chuyện. Cuối cùng tớ dọn dẹp.'))]),
  build('grammar:past',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('Yesterday,',),('I painted',),('a big yellow sun.',)],('Yesterday, I painted a big yellow sun.','Hôm qua, tớ đã vẽ một ông mặt trời vàng thật to.')),
   ([('We played',),('on the slide.',)],('We played on the slide.','Bọn tớ đã chơi cầu trượt.')),
   ([('I watered',),('the plants',),('with my teacher.',)],('I watered the plants with my teacher.','Tớ đã tưới cây cùng cô giáo.'))]),
  say([('What did you do yesterday?','Hôm qua bạn đã làm gì?'),('Yesterday, I painted a picture.','Hôm qua, tớ đã vẽ một bức tranh.'),('We played on the slide.','Bọn tớ đã chơi cầu trượt.')]),
  grow('math:number-after',('Six, seven, eight ... What number comes next? Put it in the box.','Sáu, bảy, tám ... Số tiếp theo là số mấy? Bé đặt vào ô trống nhé!'),[
   ('crayon-red',[6,7,8,None],[9,7,6],9,('Six, seven, eight, nine! Nine comes after eight.','Sáu, bảy, tám, chín! Sau tám là chín.')),
   ('crayon-blue',[3,None,5,6],[2,4,7],4,('Three, four, five, six! Four comes before five.','Ba, bốn, năm, sáu! Trước năm là bốn.'))]),
  count('math:add-10',[
   (('Momo painted three pictures. Pip painted five. How many pictures?','Momo đã vẽ ba bức tranh. Pip đã vẽ năm bức. Có tất cả mấy bức tranh nào?'),'crayon',8,[7,8,9],('Three and five make eight!','Ba thêm năm là tám!'),{'plus':5})],id='add'),
  count('math:take-10',[
   (('There were ten pencils. Momo gave four to friends. Tap them, then count what is left.','Có mười cái bút chì. Momo đã cho bạn bốn cái. Bé chạm vào chúng, rồi đếm xem còn mấy cái nào.'),'pencil',6,[6,5,7],('Ten take away four is six.','Mười bớt bốn còn sáu.'),{'minus':4})],id='take'),
  count('math:count-20',[
   (('How many books are in the school library? Tap and count.','Thư viện trường có mấy quyển sách? Bé chạm và đếm nhé.'),'book',19,[18,19,20],('Nineteen books!','Mười chín quyển sách!'))]),
 ],[],'2027.01.01-21',level=3,unit='u01')
