from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
W="What's wrong, Momo?"
write_unit('L2-body-u03','me-and-my-body',('I Have a Cold','Tớ bị cảm rồi'),
 ["What's wrong?",'I have a cold. / I have a tummy ache.','I take my medicine and rest in bed.','Now I feel better!'],
 ['wrong','cold','tummy ache','sneeze','medicine','spoon','rest','bed','feel better','sick'],'feel-better',
 ('When I am sick, I rest. Now I feel better. Bye-bye!','Khi bị ốm, tớ nghỉ ngơi. Giờ tớ khỏe hơn rồi. Tạm biệt nhé!'),
 [story([('sad','Oh no! I do not feel well today.','Ôi không! Hôm nay tớ thấy không khỏe.'),
   ('have-cold',[('pip',W,'Momo bị sao thế?'),('momo','I have a cold. Achoo! My nose is red.','Tớ bị cảm. Hắt xì! Mũi tớ đỏ lên rồi.')]),
   ('tummy-ache',[('pip','Does your tummy hurt too?','Momo có đau bụng không?'),('momo','Yes, I have a tummy ache. Ouch!','Có, tớ bị đau bụng. Ui da!')]),
   ('take-medicine',[('pip','What does Mom give you?','Mẹ cho Momo cái gì?'),('momo','I take my medicine on a spoon.','Tớ uống thuốc bằng thìa.')]),
   ('rest-bed',[('pip','What do you do now?','Giờ Momo làm gì?'),('momo','I rest in bed and sleep a lot.','Tớ nằm nghỉ trên giường và ngủ thật nhiều.')]),
   ('jump','The next day ... now I feel better! Hooray!','Hôm sau ... giờ tớ khỏe hơn rồi! Hoan hô!')]),
  pick('pick','listening:sick',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P(W,'I have a cold. Achoo!'),['tummy-ache','have-cold','rest-bed'],'have-cold'),
   (P(W,'I have a tummy ache.'),['tummy-ache','take-medicine'],'tummy-ache'),
   (P('What do you do?','I rest in bed.'),['have-cold','rest-bed'],'rest-bed'),
   (P('What do you take?','I take my medicine on a spoon.'),['rest-bed','jump','take-medicine'],'take-medicine')]),
  order('logic:sick-order',('What happens first? Tap the pictures in order.','Chuyện gì xảy ra trước? Bé chạm các tranh theo thứ tự nhé!'),[
   ([('have-cold','cold'),('take-medicine','medicine'),('rest-bed','rest'),('jump','better')],('I have a cold. I take my medicine. I rest in bed. Now I feel better!','Tớ bị cảm. Tớ uống thuốc. Tớ nằm nghỉ. Giờ tớ khỏe hơn rồi!')),
   ([('tummy-ache','tummy ache'),('jump','better')],('I have a tummy ache, and then I feel better.','Tớ bị đau bụng, rồi tớ khỏe lại.'))]),
  missing('math:pattern-abc',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['orange','water-glass','orange','water-glass',None,'water-glass'],['water-glass','orange','bandage'],'orange',('Orange, water! Good when you have a cold.','Cam, nước! Tốt khi bị cảm đấy.')),
   (['bandage','bandage','stethoscope','bandage','bandage',None],['bandage','stethoscope','orange'],'stethoscope',('Bandage, bandage, stethoscope!','Băng dán, băng dán, ống nghe!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('I have',),('a',),('cold.',)],('I have a cold.','Tớ bị cảm.')),
   ([('I take my medicine',),('and rest',),('in bed.',)],('I take my medicine and rest in bed.','Tớ uống thuốc và nằm nghỉ trên giường.'))]),
  say([("What's wrong?",'Bạn bị sao thế?'),('I have a cold.','Tớ bị cảm.'),('Now I feel better!','Giờ tớ khỏe hơn rồi!')]),
  count('math:count-10',[
   (('Oranges help you get better. How many oranges? Tap and count.','Cam giúp mau khỏe. Bé chạm và đếm xem có mấy quả cam nào?'),'orange',9,[9,8,10],('Nine oranges for Momo!','Chín quả cam cho Momo!')),
   (('How many bandages? Tap and count.','Bé chạm và đếm xem có mấy miếng băng dán nào?'),'bandage',6,[6,5,7],('Six bandages in the doctor bag!','Sáu miếng băng dán trong túi bác sĩ!'))]),
 ],[],'2027.01.01-9',level=2,unit='u03')
