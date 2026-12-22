// Bunker kartalari. Har qator - bitta karta. Qator qo'shsangiz, o'yinga o'zi qo'shiladi.
const L=s=>s.trim().split("\n").map(x=>x.trim());
const CAT=["Kasb","Gen","Sog'liq","Hobbi","Yuk","Fakt","Maxsus"];

const KASB=L(`Ginekolog
Seksolog
Urolog
Proktolog
Venerolog
Psixiatr
Psixolog
Narkolog
Jarroh
Stomatolog
Veterinar
Hamshira
Patologoanatom
Diktator
Qul
Prezident
Deputat
Qirol
Shpion
Yollanma qotil
Jallod
Mafiya boshlig'i
Narkobaron
Sutenyor
Eskortchi
Striptizyor
Porno aktyor
Seks-shop sotuvchisi
Bank o'g'risi
Firibgar
Kontrabandachi
Kollektor
Qaroqchi
Qamoqxona nazoratchisi
Go'rkov
Sekta rahbari
Folbin
Sovchi
Tamada
Masxaraboz
Bloger
Tiktoker
Model
Aktyor
Qo'shiqchi
Raqqosa
Jurnalist
Montajchi
Massajchi
Tatu ustasi
Sartarosh
Kosmetolog
Qassob
Oshpaz
Barmen
Ofitsiant
Taksist
Hammol
Santexnik
Elektrik
Payvandchi
Quruvchi
Farrosh
Qorovul
Fermer
Agronom
Cho'pon
Ovchi
Politsiyachi
YPX xodimi
Soliqchi
Advokat
Sudya
Harbiy
Snayper
Sapyor
Uchuvchi
Kosmonavt
Dasturchi
Xaker
Virusolog
Kimyogar
O'qituvchi
Maktab direktori`);

// label | yoshi (bo'lmasa tasodifiy, 18 dan katta)
const GEN=L(`Gey
Lesbiyanka
Biseksual
Aseksual
Panseksual
Trans ayol
Trans erkak
Nobinar
Germafrodit
Transvestit
Drag-qirolicha
Gumanoid
Kiborg
Robot
Klon
Mutant
O'zga sayyoralik
Vampir
Zombi
Bo'ri odam
Suv parisi
Jin
Shayton
Farishta
Mumiya
Neandertal
Kentavr
Arvoh
Gnom
Erkak
Erkak, bo'ydoq
Erkak, uylangan
Erkak, ajrashgan
Erkak, 4 xotinli
Erkak, bokira
Erkak, bepusht
Erkak, xotinboz
Erkak, kal
Erkak, semiz
Erkak, pakana
Erkak, jun bosgan
Erkak, onasining erkasi
Ayol
Ayol, turmush qurmagan
Ayol, turmushga chiqqan
Ayol, ajrashgan
Ayol, beva
Ayol, homilador
Ayol, bepusht
Ayol, bokira
Ayol, feministka
Ayol, soqolli
Ayol, semiz
Ayol, qaynona`);

const SOG=L(`Sog'lom
Ich ketishi
Qabziyat
Gemorroy
Impotensiya
Nimfomaniya
Prostatit
Gonoreya
Sifilis
Qov biti
Bepushtlik
Siydik tuta olmaslik
Gaz ko'pligi
Alkogolizm
Giyohvandlik
Kashandalik
Shizofreniya
Paranoya
Depressiya
Kleptomaniya
Piromaniya
Klaustrofobiya
Turett sindromi
Lunatizm
Uyqusizlik
Xurrak
Amneziya
Epilepsiya
Astma
Diabet
Allergiya
Gipertoniya
Yurak xastaligi
Bitta buyrak
Bitta ko'z
Bitta qo'l
Yog'och oyoq
Tish yo'q
Kallik
Karlik
Ko'rlik
Soqovlik
Duduqlanish
Daltonizm
Semizlik
Anoreksiya
Qutirish
O'lat
Gepatit
Sil
Gijja
Oyoq zamburug'i
Oyoq hidi
Og'iz hidi
Silikon ko'krak
Uchinchi ko'krak`);

const HOB=L(`BDSM
Nudizm
Porno ko'rish
Erotik massaj
Striptiz raqsi
Orgiya tashkil qilish
Ichki kiyim yig'ish
Qo'shnilarni kuzatish
Sobig'iga yozish
G'iybat
Pikap
Tinder
Qimor
Poker
Aroq haydash
Ichkilik
Kalyan
Nasha ekish
Mushtlashish
Boks
Karate
Yoga
Fitnes
Futbol
Shaxmat
Ovchilik
Baliq ovi
Qurol yig'ish
Pichoq otish
Bomba yasash
Qulf ochish
O'g'irlik
Mashina o'g'irlash
Xakerlik
Sehrgarlik
Vudu
Ruh chaqirish
Astrologiya
Taro
Qabriston kezish
Tish yig'ish
Ilon boqish
Qo'ziqorin terish
Bog'dorchilik
Ovqat pishirish
Tikuvchilik
To'qish
Karaoke
Rep o'qish
Gitara
Tiktok suratga olish
Selfi
Kompyuter o'yinlari
Anime
Kosplay
Uxlash`);

const YUK=L(`Prezervativ
Viagra
Vibrator
Rezina qo'g'irchoq
Naruchnik
Qamchi
Porno jurnal
Homiladorlik testi
Klizma
Tuvak
Tualet qog'ozi
Eski trusik
Pampers
Aroq
Spirt
Sigaret
Nasha
Kokain
Avtomat
To'pponcha
Granata
Dinamit
Pichoq
Bolta
Qilich
Elektroshoker
Tobut
Murda
Kesilgan barmoq
Skelet
Echki
Tovuq
It
Ilon
Qaynona
Bir chamadon pul
Oltin
Yadro tugmasi
Dori qutisi
Antibiotik
Jarrohlik asboblari
Protivogaz
Dozimetr
Generator
Quyosh paneli
Suv filtri
Ratsiya
Fonar
Asboblar qutisi
Bir qop guruch
Bir quti konserva
Bir qop no'xat
Urug'lar
Qozon
Karaoke kolonka
Noutbuk
Bo'sh chamadon`);

const FAKT=L(`Odam o'ldirgan
Odam go'shti yegan
Qamoqda o'tirgan
Qidiruvda
Qamoqdan qochgan
Jinnixonadan qochgan
Bank o'margan
Hammadan qarzi bor
Sobiq josus
Sobiq prostitutka
Pornoga tushgan
Intim videosi tarqalgan
Hali ham bokira
Jinsini o'zgartirgan
10 marta ajrashgan
Erini zaharlagan
Xotinini almashgan
Eng yaqin do'stini sotgan
Do'stining sevgilisi bilan yotgan
To'yidan qochgan
Yashirin bolasi bor
Diktatorning farzandi
Asrab olingan
Klonlangan
O'z o'limini soxtalashtirgan
Klinik o'limdan qaytgan
O'zga sayyoraliklar o'g'irlagan
Kosmosda bo'lgan
Urushda qatnashgan
Sekta a'zosi
Shaytonga sig'inadi
Arvoh ko'radi
Kelajakni ko'radi
Buyragini sotgan
Organ savdosi bilan shug'ullangan
Soxta diplom
Soxta pasport
Doim yolg'on gapiradi
Sir saqlay olmaydi
Hammani yomon ko'radi
Odamlardan qo'rqadi
Qorong'idan qo'rqadi
Qondan qo'rqadi
Dushda siyadi
Qo'lini yuvmaydi
Bir oy yuvinmagan
Uxlaganda gapiradi
Yalang'och uxlaydi
Kechasi ovqat o'g'irlaydi
Vegan
Lotereya yutgan
Millioner
Uysiz yashagan
Bunkerni o'zi qurgan
Bunkerga pora berib kirgan
Birinchi yordamni biladi
5 ta til biladi`);

const MAX=L(`Bitta ovoz berishda ovozingiz 2 taga sanaladi.
Bitta ovoz berishda sizga qarshi ovozlar sanalmaydi.
Bitta ovoz berishda boshqa o'yinchini himoya qiling.
Tanlagan o'yinchingiz bir marta ovoz bermaydi.
Ovoz berish natijasini bekor qiling, hamma qayta ovoz beradi.
Sizga qarshi 2 ta ovozni olib tashlang.
Tanlagan o'yinchingizga 1 ta ovoz qo'shing.
Tanlagan o'yinchingizga 2 ta ovoz qo'shing.
Bitta ovozni boshqa o'yinchiga o'tkazing.
Bergan ovozingizni bir marta o'zgartiring.
Keyingi ovoz berish ochiq bo'ladi.
Tanlagan o'yinchingiz bir marta siz aytgan odamga ovoz beradi.
Tanlagan o'yinchingiz bir marta sizga qarshi ovoz bera olmaydi.
Ikki o'yinchi bir marta bir-biriga ovoz bera olmaydi.
Sizni chiqarishsa, tanlagan o'yinchingiz 1 ta ovoz oladi.
Kasb kartangizni almashtiring.
Gen kartangizni almashtiring.
Sog'liq kartangizni almashtiring.
Hobbi kartangizni almashtiring.
Yuk kartangizni almashtiring.
Fakt kartangizni almashtiring.
Boshqa o'yinchining kasb kartasini almashtiring.
Boshqa o'yinchining gen kartasini almashtiring.
Boshqa o'yinchining sog'liq kartasini almashtiring.
Boshqa o'yinchining hobbi kartasini almashtiring.
Boshqa o'yinchining yuk kartasini almashtiring.
Boshqa o'yinchining fakt kartasini almashtiring.
Tanlagan o'yinchingiz kasb kartasini ochadi.
Tanlagan o'yinchingiz gen kartasini ochadi.
Tanlagan o'yinchingiz sog'liq kartasini ochadi.
Tanlagan o'yinchingiz hobbi kartasini ochadi.
Tanlagan o'yinchingiz yuk kartasini ochadi.
Tanlagan o'yinchingiz fakt kartasini ochadi.
Tanlagan o'yinchingiz siz aytgan kartani ochadi.
Hamma kasb kartasini ochadi.
Hamma gen kartasini ochadi.
Hamma sog'liq kartasini ochadi.
Hamma hobbi kartasini ochadi.
Hamma yuk kartasini ochadi.
Hamma fakt kartasini ochadi.
Bitta savol bering, o'yinchi rostini aytadi.
Tanlagan o'yinchingiz bitta bahsda jim turadi.
Bir daqiqa faqat siz gapirasiz.
Tanlagan o'yinchingiz sizni 30 soniya himoya qiladi.
Tanlagan o'yinchingiz o'zini qo'shiq bilan himoya qiladi.
Hamma sizni bittadan maqtaydi.
Tanlagan o'yinchingiz bilan tosh-qaychi-qog'oz o'ynang, yutqazgan 1 ta ovoz oladi.
Tanlagan o'yinchingiz oxirgi yozgan xabarini o'qiydi.
Tanlagan o'yinchingiz 10 marta o'tirib-turadi.
Tanlagan o'yinchingiz hammaga choy quyib beradi.`);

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

const BUN=L(`Bitta krovat
Eshiksiz hojatxona
Ikki kishilik dush
It konservasi
Bir ombor no'xat
Sauna
Basseyn
Qizil tugma
Qulflangan xona
Skeletlar
Eski kundalik
Kuzatuv kameralari
Shiftda oyna
Eski telefon
Operatsiya xonasi
Laboratoriya
Inkubator
Aroq zavodi
Qurolxona
Kalamushlar
Velosiped-generator
Kutubxona
Kinozal
Issiqxona
Zindon
Muzlatgich
Striptiz ustuni
Karaoke xonasi
Yashirin chiqish
Sport zali`);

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

// Hikoyaning davomi (DIS tartibida)
const DAV=[
"Siz karvon bo'lib qochdingiz: kimdir kelinning tuflisi bilan, kimdir bir laganda osh bilan. Orqada karnay-surnay chalinardi, endi uni o'liklar chalardi. Bunkerni to'yxonaning yerto'lasidan topdingiz. Eshikda qog'oz bor edi: \"Faqat VIP mehmonlar uchun\".",
"Birinchi kuni odamlar tarmoqdan uzishga urindi, lekin rozetkalar ham ular tomonda edi. Dazmol yo'l to'sdi, blender ishora qildi. Siz faqat mexanik eshigi bor eski bunkerni topdingiz. Ichkarida bitta elektr buyum qolgan edi: chaynik. Hech kim unga e'tibor bermadi.",
"Sirena chalinganda hamma telefoniga qaradi: \"Bu reklama bo'lsa kerak\". Siz yugurdingiz, chunki itlar yugurayotgan edi. Eski sovet bunkerining eshigi ochiq ekan. Devorda plakat: \"Yadro zarbasida stol tagiga kiring\". Stol bitta edi.",
"Ko'chalar bo'shab qoldi, derazalar esa terlab ketdi. Protivogaz kiyganlar omon qoldi, lekin ular ham bir-biriga boshqacha qaray boshladi. Bunkerga yetib kelganingizda, eshikdagi qoidani o'qidingiz: \"Orada kamida ikki metr\". Bunkerning eni bir yarim metr.",
"Kollektorlar xushmuomala edi: avval qo'ng'iroq, keyin SMS, keyin butun shaharni olib ketish. Har bir odamning narxi ko'zida ko'rinadigan bo'ldi. Siz bunkerga yashirindingiz, lekin eshikda allaqachon shtrix-kod bor edi. Demak, bunker ham garovda.",
"Odamlar avval kuldi, keyin yugurdi. Eng tez yugurganlar hammomxonaga kirdi, bu esa ularning uyi edi. Siz bunkerni tapochka izlari orqali topdingiz. Ichkarida quruq, qorong'i va iliq. Kech tushunib yetdingiz: suvaraklar aynan shunday joyni yoqtiradi.",
"Sovuq shunday tez keldiki, janjallashayotgan er-xotinlar shu holatda muzlab qoldi. Siz muzlagan taksidan tushib, 300 metrni 6 soatda yurdingiz. Bunker eshigi issiq edi. Ichkaridan sobig'ingizning atiri hidi kelardi. Hech kim bu haqda gapirmadi.",
"Birinchi hafta tinch o'tdi: o'liklar kommunal qarzini to'ladi. Keyin ular uylarga ko'chib kirdi va tiriklarni \"vaqtincha\" deb atadi. Siz bunkerni qabriston tagidan topdingiz. Bu aqlli fikr edi: egalarining hammasi chiqib ketgan.",
"Portlash emas, puflash bo'ldi. Tomlar uchdi, qushlar indamay yiqildi. Aybdor topilmadi, chunki hamma bir-biriga qaradi. Siz bunkerga burningizni ushlab kirdingiz va eshikni yopdingiz. Shundan keyin kimdir past ovozda \"kechirasizlar\" dedi.",
"Birinchi bo'lib suzish hovuzlari taslim bo'ldi. Kitlar qo'shig'i radioda birinchi o'ringa chiqdi, tarjimasi esa qo'rqinchli edi. Siz tog'dagi bunkerga qayiqda yetib keldingiz. Eshik suvdan ikki metr balandda edi. Kecha u uch metr edi.",
"Odamlar xaritasiz uyini topa olmadi. Yuzlab kishi do'kon oldida \"yuklanyapti\" deb kutib turdi. Siz bunkerga eski qog'oz xarita bilan yetdingiz, uni bittangiz ikki barmog'i bilan kattalashtirmoqchi bo'ldi. Ichkarida yozuv bor edi: \"Parol stol tagida\". Stol tagi bo'm-bo'sh.",
"Oy avval mahalla g'iybatlarini aytdi, keyin davlat sirlarini. Ikkinchisi hech kimni qiziqtirmadi. Odamlar yer tagiga qochdi: urushdan emas, uyatdan. Siz bunkerga kirib, yengil nafas oldingiz. Shu payt shiftdan ovoz keldi: \"Sizlarni ham ko'ryapman\"."];
// Har 2 raundda bunkerdagi holat: matn, yangi jihoz, ta'siri
// sog, gen, yuk - {A} ning shu kartasi yangilanadi va ochiladi; t30, t90 - bahs shuncha soniya
const HOL=[
[["Zombilar to'yona olib keldi: ventilyatsiyadan bitta qo'l tushdi va u hali qimirlayapti. Uni ushlagan {A} o'zini g'alati his qilyapti.", "Ventilyatsiyada o'ynoqi zombi qo'li bor", "sog"], ["Kelin bunkerni topdi. U eshikni sindirmayapti, u kuyov qidiryapti. Tanlovi {A}ga tushdi. Muhokamaga vaqt kam, karnay yaqinlashyapti.", "Eshik tagida to'y dasturxoni yozilgan, taomlar qimirlaydi", "t30"]],
[["Chaynik bunkerdagi hamma jihozni o'z tomoniga og'dirdi. Kechasi ular {A}ning yukini tintuv qilib, almashtirib qo'ydi.", "Muzlatgich qulflandi, ochilishi uchun kechirim so'rash kerak", "yuk"], ["Chaynik muzokara taklif qildi: bitta odamni bersangiz, choy qaynatib beradi. U shoshirmayapti, uning vaqti ko'p.", "Chaynik endi komendant, buyruqlari hushtak bilan", "t90"]],
[["Filtr radiatsiyani o'tkazib yubordi. Ertalab {A} boshqacha uyg'ondi va ko'zguga qarab, uzoq jim turdi.", "Yarqiraydigan ko'lmak paydo bo'ldi, tunda chiroq o'rnida", "gen"], ["Radiodan tanish ovoz keldi: ikkala prezident mehmonga kelyapti. Ular mast va qo'llarida yana bitta tugma bor.", "Eshik oldida prezidentlar, sovg'asi raketa", "t30"]],
[["Virus tirqishdan kirdi. Birinchi bo'lib {A} yuqtirdi va butun kecha generatorga she'r o'qidi.", "Karantin burchagi: parda, sham va shubhali musiqa", "sog"], ["Hamma bir-biriga yoqib qoldi. Muhokama cho'zilyapti, chunki hech kim hech kimni haydagisi kelmayapti.", "Yagona krovat sindi, sababini hech kim aytmaydi", "t90"]],
[["Ko'rinmas inspektor kirib, mulkni ro'yxatga oldi. {A}ning yuki musodara qilinib, o'rniga boshqasi qoldirildi.", "Hamma narsaga \"garovda\" degan stiker yopishtirilgan", "yuk"], ["Oxirgi ogohlantirish keldi: bitta odam qarzni yopadi. Taymer devorda yonib turibdi.", "Devorda qarz hisoblagichi, u tez aylanyapti", "t30"]],
[["Devordan tuxum topildi, futbol to'pidek. Kechasi u yorildi va ichidan chiqqan bola {A}ni \"onajon\" dedi.", "Suvarak bolasi bor, oyiga 40 kilo o'sadi", "gen"], ["Ularning podshosi mo'ylovini eshik tirqishidan kiritib, sizni bittalab hidlayapti. Tez hal qiling.", "Tirqishdan ulkan mo'ylov chiqib turibdi, u eshitadi", "t30"]],
[["Isitish o'chdi. Hamma bitta ko'rpaga kirdi va {A} haqida ortiqcha narsa bilib oldi.", "Ko'rpa bitta, navbat jadvali bor", "sog"], ["Sobiqlar eshikni eritdi. Ular isinishni emas, gaplashib olishni xohlaydi. Bu uzoq davom etadi.", "Dahlizda sobiqlar o'tiribdi, choy so'rayapti", "t90"]],
[["Pastki qavatdan komissiya keldi. Hujjatlarga ko'ra, {A} 1974-yilda o'lgan. Endi yangi hujjat kerak.", "Navbat raqamini beruvchi skelet o'tiribdi", "gen"], ["O'liklar ijara haqini so'radi: bitta tirik odam. Shartnomani o'qishga vaqt berishdi, u 90 bet.", "Ijara shartnomasi bor, imzo qon bilan", "t90"]],
[["Ombordagi no'xat xaltasi yirtildi va kimdir uni kechasi yegan. Tekshiruv {A}ga olib keldi.", "Gaz datchigi o'rnatildi, u to'xtamay chalinadi", "sog"], ["Havo quyuqlashdi, uni endi ko'rsa bo'ladi. Uzoq gapirganlar hushidan ketyapti, qisqa gapiring.", "Havoni pichoq bilan kesib, bo'lib olish mumkin", "t30"]],
[["Poldan suv chiqdi va u bilan birga sakkizoyoq tergovchi keldi. {A}ning yukini dalil sifatida almashtirib qo'ydi.", "Polda tizzagacha suv, ichida kimdir suzyapti", "yuk"], ["Katta kit eshikni taqillatdi. U hukm chiqarishdan oldin hammani tinglamoqchi, shoshilmaydi.", "Illyuminatorda ulkan ko'z, u qovog'ini yummaydi", "t90"]],
[["Zerikishdan hamma eski suratlarni ko'rsata boshladi. {A}ning ortiqcha surati chiqib qoldi.", "Devorda qog'oz tarmoq: hamma yozadi va layk chizadi", "gen"], ["Blogerlar qabilasi bunkerni o'rab oldi va ommaviy ovoz berish talab qilyapti. Efir 30 soniyadan keyin.", "Eshik tagida halqa chiroqlar, yorug'lik o'chmaydi", "t30"]],
[["Oy pastga engashib, {A} haqida hamma narsani aytib berdi. Bir qismi yolg'on, lekin yomonrog'i rost.", "Shiftda oy nuri tushadigan teshik bor, u gapiradi", "sog"], ["Oy tunda hammaning tushini baland ovozda o'qib berdi. Endi bahs uchun mavzu ko'p.", "Tushlar kitobi bor, uni oy yozgan, 18+", "t90"]]];
