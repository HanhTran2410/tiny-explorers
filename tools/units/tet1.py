from lib import *
write_unit('L1-party-u02','festivals-fun',('Happy New Year!','Chúc mừng năm mới!'),
 ['Happy New Year!','I get a red envelope.','We eat {food}.'],
 ['Happy New Year','red envelope','peach flowers','rice cake','new','red','pink'],'tet',
 ('Happy New Year to you and your family! Bye-bye!','Chúc bạn và gia đình năm mới vui vẻ! Tạm biệt!'),
 [story([('tet-greet','Happy New Year! I am Momo.','Chúc mừng năm mới! Tớ là Momo.'),
   ('peach-blossom','I see pink peach flowers.','Tớ thấy hoa đào màu hồng.'),
   ('rice-cake','We eat a rice cake. Yummy!','Cả nhà ăn bánh chưng. Ngon quá!'),
   ('get-envelope','I get a red envelope. Thank you!','Tớ được lì xì. Con cảm ơn ạ!'),
   ('lantern','I see a red lantern.','Tớ thấy đèn lồng đỏ.'),
   ('happy','Happy New Year, everyone!','Chúc mừng năm mới cả nhà!')]),
  pick('pick','vocab:tet',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ('I get a red envelope.',['rice-cake','get-envelope'],'get-envelope'),
   ('I see pink peach flowers.',['peach-blossom','lantern'],'peach-blossom'),
   ('We eat a rice cake.',['rice-cake','red-envelope'],'rice-cake'),
   ('Happy New Year!',['tet-greet','peach-blossom'],'tet-greet')]),
  say([('Happy New Year!','Chúc mừng năm mới!'),('I get a red envelope.','Tớ được lì xì.'),('I see pink peach flowers.','Tớ thấy hoa đào màu hồng.')]),
  odd('math:color-sort',('Which one is not red?','Hình nào không phải màu đỏ?'),[
   ([('heart','red'),('heart','red'),('heart','yellow')],'c',('This heart is yellow. It is not red.','Trái tim này màu vàng. Không phải màu đỏ.')),
   ([('star','red'),('star','pink'),('star','red'),('star','red')],'b',('This star is pink. The others are red.','Ngôi sao này màu hồng. Mấy ngôi sao kia màu đỏ.'))]),
  count('math:count-5',[
   (('How many red envelopes? Tap and count.','Bé chạm và đếm xem có mấy phong bao lì xì nào?'),'envelope',5,[5,4,3],('Five red envelopes! Happy New Year!','Năm phong bao lì xì! Chúc mừng năm mới!')),
   (('How many lanterns? Tap and count.','Bé chạm và đếm xem có mấy chiếc đèn lồng nào?'),'lantern',4,[3,4,5],('Four red lanterns!','Bốn chiếc đèn lồng đỏ!'))]),
  nextrow([
   ([('circle','red'),('star','yellow'),('circle','red'),('star','yellow')],[('star','yellow'),('circle','red'),('heart','pink')],'b',('Red, yellow, red, yellow, red!','Đỏ, vàng, đỏ, vàng, đỏ!')),
   ([('heart','red'),('heart','red'),('star','yellow'),('heart','red'),('heart','red')],[('heart','red'),('star','yellow'),('circle','blue')],'b',('Heart, heart, star! Heart, heart, star!','Tim, tim, sao! Tim, tim, sao!'))]),
 ],[],'2026.12.31-11',level=1,unit='u02')
