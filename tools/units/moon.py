from lib import *
Q='What do we do at Mid-Autumn Festival?'
P=lambda a:[('pip',Q),('momo',a)]
write_unit('L2-party-u01','festivals-fun',('Mid-Autumn Festival','Tết Trung thu'),
 ['At Mid-Autumn Festival, we {verb} {things}.','I see a big, round moon.'],
 ['Mid-Autumn Festival','moon','round','bright','lantern','carry','mooncake','drum','boom'],'mid-autumn',
 ('Happy Mid-Autumn Festival! Bye-bye!','Trung thu vui vẻ! Tạm biệt nhé!'),
 [story([('wave','Hi! I am Momo. Today is Mid-Autumn Festival!','Chào bạn! Tớ là Momo. Hôm nay là Tết Trung thu!'),
   ('full-moon',[('pip','What do you see in the sky, Momo?','Momo thấy gì trên trời thế?'),('momo','I see a big, round moon. It is so bright!','Tớ thấy ông trăng to và tròn. Sáng quá!')]),
   ('carry-lantern',[('pip',Q,'Tết Trung thu mình làm gì nhỉ?'),('momo','At Mid-Autumn Festival, we carry lanterns.','Tết Trung thu, chúng mình rước đèn.')]),
   ('eat-mooncake',[('pip','What are you eating, Momo?','Momo đang ăn gì thế?'),('momo','I am eating a mooncake. We eat mooncakes at Mid-Autumn Festival.','Tớ đang ăn bánh trung thu. Tết Trung thu chúng mình ăn bánh trung thu.')]),
   ('play-drum',[('pip','Listen! What is that sound?','Nghe kìa! Tiếng gì thế?'),('momo','We play the drum. Boom, boom, boom!','Chúng mình đánh trống. Tùng, tùng, tùng!')]),
   ('lantern','My star lantern glows in the night.','Đèn ông sao của tớ sáng lung linh trong đêm.'),
   ('happy','Happy Mid-Autumn Festival!','Trung thu vui vẻ!')]),
  pick('pick','listening:festival',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('We carry lanterns.'),['eat-mooncake','carry-lantern'],'carry-lantern'),
   (P('We eat mooncakes.'),['eat-mooncake','play-drum'],'eat-mooncake'),
   (P('We look at the big, round moon.'),['full-moon','carry-lantern'],'full-moon'),
   (P('We play the drum. Boom, boom!'),['full-moon','play-drum'],'play-drum')]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('At Mid-Autumn Festival,',),('we carry',),('lanterns.',)],('At Mid-Autumn Festival, we carry lanterns.','Tết Trung thu, chúng mình rước đèn.')),
   ([('At Mid-Autumn Festival,',),('we eat',),('mooncakes.',)],('At Mid-Autumn Festival, we eat mooncakes.','Tết Trung thu, chúng mình ăn bánh trung thu.'))]),
  say([('At Mid-Autumn Festival, we carry lanterns.','Tết Trung thu, chúng mình rước đèn.'),
   ('We eat mooncakes and look at the big, round moon.','Chúng mình ăn bánh trung thu và ngắm ông trăng to tròn.'),
   ('We play the drum. Boom, boom!','Chúng mình đánh trống. Tùng, tùng!')]),
  dict(nextrow([
   ([('star','red'),('circle','yellow'),('circle','yellow'),('star','red'),('circle','yellow')],[('star','red'),('circle','yellow'),('heart','pink')],'b',
    ('Lantern, moon, moon, lantern, moon, moon!','Đèn, trăng, trăng, đèn, trăng, trăng!')),
   ([('star','red'),('star','red'),('circle','yellow'),('circle','yellow'),('star','red')],[('circle','yellow'),('heart','pink'),('star','red')],'c',
    ('Star, star, circle, circle, star, star!','Sao, sao, tròn, tròn, sao, sao!'))]),skill='math:pattern-abb'),
  puzzle('puzzle','math:puzzle',('Put the picture back together.','Bé ghép lại bức tranh nhé!'),[
   ('full-moon',3,('I see a big, round moon.','Tớ thấy ông trăng to và tròn.')),
   ('carry-lantern',4,('At Mid-Autumn Festival, we carry lanterns.','Tết Trung thu, chúng mình rước đèn.'))]),
  count('math:count-10',[
   (('How many mooncakes? Tap and count.','Bé chạm và đếm xem có mấy cái bánh trung thu nào?'),'mooncake',7,[7,8,6],('Seven mooncakes! Yummy!','Bảy cái bánh trung thu! Ngon quá!')),
   (('How many lanterns? Tap and count.','Bé chạm và đếm xem có mấy chiếc đèn ông sao nào?'),'lantern',10,[10,8,9],('Ten lanterns! One, two, three, four, five, six, seven, eight, nine, ten.','Mười chiếc đèn ông sao! Một, hai, ba, bốn, năm, sáu, bảy, tám, chín, mười.'))]),
 ],[],'2026.12.30-4',level=2,unit='u01')
