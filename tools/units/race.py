from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L3-animals-u01','animals',('The Turtle Is Slow, but the Rabbit Is Fast','Rùa chậm, còn thỏ nhanh'),
 ['The turtle is slow, but the rabbit is fast.','The rabbit runs faster than the turtle.','The elephant is bigger than the mouse.'],
 ['turtle','rabbit','slow','fast','faster than','bigger than','smaller than','elephant','mouse','giraffe','race','win'],'turtle-race',
 ('Slow and steady wins the race! Bye-bye!','Chậm mà chắc thì về đích! Tạm biệt nhé!'),
 [story([('wave','Today the turtle and the rabbit have a race!','Hôm nay rùa và thỏ thi chạy!'),
   ('rabbit-fast',[('pip','Who is fast?','Ai chạy nhanh?'),('momo','The rabbit is fast. He runs faster than the turtle.','Thỏ chạy nhanh. Thỏ chạy nhanh hơn rùa.')]),
   ('turtle-slow',[('pip','Who is slow?','Ai chạy chậm?'),('momo','The turtle is slow, but he never stops walking.','Rùa chậm, nhưng rùa không bao giờ dừng lại.')]),
   ('rabbit-nap',[('pip','Oh! What is the rabbit doing?','Ơ! Thỏ đang làm gì thế?'),('momo','The rabbit is tired, so he takes a nap under a tree.','Thỏ mệt, nên thỏ ngủ một giấc dưới gốc cây.')]),
   ('turtle-wins',[('pip','Who wins the race?','Ai thắng cuộc đua?'),('momo','The turtle is slow, but he wins the race!','Rùa chậm, nhưng rùa thắng cuộc đua!')]),
   ('elephant-mouse','The big elephant and the small mouse cheer for the turtle. Hooray!','Chú voi to và chú chuột nhỏ cổ vũ rùa. Hoan hô!')]),
  pick('pick','listening:compare',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('Who is fast?','The rabbit is fast. He runs faster than the turtle.'),['turtle-slow','rabbit-fast','rabbit-nap'],'rabbit-fast'),
   (P('Who wins the race?','The turtle wins the race!'),['rabbit-nap','turtle-wins'],'turtle-wins'),
   (P('Which one is bigger?','The elephant is bigger than the rabbit.'),['zoo-rabbit','zoo-elephant'],'zoo-elephant'),
   (P('Which one is smaller?','The mouse is smaller than the turtle.'),['zoo-turtle','zoo-mouse','zoo-giraffe'],'zoo-mouse')]),
  order('logic:size-order',('From the smallest to the biggest! Tap the pictures in order.','Từ nhỏ nhất đến to nhất! Bé chạm các tranh theo thứ tự nhé!'),[
   ([('zoo-mouse','mouse'),('zoo-rabbit','rabbit'),('zoo-elephant','elephant')],('The mouse is small. The rabbit is bigger. The elephant is the biggest!','Chuột nhỏ. Thỏ to hơn. Voi to nhất!')),
   ([('zoo-mouse','mouse'),('zoo-turtle','turtle'),('zoo-elephant','elephant'),('zoo-giraffe','giraffe')],('Mouse, turtle, elephant, giraffe! The giraffe is the tallest.','Chuột, rùa, voi, hươu cao cổ! Hươu cao cổ cao nhất.'))]),
  sort_act('math:sort-size',('Big or small? Put each animal in the right group.','To hay nhỏ? Bé đặt mỗi con vật vào đúng nhóm nhé!'),
   [('big','elephant',('big animals','con vật to')),('small','mouse',('small animals','con vật nhỏ'))],
   [('b1','giraffe','big',None),('b2','cow','big',None),('b3','elephant','big',None),
    ('s1','ladybug','small',None),('s2','bee','small',None),('s3','mouse','small',None)],
   ('The giraffe, the cow and the elephant are big. The ladybug, the bee and the mouse are small.','Hươu cao cổ, bò và voi thì to. Bọ rùa, ong và chuột thì nhỏ.')),
  build('grammar:compare',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('The elephant',),('is bigger',),('than',),('the mouse.',)],('The elephant is bigger than the mouse.','Voi to hơn chuột.')),
   ([('The turtle is slow,',),('but the rabbit',),('is fast.',)],('The turtle is slow, but the rabbit is fast.','Rùa chậm, còn thỏ nhanh.')),
   ([('The rabbit',),('runs faster',),('than the turtle.',)],('The rabbit runs faster than the turtle.','Thỏ chạy nhanh hơn rùa.'))]),
  say([('The turtle is slow, but the rabbit is fast.','Rùa chậm, còn thỏ nhanh.'),('The elephant is bigger than the mouse.','Voi to hơn chuột.'),('The turtle wins the race!','Rùa thắng cuộc đua!')]),
  count('math:add-10',[
   (('Four rabbits come to see the race. Three more rabbits come. How many rabbits?','Bốn chú thỏ đến xem đua. Thêm ba chú nữa. Có mấy chú thỏ nào?'),'rabbit',7,[7,6,8],('Four and three make seven!','Bốn thêm ba là bảy!'),{'plus':3})],id='add'),
  count('math:take-10',[
   (('There are eight mice. Three run home! Tap them, then count what is left.','Có tám chú chuột. Ba chú chạy về nhà! Bé chạm vào chúng, rồi đếm xem còn mấy chú nào.'),'mouse',5,[4,5,6],('Eight take away three is five.','Tám bớt ba còn năm.'),{'minus':3})],id='take'),
  count('math:count-20',[
   (('So many turtles at the finish! Tap and count.','Thật nhiều chú rùa ở đích! Bé chạm và đếm nhé.'),'turtle',12,[12,11,13],('Twelve turtles!','Mười hai chú rùa!'))]),
 ],[],'2027.01.01-16',level=3,unit='u01')
