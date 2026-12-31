from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-party-u03','festivals-fun',('Happy Birthday, Momo!','Chúc mừng sinh nhật Momo!'),
 ['How old are you? I am four years old.','I close my eyes and make a wish.','I blow out the candles.'],
 ['birthday','how old','years old','cake','candle','wish','blow out','present','open','sing'],'birthday',
 ('Thank you for coming to my birthday party! Bye-bye!','Cảm ơn bạn đã đến dự sinh nhật tớ! Tạm biệt nhé!'),
 [story([('wave','Hi! I am Momo. Today is my birthday!','Chào bạn! Tớ là Momo. Hôm nay là sinh nhật tớ!'),
   ('birthday-four',[('pip','Happy birthday, Momo! How old are you?','Chúc mừng sinh nhật Momo! Momo mấy tuổi rồi?'),('momo','Thank you! I am four years old today.','Cảm ơn cậu! Hôm nay tớ bốn tuổi.')]),
   ('make-wish',[('pip','Look at the cake! What do you do now?','Nhìn cái bánh kìa! Giờ Momo làm gì?'),('momo','I close my eyes and make a wish.','Tớ nhắm mắt lại và ước một điều.')]),
   ('blow-candles',[('pip','Blow, Momo, blow!','Thổi đi Momo, thổi đi!'),('momo','I blow out the candles. Whoosh! One, two, three, four!','Tớ thổi tắt nến. Phù! Một, hai, ba, bốn!')]),
   ('give-present',[('pip','This present is for you, Momo!','Món quà này tặng Momo đấy!'),('momo','Thank you, Pip! Can I open it now?','Cảm ơn Pip! Tớ mở bây giờ được không?')]),
   ('party','We sing Happy Birthday together!','Mọi người cùng hát Chúc mừng sinh nhật!')]),
  pick('pick','listening:birthday',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('How old are you?','I am four years old.'),['make-wish','birthday-four','give-present'],'birthday-four'),
   (P('What do you do now?','I blow out the candles. Whoosh!'),['blow-candles','make-wish'],'blow-candles'),
   (P('What do you do with your eyes closed?','I close my eyes and make a wish.'),['blow-candles','make-wish'],'make-wish'),
   (P('What does Pip give you?','Pip gives me a present.'),['birthday-four','give-present','blow-candles'],'give-present')]),
  order('logic:birthday-order',('What happens first? Tap the pictures in order.','Chuyện gì xảy ra trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('make-wish','wish'),('blow-candles','blow'),('give-present','present')],('I make a wish, I blow out the candles, and then I open my present.','Tớ ước, tớ thổi nến, rồi tớ mở quà.')),
   ([('make-wish','wish'),('blow-candles','blow')],('First I make a wish, and then I blow out the candles.','Tớ ước trước, rồi tớ thổi nến.'))]),
  missing('math:pattern-abc',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['balloon-red','balloon-blue','balloon-red','balloon-blue',None,'balloon-blue'],['balloon-blue','balloon-red','present'],'balloon-red',('Red, blue, red, blue!','Đỏ, xanh, đỏ, xanh!')),
   (['balloon-red','balloon-blue','present','balloon-red',None,'present'],['present','balloon-red','balloon-blue'],'balloon-blue',('Red balloon, blue balloon, present!','Bóng đỏ, bóng xanh, hộp quà!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('I am',),('four',),('years old.',)],('I am four years old.','Tớ bốn tuổi.')),
   ([('I blow out',),('the candles',),('on my cake.',)],('I blow out the candles on my cake.','Tớ thổi tắt nến trên bánh của tớ.'))]),
  say([('Happy birthday!','Chúc mừng sinh nhật!'),('I am four years old.','Tớ bốn tuổi.'),('I close my eyes and make a wish.','Tớ nhắm mắt lại và ước một điều.')]),
  count('math:count-10',[
   (('How many balloons? Tap and count.','Bé chạm và đếm xem có mấy quả bóng bay nào?'),'balloon',8,[8,9,7],('Eight balloons for the party!','Tám quả bóng bay cho bữa tiệc!')),
   (('How many presents? Tap and count.','Bé chạm và đếm xem có mấy hộp quà nào?'),'gift',7,[7,6,8],('Seven presents for Momo!','Bảy hộp quà cho Momo!'))]),
 ],[],'2027.01.01-8',level=2,unit='u03')
