from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L3-jobs-u01','jobs-helpers',('My Dad Is a Firefighter','Bố tớ là lính cứu hỏa'),
 ['My dad is a firefighter.','He helps people when there is a fire.','First, the bell rings. Then, he drives the fire truck. Finally, he puts out the fire.'],
 ['firefighter','fire station','bell','rings','fire truck','hose','put out','fire','ladder','rescue','brave'],'fire-dad',
 ('My dad is brave, and I love him. Bye-bye!','Bố tớ rất dũng cảm, và tớ yêu bố lắm. Tạm biệt nhé!'),
 [story([('wave','My dad is a firefighter. He works at the fire station.','Bố tớ là lính cứu hỏa. Bố làm việc ở trạm cứu hỏa.'),
   ('fire-bell',[('pip','What happens first?','Chuyện gì xảy ra đầu tiên?'),('momo','First, the bell rings. Ring, ring! There is a fire!','Đầu tiên, chuông reo. Reng reng! Có đám cháy!')]),
   ('fire-truck',[('pip','What does your dad do then?','Rồi bố Momo làm gì?'),('momo','Then, he drives the big red fire truck. Nee-naw!','Sau đó, bố lái chiếc xe cứu hỏa to màu đỏ. Tu-tu!')]),
   ('fire-spray',[('pip','How does he put out the fire?','Bố dập lửa thế nào?'),('momo','Finally, he sprays water with the hose and puts out the fire.','Cuối cùng, bố phun nước bằng vòi và dập tắt lửa.')]),
   ('cat-rescue',[('pip','Oh! Who is in the tree?','Ơ! Ai ở trên cây thế?'),('momo','A little cat! My dad climbs the ladder to help it.','Một chú mèo con! Bố tớ trèo thang để giúp nó.')]),
   ('fire-hero','My dad helps people when there is a fire. He is so brave!','Bố tớ giúp mọi người khi có đám cháy. Bố dũng cảm quá!')]),
  pick('pick','listening:when',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('What happens first?','First, the bell rings. There is a fire!'),['fire-truck','fire-bell','cat-rescue'],'fire-bell'),
   (P('How does he put out the fire?','He sprays water with the hose.'),['fire-spray','fire-hero'],'fire-spray'),
   (P('What does he drive?','He drives the big red fire truck.'),['fire-bell','fire-truck','fire-spray'],'fire-truck'),
   (P('Who does he help?','He climbs the ladder to help a little cat.'),['cat-rescue','fire-truck'],'cat-rescue')]),
  order('logic:order-4',('What happens first? Tap the pictures in order.','Chuyện gì xảy ra trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('fire-bell','bell'),('fire-truck','truck'),('fire-spray','water'),('fire-hero','hero')],('First, the bell rings. Then, he drives the fire truck. Then, he puts out the fire. Finally, he comes home.','Đầu tiên chuông reo. Rồi bố lái xe cứu hỏa. Rồi bố dập lửa. Cuối cùng bố về nhà.'))]),
  sort_act('math:sort-2',('What does a firefighter use? Put each thing in the right group.','Lính cứu hỏa dùng gì? Bé đặt mỗi đồ vào đúng nhóm nhé!'),
   [('fire','fire-helmet',('firefighter','lính cứu hỏa')),('doctor','doctor-bag',('doctor','bác sĩ'))],
   [('f1','hose','fire',None),('f2','ladder','fire',None),('f3','fire-helmet','fire',None),
    ('d1','stethoscope','doctor',None),('d2','bandage','doctor',None),('d3','doctor-bag','doctor',None)],
   ('A firefighter uses a hose, a ladder and a helmet. A doctor uses a stethoscope, bandages and a doctor bag.','Lính cứu hỏa dùng vòi nước, thang và mũ. Bác sĩ dùng ống nghe, băng dán và túi y tế.')),
  build('grammar:when',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('My dad',),('helps people',),('when there is',),('a fire.',)],('My dad helps people when there is a fire.','Bố tớ giúp mọi người khi có đám cháy.')),
   ([('First,',),('the bell',),('rings.',)],('First, the bell rings.','Đầu tiên, chuông reo.')),
   ([('He drives',),('the big red',),('fire truck.',)],('He drives the big red fire truck.','Bố lái chiếc xe cứu hỏa to màu đỏ.'))]),
  say([('My dad is a firefighter.','Bố tớ là lính cứu hỏa.'),('He helps people when there is a fire.','Bố giúp mọi người khi có đám cháy.'),('He is so brave!','Bố dũng cảm quá!')]),
  count('math:add-10',[
   (('Two helmets are at the station. Six firefighters come back with their helmets. How many helmets now?','Ở trạm có hai chiếc mũ. Sáu chú lính cứu hỏa đội mũ trở về. Giờ có mấy chiếc mũ nào?'),'helmet',8,[7,8,9],('Two and six make eight!','Hai thêm sáu là tám!'),{'plus':6})],id='add'),
  count('math:take-10',[
   (('There are ten helmets. Four firefighters take one each. Tap them, then count what is left.','Có mười chiếc mũ. Bốn chú lính cứu hỏa mỗi người lấy một chiếc. Bé chạm vào chúng, rồi đếm xem còn mấy chiếc nào.'),'helmet',6,[6,5,7],('Ten take away four is six.','Mười bớt bốn còn sáu.'),{'minus':4})],id='take'),
  count('math:count-20',[
   (('The firefighters are thirsty. So many cups of water! Tap and count.','Các chú lính cứu hỏa khát nước. Thật nhiều cốc nước! Bé chạm và đếm nhé.'),'cup',13,[12,13,14],('Thirteen cups of water!','Mười ba cốc nước!'))]),
 ],[],'2027.01.01-20',level=3,unit='u01')
