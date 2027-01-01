from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
A=['S.#.....',
   '..#.##.#',
   '#...#..G']
write_unit('L3-vehicles-u01','things-that-go',('We Take the Bus to Visit Grandpa','Đi xe buýt thăm ông'),
 ['We wait at the bus stop, and then we take the bus.','Three people get on, and two people get off.','We take the bus to visit Grandpa.'],
 ['bus stop','wait','take the bus','get on','get off','window','visit','Grandpa','far away','people'],'visit-grandpa',
 ('I love visiting my grandpa. See you next time! Bye-bye!','Tớ thích đi thăm ông lắm. Hẹn gặp lại lần sau nhé! Tạm biệt!'),
 [story([('wave','Today Mom and I visit Grandpa. He lives far away.','Hôm nay mẹ và tớ đi thăm ông. Nhà ông ở xa lắm.'),
   ('bus-stop',[('pip','How do you go to Grandpa\'s house?','Momo đến nhà ông bằng gì?'),('momo','We wait at the bus stop, and then we take the bus.','Chúng tớ đợi ở bến xe buýt, rồi lên xe buýt.')]),
   ('go-bus',[('pip','What do you see from the bus?','Từ xe buýt Momo thấy gì?'),('momo','I look out of the window. I see the sun and the hills.','Tớ nhìn qua cửa sổ. Tớ thấy mặt trời và những ngọn đồi.')]),
   ('bus-people',[('pip','Look, the bus stops!','Nhìn kìa, xe buýt dừng rồi!'),('momo','Three people get on, and two people get off.','Ba người lên xe, và hai người xuống xe.')]),
   ('grandpa-house',[('pip','Who is waiting for you?','Ai đang đợi Momo thế?'),('momo','Grandpa is waiting for us at the door!','Ông đang đợi chúng tớ ở cửa!')]),
   ('happy','We take the bus to visit Grandpa. I love my grandpa!','Chúng tớ đi xe buýt đến thăm ông. Tớ yêu ông lắm!')]),
  pick('pick','listening:trip',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('Where do you wait?','We wait at the bus stop.'),['go-bus','bus-stop','grandpa-house'],'bus-stop'),
   (P('Who is waiting at the door?','Grandpa is waiting for us at the door.'),['grandpa-house','bus-people'],'grandpa-house'),
   (P('What do you see?','I look out of the window.'),['bus-stop','go-bus'],'go-bus'),
   (P('What happens at the bus stop?','Three people get on, and two people get off.'),['bus-people','grandpa-house','bus-stop'],'bus-people')]),
  order('logic:order-4',('What happens first? Tap the pictures in order.','Chuyện gì xảy ra trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('bus-stop','wait'),('go-bus','bus'),('bus-people','stop'),('grandpa-house','Grandpa')],('First, we wait at the bus stop. Then, we take the bus. Finally, we visit Grandpa.','Đầu tiên chúng tớ đợi xe. Rồi chúng tớ đi xe buýt. Cuối cùng chúng tớ thăm ông.')),
   ([('go-bus','bus'),('grandpa-house','Grandpa')],('We take the bus, and then we see Grandpa.','Chúng tớ đi xe buýt, rồi gặp ông.'))]),
  build('grammar:to-visit',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('We take',),('the bus',),('to visit',),('Grandpa.',)],('We take the bus to visit Grandpa.','Chúng tớ đi xe buýt đến thăm ông.')),
   ([('We wait',),('at the bus stop.',)],('We wait at the bus stop.','Chúng tớ đợi ở bến xe buýt.')),
   ([('Three people',),('get on',),('the bus.',)],('Three people get on the bus.','Ba người lên xe buýt.'))]),
  say([('We wait at the bus stop.','Chúng tớ đợi ở bến xe buýt.'),('We take the bus to visit Grandpa.','Chúng tớ đi xe buýt đến thăm ông.'),('Three people get on the bus.','Ba người lên xe buýt.')]),
  maze('maze','math:maze',('Help Momo walk from the bus stop to Grandpa\'s house.','Bé giúp Momo đi từ bến xe đến nhà ông nhé!'),[
   (A,'grandpa-house',('We are here! Hello, Grandpa!','Đến nơi rồi! Cháu chào ông ạ!'))]),
  count('math:add-10',[
   (('Four people are on the bus. Three more people get on. How many people now?','Trên xe có bốn người. Thêm ba người lên xe. Giờ có mấy người nào?'),'family',7,[6,7,8],('Four and three make seven!','Bốn thêm ba là bảy!'),{'plus':3})],id='add'),
  count('math:take-10',[
   (('Nine people are on the bus. Four people get off. Tap them, then count who is left.','Trên xe có chín người. Bốn người xuống xe. Bé chạm vào họ, rồi đếm xem còn mấy người nào.'),'family',5,[5,4,6],('Nine take away four is five.','Chín bớt bốn còn năm.'),{'minus':4})],id='take'),
  count('math:count-20',[
   (('So many cars on the road! Tap and count.','Thật nhiều ô tô trên đường! Bé chạm và đếm nhé.'),'car',15,[14,15,16],('Fifteen cars!','Mười lăm chiếc ô tô!'))]),
 ],[],'2027.01.01-17',level=3,unit='u01')
