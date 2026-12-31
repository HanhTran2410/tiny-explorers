from lib import *
write_unit('L2-vehicles-u02','things-that-go',('Stop and Go','Dừng lại và đi'),
 ['The light is {color}, so the car {action}.','I look left and right, and then I cross the road.'],
 ['light','red','yellow','green','stop','go','slow down','car','road','cross','left','right'],'stop-go',
 ('Red means stop, and green means go. Bye-bye!','Đèn đỏ là dừng, đèn xanh là đi. Tạm biệt!'),
 [story([('wave','Hi! I am Momo. Look at the cars on the road!','Chào bạn! Tớ là Momo. Nhìn những chiếc xe trên đường kìa!'),
   ('light-red',[('pip','Why does the car stop?','Sao xe lại dừng thế?'),('momo','The light is red, so the car stops.','Đèn đỏ, nên xe dừng lại.')]),
   ('light-yellow',[('pip','Now the light is yellow!','Giờ đèn vàng rồi!'),('momo','The light is yellow, so the car slows down.','Đèn vàng, nên xe đi chậm lại.')]),
   ('light-green',[('pip','Look! The car goes!','Nhìn kìa! Xe đi rồi!'),('momo','The light is green, so the car goes.','Đèn xanh, nên xe đi.')]),
   ('cross-road',[('pip','How do you cross the road?','Momo qua đường thế nào?'),('momo','I look left and right, and then I cross the road.','Tớ nhìn trái, nhìn phải, rồi tớ qua đường.')]),
   ('happy','Red means stop. Green means go. I am safe on the road!','Đỏ là dừng. Xanh là đi. Tớ đi đường an toàn!')]),
  pick('pick','listening:stop-go',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ([('pip','What color is the light?'),('momo','The light is red, so the car stops.')],['light-green','light-red'],'light-red'),
   ([('pip','What color is the light?'),('momo','The light is green, so the car goes.')],['light-green','light-yellow'],'light-green'),
   ([('pip','What color is the light?'),('momo','The light is yellow, so the car slows down.')],['light-yellow','light-red'],'light-yellow'),
   ([('pip','What do you do?'),('momo','I look left and right, and then I cross the road.')],['light-green','cross-road'],'cross-road')]),
  order('math:sequence',('What comes first? Tap the lights in order.','Đèn nào sáng trước? Bé chạm các đèn theo thứ tự nhé!'),[
   ([('light-green','green, go'),('light-yellow','yellow, slow down'),('light-red','red, stop')],
    ('First the light is green, then yellow, then red.','Đầu tiên đèn xanh, rồi đèn vàng, sau đó đèn đỏ.'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('The light is red,','red-light'),('so the car',),('stops.',)],('The light is red, so the car stops.','Đèn đỏ, nên xe dừng lại.')),
   ([('The light is green,','green-light'),('so the car',),('goes.',)],('The light is green, so the car goes.','Đèn xanh, nên xe đi.'))]),
  say([('The light is red, so the car stops.','Đèn đỏ, nên xe dừng lại.'),('The light is green, so the car goes.','Đèn xanh, nên xe đi.'),
   ('I look left and right, and then I cross the road.','Tớ nhìn trái, nhìn phải, rồi tớ qua đường.')]),
  missing('math:pattern-missing',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['red-light','green-light',None,'green-light','red-light','green-light'],['green-light','red-light','yellow-light'],'red-light',
    ('Red, green, red, green, red, green! The red light was missing.','Đỏ, xanh, đỏ, xanh, đỏ, xanh! Còn thiếu đèn đỏ.')),
   (['green-light','yellow-light','red-light','green-light',None,'red-light'],['red-light','yellow-light','green-light'],'yellow-light',
    ('Green, yellow, red, green, yellow, red! The yellow light was missing.','Xanh, vàng, đỏ, xanh, vàng, đỏ! Còn thiếu đèn vàng.'))]),
  maze('maze','math:maze',('Help Momo get to school. Stay on the path!','Bé giúp Momo đến trường nhé. Đi đúng đường nha!'),[
   (['S.###','#.#..','#...#','###.G'],'school',('I cross the road and walk to school.','Tớ qua đường và đi bộ đến trường.')),
   (['S..#..','#.##.#','#....#','##.#..','...#.G'],'school',('I am at school. I am safe!','Tớ đến trường rồi. Tớ an toàn!'))]),
  count('math:count-10',[
   (('How many cars stop at the red light? Tap and count.','Bé chạm và đếm xem có mấy chiếc xe dừng đèn đỏ nào?'),'car',8,[8,7,9],('Eight cars stop at the red light.','Tám chiếc xe dừng đèn đỏ.')),
   (('How many bikes? Tap and count.','Bé chạm và đếm xem có mấy chiếc xe đạp nào?'),'bike',10,[10,9,8],('Ten bikes! One, two, three, four, five, six, seven, eight, nine, ten.','Mười chiếc xe đạp! Một, hai, ba, bốn, năm, sáu, bảy, tám, chín, mười.'))]),
 ],[],'2026.12.31-3',level=2,unit='u02')
