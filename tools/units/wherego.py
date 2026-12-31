from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-vehicles-u03','things-that-go',('On the Road, on the Water, in the Sky','Trên đường, dưới nước, trên trời'),
 ['Where does a {vehicle} go?','A {vehicle} goes on the {road / water / tracks}.','A plane flies in the sky.'],
 ['road','water','sky','tracks','goes','flies','car','train','boat','plane','balloon'],'road-water-sky',
 ("On the road, on the water, in the sky. Let's go! Bye-bye!",'Trên đường, dưới nước, trên trời. Mình đi thôi! Tạm biệt!'),
 [story([('wave','Hi! I am Momo. Things go on the road, on the water and in the sky!','Chào bạn! Tớ là Momo. Xe cộ đi trên đường, dưới nước và trên trời!'),
   ('car',[('pip','Where does a car go?','Ô tô đi ở đâu?'),('momo','A car goes on the road. Beep, beep!','Ô tô đi trên đường. Bíp, bíp!')]),
   ('train',[('pip','Where does a train go?','Tàu hoả đi ở đâu?'),('momo','A train goes on the tracks. Choo-choo!','Tàu hoả chạy trên đường ray. Xình xịch!')]),
   ('boat',[('pip','Can a boat go on the road?','Thuyền đi trên đường được không?'),('momo',"No! A boat goes on the water. It can't go on the road.",'Không! Thuyền đi trên nước. Thuyền không đi trên đường được.')]),
   ('plane',[('pip','What flies in the sky?','Cái gì bay trên trời?'),('momo','A plane flies in the sky, high above the clouds.','Máy bay bay trên trời, cao trên những đám mây.')]),
   ('happy',"Road, water, sky. Let's go!",'Đường bộ, dưới nước, trên trời. Mình đi thôi!')]),
  pick('pick','listening:where-go',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('Which one goes on the water?','A boat goes on the water.'),['car','boat','train'],'boat'),
   (P('Which one flies in the sky?','A plane flies in the sky.'),['plane','bus','boat'],'plane'),
   (P('Which one goes on the tracks?','A train goes on the tracks.'),['car','train'],'train'),
   (P("Which one can't go on the water?","A bike can't go on the water. It goes on the road."),['boat','bike'],'bike')]),
  sort_act('logic:road-water-sky',('Where does it go? Put each one in the right place.','Xe này đi ở đâu? Bé đặt mỗi thứ vào đúng chỗ nhé!'),
   [('land','land',('on the road','trên đường')),('water','water',('on the water','dưới nước')),('sky','sky',('in the sky','trên trời'))],
   [('l1','car-mini','land',None),('l2','bike-mini','land',None),('w1','sailboat','water',None),('w2','canoe','water',None),('s1','plane-mini','sky',None),('s2','air-balloon','sky',None)],
   ('A car and a bike go on the road. A sailboat and a canoe go on the water. A plane and a balloon fly in the sky.',
    'Ô tô và xe đạp đi trên đường. Thuyền buồm và ca nô đi dưới nước. Máy bay và khinh khí cầu bay trên trời.')),
  missing('math:pattern-abc',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['car-mini','sailboat','plane-mini','car-mini','sailboat',None],['plane-mini','car-mini','sailboat'],'plane-mini',('Road, water, sky! Road, water, sky!','Đường, nước, trời! Đường, nước, trời!')),
   (['air-balloon','air-balloon','canoe','air-balloon',None,'canoe'],['canoe','air-balloon','bike-mini'],'air-balloon',('Balloon, balloon, canoe!','Khinh khí cầu, khinh khí cầu, ca nô!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('A boat',),('goes',),('on the water.','sailboat')],('A boat goes on the water.','Thuyền đi trên nước.')),
   ([('A plane',),('flies',),('in the sky.','plane-mini')],('A plane flies in the sky.','Máy bay bay trên trời.'))]),
  say([('A car goes on the road.','Ô tô đi trên đường.'),('A boat goes on the water.','Thuyền đi trên nước.'),
   ('A plane flies in the sky.','Máy bay bay trên trời.')]),
  count('math:count-10',[
   (('How many boats? Tap and count.','Bé chạm và đếm xem có mấy chiếc thuyền nào?'),'sailboat',7,[7,6,8],('Seven boats on the water!','Bảy chiếc thuyền trên mặt nước!')),
   (('How many cars? Tap and count.','Bé chạm và đếm xem có mấy chiếc ô tô nào?'),'car',10,[10,9,8],('Ten cars on the road! Beep, beep!','Mười chiếc ô tô trên đường! Bíp, bíp!'))]),
 ],[],'2026.12.31-23',level=2,unit='u03')
