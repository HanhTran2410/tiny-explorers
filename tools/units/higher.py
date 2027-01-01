from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L3-play-u01','playground',('I Can Swing Higher Than My Brother','Tớ đánh đu cao hơn em trai'),
 ['I can swing higher than my little brother.','I can jump rope ten times!','I am first, Pip is second, and my brother is third.'],
 ['swing','higher than','little brother','jump rope','times','race','ready, set, go','first','second','third'],'higher',
 ('Playing together is the most fun! Bye-bye!','Chơi cùng nhau là vui nhất! Tạm biệt nhé!'),
 [story([('wave','Let\'s go to the playground with my little brother!','Mình cùng em trai tớ ra sân chơi nhé!'),
   ('swing-higher',[('pip','Who swings higher?','Ai đánh đu cao hơn?'),('momo','I can swing higher than my little brother.','Tớ đánh đu cao hơn em trai tớ.')]),
   ('jump-rope',[('pip','What can you do?','Momo làm được gì nào?'),('momo','I can jump rope. One, two, three ... ten times!','Tớ nhảy dây được. Một, hai, ba ... mười lần!')]),
   ('race-run',[('pip','Let\'s run a race!','Mình thi chạy nhé!'),('momo','Ready, set, go! We run very fast.','Chuẩn bị, sẵn sàng, chạy! Bọn tớ chạy thật nhanh.')]),
   ('podium',[('pip','Who is first?','Ai về nhất?'),('momo','I am first, Pip is second, and my brother is third.','Tớ về nhất, Pip về nhì, và em trai tớ về ba.')]),
   ('clap','We all play together. We are all winners!','Tất cả cùng chơi với nhau. Ai cũng giỏi cả!')]),
  pick('pick','listening:ordinal',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('Who swings higher?','I can swing higher than my little brother.'),['jump-rope','swing-higher','podium'],'swing-higher'),
   (P('Who is first?','I am first, and Pip is second.'),['podium','race-run'],'podium'),
   (P('How many times can you jump?','I can jump rope ten times!'),['swing-higher','jump-rope'],'jump-rope'),
   (P('What do you say?','Ready, set, go!'),['race-run','podium','jump-rope'],'race-run')]),
  grow('math:pattern-grow',('One, two, three ... What comes next? Put it in the box.','Một, hai, ba ... Tiếp theo là gì? Bé đặt vào ô trống nhé!'),[
   ('ball',[1,2,3,None],[4,2,5],4,('One, two, three, four balls! It grows by one.','Một, hai, ba, bốn quả bóng! Mỗi lần thêm một.')),
   ('balloon-red',[1,2,None,4],[3,1,5],3,('One, two, three, four balloons!','Một, hai, ba, bốn quả bóng bay!'))]),
  build('grammar:compare',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('I can swing',),('higher than',),('my little brother.',)],('I can swing higher than my little brother.','Tớ đánh đu cao hơn em trai tớ.')),
   ([('I am first,',),('Pip is second,',),('and my brother is third.',)],('I am first, Pip is second, and my brother is third.','Tớ về nhất, Pip về nhì, và em trai tớ về ba.')),
   ([('I can jump rope',),('ten times!',)],('I can jump rope ten times!','Tớ nhảy dây được mười lần!'))]),
  say([('I can swing higher than my brother.','Tớ đánh đu cao hơn em trai.'),('Ready, set, go!','Chuẩn bị, sẵn sàng, chạy!'),('I am first, and Pip is second.','Tớ về nhất, và Pip về nhì.')]),
  count('math:add-10',[
   (('Five kids are on the slide. Four more kids come. How many kids now?','Có năm bạn ở cầu trượt. Thêm bốn bạn nữa đến. Giờ có mấy bạn nào?'),'family',9,[8,9,10],('Five and four make nine!','Năm thêm bốn là chín!'),{'plus':4})],id='add'),
  count('math:take-10',[
   (('There are seven kites in the sky. Two kites fall down! Tap them, then count what is left.','Trên trời có bảy con diều. Hai con rơi xuống! Bé chạm vào chúng, rồi đếm xem còn mấy con nào.'),'kite',5,[5,6,4],('Seven take away two is five.','Bảy bớt hai còn năm.'),{'minus':2})],id='take'),
  count('math:count-20',[
   (('Momo jumps rope. Count the balls with Momo! Tap and count.','Momo nhảy dây. Bé đếm bóng cùng Momo nhé! Chạm và đếm nào.'),'soccer',20,[19,20,18],('Twenty! Wow, twenty balls!','Hai mươi! Oa, hai mươi quả bóng!'))]),
 ],[],'2027.01.01-18',level=3,unit='u01')
