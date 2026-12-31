from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-weather-u03','clothes-weather',('After the Rain','Sau cơn mưa'),
 ['It stops raining.','I jump in the puddles.','I see a rainbow!'],
 ['stop','raining','puddle','jump','splash','rainbow','snail','leaf','after','look up'],'rainbow',
 ('After the rain, there is a rainbow. Bye-bye!','Sau cơn mưa là cầu vồng. Tạm biệt nhé!'),
 [story([('wave','Hi! I am Momo. It is raining today. Let us wait and see!','Chào bạn! Tớ là Momo. Hôm nay trời mưa. Mình chờ xem nhé!'),
   ('rainy',[('pip','Is it still raining?','Trời vẫn mưa à?'),('momo','Yes, it is raining. I wear my boots and wait.','Ừ, trời đang mưa. Tớ đi ủng và chờ.')]),
   ('puddle-jump',[('pip','The rain stops! What do you do?','Tạnh mưa rồi! Momo làm gì?'),('momo','It stops raining. I jump in the puddles. Splash!','Trời tạnh mưa. Tớ nhảy vào vũng nước. Tõm!')]),
   ('see-rainbow',[('pip','Look up! What do you see?','Nhìn lên kìa! Momo thấy gì?'),('momo','I see a rainbow! Red, orange, yellow, green, blue and purple.','Tớ thấy cầu vồng! Đỏ, cam, vàng, xanh lá, xanh dương và tím.')]),
   ('snail-leaf',[('pip','Who is on the leaf?','Ai ở trên chiếc lá thế?'),('momo','A little snail! Snails come out after the rain.','Một chú ốc sên nhỏ! Ốc sên bò ra sau cơn mưa.')]),
   ('happy','After the rain, there is a rainbow!','Sau cơn mưa là cầu vồng!')]),
  pick('pick','listening:after-rain',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What do you see?','I see a rainbow!'),['puddle-jump','see-rainbow','rainy'],'see-rainbow'),
   (P('What do you do?','I jump in the puddles. Splash!'),['puddle-jump','snail-leaf'],'puddle-jump'),
   (P('Is it still raining?','Yes, it is raining.'),['see-rainbow','rainy'],'rainy'),
   (P('Who is on the leaf?','A little snail is on the leaf.'),['snail-leaf','puddle-jump','see-rainbow'],'snail-leaf')]),
  order('logic:rain-order',('What happens first? Tap the pictures in order.','Chuyện gì xảy ra trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('rainy','rain'),('puddle-jump','splash'),('see-rainbow','rainbow')],('It rains, then I jump in the puddles, and then I see a rainbow.','Trời mưa, rồi tớ nhảy vũng nước, rồi tớ thấy cầu vồng.')),
   ([('rainy','rain'),('snail-leaf','snail')],('It rains, and then the snail comes out.','Trời mưa, rồi ốc sên bò ra.'))]),
  missing('math:pattern-abc',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['paint-red','paint-yellow','paint-green','paint-red','paint-yellow',None],['paint-green','paint-red','paint-yellow'],'paint-green',('Red, yellow, green! Like a rainbow!','Đỏ, vàng, xanh! Như cầu vồng!')),
   (['crayon-blue','crayon-blue','crayon-red','crayon-blue',None,'crayon-red'],['crayon-red','crayon-blue','crayon-yellow'],'crayon-blue',('Blue, blue, red! Blue, blue, red!','Xanh, xanh, đỏ! Xanh, xanh, đỏ!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('It stops raining,',),('and I see',),('a rainbow.',)],('It stops raining, and I see a rainbow.','Trời tạnh mưa, và tớ thấy cầu vồng.')),
   ([('I jump',),('in the',),('puddles.',)],('I jump in the puddles.','Tớ nhảy vào vũng nước.'))]),
  say([('It stops raining.','Trời tạnh mưa.'),('I jump in the puddles. Splash!','Tớ nhảy vào vũng nước. Tõm!'),('I see a rainbow!','Tớ thấy cầu vồng!')]),
  count('math:count-10',[
   (('How many snails? Tap and count.','Bé chạm và đếm xem có mấy chú ốc sên nào?'),'snail',7,[7,6,8],('Seven snails after the rain!','Bảy chú ốc sên sau cơn mưa!')),
   (('How many butterflies? Tap and count.','Bé chạm và đếm xem có mấy con bướm nào?'),'butterfly',9,[9,10,8],('Nine butterflies under the rainbow!','Chín con bướm dưới cầu vồng!'))]),
 ],[],'2027.01.01-3',level=2,unit='u03')
