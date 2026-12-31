from lib import *
write_unit('L1-animals-u02','animals',('Feed the Animals','Cho con vật ăn'),
 ['The {animal} eats {food}.','The cat drinks milk.'],
 ['eat','eats','drink','grass','bone','milk','seeds','hungry'],'feed-animals',
 ('The animals are full and happy. Bye-bye!','Các con vật no rồi và rất vui. Tạm biệt!'),
 [story([('wave','Hi! I am Momo. The animals are hungry!','Chào bạn! Tớ là Momo. Các con vật đói rồi!'),
   ('feed-cow','The cow eats grass.','Con bò ăn cỏ.'),
   ('feed-dog','The dog eats a bone.','Chú chó ăn xương.'),
   ('feed-cat','The cat drinks milk.','Chú mèo uống sữa.'),
   ('feed-bird','The bird eats seeds.','Chú chim ăn hạt.'),
   ('happy','Yummy! The animals are happy.','Ngon quá! Các con vật vui lắm.')]),
  pick('pick','vocab:animals',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   ('The dog eats a bone.',['feed-cow','feed-dog'],'feed-dog'),
   ('The cat drinks milk.',['feed-cat','feed-bird'],'feed-cat'),
   ('The bird eats seeds.',['feed-dog','feed-bird'],'feed-bird'),
   ('The cow eats grass.',['feed-cow','feed-cat'],'feed-cow')]),
  say([('The cow eats grass.','Con bò ăn cỏ.'),('The dog eats a bone.','Chú chó ăn xương.'),('The cat drinks milk.','Chú mèo uống sữa.')]),
  pick('food','logic:what-eat',('What does it eat? Listen and tap.','Con vật ăn gì nhỉ? Bé nghe rồi chạm nhé!'),[
   ('The cow is hungry. The cow eats grass.',['food-bone','food-grass'],'food-grass',('Here you are, cow! Grass!','Của bò đây! Cỏ nè!')),
   ('The dog is hungry. The dog eats a bone.',['food-bone','food-seeds'],'food-bone',('Here you are, dog! A bone!','Của chó đây! Khúc xương nè!')),
   ('The cat is thirsty. The cat drinks milk.',['food-grass','food-milk-bowl'],'food-milk-bowl',('Here you are, cat! Milk!','Của mèo đây! Sữa nè!'))]),
  count('math:count-5',[
   (('How many bones? Tap and count.','Bé chạm và đếm xem có mấy khúc xương nào?'),'bone',5,[5,4,3],('Five bones for the dog!','Năm khúc xương cho chú chó!')),
   (('How many birds? Tap and count.','Bé chạm và đếm xem có mấy chú chim nào?'),'bird',4,[3,4,5],('Four birds eat seeds.','Bốn chú chim ăn hạt.'))]),
  missing('math:pattern',('What comes next? Find it and put it in the box.','Tiếp theo là gì? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['dog','cat','dog','cat','dog',None],['cat','cow','dog'],'cat',('Dog, cat, dog, cat, dog, cat!','Chó, mèo, chó, mèo, chó, mèo!')),
   (['cow','bird','cow','bird',None],['bird','cow','fish'],'cow',('Cow, bird, cow, bird, cow!','Bò, chim, bò, chim, bò!'))]),
 ],[],'2026.12.31-6',level=1,unit='u02')
