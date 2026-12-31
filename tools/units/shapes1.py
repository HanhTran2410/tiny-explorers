from lib import *
write_unit('L1-school-u02','at-school',('Circle, Square','Hình tròn, hình vuông'),
 ['It is a {shape}.','The {shape} is {color}.'],
 ['circle','square','triangle','star','heart','shape','round'],'shapes',
 ('Circles, squares and triangles. I know my shapes! Bye-bye!','Hình tròn, hình vuông và hình tam giác. Tớ biết các hình rồi! Tạm biệt!'),
 [story([('wave','Hi! I am Momo. Let us look at shapes!','Chào bạn! Tớ là Momo. Cùng xem các hình nhé!'),
   ('shape-circle','It is a circle. It is round.','Đây là hình tròn. Nó tròn xoe.'),
   ('shape-square','It is a square.','Đây là hình vuông.'),
   ('shape-triangle','It is a triangle.','Đây là hình tam giác.'),
   ('shape-star','It is a star. It is yellow.','Đây là ngôi sao. Nó màu vàng.'),
   ('shape-heart','It is a heart. I love you!','Đây là trái tim. Tớ yêu bạn!'),
   ('happy','I know my shapes!','Tớ biết các hình rồi!')]),
  pick('pick','vocab:shapes',('Which shape is it? Listen and tap.','Hình nào nhỉ? Bé nghe rồi chạm nhé!'),[
   ('It is a triangle.',['shape-circle','shape-triangle'],'shape-triangle'),
   ('It is a square.',['shape-square','shape-star'],'shape-square'),
   ('It is a circle.',['shape-heart','shape-circle'],'shape-circle'),
   ('It is a star.',['shape-star','shape-triangle'],'shape-star')]),
  say([('It is a circle.','Đây là hình tròn.'),('It is a square.','Đây là hình vuông.'),('It is a triangle.','Đây là hình tam giác.')]),
  match('math:match-shape',('Find the same shape. The color can be different!','Bé tìm hình giống nhau nhé. Màu có thể khác!'),[
   (('triangle','green'),[('square','green'),('triangle','yellow'),('circle','green')],'b',('It is a triangle too!','Đây cũng là hình tam giác!')),
   (('circle','blue'),[('circle','red'),('star','blue'),('square','blue')],'a',('It is a circle too!','Đây cũng là hình tròn!'))]),
  odd('math:shape-sort',('Which one is not a circle?','Hình nào không phải hình tròn?'),[
   ([('circle','red'),('circle','blue'),('square','red')],'c',('It is a square. It is not a circle.','Đây là hình vuông. Không phải hình tròn.')),
   ([('triangle','yellow'),('heart','yellow'),('triangle','green'),('triangle','red')],'b',('It is a heart. The others are triangles.','Đây là trái tim. Mấy hình kia là tam giác.'))]),
  count('math:count-5',[
   (('How many hearts? Tap and count.','Bé chạm và đếm xem có mấy trái tim nào?'),'heart',5,[5,4,3],('Five hearts! One, two, three, four, five.','Năm trái tim! Một, hai, ba, bốn, năm.')),
   (('How many balloons? Tap and count.','Bé chạm và đếm xem có mấy quả bóng bay nào?'),'balloon',4,[3,4,5],('Four round balloons!','Bốn quả bóng bay tròn!'))]),
 ],[],'2026.12.31-5',level=1,unit='u02')
