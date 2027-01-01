from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L3-party-u01','festivals-fun',('What Did You Do at Tết?','Tết vừa rồi bạn đã làm gì?'),
 ['What did you do at Tết?','Before Tết, we cleaned our house together.','We visited Grandpa, and at night we watched the fireworks.'],
 ['Tết','before','cleaned','carried','visited','hugged','thanked','watched','fireworks','peach tree','red envelope'],'tet-memories',
 ('Happy New Year! I can\'t wait for the next Tết! Bye-bye!','Chúc mừng năm mới! Tớ mong Tết năm sau lắm! Tạm biệt nhé!'),
 [story([('tet-greet','Tết was last week. Let me tell you about it!','Tết vừa qua tuần trước. Để tớ kể bạn nghe nhé!'),
   ('toys-away',[('pip','What did you do before Tết?','Trước Tết Momo đã làm gì?'),('momo','Before Tết, we cleaned our house together.','Trước Tết, cả nhà tớ đã cùng dọn dẹp nhà cửa.')]),
   ('peach-blossom',[('pip','What did you carry home?','Momo đã mang gì về nhà?'),('momo','Dad and I carried home a pink peach tree.','Bố và tớ đã mang về một cây đào hồng.')]),
   ('grandpa-house',[('pip','Who did you visit?','Momo đã đi thăm ai?'),('momo','We visited Grandpa, and he hugged me.','Cả nhà tớ đã đi thăm ông, và ông đã ôm tớ.')]),
   ('get-envelope',[('pip','What did you say to Grandpa?','Momo đã nói gì với ông?'),('momo','I thanked Grandpa for my red envelope.','Tớ đã cảm ơn ông vì phong lì xì.')]),
   ('fireworks','At night, we watched the fireworks. What a happy Tết!','Buổi tối, cả nhà tớ đã xem pháo hoa. Tết vui quá!')]),
  pick('pick','listening:past',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What did you do before Tết?','We cleaned our house together.'),['fireworks','toys-away','peach-blossom'],'toys-away'),
   (P('What did you watch at night?','We watched the fireworks.'),['fireworks','grandpa-house'],'fireworks'),
   (P('Who did you visit?','We visited Grandpa.'),['get-envelope','grandpa-house','toys-away'],'grandpa-house'),
   (P('What did you carry home?','We carried home a pink peach tree.'),['peach-blossom','fireworks'],'peach-blossom')]),
  order('logic:order-4',('What did Momo do first? Tap the pictures in order.','Momo đã làm gì trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('toys-away','cleaned'),('peach-blossom','carried'),('grandpa-house','visited'),('fireworks','watched')],('First, we cleaned the house. Then, we carried home a peach tree. Then, we visited Grandpa. Finally, we watched the fireworks.','Đầu tiên cả nhà dọn nhà. Rồi mang cây đào về. Rồi đi thăm ông. Cuối cùng xem pháo hoa.'))]),
  build('grammar:past',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('Before Tết,',),('we cleaned',),('our house',),('together.',)],('Before Tết, we cleaned our house together.','Trước Tết, cả nhà tớ đã cùng dọn dẹp nhà cửa.')),
   ([('We visited',),('Grandpa,',),('and he hugged me.',)],('We visited Grandpa, and he hugged me.','Cả nhà tớ đã đi thăm ông, và ông đã ôm tớ.')),
   ([('At night,',),('we watched',),('the fireworks.',)],('At night, we watched the fireworks.','Buổi tối, cả nhà tớ đã xem pháo hoa.'))]),
  say([('What did you do at Tết?','Tết vừa rồi bạn đã làm gì?'),('We visited Grandpa.','Cả nhà tớ đã đi thăm ông.'),('At night, we watched the fireworks.','Buổi tối, cả nhà tớ đã xem pháo hoa.')]),
  grow('math:skip-count',('Two, four, six ... What comes next? Put it in the box.','Hai, bốn, sáu ... Tiếp theo là gì? Bé đặt vào ô trống nhé!'),[
   ('present',[2,4,6,None],[7,8,9],8,('Two, four, six, eight! We count by twos.','Hai, bốn, sáu, tám! Mình đếm cách hai.')),
   ('balloon-red',[1,3,None,7],[4,5,6],5,('One, three, five, seven! It grows by two.','Một, ba, năm, bảy! Mỗi lần thêm hai.'))]),
  count('math:add-10',[
   (('Momo got four red envelopes. Then she got five more. How many red envelopes?','Momo được bốn phong lì xì. Rồi được thêm năm phong nữa. Có mấy phong lì xì nào?'),'envelope',9,[8,9,10],('Four and five make nine!','Bốn thêm năm là chín!'),{'plus':5})],id='add'),
  count('math:take-10',[
   (('There were eight lanterns. The wind blew three away! Tap them, then count what is left.','Có tám chiếc đèn lồng. Gió đã thổi bay ba chiếc! Bé chạm vào chúng, rồi đếm xem còn mấy chiếc nào.'),'lantern',5,[4,5,6],('Eight take away three is five.','Tám bớt ba còn năm.'),{'minus':3})],id='take'),
  count('math:count-20',[
   (('Count the red envelopes on the peach tree! Tap and count.','Bé đếm phong lì xì trên cây đào nhé! Chạm và đếm nào.'),'envelope',20,[20,19,18],('Twenty red envelopes! Happy New Year!','Hai mươi phong lì xì! Chúc mừng năm mới!'))]),
 ],[],'2027.01.01-22',level=3,unit='u01')
