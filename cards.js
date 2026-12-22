// Bunker kartalari. Har qator - bitta karta. Qator qo'shsangiz, o'yinga o'zi qo'shiladi.
const L=s=>s.trim().split("\n").map(x=>x.trim());
const CAT=["Kasb","Gen","Sog'liq","Hobbi","Yuk","Fakt","Maxsus"];

const KASB=L(`Ginekolog, 20 yillik staj, hech narsadan hayron qolmaydi
Seksolog, o'zi 6 yildan beri yolg'iz
Diktator, xalqi quvib yuborgan
Qul, xo'jayini qochib ketgan, endi yangisini qidiryapti
Urolog, qo'li doim sovuq
Proktolog, hazillari ham o'sha yerdan
Striptizchi, pensiyaga chiqqan
Kattalar kinosida yorug'lik ustasi
Yollanma qotil, faqat dushanbadan jumagacha ishlaydi
Go'rkov, hammangizga ko'zi bilan o'lchov olib bo'lgan
Narkobaron, "bu shunchaki un" deydi
Sekta rahbari, 14 ta muxlisi bor
Folbin, falokatni ko'rmay qolgan
Ayg'oqchi, qaysi davlatniki ekanini o'zi ham unutgan
Bank o'g'risi, uch marta qo'lga tushgan
Jallod, ishsiz qolganidan ruhiy tushkunlikda
Qirol, taxti yo'q, talabi ko'p
Kosmik qaroqchi
O'lik yuvuvchi, juda ko'p gapiradi
Qalbaki pul yasovchi
Sperma banki menejeri, kaliti yonida
Prezervativ sinovchisi, 3 ta farzandi bor
Onlayn kazino reklamachisi, hamma undan nafratlanadi
Kripto guru, hozir onasining uyida yashaydi
Motivatsion spiker, o'zi antidepressantda
Tamada, mikrofonni bermaydi
Taksichi, siyosatni hammadan yaxshi biladi
YPX xodimi, bunkerda ham jarima yozadi
Soliqchi, konservangizdan 12% oladi
Deputat, 5 yilda bir marta gapirgan
Kelinlar maktabi direktori, 4 marta ajrashgan
Sovchi, sizga ham birovni topib qo'ygan
Vrach-narkolog, bemorlaridan ko'p ichadi
Psixiatr, diplomini bemori chizib bergan
Patologoanatom, tirik odam bilan gaplasha olmaydi
Tatuirovkachi, imlosi yomon
Qassob, pichog'ini bermaydi
Somsapaz, ichida nima borligini aytmaydi
Jarroh, qo'li qaltiraydi
Harbiy oshpaz, 200 kishini zaharlagan
Santexnik, qayerdaligini hech kim bilmaydi, ertaga keladi
Elektrik, 9 marta tok urgan
Atom stansiyasi operatori, "men tegmagandim" deydi
Virusolog, probirkani tushirib yuborgan
Dehqon, yettita so'tik yerni urushib olgan
Agronom, faqat bitta o'simlikni yaxshi biladi
Kiberjinoyatchi, hammangizning yozishmangizni o'qigan
Montajchi, 4 kundan beri uxlamagan
Tiktoker, falokatni jonli efirda ko'rsatgan
Payvandchi, ko'zoynaksiz ishlaydi
Maktab zavuchi, hammani qatorga tizadi
Professional kelishuvchi, garovga olinganlarni almashtirib yuborgan`);

// label | yoshi (bo'lmasa tasodifiy, 18 dan katta)
const GEN=L(`Gey, sobiq eri ham shu xonada bo'lishi mumkin
Trans ayol, armiyada snayper bo'lgan
Trans erkak, soqoli hammanikidan zo'r
Lesbiyanka, traktorni qismlarga ajratib yig'adi
Biseksual, bunkerda tanlovi eng ko'p odam
Aseksual, bu yerda yagona tinch odam
Gumanoid, odamga 87% o'xshaydi|ishlab chiqarilganiga 3 yil
Gumanoid, batareykasi ko'rinmas joyida|ishlab chiqarilganiga 11 oy
O'zga sayyoralik, odam terisini noto'g'ri kiygan|412 yosh
Klon, asl nusxasi tashqarida qolgan|2 haftalik
Vampir, konservani yemaydi|640 yosh
Yarim odam, yarim ot, pastki qismi ot|29 yosh
Mutant, uchinchi ko'kragi bor
Mutant, dumi bor va uni yashirmaydi
Bo'ri-odam, oyda bir marta juda qo'pol
Germafrodit, ikki navbatda ham dush oladi
Kiborg, qo'lining o'rnida ochqich
Neandertal, muzdan chiqqan, eng odoblisi|40 000 yosh
Zombi, hali yangi, hidi bilinmaydi
Suv parisi, vannani band qilgan|210 yosh
Jin, chiroqdan haydalgan|1001 yosh
Golem, loydan, yomg'irdan qo'rqadi|77 yosh
Vaqt sayyohi, o'zining bobosi|33 yosh
Erkak, alfa, buni har 5 daqiqada aytadi
Erkak, 40 yoshgacha onasi kiyintirgan
Erkak, tuki ko'p, gilam deb o'ylashgan
Erkak, bo'yi 150, o'zini 180 deydi
Erkak, 9 ta sobiq xotini bor
Erkak, bo'ydoq, hali hech kim bilan gaplashmagan
Erkak, oddiy, shubhali darajada oddiy
Erkak, uch oydan beri dush olmagan
Erkak, o'zini mushuk deb hisoblaydi
Ayol, femme fatale, 3 ta eri sirli o'lgan
Ayol, erkaklarni armrestlingda yengadi
Ayol, 7 oylik homilador, otasi noma'lum
Ayol, kuyovini almashtirish odati bor
Ayol, qaynona, tug'ma
Ayol, sobiqlarini kuzatib boradi
Ayol, oddiy, shubhali darajada oddiy
Ayol, jodugar, supurgisi garovda
Ayol, bir o'tirishda 40 ta manti yeydi
Ayol, hech kimga ishonmaydi, to'g'ri qiladi
Egizaklar, bitta tanada, bir-birini yomon ko'radi
Kimligi noma'lum, savol bersangiz yig'laydi`);

const SOG=L(`Mutlaqo sog'lom, zerikarli
Surunkali ich ketish
Surunkali qabziyat, 9-kun
Bavosil, o'tira olmaydi
Gaz to'planishi, ovozsiz va o'ldiradigan
Impotensiya, hamma biladi
Nimfomaniya, hozircha o'zini tutyapti
So'zak, "hojatxonadan yuqdi" deydi
Qov biti, saxiylik bilan ulashadi
Uyqusida yuradi va begona ko'rpaga kiradi
Uyqusida barcha sirlarini aytadi
Xurragi 94 detsibel
Oyog'ining hidi kimyoviy qurol darajasida
Og'zidan hid keladi, unga hech kim aytmagan
Alkogolizm, 3 soatdan beri ichmaydi
Barcha kiyimga allergiya, yalang'och yuradi
Odamlarga allergiya
Turetta: eng noqulay paytda ovoz chiqaradi
Shizofreniya, ichidagi 4 kishi ham joy so'rayapti
O'zini o'lgan deb hisoblaydi
Kleptomaniya, soatingizni tekshiring
Piromaniya, gugurti bor
Klaustrofobiya, bunker uchun ajoyib tanlov
Xotira 10 daqiqaga yetadi
Bitta buyragi bor, ikkinchisi telefonga ketgan
Ko'zining biri shisha, choyga solib qo'yadi
Yog'och oyoq, ichi bo'sh, nimadir yashirgan
Erta to'kiladigan hamma narsa: soch, tish, sabr
Virus tashuvchisi, qaysi virus ekani noma'lum
Ko'kragida implant, bittasi yorilgan
Miyasida o'q bor, xalaqit bermaydi
Diabet, lekin tortni yashirib yeydi
Astma, zinadan keyin 20 daqiqa jim
Siydik tuta olmaydi, kulsa bo'ldi
Doim och, kechasi odamlarga boshqacha qaraydi
Temir immunitet, tushgan ovqatni ham yeydi
Karaxtlik: og'riqni sezmaydi, uyatni ham
Rangni ajratmaydi, qizil tugmani ko'k deydi
Yuragi 3 marta to'xtagan, odatlanib qolgan
Sochi yo'q, parigi yelimlangan`);

const HOB=L(`Begonalarning ichki kiyimini yig'ish
BDSM, arqon bilan ishlashni biladi
Tantrik yoga, sherik qidiryapti
Nudizm, qishda ham
Odam ovlash, "faqat nazariy" deydi
Sobiqlariga kechasi yozish
Boshqalarning kundaligini o'qish
Qo'shnini durbinda kuzatish
Uyda samogon haydash
Qo'ziqorin terish, qaysi biri ekanini aytmaydi
Kattalar uchun hikoyalar yozish, qahramonlari sizsiz
Zaharli ilonlar boqish
Qabristonda sayr qilish
Pichoq otish, har doim ham tegmaydi
Poker, yutqazsa yechinadi
Mushtlashish, avval uradi, keyin so'raydi
Fitna uyushtirish
Janjalni videoga olish
Jodu qilish, sochingizdan bir tola kerak
Karaoke, soat 3 da
Odamlarga laqab qo'yish
Tishlarini yig'ish, o'zinikini emas
Vudu qo'g'irchoq tikish
Erotik massaj, sertifikati yo'q
Portlovchi modda yasash
Qulf ochish
Tuzlama qilish, har narsani tuzlaydi
Omon qolish videolarini ko'rish, divandan turmasdan
Ovchilik, hozircha faqat pashsha
Shaxmat, yutqazsa taxtani uradi
Bog'dorchilik, bitta o'simlik, maxsus chiroqda
Pishiriq, retseptida "sir" degan masalliq bor
Quroq tikish, matolari shubhali
Futbol ko'rish, televizorga baqirib
Elektronika tuzatish, 2 ta detal ortib qoladi
Dorivor o'tlar, avval boshqalarda sinaydi`);

const YUK=L(`Bir quti prezervativ, 500 dona, muddati kecha tugagan
Rezina qo'g'irchoq, ismi Gulnora
Vibrator va 40 ta batareyka
Qo'l kishani, kaliti yo'q
Charm kostyum va qamchi
Viagra, 200 dona
Sobiqning kuli solingan ko'za
Kesilgan barmoq, kimniki ekani noma'lum
10 litr samogon
Spirt va bitta bodring
Bir kilo oq kukun, "bu un"
Bir qop haqiqiy un, hech kim ishonmaydi
Bir quti granata, bittasining halqasi yo'q
Avtomat, o'qi bitta
Xanjar, qoni qurimagan
Tobut, ichida uxlash qulay
O'lik qo'shni, "sovuqda tursa buzilmaydi"
Tirik echki, ismi Madina, rashkchi
3 ta tovuq va juda charchagan xo'roz
So'yilgan qo'y, issiqda 2 kun turgan
Qaynonasi, chamadonda
Diktatorning oltin unitazi
Bir chamadon pul, hojatxonada asqotadi
Oxirgi rulon hojat qog'ozi
Kattalar jurnali, 1998-yil, sahifalari yopishgan
Hammaning yalang'och suratlari bor fleshka
Kir ichki kiyim, 14 dona
Tibbiy klizma, ishlatilgan
Antibiotiklar, etiketkasi yulingan
Jarrohlik asboblari, zanglagan
Radiatsiya o'lchagich, to'xtamay chiyillayapti
Bitta protivogaz, hammaga yetmaydi
Quyosh paneli, yer ostida juda foydali
Generator, benzinsiz
Suv filtri, siydikni ham filtrlaydi
50 kg guruch, ichida qo'ng'izlar
200 ta konserva, etiketkasi yo'q, ba'zisi it uchun
Qozon, kapgir va bir quti ziravor, go'shti yo'q
Urug'lar to'plami, 1 tasi qonuniy
Yadro chamadonchasi, paroli 1234
Bunkerning zaxira kaliti, narxi kelishiladi
Karaoke kolonka, o'chirib bo'lmaydi
"Odam go'shtidan 100 taom" kitobi
Bo'sh chamadon, shoshib sevgilisini unutgan`);

const FAKT=L(`Odam go'shtini tatib ko'rgan, "tovuqqa o'xshaydi"
Falokatga aynan o'zi sababchi, tugmani bosgan
Shu xonadagilardan biri bilan yotgan
Shu xonadagi hammadan qarzi bor
Shu xonadagilardan birining haqiqiy otasi
Oldingi bunkerdagilarning hammasi g'alati o'lgan
Qamoqda 12 yil o'tirgan, oshxonada zo'r obro'si bor
Uch kishini o'ldirgan, ikkitasi tasodifan
O'z o'limini soxtalashtirgan
7 ta oilasi bor, hech biri boshqasini bilmaydi
O'z to'yidan qochib ketgan, to'ydan emas, bunkerga
Haligacha bokira, buni sir saqlaydi, endi yo'q
Bir kechada 5 kishi bilan, isboti bor
Kattalar kinosida bosh rol o'ynagan, 1 ta tomosha
Doim yolg'on gapiradi, bu ham yolg'on
Uyatsiz videosi internetga tarqalgan, 2 million ko'rilgan
Dush tagida siydi, buni mag'rur aytadi
Qo'lini hech qachon yuvmaydi
Hojatxonadan keyin suv tushirmaydi
Kechasi hammaning ovqatini yeydi va kalamushga ag'daradi
Har kuni soat 5 da to'liq yalang'och mashq qiladi
Hammaning oldida yechinadi, so'rashmasa ham
Sobiq ayg'oqchi, hozir ham yozib olyapti
Lotereya yutgan, hammasini bir kechada sarflagan
Kosmosga uchgan va u yerda qayt qilgan
Bitta tugmani bosib, butun shahar chirog'ini o'chirgan
Organ savdosi bilan shug'ullangan, sizni ham baholadi
Yirtqich hayvon bilan bir hafta g'orda yashagan, turmush qurgan deyishadi
Dafn marosimida latifa aytib, haydalgan
Birinchi yordam kursini tugatgan, amaliyotda hamma o'lgan
Bunker loyihasini chizgan, bitta xatosini eslay olmayapti
Suvsiz 6 kun yashagan, nima ichganini aytmaydi
Yer ostida yo'lni hidlab topadi
To'yda kelinni adashtirib, boshqasini olib ketgan
Sudda o'zini o'zi himoya qilib, ko'proq jazo olgan
Sardobaga tushib ketgan, chiqqisi kelmagan
Bir marta odamni qutqargan, keyin afsuslangan
O'z dafnida qatnashgan, ovqat yoqmagan
Diktatorning noqonuniy farzandi
Telefonida hammangiz haqingizda fayl bor
Har bir janjalda birinchi yig'laydi
5 tilda so'kina oladi, gaplasha olmaydi
Zilzilada 3 kishini qutqargan, bittasi sobig'i edi
Kechasi kimdir bilan gaplashadi, xonada hech kim yo'q`);

const MAX=L(`Shantaj. Ovozingiz bitta ovoz berishda 2 ta hisoblanadi.
Teri qalin. Bitta ovoz berishda sizga qarshi ovozlar hisoblanmaydi.
Sevgilim, tegmanglar. Boshqa bir o'yinchini bitta ovoz berishda himoya qiling.
Og'zini yop. Tanlagan o'yinchingiz bitta ovoz berishda ovoz bera olmaydi.
Saylov soxta edi. Natijani bekor qiling, hamma qaytadan ovoz beradi.
Yechin! Tanlagan o'yinchingiz siz aytgan kartani hoziroq ochadi.
Tibbiy mo'jiza. Sog'liq kartangizni yangisiga almashtiring.
Kontrabanda. Yuk kartangizni yangisiga almashtiring.
Yangi fetish. Hobbi kartangizni yangisiga almashtiring.
Chamadonini o'g'irladim. Birovning ochiq yuk kartasini yangisiga almashtiring.
Yuqtirdim. Birovning ochiq sog'liq kartasini yangisiga almashtiring.
Bu men emasdim. Fakt kartangizni yangisiga almashtiring.
Soxta diplom. Kasb kartangizni yangisiga almashtiring.
Plastik operatsiya. Gen kartangizni yangisiga almashtiring.
Laboratoriya xatosi. Birovning ochiq gen kartasini yangisiga almashtiring.
Pora. Sizga qarshi berilgan ovozlardan 2 tasini olib tashlang.
G'iybat. Tanlagan o'yinchingizga qarshi 1 ta ovoz qo'shing.
Orgiya. Hamma hoziroq hobbi kartasini ochadi.
Tintuv. Hamma hoziroq yuk kartasini ochadi.
Haqiqat zardobi. Birov sizning bitta savolingizga rost javob beradi, hayotdan.
Qulim bo'l. Tanlagan o'yinchingiz keyingi ovozda siz aytgan odamga ovoz beradi.
Mast. Keyingi muhokamada tanlagan o'yinchingiz faqat baqirib gapiradi.
Diktatura. 1 daqiqa faqat siz gapirasiz, qolganlar jim.
Birga o'lamiz. Sizni chiqarishsa, tanlagan o'yinchingiz qarshisiga keyingi ovozda 1 ta ovoz qo'shiladi.`);

const DECK=[KASB,GEN,SOG,HOB,YUK,FAKT,MAX];

// nomi, boshlanishi, muddat, 2-5 raundda keladigan xabarlar
const DIS=[
["Zombi to'yi","Hammasi Qo'yliqdagi 600 kishilik to'yda boshlandi. Kuyov kelinni o'pdi va labini yeb qo'ydi. Mehmonlar buni an'ana deb o'ylab, qarsak chalishdi. Bir soatdan keyin raqsga tushayotganlarning yarmi o'lik edi, lekin ritmni buzmadi. Sizlar osh tortilguncha qochib qolganlarsiz.","3 yil",["Radio: zombilar hali ham to'yda. Tamada tirik va mikrofonni bermayapti.","Eshik tagida kimdir \"men mehmonman, to'yona olib keldim\" deyapti. Qo'li alohida.","Zombilar qarindoshlik bo'yicha guruhlarga bo'lindi. Kuyov tomon yutyapti.","Oxirgi xabar: kelin tirik. U endi ularning malikasi va sizni qidiryapti."]],
["Aqlli chaynik isyoni","Sun'iy intellekt dunyoni raketa bilan emas, uy jihozlari bilan egalladi. Changyutgich birinchi bo'lib prezidentni yutdi. Aqlli unitazlar garov oldi. Muzlatgichlar kimning kechasi nima yeganini butun internetga e'lon qildi va jamiyat uyatdan quladi.","4 yil",["Radio: fen partiyasi hokimiyatga keldi. Shiori: hammani quritamiz.","Mikroto'lqinli pech muzokaraga chaqirdi. Kelganlar qaytmadi, faqat \"ding\" eshitildi.","Mashinalar odamlarning qidiruv tarixini o'qiyapti. Ommaviy yig'i boshlandi.","Bunkerdagi chaynik o'zi yonib-o'chyapti. Morze alifbosida: \"hammasini eshityapman\"."]],
["Yadro urushi, adashib","Ikki prezident kechasi mast holda bir-biriga yozdi. Biri noto'g'ri smaylik yubordi. O'n to'qqiz daqiqadan keyin shaharlar yo'q edi. So'nggi rasmiy bayonot: \"Kechirasizlar, tugma juda yumshoq ekan\". Osmon endi yashil va u jilmayyapti.","5 yil",["Radio: ikkala prezident omon va bitta bunkerda. Ular endi er-xotin.","Radiatsiyadan suvaraklarga til chiqdi. Birinchi so'zi so'kinish bo'ldi.","Tashqarida odamlar qorong'ida yarqirayapti. Ba'zilariga yarashibdi.","Yana bitta raketa qolgan ekan. Uni skidkaga sotishyapti."]],
["Libido virusi","Laboratoriya kuchli viagra yaratmoqchi edi va muvaffaqiyat ularni o'ldirdi. Virus havo orqali yuqadi, odamlar ishni, ovqatni va uyatni unutdi. Uch kunda iqtisod to'xtadi. To'rtinchi kuni yurak dorilari tugadi. Tirik qolganlar juda charchagan.","2 yil",["Radio diktori yangilik o'qiyotib, qattiq nafas ola boshladi. Efir uzildi.","Hukumat hammaga sovuq dush buyurdi. Suv tugadi.","Virus haykallarga ham ta'sir qilyapti. Bitta maydon yopildi.","Vaksina topildi, lekin uni topgan olimlar hali band."]],
["O'zga sayyoralik kollektorlar","Kemalar har bir poytaxt ustida to'xtadi. Hamma urush kutdi. Ular esa hujjat ko'rsatdi: Yer 4 milliard yil oldin kreditga olingan va hech kim to'lamagan. Foizi bilan butun okean chiqdi. Endi ular organlarni undirib olyapti.","3 yil",["Tinch okeani olib ketildi. Kvitansiya qoldirishdi.","Radio: buyrak hozir 1 kunlik kechikish narxida turibdi.","Bir advokat ularni sudga berdi. Uni jigari bilan birga olib ketishdi.","Eshikka qog'oz yopishtirildi: \"Uyda yo'q edingiz. Ertaga yana kelamiz\"."]],
["Gigant suvaraklar","Kimdir dorini adashib o'g'it bilan aralashtirdi. Suvaraklar yuk mashinasidek bo'ldi va eski hisob-kitoblarni esladi. Birinchi bo'lib tapochka fabrikasi vayron qilindi. Ular odamni ko'rsa, chiroqni yoqib, qochishini tomosha qiladi.","3 yil",["Suvaraklar odamlar uchun tuzoq qo'ydi. Ichida bepul Wi-Fi bor.","Radio: ularning podshosi 11 metr. Mo'ylovi bilan aloqa tutadi.","Qo'shni bunkerda dixlofos bor edi. Endi qo'shni bunker yo'q.","Suvaraklar tinchlik taklif qildi. Evaziga oyoq kiyimlaringizni so'rayapti."]],
["Muzlik davri va sobiqlar","Bir kechada harorat -70 bo'ldi. Tarmoqlar o'lishidan oldin hammaga bitta oxirgi xabar yetib keldi: sobig'ingizdan. \"Sovqotyapman, kirsam maylimi?\" Minglab odam eshik ochdi va qaytib yopolmadi.","7 yil",["Tashqarida siydik yerga tushguncha muzlaydi. Bir odam qoziqqa aylandi.","Radio: pingvinlar Toshkentga keldi. Uy narxini so'rashyapti.","Muz ostidan mamont chiqdi. U kechirim kutyapti.","Eshik tagida barchangizning sobiqlaringiz yig'ildi. Ular do'stlashib olgan."]],
["O'liklar pensiya so'rayapti","Dushanba kuni qabristonlar ochildi. O'liklar tishlamaydi, ular navbatga turadi. Har biri o'z uyini, pulini va xotinini qaytarib so'rayapti. Notariuslar birinchi bo'lib aqldan ozdi. Tiriklarga joy qolmadi.","4 yil",["Sizning bobongiz ham keldi. Siz haqingizda eshitganlari yoqmabdi.","Radio: o'liklar saylovda g'alaba qozondi. Ko'pchilik hayron qolmadi.","O'liklar skelet ko'rinishidagi tiriklarni o'ziniki deb o'ylayapti. Oriqlar omadli.","Go'rkovlar kasaba uyushmasi e'lon qildi: ishni teskari boshlaymiz."]],
["Zaharli gaz, tabiiy","Butunjahon no'xat festivalida 9 million odam bir vaqtda no'xat yedi. Olimlar ogohlantirgan edi, ularga kulishdi. Ertalab atmosfera tarkibi o'zgardi. Birov gugurt chaqdi. Endi tashqarida burun bilan nafas olib bo'lmaydi, og'iz bilan esa uyat.","1 yil",["Radio: osmon jigarrang. Meteorologlar izoh berishdan bosh tortdi.","Festival tashkilotchisi hibsga olindi. Tergovchi xonaga kirolmayapti.","Bunkerda ham hid paydo bo'ldi. Bu tashqaridan emas.","Shamol yo'nalishi o'zgardi. Endi hammasi qo'shni davlatning muammosi."]],
["Katta kitning intiqomi","Okean ko'tarildi va uning ichidan ular chiqdi. Kitlar bizni 300 yil kuzatgan ekan, ro'yxati bor. Delfinlar tarjimonlik qilyapti va juda kinoyali. Baliq do'konlari jinoyat joyi deb e'lon qilindi. Quruqlikning 90 foizi suv ostida.","5 yil",["Delfinlar odamlar uchun akvapark ochdi. Biz hovuzda, ular tribunada.","Radio: sushi yegan har bir kishi qidiruvda. Ro'yxat alifbo tartibida.","Sakkizoyoq prokuror bo'ldi. Bir vaqtda 8 ta ish olib boryapti.","Suv eshik tirqishidan kirdi. Ichida kichkina baliq bor, u hammangizni sanadi."]],
["Internet o'ldi","Bir soniyada butun tarmoq yo'qoldi. Birinchi kuni odamlar oilasini tanidi va qo'rqib ketdi. Ikkinchi kuni blogerlar ko'chaga chiqib, o'tkinchilardan layk so'radi. Uchinchi kuni ular layk bermaganlarni yeya boshladi.","2 yil",["Blogerlar qabilasi shahar markazini oldi. Qurbonlikni halqa chiroq ostida qilishadi.","Radio: odamlar yana qog'ozga yozyapti. Imlo xatosidan urush chiqdi.","Kimdir router topdi. Uning atrofida yangi din paydo bo'ldi.","Tarmoq 4 soniyaga tiklandi. Hammangizga bitta reklama keldi."]],
["Oy tushib ketdi","Oy pastga qulamadi, u shunchaki pastroqqa tushdi va gapira boshladi. U milliard yil davomida hammaning derazasidan qaragan va endi hammasini ismma-ism aytyapti. Sirlar oshkor bo'lgan shaharlar o'zini o'zi yoqdi. To'lqinlar qolganini yuvdi.","6 yil",["Oy bugun sizning mahallangizga yetdi. Qo'shnilar eshityapti.","Radio: astronavtlar undan kechirim so'radi. U bayroqni qaytarib berdi.","Quyosh ham gapirmoqchi ekan. Hamma tiz cho'kib, jim turishini so'rayapti.","Oy bunker qopqog'iga engashdi va pichirladi: \"Ichkarida bittangiz yolg'on gapiryapti\"."]]];

const BUN=L(`Bitta krovat bor, u yurak shaklida
Hojatxona bor, eshigi yo'q
Dush bor, faqat ikki kishilik, suv tejash uchun
Omborda 4000 ta konserva, hammasi it uchun
Omborda faqat no'xat, ventilyatsiya buzuq
Sauna ishlaydi, isitish ishlamaydi
Qizil tugma bor, yonida "tegma, Akmal" deb yozilgan
Yopiq xona bor, ichkaridan kimdir taqillatyapti
Oldingi aholining skeletlari bor, stol atrofida, qo'lida karta
Kundalik topildi, oxirgi yozuv: "u orangizda"
Kuzatuv kameralari bor, hojatxonada ham
Shiftda ko'zgu, sababini hech kim aytmaydi
Kulrang telefon bor, har kecha soat 3 da jiringlaydi
Jarrohlik xonasi bor, devorida tirnoq izlari
Laboratoriya bor, probirkada nimadir suzyapti va qo'l silkiyapti
Inkubator bor, ko'rsatmasi xitoycha
Spirt zavodi bor, suv yo'q
Qurol xonasi bor, ichida faqat suv to'pponchasi
Kalamushlar bor, ular saylov o'tkazgan
Generator bor, uni velosiped kabi haydash kerak
Kutubxona bor, hammasi ajrashish haqida
Kinozal bor, faqat bitta kassetasi bor, yorlig'i yulingan
Issiqxona bor, bitta o'simlik, hamma jilmayib yuradi
Zindon bor, jihozlari yangi
Havo 6 kishiga mo'ljallangan, sanab chiqing
Muzlatgich bor, ichida oldingi komendant
Striptiz ustuni bor, u ham tayanch, olib tashlab bo'lmaydi
Karaoke bor, o'chirish tugmasi singan
Ikkinchi chiqish bor, to'g'ri kanalizatsiyaga
Devorda yozuv: "yettinchisiga ishonmanglar"`);

const THR=[
["Hojatxona portladi","Uch kun ichida 1 yillik zaxira ishlatilgan. Toshqin yotoqxonaga yetdi. Kim kiradi va nima bilan tozalaydi?"],
["Kimdir homilador","Test ijobiy, lekin testni kim topshirgani noma'lum. 9 oydan keyin ovqat yetmaydi."],
["Ovqat tugadi","Omborda 1 ta konserva qoldi. Kimdir boshqalarga qarab, lablarini yaladi."],
["Kechasi kimdir tishladi","Uch kishida tish izi bor. Uchalasi ham \"yoqdi\" deyapti. Kim tishlayapti?"],
["Tashqarida striptizchilar","Eshik tagida 12 nafar go'zal turibdi va yordam so'rayapti. Hammasining soyasi yo'q."],
["To'ntarish","Kechasi kimdir o'zini diktator deb e'lon qildi. Konserva va hojat qog'ozi uning qo'lida."],
["Jinsiy kasallik","Bir haftada hamma qichina boshladi. Hech kim hech kim bilan bo'lmaganini aytyapti."],
["Yopiq xona ochildi","Ichkaridan yalang'och chol chiqdi. U 20 yildan beri shu yerda va ijara haqi so'rayapti."],
["Samogon portladi","Oshxona yo'q. Ikki kishining qoshi yo'q. Tutun havo tizimiga kirdi."],
["Kalamushlar armiyasi","Ular tashkillashgan, formasi bor. Generator evaziga bitta odam so'rayapti."],
["Hammaning siri ochildi","Kuzatuv yozuvlari katta ekranda chiqdi. Bir soatdan keyin bir-biringizni o'ldirasiz."],
["Havo kamaydi","3 soatlik havo qoldi. Kimdir esa hozir ham gaz chiqaryapti."],
["Arvoh","Oldingi komendant qaytdi. U faqat eng gunohkor odam bilan gaplashmoqchi."],
["Appenditsit","Kesish kerak. Narkoz o'rniga samogon, jarroh o'rniga siz."],
["Orgiya janjali","Kecha nima bo'lganini hech kim eslamaydi. Lekin devor yo'q va echki boshqacha qarayapti."],
["Sobiqlar yetib keldi","Tashqarida hammangizning sobig'ingiz. Ularda tank bor."]];

// Tashqarida qolganlar taqdiri
const TAQ=L(`Eshik yopilgach, u 40 daqiqa so'kindi. Keyin jimlik. Keyin yana bitta so'kinish.
Uni tashqarida darrov qirol qilishdi. Keyin yeyishdi. Tartib shunday ekan.
U orqasiga qaramay ketdi va ustunga urildi.
Bir soatdan keyin u domofonni bosdi: "zaryadnikim qolib ketdi".
Uni oxirgi marta echki bilan ko'rishgan. Ikkalasi ham baxtli edi.
U tashqarida yangi bunker qurdi. Sizlarnikidan yaxshi. Bassyeni bor.
U falokatga o'zini tanishtirdi. Falokat noqulay ahvolda qoldi.
Undan faqat ichki kiyim qoldi. Yaxshi holatda emas.
U eshikka "hammangizni kechirdim" deb yozdi. Tagiga manzilingizni ham.
U yarim yo'lda qaytib keldi. Hech kim ochmadi, televizor ovozini balandlatishdi.
U tashqaridagilar bilan til topishdi va endi ular tomonda.
Uni o'zga sayyoraliklar olib ketdi va yarim soatda qaytarib tashladi.
U oxirgi so'zini aytmoqchi edi, eshik barmog'ini qisib qoldi.
U yalang'och holda quyosh botayotgan tomonga yugurdi. Nega yalang'och ekani noma'lum.
U uch kun yashadi va shu uch kun uning eng yaxshi kunlari bo'ldi.
U qabr qazib, ustiga sizning ismingizni yozib ketdi.
Uning xurragi hozir ham eshitilyapti. Demak, tirik.
U tashqarida turmush qurdi. Kelin tomonning tishlari ko'p.`);

// Yakuniy hikoya. {A},{B},{C} - omon qolganlar, {X} - tashqaridagi. {A0} - kasbi, {A2} - sog'lig'i, {A3} - hobbisi, {A4} - yuki, {A5} - fakti
const HIK=[
["Birinchi kecha",L(`Eshik yopilishi bilan {A} o'zini boshliq deb e'lon qildi. Asosi bitta edi: "{A0}". {B} kulib yubordi va yettita tishini yo'qotdi.
Hamma tanishuv kechasini o'tkazdi. {A} ichib olib, sirini aytdi: "{A5}". Shundan keyin hech kim uxlamadi.
{B} yukini ochdi: "{B4}". Xonada uzoq jimlik bo'ldi. {A} sekin so'radi: "Ikkovimizga yetadimi?"
Krovat bitta edi. {A} va {B} "shunchaki isinish uchun" birga yotdi. Ertalab ular ko'z ko'zga qaramadi.`)],
["Birinchi oy",L(`{B} zerikkanidan hobbisiga qaytdi: "{B3}". {A} avval qarshi edi, ikkinchi haftada o'zi ham qo'shildi.
{A} kasal bo'lib qoldi. Tashxis eski edi: "{A2}". Bitta hojatxona borligi endi haqiqiy fojiaga aylandi.
Eshik ortidan {X} ovozi keldi. U ichkaridagilarning barcha sirlarini baland ovozda aytib chiqdi va ketdi.
{A} va {B} konserva uchun mushtlashdi. Konserva ochilganda, ichidan no'xat chiqdi. Ikkalasi ham yig'ladi.`)],
["Olti oydan keyin",L(`Bunkerda ikki partiya paydo bo'ldi. Birini {A} boshqaradi, ikkinchisini kalamush. Reytingda kalamush oldinda.
{B} va {A} to'y qildi. Guvohlikka skelet o'tdi. Bir haftada ajrashishdi, skelet {B} tomonda qoldi.
Kimdir kechasi odam tishlay boshladi. Hamma {A}dan gumon qildi, chunki kasbi: "{A0}". Aslida {B} edi.
Ovqat tugay boshlagach, {B} kitobdan retsept o'qidi. {A} shundan beri eshigini qulflab uxlaydi.`)],
["Eshik ochilgan kun, yaxshi",L(`{A} birinchi chiqdi, quyoshga qaradi va aksirdi. {B} orqasidan tepib yubordi, chunki shuni ikki yil kutgan edi. Insoniyat davom etadi, afsuski.
Tashqarida ularni {X} kutib turardi. U semirgan, baxtli va restoran ochgan edi. "Joy yo'q", dedi u.
Hamma omon chiqdi. Tarixchilar {A} haykalini qurdi. Tagiga bitta so'z yozishdi: "{A0}". Kaptarlar uni darrov yaxshi ko'rdi.
{A} va {B} yangi davlat tuzdi. Birinchi qonun: bunkerda bo'lgan gaplar bunkerda qoladi. Ikkinchi qonun: echkiga tegmang.`)],
["Eshik ochilgan kun, yomon",L(`Eshikni qutqaruvchilar ochdi. Ichkarida {A} yolg'iz o'tirardi, qorni to'q. "Qolganlar hozir keladi", dedi u.
Topilgan yozuvda bitta gap bor edi: "Hammasiga {B} aybdor". Qo'lyozma ham {B}niki ekan.
Bunkerdan faqat kalamushlar chiqdi. Ular {A}ning kiyimini kiyib olgan va juda yaxshi gapirardi.
{X} eshikni ochib, ichkariga qaradi, hidladi va qaytib yopdi. "Yaxshiyam meni haydashgan", dedi u.`)]];
