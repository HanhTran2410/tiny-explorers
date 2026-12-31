from lib import *
P=lambda q,a:[('pip',q),('momo',a)]
write_unit('L2-jobs-u02','jobs-helpers',('What Do Helpers Use?','Người giúp đỡ dùng gì?'),
 ['What does a {job} use?','A {job} uses a {tool} to {verb}.'],
 ['use','doctor','firefighter','chef','teacher','stethoscope','hose','pan','book','listen','cook','read','put out'],'helper-tools',
 ('Thank you, helpers! Bye-bye!','Cảm ơn những người giúp đỡ! Tạm biệt!'),
 [story([('wave','Hi! I am Momo. Helpers use tools to help people. Let us look!','Chào bạn! Tớ là Momo. Những người giúp đỡ dùng dụng cụ để giúp mọi người. Mình cùng xem nhé!'),
   ('doctor',[('pip','What does a doctor use?','Bác sĩ dùng gì?'),('momo','A doctor uses a stethoscope to listen to your heart.','Bác sĩ dùng ống nghe để nghe tim của bạn.')]),
   ('firefighter',[('pip','What does a firefighter use?','Lính cứu hỏa dùng gì?'),('momo','A firefighter uses a hose to put out fires.','Lính cứu hỏa dùng vòi nước để dập lửa.')]),
   ('chef',[('pip','What does a chef use?','Đầu bếp dùng gì?'),('momo','A chef uses a pan to cook eggs.','Đầu bếp dùng chảo để rán trứng.')]),
   ('teacher',[('pip','What does a teacher use?','Cô giáo dùng gì?'),('momo','A teacher uses a book to read stories.','Cô giáo dùng sách để đọc truyện.')]),
   ('happy','Every helper has a tool. Thank you, helpers!','Người giúp đỡ nào cũng có dụng cụ. Cảm ơn mọi người!')]),
  pick('pick','listening:tools',('Listen and tap the right picture.','Bé nghe và chạm vào tranh đúng nhé!'),[
   (P('Who uses a hose?','A firefighter uses a hose to put out fires.'),['chef','firefighter','doctor'],'firefighter'),
   (P('Who uses a stethoscope?','A doctor uses a stethoscope to listen to your heart.'),['doctor','teacher','chef'],'doctor'),
   (P('Who uses a pan?','A chef uses a pan to cook eggs.'),['teacher','chef'],'chef'),
   (P('Who uses a book?','A teacher uses a book to read stories.'),['firefighter','teacher'],'teacher')]),
  sort_act('logic:tools',('Whose tool is it? Put each tool with the right helper.','Dụng cụ này của ai? Bé đặt mỗi dụng cụ vào đúng người nhé!'),
   [('fire','fire-helmet',('firefighter','lính cứu hỏa')),('cook','chef-hat',('chef','đầu bếp')),('doc','doctor-bag',('doctor','bác sĩ'))],
   [('f1','hose','fire',None),('f2','ladder','fire',None),('c1','pan','cook',None),('c2','pot','cook',None),('d1','stethoscope','doc',None),('d2','bandage','doc',None)],
   ('A hose and a ladder for the firefighter. A pan and a pot for the chef. A stethoscope and a bandage for the doctor.',
    'Vòi nước và thang cho lính cứu hỏa. Chảo và nồi cho đầu bếp. Ống nghe và băng dán cho bác sĩ.')),
  missing('math:pattern-missing',('What is missing? Find it and put it in the box.','Còn thiếu gì nhỉ? Bé tìm rồi đặt vào ô trống nhé!'),[
   (['fire-helmet','chef-hat','fire-helmet','chef-hat','fire-helmet',None],['doctor-bag','chef-hat','fire-helmet'],'chef-hat',('Helmet, chef hat, helmet, chef hat!','Mũ cứu hỏa, mũ đầu bếp, mũ cứu hỏa, mũ đầu bếp!')),
   (['pan','pan','pot','pan',None,'pot'],['pot','pan','hose'],'pan',('Pan, pan, pot! Pan, pan, pot!','Chảo, chảo, nồi! Chảo, chảo, nồi!'))]),
  build('grammar:sentence',('Tap the cards in order to make the sentence.','Bé chạm các thẻ theo thứ tự để ghép thành câu nhé!'),[
   ([('A doctor uses',),('a stethoscope','stethoscope'),('to listen to your heart.',)],('A doctor uses a stethoscope to listen to your heart.','Bác sĩ dùng ống nghe để nghe tim của bạn.')),
   ([('A chef uses',),('a pan','pan'),('to cook eggs.',)],('A chef uses a pan to cook eggs.','Đầu bếp dùng chảo để rán trứng.'))]),
  say([('A doctor uses a stethoscope to listen to your heart.','Bác sĩ dùng ống nghe để nghe tim của bạn.'),
   ('A firefighter uses a hose to put out fires.','Lính cứu hỏa dùng vòi nước để dập lửa.'),('A teacher uses a book to read stories.','Cô giáo dùng sách để đọc truyện.')]),
  count('math:count-10',[
   (('How many bandages? Tap and count.','Bé chạm và đếm xem có mấy miếng băng dán nào?'),'bandage',7,[7,8,6],('Seven bandages for the doctor!','Bảy miếng băng dán cho bác sĩ!')),
   (('How many pans? Tap and count.','Bé chạm và đếm xem có mấy cái chảo nào?'),'pan',9,[10,9,8],('Nine pans for the chef!','Chín cái chảo cho đầu bếp!'))]),
 ],[],'2026.12.31-18',level=2,unit='u02')
