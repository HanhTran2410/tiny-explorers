from lib import *
write_unit('L2-body-u01','me-and-my-body',('I Wash My Hands','Tớ rửa tay'),
 ['I {do} before I {do}.','I {do} after I {do}.','What do you do before you {do}?'],
 ['wash','hands','brush','teeth','take a bath','before','after','go to bed','clean','healthy'],'clean-hands',
 ('Wash your hands, brush your teeth, and stay healthy. Bye-bye!','Rửa tay, đánh răng để luôn khoẻ mạnh nhé. Tạm biệt!'),
 [story([('wave','Hi! I am Momo. I keep my body clean and healthy!','Chào bạn! Tớ là Momo. Tớ giữ cơ thể sạch sẽ và khoẻ mạnh!'),
   ('wash-hands',[('pip','What are you doing, Momo?','Momo đang làm gì thế?'),('momo','I am washing my hands. I wash my hands before I eat.','Tớ đang rửa tay. Tớ rửa tay trước khi ăn.')]),
   ('eat',[('pip','Yummy! Can I eat too?','Ngon quá! Tớ ăn cùng được không?'),('momo','Yes! But wash your hands first, Pip.','Được chứ! Nhưng Pip rửa tay trước đã nhé.')]),
   ('take-bath',[('pip','Splash! What are you doing now?','Tõm! Giờ Momo làm gì thế?'),('momo','I take a bath after I play.','Tớ tắm sau khi chơi.')]),
   ('brush-teeth',[('pip','What do you do before you go to bed?','Trước khi đi ngủ Momo làm gì?'),('momo','I brush my teeth before I go to bed.','Tớ đánh răng trước khi đi ngủ.')]),
   ('sleepy','Good night! My body is clean and happy.','Chúc ngủ ngon! Cơ thể tớ sạch sẽ và vui vẻ.')]),
  pick('pick','listening:before',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ([('pip','What do you do before you eat?'),('momo','I wash my hands before I eat.')],['take-bath','wash-hands'],'wash-hands'),
   ([('pip','What do you do before you go to bed?'),('momo','I brush my teeth before I go to bed.')],['brush-teeth','eat'],'brush-teeth'),
   ([('pip','What do you do after you play?'),('momo','I take a bath after I play.')],['take-bath','sleepy'],'take-bath'),
   ([('pip','What do you do after you wash your hands?'),('momo','I eat after I wash my hands.')],['eat','brush-teeth'],'eat')]),
  order('math:sequence',('What comes first? Tap the pictures in order.','Việc nào làm trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('wash-hands','wash my hands'),('eat','eat'),('brush-teeth','brush my teeth')],('First I wash my hands, then I eat, then I brush my teeth.','Đầu tiên tớ rửa tay, rồi tớ ăn, sau đó tớ đánh răng.')),
   ([('jump','play'),('take-bath','take a bath'),('sleepy','go to bed')],('First I play, then I take a bath, now I go to bed.','Đầu tiên tớ chơi, rồi tớ tắm, giờ tớ đi ngủ.'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('I wash my hands',),('before',),('I eat.',)],('I wash my hands before I eat.','Tớ rửa tay trước khi ăn.')),
   ([('I brush my teeth',),('before',),('I go to bed.',)],('I brush my teeth before I go to bed.','Tớ đánh răng trước khi đi ngủ.'))]),
  say([('I wash my hands before I eat.','Tớ rửa tay trước khi ăn.'),('I brush my teeth before I go to bed.','Tớ đánh răng trước khi đi ngủ.'),
   ('I take a bath after I play.','Tớ tắm sau khi chơi.')]),
  puzzle('puzzle','math:puzzle',('Put the picture back together.','Bé ghép lại bức tranh nhé!'),[
   ('take-bath',3,('I take a bath after I play.','Tớ tắm sau khi chơi.')),
   ('wash-hands',4,('I wash my hands before I eat.','Tớ rửa tay trước khi ăn.'))]),
  count('math:count-10',[
   (('How many rubber ducks? Tap and count.','Bé chạm và đếm xem có mấy con vịt cao su nào?'),'rubber-duck',8,[8,7,9],('Eight rubber ducks in my bath!','Tám con vịt cao su trong bồn tắm của tớ!')),
   (('How many toothbrushes? Tap and count.','Bé chạm và đếm xem có mấy cái bàn chải nào?'),'toothbrush',10,[10,9,8],('Ten toothbrushes! One, two, three, four, five, six, seven, eight, nine, ten.','Mười cái bàn chải! Một, hai, ba, bốn, năm, sáu, bảy, tám, chín, mười.'))]),
 ],[],'2026.12.30-5',level=2,unit='u01')
