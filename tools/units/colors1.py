from lib import *
write_unit('L1-food-u02','yummy-food',('Red, Yellow, Green','Đỏ, vàng, xanh lá'),
 ['The {food} is {color}.','I see something {color}.'],
 ['red','yellow','green','orange','apple','banana','corn','broccoli','carrot','color'],'colors',
 ('Red, yellow and green. I love colors! Bye-bye!','Đỏ, vàng và xanh lá. Tớ thích màu sắc lắm! Tạm biệt!'),
 [story([('wave','Hi! I am Momo. Let us find colors!','Chào bạn! Tớ là Momo. Cùng tìm màu sắc nhé!'),
   ('apple','The apple is red.','Quả táo màu đỏ.'),
   ('banana','The banana is yellow.','Quả chuối màu vàng.'),
   ('corn','The corn is yellow too.','Bắp ngô cũng màu vàng.'),
   ('broccoli','The broccoli is green.','Súp lơ xanh màu xanh lá.'),
   ('carrot','The carrot is orange.','Củ cà rốt màu cam.'),
   ('happy','I like red, yellow and green!','Tớ thích màu đỏ, vàng và xanh lá!')]),
  pick('pick','vocab:colors',('What color is it? Listen and tap.','Màu gì nhỉ? Bé nghe rồi chạm nhé!'),[
   ('The broccoli is green.',['carrot','broccoli'],'broccoli'),
   ('The apple is red.',['apple','banana'],'apple'),
   ('The corn is yellow.',['broccoli','corn'],'corn'),
   ('The carrot is orange.',['carrot','apple'],'carrot')]),
  say([('The apple is red.','Quả táo màu đỏ.'),('The banana is yellow.','Quả chuối màu vàng.'),('The broccoli is green.','Súp lơ xanh màu xanh lá.')]),
  sort_act('math:color-sort',('Put each one with its color.','Bé đặt mỗi thứ vào đúng màu nhé!'),
   [('red','paint-red',('red','màu đỏ')),('yellow','paint-yellow',('yellow','màu vàng')),('green','paint-green',('green','màu xanh lá'))],
   [('r1','apple','red',None),('r2','ball','red','red'),('y1','banana','yellow',None),('y2','corn','yellow',None),('g1','broccoli','green',None),('g2','ball','green','green')],
   ('Red, yellow and green! Good job!','Đỏ, vàng và xanh lá! Bé giỏi quá!')),
  count('math:count-5',[
   (('How many apples? Tap and count.','Bé chạm và đếm xem có mấy quả táo nào?'),'apple',4,[4,3,5],('Four red apples!','Bốn quả táo đỏ!')),
   (('How many bananas? Tap and count.','Bé chạm và đếm xem có mấy quả chuối nào?'),'banana',5,[5,4,3],('Five yellow bananas! One, two, three, four, five.','Năm quả chuối vàng! Một, hai, ba, bốn, năm.'))]),
  odd('math:color-sort',('Which one is not green?','Hình nào không phải màu xanh lá?'),[
   ([('circle','green'),('circle','red'),('circle','green')],'b',('This circle is red. It is not green.','Hình tròn này màu đỏ. Không phải màu xanh lá.')),
   ([('star','yellow'),('star','yellow'),('star','green'),('star','yellow')],'c',('This star is green. The others are yellow.','Ngôi sao này màu xanh lá. Mấy ngôi sao kia màu vàng.'))]),
 ],[],'2026.12.31-4',level=1,unit='u02')
