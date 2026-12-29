/* Ortak teknik sözlük. Bütün sayfalar bu dosyayı kullanır.
   Yeni terim: alttaki listeye bir satır ekle, sıra önemli değil.
   Biçim: Türkçe terim|İngilizcesi|Açıklama|dersler
   Dersler virgülle ayrılır, ilki bağlantı olur. Dersi yoksa yalnız bölüm yazılır: "2."
   Açmak için: window.terimlerAc()  */
(()=>{
 'use strict';
 const VERI=`
Motosiklet|Motorcycle|İki tekerlekli motorlu taşıtların genel adı. Dar anlamda, bacağını selenin üstünden atarak bindiğin ve vitesini kendin değiştirdiğin tür.|0.2
Sele yüksekliği|Seat height|Boş motosiklette yerden selenin en alçak noktasına kadar olan mesafe.|0.3
Bacak içi|Inseam|Yerden bacağının başladığı yere kadar olan boy. Ayağının yere basıp basmayacağını boyundan daha iyi anlatır.|0.3
Yerden yükseklik|Ground clearance|Yer ile motosikletin en alçak parçası arasındaki boşluk.|0.3
Kuru ağırlık|Dry weight|Yakıtsız, bazen yağsız ve susuz ağırlık.|0.3
Yaş ağırlık|Wet weight, kerb weight|Bütün sıvıları ve yakıtıyla yola hazır ağırlık.|0.3
Taşıma kapasitesi|Payload, maximum load|Sürücü, yolcu, eşya ve aksesuarların toplam ağırlık sınırı.|0.3
Kilovat (kW)|Kilowatt|Güç birimi. 1 kW, 1,36 PS ya da 1,34 hp eder.|0.3
Krank gücü|Crank power|Motorun çıkışında ölçülen güç. Kataloglarda yazan budur, arka tekerde ölçülen değer daha düşük çıkar.|0.3
L sınıfı|L-category vehicle|Avrupa’da ve Türkiye’de moped, motosiklet, üç ve hafif dört tekerli araçların ortak sınıfı. L1e’den L7e’ye kadar gider.|0.4
A1 ehliyeti|A1 licence|16 yaşında alınır. 125 cc’ye ve 11 kW’a kadar motosikletleri kapsar.|0.4
A2 ehliyeti|A2 licence|18 yaşında alınır. 35 kW’a kadar motosikletleri kapsar.|0.4
A ehliyeti|A licence|Bütün motosikletleri kapsar. İki yıllık A2 ile 20, doğrudan 24 yaşında alınır.|0.4
B1 ehliyeti|B1 licence|15 kW’a kadar dört tekerli motosikletlerin ehliyeti. 16 yaşında alınır.|0.4
MTV|Motor vehicle tax|Motorlu taşıtlar vergisi. Motosiklette motor hacmine ve yaşa göre yılda iki taksitle ödenir.|0.4
Trafik sigortası|Compulsory third-party insurance|Karşı tarafa verdiğin zararı ödeyen zorunlu sigorta. Kendi motosikletini kapsamaz.|0.4
Hasarsızlık basamağı|No-claims level|Sigorta fiyatını belirleyen 0–8 arası basamak. Yeni başlayan 4’ten girer, hasarsız geçen yıllar indirim getirir.|0.4
Sürekli güç|Continuous rated power|Elektrik motorunun ısınmadan uzun süre verebildiği güç. Ehliyet hesabında bu geçer.|0.4
Scooter|Scooter|Önü açık, ayakların düz tabana bastığı motosiklet. Vitesi çoğunda kendiliğinden değişir.|0.2,4.5
Cub|Underbone, step-through|Alçak gövdeli, küçük hacimli motosiklet. Vites pedalla değişir, debriyaj kendiliğinden açılır.|0.2
Moped|Moped|50 cc’yi ve 45 km/h’yi geçmeyen hafif araç sınıfı. Gövdesi çoğunda scooter gibidir.|0.2,0.4
Maxi scooter|Maxi scooter|Büyük hacimli, otoyola uygun scooter.|0.2
Naked|Naked, roadster|Karenajı olmayan, motoru ve şasisi görünen yol motosikleti.|0.2
Supersport|Supersport|Yarış motosikletine en yakın, tam karenajlı ve alçak gidonlu tür.|0.2
Sport touring|Sport touring|Hızlı uzun yol için yarım ya da tam karenajlı, çanta takılabilen tür.|0.2
Touring|Touring|Büyük siperli, çantalı, uzun yolda sürücü ve yolcu rahatlığına göre yapılmış tür.|0.2
Adventure|Adventure, ADV|Uzun yola ve bozuk zemine birlikte uygun, yüksek ve korumalı tür.|0.2
On-off|Dual sport, enduro|Yolda da arazide de sürülebilen, hafif, farlı ve plakalı motosiklet.|0.2
Custom|Cruiser, chopper|Alçak seleli, ayaklıkları çoğunda önde olan, rahat sürüşlü tür.|0.2
LMC|Light motorcycle|Hafif motosiklet. Çoğu 125 cc’dir.|0.2
Motokros|Motocross, MX|Kapalı toprak pistte yarışmak için yapılan, trafiğe çıkamayan motosiklet.|0.2
Supermoto|Supermoto|Arazi gövdesine 17 inç jant, yol lastiği ve büyük fren takılmış tür.|0.2
Trial|Trials|Engelleri ayak yere değmeden, ayakta geçmek için yapılan selesiz motosiklet.|0.2
Cafe racer|Café racer|1960’ların Londra’sından gelen, alçak gidonlu ve tek seleli stil.|0.2
Scrambler|Scrambler|Yol motosikletinin yüksek egzoz ve hafif dişli lastikle toprağa uyarlanmış hâli.|0.2
Oturuş üçgeni|Ergonomic triangle|El, kalça ve ayağın birbirine göre yeri. Sürücünün ne kadar eğileceğini belirler.|0.2
Vites pedalı|Shift lever|Sol ayakla vites küçültüp büyüttüğün pedal.|4.3
Arka fren pedalı|Rear brake pedal|Motosiklette sağ ayakla bastığın fren.|9.1
Sele|Seat|Sürücünün ve yolcunun oturduğu yer.|0.2
Alt ölü nokta (AÖN)|Bottom dead centre, BDC|Pistonun krank miline en yakın olduğu uç konum.|1.1,1.2
Üst ölü nokta (ÜÖN)|Top dead centre, TDC|Pistonun silindir kapağına en yakın olduğu uç konum.|1.1,1.2,3.2
Piston|Piston|Silindirin içinde inip çıkar. Yanma basıncını biyel üzerinden krank miline iletir.|1.1
Segman|Piston ring|Pistonun çevresindeki kanala oturan halka. Gazın kartere kaçmasını ve yağın yanma odasına geçmesini sınırlar.|1.1,1.3,1.4,1.5,1.6,4.3
Biyel|Connecting rod|Pistonu krank miline bağlayan kol. Küçük ucu piston pimine, büyük ucu krank muylusuna oturur.|1.1,1.2,1.3,1.4,1.5,1.6,1.8
Krank mili|Crankshaft|Pistonların inip çıkma hareketini dönmeye çevirir.|1.1,4.5
Krank muylusu|Crankpin|Biyelin kranka bağlandığı mil. Krankın dönme ekseninden uzakta durduğu için piston kuvveti dönmeye çevrilir.|1.3,1.1,1.5,1.6,1.10,1.11
Karter|Crankcase|Krank milini ve çoğu motosiklette şanzımanı içine alan gövde. Islak karterli motorda yağ da burada bekler.|1.8,1.2,1.6,1.7,4.1,4.3,1.1
Silindir|Cylinder|Pistonun içinde hareket ettiği yuva.|1.1
Silindir kapağı|Cylinder head|Silindirin üstünü kapatır. Supaplar, buji ve gaz kanalları bu parçadadır.|1.1,1.3,1.4,1.6,1.7,1.8,3.2
Yanma odası|Combustion chamber|Piston tepedeyken üstünde kalan boşluk. Karışım burada sıkışır ve yanar.|1.1,3.2,1.7,1.8,2.2
Emme supabı|Intake valve|Açılınca taze karışımı silindire alır, kapanınca geri kaçmasını önler.|1.1,1.4,1.6,2.2
Egzoz supabı|Exhaust valve|Açılınca yanmış gazı egzoz kanalına bırakır.|1.1,1.3,1.4,1.5,1.6,3.2,2.5
Emme kanalı|Intake port|Havayı ya da karışımı emme supabına götüren geçit.|1.1,2.2
Egzoz kanalı|Exhaust port|Sıcak gazı silindirden egzoz borusuna götüren geçit.|1.1,2.5
Supap yayı|Valve spring|Kam geçtikten sonra supabı yuvasına geri bastırır.|1.1,1.3,1.5
Supap boşluğu|Valve clearance|Supap ile onu açan parça arasındaki küçük aralık. Belirli kilometrede ölçülür. Boşluk kapanırsa supap yuvasına tam oturmaz ve yanabilir.|1.1,1.5,1.6
Supap bindirmesi|Valve overlap|Egzoz biterken emme başlarken iki supabın kısa süre birlikte açık kalması.|1.1,1.9,2.5
Eksantrik mili|Camshaft|Üzerindeki kamlarla supapları açar. Dört zamanlı motorda krankın yarı hızında döner.|1.1,1.5,1.8,1.9
Kam|Cam|Dönerken karşısındaki parçayı iten çıkıntılı biçim. Supapları eksantrik milindeki kamlar, kampana pabuçlarını fren kamı açar.|1.1,4.5,9.1,1.9
Eksantrik zinciri|Cam chain|Krankın dönüşünü üstteki eksantrik millerine taşır.|1.1,1.3,1.4,1.5
Zincir gergisi|Cam chain tensioner|Eksantrik zincirinin boşluğunu alır. Aşınınca soğuk çalıştırmada şıkırtı duyulur.|1.5,1.3,6.3,1.1
DOHC|Double overhead camshaft|Kapağın üstünde iki eksantrik mili bulunan düzen. Biri emme, öteki egzoz supaplarını açar.|1.1
SOHC|Single overhead camshaft|Kapağın üstünde tek eksantrik mili bulunan düzen. Aynı mil emme ve egzoz supaplarını açar.|1.1
Rocker arm (supap kolu)|Rocker arm|Kamın kuvvetini supaba ileten, ortasından dönen kısa kol. SOHC motorlarda sık görülür.|1.1,1.9
Supap fincanı|Valve bucket, tappet|Kam ile supap sapının arasında duran, ters çevrilmiş küçük kap. Kam bu parçaya basar.|1.1,1.9
OHV|Overhead valve, pushrod|Eksantrik mili karterde duran, supapları uzun çubuklarla açan düzen.|1.1
Unicam|Honda Unicam|Honda’nın tek eksantrikli, dört supaplı küçük kapağı. Emmeyi kam doğrudan, egzozu rocker arm açar.|1.1
Kısa stroklu motor|Oversquare engine|Silindir çapı strokundan büyük motor. Devir çevirmeyi sever.|1.1
Uzun stroklu motor|Undersquare engine|Stroku silindir çapından büyük motor. Gücünü alt devirde verir.|1.1
Kompresyon ölçümü|Compression test|Buji deliğine takılan saatle silindirin basıncını ölçme. Segman ve supap kaçağını gösterir.|1.1
Supap lastiği|Valve stem seal|Supap sapından yanma odasına yağ sızmasını önleyen küçük conta.|1.1,1.6
Supap yuvası|Valve seat|Supabın kapanınca oturduğu halka. Supap ısısını en çok buradan verir.|1.1
Egzoz valfi (power valve)|Power valve, YPVS|İki zamanlıda egzoz penceresinin yüksekliğini devre göre değiştiren parça. Alt devirde iner, üst devirde kalkar.|1.2
Egzoz penceresi|Exhaust port|İki zamanlıda silindir duvarındaki çıkış açıklığı. Pistonun kenarı açıp kapatır.|1.2
Transfer penceresi|Transfer port window|Taze karışımın karterden silindire girdiği açıklık.|1.2
Ön sıkıştırma|Primary compression|İki zamanlıda inen pistonun karterdeki karışımı sıkıştırması. Karışımı silindire bu basınç iter.|1.2
Güç bandı|Power band|Motorun en canlı çektiği devir aralığı. İki zamanlıda dar ve belirgindir.|1.2
TPI|Transfer Port Injection|Yakıtı iki zamanlının transfer kanalına püskürten sistem. Karterden yalnız hava ve yağ geçer.|1.2
TBI|Throttle Body Injection|Yakıtı gaz kelebeği gövdesinden veren enjeksiyon. İki zamanlıda yakıt karterden geçer, miktarını bilgisayar ayarlar.|1.2
Yağ oranı|Premix ratio, fuel-oil ratio|İki zamanlıda benzinin yağa oranı. 50 : 1, 50 litre benzine 1 litre yağ demektir.|1.2
Yağ pompası (iki zamanlı)|Oil injection, Autolube|Yağı ayrı hazneden alıp motorun emişine ölçülü veren pompa. Depoda karışım hazırlama derdini kaldırır.|1.2
Üst takım|Top end|İki zamanlıda düzenli yenilenen piston, segman ve pim takımı.|1.2
Piston sıkışması|Piston seizure|Yağsız ya da çok ısınan pistonun şişip silindire yapışması. Arka tekeri kilitleyebilir.|1.2,1.7,1.8
Karter keçesi|Crankshaft seal|Krank milinin karterden çıktığı yeri kapatan keçe. İki zamanlıda yıpranırsa motor hava ya da şanzıman yağı çeker.|1.2
Dört zaman|Four-stroke cycle|Emme, sıkıştırma, iş ve egzoz. Bir çevrim krankın iki turunda tamamlanır.|1.1,1.2,1.3,1.4,1.5,1.6,2.1,2.2,3.1,6.1,6.2,7.1
Strok|Stroke|Pistonun alt ve üst ölü nokta arasında aldığı yol. Süspansiyonda da parçanın toplam hareket mesafesi için kullanılır.|1.1,1.5,1.2,1.3,1.4,1.6,2.1,2.3,3.1,3.2,4.3,4.4,4.5,4.6,5.1,5.2,6.1,6.2,6.3,7.1,7.2,7.3,8.1,8.2,8.3,9.1,9.2,9.3,9.4,10.1,10.2,10.3,10.4,10.5,7.4
Silindir çapı|Bore|Silindirin iç çapı. Çap ve strok birlikte motorun hacmini belirler.|1.1,1.5,1.3,1.6
Motor hacmi|Displacement|Pistonların bir strokta süpürdüğü toplam hacim. Santimetreküp (cc) ile yazılır.|1.1,1.5
Sıkıştırma oranı|Compression ratio|Piston alttayken silindirde kalan hacmin, piston tepedeyken kalan hacme oranı.|1.1,3.2
Tork|Torque|Döndürme kuvveti. Newton metre (Nm) ile ölçülür.|1.5,1.2,1.3,1.6,3.2,4.1,4.2,4.3,4.4,4.5,4.6,8.3,10.3,10.4,0.3
Beygir gücü|Horsepower, hp|Motorun birim zamanda yaptığı iş. Tork ile devrin çarpımından gelir.|1.5,0.3
Devir|Revolutions per minute, rpm|Krankın bir dakikada attığı tur sayısı.|1.1
Rölanti|Idle|Gaz kapalıyken motorun kendi kendine döndüğü en düşük kararlı devir.|2.1,1.3,1.5,1.7,1.8,2.2,2.3,3.1,3.2,4.1,4.5,5.1
Volan|Flywheel|Krankla dönen ağır parça. Dönüşü düzgünleştirir. Küçük motorlarda mıknatısları taşıyıp elektrik de üretir.|3.1,1.3,1.5,1.6,3.2
İki zamanlı motor|Two-stroke engine|Bütün çevrimi krankın tek turunda tamamlayan motor. Supap yerine silindirdeki pencereler çalışır.|1.2,1.3,1.8
Yaprak valf (petek)|Reed valve|İnce yapraklı tek yönlü kapı. Karışımı kartere alır, geri kaçırmaz.|1.2
Transfer kanalı|Transfer port|İki zamanlı motorda karışımı karterden silindire taşıyan kanal.|1.2
Süpürme|Scavenging|Taze karışımın yanmış gazı egzoza doğru itmesi.|1.2
Genişleme odalı egzoz|Expansion chamber|İki zamanlıda genişleyip daralan egzoz. Dönen basınç dalgası kaçan karışımın bir bölümünü silindire geri iter.|1.2
Paralel iki silindir|Parallel twin|İki silindirin yan yana dizildiği motor.|1.3,1.4,1.6
Krank açısı|Crank angle|İki krank muylusu arasındaki açı. Ateşleme ritmini, sesi ve titreşimi belirler: 180°, 270°, 360° gibi.|1.3,1.1,1.4,1.5,1.6,3.2,1.10,1.11
Ateşleme aralığı|Firing interval|Art arda gelen iki ateşleme arasında krankın döndüğü açı.|1.3,1.4,1.5,1.6,1.10,1.11
Balansör|Balancer shaft|Krankla birlikte dönen ağırlıklı mil. Pistonların yarattığı titreşime karşı kuvvet üretir.|1.3,1.4,1.5,1.6,1.1,1.10,1.11
Karşı ağırlık|Counterweight|Krankın üzerindeki ağırlık. Pistonun ve biyelin kuvvetinin bir bölümünü dengeler.|1.3,1.4,1.5,1.6,1.1,1.10,1.11
Birinci derece titreşim|Primary vibration|Krankın her turunda bir kez gelen titreşim.|1.3
İkinci derece titreşim|Secondary vibration|Krankın her turunda iki kez gelen, daha ince titreşim.|1.3,1.5
Atalet torku|Inertia torque|Pistonların hızlanıp yavaşlarken kranka verdiği ek döndürme kuvveti.|1.3,1.5,1.1
Senkron ayarı|Throttle synchronisation|Silindirlerin aldığı hava miktarını eşitleme işlemi. Vakum saatleriyle yapılır.|2.1,1.3,1.5
V2 motor|V-twin|İki silindirin V biçiminde durup çoğunlukla aynı muyluyu paylaştığı motor.|1.4,1.3,1.5
V açısı|V angle|V motorda silindirler arasındaki açı. Dengeyi, sesi ve motorun boyunu etkiler.|1.4,4.5,1.11
L2 düzeni|L-twin|Bir silindiri yere yakın yatırılmış 90° V2.|1.4
Kaydırılmış muylu|Offset crankpin|Dar açılı V motorda her biyele ayrı muylu verip titreşimi azaltan krank.|1.4,1.11
Sıralı dört silindir|Inline-four|Dört silindirin yan yana dizildiği motor.|1.5,1.3,1.6
Düz krank|Flat-plane crank|Bütün muyluları tek düzlemde duran krank. Dört silindirde her yarım turda bir ateşleme verir.|1.5
Crossplane krank|Crossplane crank|Muyluları çeyrek tur arayla dizilen krank. Ateşleme aralıkları eşit değildir, krank daha düzgün döner.|1.5
120° krank|120-degree crank|Üç muylunun eşit açıyla dizildiği krank. Üç silindirde her 240 derecede bir ateşleme sağlar.|1.10
T-plane krank|T-plane crank|Muyluları 90 derece aralıklı, yandan T harfine benzeyen üç silindirli krankı. Ateşleme aralıkları 180, 270 ve 270 derecedir.|1.10
V4 motor|V4 engine|Ön ve arka olmak üzere ikişer silindirli iki sırası V biçiminde duran dört silindirli motor. Dar ama uzundur.|1.11
Twin Pulse (ikiz darbe)|Twin Pulse|Muyluları 70 derece kaydırılmış 90° V4’te darbelerin ikişer ikişer gelmesi. Aralıklar 90, 200, 90 ve 340 derecedir.|1.11
Silindir kapatma|Cylinder deactivation|Rölantide ya da az gazda bazı silindirlere yakıt ve kıvılcım verilmemesi. V4’te arka silindirlerin ısısını azaltır.|1.11
Ateşleme kaçırma|Misfire|Bir silindirin sırası geldiğinde yanma olmaması. Nedeni çoğu zaman buji, bobin ya da enjektördür.|1.10
Ateşleme sırası|Firing order|Silindirlerin hangi sırayla ateşlediği. Düz kranklı dört silindirde 1 - 2 - 4 - 3 gibi.|1.5,1.10,1.11
Ortalama piston hızı|Mean piston speed|Pistonun bir turdaki ortalama hızı. Motorun ne kadar devir çevirebileceğini sınırlar.|1.1,1.5
Boxer motor|Boxer engine|Karşılıklı yatan silindirlerde pistonları birlikte açılıp birlikte kapanan motor.|1.6,5.2
Yalpalama|Rocking couple|Zıt kuvvetler aynı doğru üzerinde olmadığında motorun iki yana sallanması.|1.6,1.3,1.4,1.5,1.10,1.11
Tork tepkisi|Torque reaction|Krank hızlanırken gövdenin ters yöne dönmek istemesi. Boyuna kranklı motosiklet dururken gaz verince bu yüzden yana yatar.|1.6
Soğutma kanadı|Cooling fin|Silindirin dışındaki ince metal kanatlar. Isının havaya geçtiği yüzeyi büyütür.|1.7
Yağ soğutma|Oil cooling|Isıyı motordan yağla alıp yağ soğutucuda havaya veren sistem.|1.7
Yağ soğutucu|Oil cooler|Sıcak yağın içinden geçerken soğuduğu küçük radyatör.|1.7
Sıvı soğutma|Liquid cooling|Isıyı su ve glikol karışımıyla radyatöre taşıyan sistem.|1.7,1.4
Radyatör|Radiator|Sıcak sıvının ısısını havaya verdiği petek.|1.7,1.4
Su gömleği|Water jacket|Silindirin ve kapağın içinde sıvının dolaştığı boşluk.|1.7
Termostat|Thermostat|Sıcaklığa göre açılan valf. Motor soğukken sıvıyı radyatöre göndermez.|1.7
Baypas|Bypass|Sıvının ya da yağın ana yolu atlayıp geçtiği kısa hat.|1.7,1.8
Su pompası|Water pump|Soğutma sıvısını motor ile radyatör arasında dolaştırır.|1.7
Radyatör fanı|Radiator fan|Motosiklet durduğunda radyatörden hava çeker.|1.7
Antifriz|Antifreeze, coolant|Suya karıştırılan glikol ve katkılar. Donmayı önler, kaynamayı geciktirir, metali korozyondan korur.|1.7
Islak karter|Wet sump|Yağın motorun altında biriktiği düzen.|1.8
Kuru karter|Dry sump|Yağın ayrı bir tankta beklediği düzen. Motorun boyu kısalır.|1.8
Yağ pompası|Oil pump|Yağı karterden ya da tanktan alıp basınçla motora gönderir.|1.8,1.7
Trokoid pompa|Trochoid pump|İç içe iki rotorun arasındaki boşluğu büyütüp küçülterek yağ basan pompa.|1.8
Tahliye valfi|Relief valve|Basınç çok yükselince açılıp fazlasını geri gönderen valf.|1.8,7.3
Yağ filtresi|Oil filter|Yağdaki metal tozunu ve kiri tutar.|1.8
Yağ filmi|Oil film|Dönen milin altına sürüklenen ve iki metali birbirinden ayıran ince yağ tabakası.|1.8
Yatak zarfı|Plain bearing|Krankın ve biyelin üzerinde döndüğü ince, yumuşak metal kaplı yarım halkalar.|1.8
Viskozite|Viscosity|Yağın akmaya direnci. 10W-40’ta 10W soğuktaki, 40 sıcaktaki sınıfı anlatır.|1.8
SAE J300|SAE J300|Motor yağlarının viskozite sınıflarını tanımlayan standart.|1.8
JASO MA ve MB|JASO MA, MB|Motosiklet yağının sürtünme sınıfı. MA yağlı debriyaj için gereken sürtünmeyi korur, MB daha düşük sürtünmelidir.|1.8,4.2
Yağ basıncı ikazı|Oil pressure warning|Basınç düşünce yanan lamba. Sürerken yanarsa motor durdurulur.|1.8
Karbüratör|Carburettor|Havanın hızlanırken düşen basıncıyla yakıtı çekip karıştıran parça.|2.1,1.1,1.2,2.2,6.1,6.2,7.1
Jet (meme)|Jet|Ortasındaki ölçülü delikten yakıt geçiren küçük pirinç parça. Üstündeki sayı deliğin büyüklüğünü anlatır.|2.1,2.2
Sürgülü karbüratör|Slide carburettor|Sürgüsünü gaz telinin kaldırdığı karbüratör. Tepkisi doğrudandır.|2.1
Vakumlu karbüratör (CV)|Constant velocity carburettor|Gaz teli kelebeği açar, sürgüyü motorun vakumu kaldırır. Boğazdaki hava hızı pek değişmez.|2.1
Diyafram|Diaphragm|Vakumla yükselip sürgüyü kaldıran ince lastik zar. Yırtılırsa sürgü kalkmaz.|2.1
Sürgü kesiği|Slide cutaway|Sürgünün hava tarafındaki alt kenarında bulunan eğik kesik. Gazın ilk açıldığı andaki karışımı belirler.|2.1
İğne klipsi|Needle clip|Gaz iğnesinin yüksekliğini belirleyen küçük halka. Aşağıdaki çentiğe takılırsa iğne yükselir.|2.1
Karışım vidası|Mixture screw|Rölantideki yakıt ya da hava miktarını ince ayarlayan vida.|2.1
Vakum saati|Vacuum gauge|Emme manşonundaki vakumu ölçen gösterge. Karbüratörleri ve kelebekleri eşitlemede kullanılır.|2.1
Emme manşonu|Intake boot|Karbüratörü ya da gaz kelebeğini motora bağlayan lastik boru. Çatlarsa motor fazladan hava çeker.|2.1,1.2
Gaz pompası|Accelerator pump|Gaz birden açılınca boğaza bir miktar yakıt püskürten küçük pompa.|2.1
Yakıt musluğu|Fuel tap, petcock|Depodan karbüratöre giden yakıtı açıp kapatan musluk.|2.1
Rakım ayarı|Altitude jetting|Yüksekte seyrelen havaya göre daha küçük jet takma.|2.1
Venturi|Venturi|Karbüratörün havayı hızlandıran dar boğazı. Basınç burada düşer, yakıt akışa katılır.|2.1
Gaz sürgüsü|Throttle slide|Gaz teliyle yükselip hava geçidini açan parça.|2.1,2.2
Gaz iğnesi|Jet needle|Sürgüye bağlı konik iğne. Yükseldikçe yakıta daha geniş yol bırakır.|2.1
İğne jeti (iğne memesi)|Needle jet|Gaz iğnesinin içinden geçtiği sabit pirinç boru. Orta gazda yakıtı ölçer.|2.1
Ana jet (ana meme)|Main jet|Geniş gazda yakıt miktarını belirleyen ölçülü delik.|2.1
Rölanti jeti (rölanti memesi)|Pilot jet|Rölantide ve az gazda yakıtı ölçen küçük delik.|2.1
Şamandıra|Float|Haznedeki yakıtla yükselip alçalan parça. Giriş iğnesini açıp kapatır.|2.1,2.2
Şamandıra haznesi|Float chamber|Jetlerin altında yakıtı hep aynı seviyede bekleten küçük kap.|2.1,2.2
Şamandıra iğnesi|Float needle valve|Hazne dolunca yakıt girişini kapatan iğne.|2.1
Jikle|Choke, starter circuit|Soğuk motora daha zengin karışım veren düzen.|2.1,2.2
Yakıt enjeksiyonu|Fuel injection|Yakıtı basınçla, bilgisayarın hesapladığı süre kadar püskürten sistem.|2.2,2.3
Enjektör|Injector|Elektrikle açılıp kapanan püskürtme memesi. Miktarı açık kaldığı süre belirler.|2.2,1.3,1.5,2.3
Direkt enjeksiyon|Direct injection|Yakıtın emme kanalına değil silindirin içine püskürtülmesi.|2.2
Çift enjektör|Dual injectors|Silindir başına iki enjektör kullanılan düzen. İkincisi yüksek devirde ve geniş gazda çalışır.|2.2
Yakıt pompası|Fuel pump|Depodaki yakıtı hatta basınçla gönderir.|2.2
Basınç regülatörü|Pressure regulator|Yakıt hattındaki basıncı sabit tutar, fazlasını depoya döndürür.|2.2
ECU (motor bilgisayarı)|Engine control unit|Sensörleri okuyup yakıtı, ateşlemeyi ve elektronik gazı yöneten kutu.|2.2,2.3,3.1,3.2,4.4,4.6,3.3,3.4
Yakıt haritası|Fuel map|Her devir ve yük için temel püskürtme süresini tutan tablo.|2.2
Lambda (λ)|Lambda|Giren havanın, yakıtı tam yakmak için gereken havaya oranı. 1 tam dengedir.|2.2,2.5
Lambda sensörü|Oxygen sensor|Egzozdaki oksijeni ölçer. ECU karışımı buna göre düzeltir.|2.2,2.5
Zengin karışım|Rich mixture|Yakıtı gereğinden fazla olan karışım. Bujiyi isler, motoru boğar.|2.1,2.2
Fakir karışım|Lean mixture|Yakıtı gereğinden az olan karışım. Motoru daha sıcak çalıştırabilir.|2.1,2.2,1.4,3.1
Yatma açısı sensörü|Bank angle sensor|Motosiklet devrilince ECU’ya haber verir, yakıt pompası ve enjektörler durur.|2.2
Emme basınç sensörü|Intake pressure sensor, MAP|Emme kanalındaki basıncı ölçer. Motorun yükü buradan anlaşılır.|2.2
Krank sensörü|Crankshaft position sensor|Krankın konumunu ve devrini bildirir.|2.2
Gaz kelebeği|Throttle valve|Hava yolunu açıp kapatan dönen disk.|2.3,2.2,3.1,4.6,10.1,10.3
Gaz gövdesi|Throttle body|Gaz kelebeğini ve sensörlerini taşıyan parça.|2.3
Elektronik gaz|Ride-by-wire|Gaz kolunun isteğini sensörle okuyup kelebeği elektrik motoruyla açan sistem.|2.3,3.1,4.6,10.1,10.3
Gaz teli|Throttle cable|Gaz kolunu kelebeğe ya da sürgüye bağlayan çelik tel.|2.3,2.1
Sürüş modu|Riding mode|Gaz tepkisini ve yardımcı sistemlerin ayarını birlikte değiştiren seçenek: yağmur, yol, spor gibi.|2.3,10.2,10.3
Hız sabitleyici|Cruise control|Gaz kolu bırakılsa da seçilen hızı koruyan sistem.|2.3,10.5
Buji|Spark plug|Tırnakları arasında atlayan kıvılcımla karışımı ateşler.|3.1,1.1,1.2,1.3,1.4,1.5,1.6,3.2,4.6,5.2
Buji tırnak aralığı|Spark plug gap|Kıvılcımın atladığı mesafe. Aşındıkça büyür ve daha yüksek gerilim ister.|3.1
CDI ateşleme|Capacitor discharge ignition|Enerjiyi kondansatörde biriktirip bobine bir anda boşaltan ateşleme.|3.1,3.2
Endüktif ateşleme|Inductive, transistorised ignition|Enerjiyi bobinin içinde biriktiren ateşleme. Enjeksiyonlu motosikletlerin çoğunda bulunur.|3.1
Kondansatör|Capacitor|Elektrik enerjisini kısa süre depolayıp hızla boşaltan parça.|3.1
Ateşleme bobini|Ignition coil|Gerilimi binlerce volta yükselten çift sargılı parça.|3.1
Tetik sensörü (pikap)|Pickup, pulser coil|Volandaki çıkıntı geçince ateşleme zamanını bildiren sensör.|3.1,3.2
Şarj sargısı|Charging coil|Volandaki mıknatıslar önünden geçerken elektrik üreten sargı.|3.1
Tristör|Thyristor, SCR|CDI kutusunda kondansatörü boşaltan elektronik anahtar.|3.1
Diyot|Diode|Akımı tek yönde geçiren parça.|3.1
Ateşleme avansı|Ignition advance|Kıvılcımın piston tepeye varmadan kaç krank derecesi önce çaktığı.|3.2,1.2,2.2,3.1
Rötar|Retarded timing|Kıvılcımın olması gerekenden geç çakması. Güç düşer, egzoz ısınır.|3.2
Vuruntu|Knock, detonation|Köşede kalan karışımın alevi beklemeden bir anda yanması. Metalik tıkırtı duyulur, pistona zarar verir.|3.2,1.6,2.2,4.6,1.1
Erken tutuşma|Pre-ignition|Karışımın kıvılcımdan önce kızgın bir noktadan tutuşması.|3.2
Oktan sayısı|Octane rating|Yakıtın vuruntuya dayanıklılığı. Yüksek olması tek başına güç vermez.|3.2,1.1
Vuruntu sensörü|Knock sensor|Vuruntunun titreşimini dinleyen sensör. ECU avansı buna göre geri çeker.|3.2
Strobe lambası|Timing light|Her kıvılcımda yanıp sönerek avansı göstermeye yarayan lamba. Atölyede avans tabancası denir.|3.2
Debriyaj|Clutch|Motor ile şanzımanı birbirinden ayıran ve yumuşakça birleştiren parça.|4.1,1.6,1.8,2.3,4.2,4.3,4.4,4.5,4.6,5.1,5.2,10.3,10.4,10.5
Debriyaj tası|Clutch basket|Motorla dönen dış gövde. Balatalı disklerin kulakları bu parçaya oturur.|4.1,4.2
Debriyaj göbeği|Clutch hub|Şanzıman giriş miliyle dönen iç gövde. Çelik saclar bu parçaya geçer.|4.1,4.2
Debriyaj seti|Clutch pack|Sırayla dizilen balatalı diskler ile çelik sacların tamamı.|4.1,4.2,5.2,10.4
Baskı plakası|Pressure plate|Yayların kuvvetiyle debriyaj setini sıkıştıran plaka.|4.1,4.2
Debriyaj maneti|Clutch lever|Gidonun solunda, debriyajı ayıran manet.|4.1,4.2,4.4,4.5,4.6,10.3,10.4,10.5
Debriyaj teli|Clutch cable|Manetin hareketini debriyajın itme koluna taşıyan tel.|4.1
Hidrolik debriyaj|Hydraulic clutch|Manetin hareketini tel yerine hidrolik sıvısıyla taşıyan düzen.|4.1
Kavrama noktası|Bite point|Maneti bırakırken debriyajın torku aktarmaya başladığı yer.|4.1
Yağlı debriyaj|Wet clutch|Diskleri motor yağının içinde çalışan debriyaj.|4.1
Kuru debriyaj|Dry clutch|Diskleri yağın dışında, havayla soğuyan debriyaj.|4.1
Santrifüj debriyaj|Centrifugal clutch|Devir artınca pabuçları dışa savrulup kendiliğinden kavrayan debriyaj.|4.5
E-Clutch|Honda E-Clutch|Debriyajı elektrik motorlarıyla çalıştıran Honda sistemi. Manet yine yerindedir, istersen kendin kullanırsın.|4.1
Birincil dişli|Primary gear|Krankın dönüşünü debriyaj tasına aktaran ilk dişli çifti.|4.3,4.1,4.2
Destekli kaydırmalı debriyaj (assist)|Assist and slipper clutch|Rampaları iki yöne de çalışan debriyaj. Gaz açıkken seti sıkıştırır, vites küçültünce gevşetir. Maneti hafiftir.|4.2
Kaydırma rampası|Slipper cam|Ters tork gelince baskı plakasını dışarı iten eğik yüzey. Diskler bu sayede kayar.|4.2
Devir eşitleme (ara gaz)|Rev matching, blip|Vites küçültürken kısa bir gazla motoru yeni vitesin devrine yaklaştırma.|4.2,4.6
Teker zıplaması|Wheel hop|Arka lastiğin ters torku taşıyamayıp bir tutunup bir bırakması.|4.2,10.3
Balatalı disk|Friction plate|Debriyaj setinde kulakları tasa geçen, üstü sürtünme malzemesi kaplı disk.|4.1,4.2
Çelik sac|Steel plate|Debriyaj setinde balatalı disklerin arasına giren, dişleri göbeğe geçen düz sac.|4.1,4.2
Şim|Shim|İnce ayar pulu. Kalınlığıyla boşluğu ya da baskıyı ayarlar.|4.2,1.1,5.2
Kırmızı çizgi|Redline|Motorun çıkabileceği en yüksek güvenli devir.|1.1,4.2
Kaydırmalı debriyaj|Slipper clutch|Arka tekerlek motoru zorladığında kavramayı kendiliğinden gevşeten debriyaj.|4.2,4.1,4.3,10.3
Destek rampası (assist)|Assist cam|Gaz verince motor torkunun bir bölümünü diskleri sıkıştıran kuvvete çeviren eğik yüzey. Debriyaj maneti hafifler.|4.2
Ters tork|Back torque|Arka tekerleğin motoru döndürmeye çalışmasıyla oluşan kuvvet.|4.2
Motor freni|Engine braking|Gaz kapanınca motorun arka tekerleği yavaşlatması.|4.2,4.3,4.4,4.5,9.1,10.3
Sıralı şanzıman|Sequential gearbox|Vitesleri yalnız sırayla seçilebilen, sürekli geçik dişlili şanzıman.|4.3,4.1,4.4,4.5,5.1
Giriş mili|Input shaft|Debriyajdan gelen gücü alan şanzıman mili.|4.3,4.1,4.2,4.6,5.2
Çıkış mili|Output shaft|Gücü ön dişliye ya da şafta veren şanzıman mili.|4.3,4.1,5.2
Vites tamburu|Shift drum|Üzerindeki kanallarla vites çatallarını kaydıran silindir.|4.3,4.4,4.6
Vites çatalı|Shift fork|Dişliyi mil üzerinde kaydırıp vitesi takan parça.|4.3,4.6
Vites tırnağı|Dog|Kayan dişlinin yanındaki dişliye kilitlenen kalın çıkıntı.|4.3
Vites oranı|Gear ratio|Giriş milinin, çıkış mili bir tur atarken kaç tur döndüğü.|4.3,4.2
Sahte boş|False neutral|Vites tam girmeyince iki vites arasında kalma durumu.|4.3
Yarış tipi ters vites|Race shift, GP shift|Vites büyütmek için pedala basılan, sıralaması ters düzen.|4.3
Overdrive|Overdrive|Çıkış milinin giriş milinden hızlı döndüğü oran. Uzun yolda motor sakinleşir.|4.3
DCT (çift kavramalı şanzıman)|Dual clutch transmission|Tek ve çift vitesler için ayrı debriyajı olan otomatik şanzıman. Vites geçerken çekiş kesilmez.|4.4,4.1
Ön seçim|Pre-selection|DCT’de sıradaki vitesin geçişten hemen önce boştaki tarafta takılması.|4.4
Tek debriyajlı otomatik|Automated manual transmission, AMT|Bildiğin düz vitesin debriyajını ve vitesini elektrik motorlarının çalıştırdığı düzen.|4.4
CVT varyatör|Continuously variable transmission|Oranı kasnak ve kayışla basamaksız değiştiren otomatik aktarma.|4.5,4.4,4.6
Baga (galet)|Roller weight|Ön kasnağın içinde dışa savrularak yüzü iten ağırlık.|4.5
Kasnak|Pulley, sheave|Kayışın üzerinde döndüğü oluklu ya da dişli tekerlek.|4.5,5.1
Tork kamı|Torque cam|Arka kasnaktaki eğik yuvalar. Yük artınca yüzleri kapatıp oranı kısaltır.|4.5
Sırt plakası|Ramp plate|Bagaların yaslandığı eğik plaka.|4.5,9.3
Quickshifter|Quickshifter|Motor torkunu bir an kesip debriyajsız vites geçirmeyi sağlayan sistem.|4.6,4.1,4.4
Otomatik ara gaz|Auto-blipper|Vites küçültürken kelebeği bir an açıp devri yükselten özellik.|4.6
Esneme ölçer|Strain gauge|Çeliğin gözle görülmeyen esnemesini ölçen folyo. Bazı quickshifter sensörlerinde kullanılır.|4.6
Kesme süresi|Kill time|Quickshifter’ın motor torkunu kestiği süre. Milisaniyelerle ölçülür.|4.6
Son tahrik|Final drive|Gücü şanzımandan arka tekerleğe taşıyan bölüm: zincir, kayış ya da şaft.|5.1,5.2
Zincir|Chain|Bakla bakla dişlilere sarılarak gücü tekerleğe taşır.|5.1,1.1,1.3,1.4,1.5,1.6,3.1,4.1,4.3,4.4,5.2,6.3,7.2,8.2,10.1
Bakla|Chain link|Zinciri oluşturan parçalardan her biri.|5.1,5.2
Pim ve burç|Pin and bushing|Baklaların birbirine göre döndüğü iki parça. Zincir en çok burada aşınıp uzar.|5.1
O-ring ve X-ring|O-ring, X-ring|Pim ile burç arasındaki gresi içeride tutan contalar. X-ring daha az sürtünür.|5.1
Zincir boşluğu|Chain slack|Alt kolun elle oynatılınca yaptığı toplam hareket. Motosikletin etiketindeki aralıkta olmalıdır.|5.1
Zincir adımı|Chain pitch|Art arda iki pim arasındaki mesafe. 520, 525 ve 530 zincirde 15,875 mm.|5.1
Ön dişli|Front sprocket|Şanzıman çıkışındaki küçük zincir dişlisi.|5.1
Arka dişli|Rear sprocket|Arka tekerlekteki büyük zincir dişlisi.|5.1,5.2
Dişli kayış|Toothed belt|İçinde aramid ya da karbon kord bulunan, yağ istemeyen tahrik kayışı.|5.1
Şaft|Shaft drive|Gücü salıncağın içindeki dönen mille arka dişli kutusuna taşıyan sistem.|5.2,1.4,1.6,5.1,6.3
İstavroz|Universal joint cross|Mafsalın ortasındaki artı biçimli parça.|5.2
Mafsal|Universal joint|Açılı duran iki mil arasında dönüşü aktaran bağlantı.|5.2,1.6,9.2
Mahruti ve ayna|Pinion and ring gear|Şaftın dönüşünü 90 derece çevirip tekerleğe veren dişli çifti. Küçüğü mahruti, büyüğü ayna.|5.2
Kayar geçme|Splined slip joint|Birlikte dönen ama boyuna kayabilen dişli bağlantı.|5.2
Paralever|Paralever|BMW’nin şaftlı motosiklette gazla kalkmayı azaltan ikinci kollu salıncağı.|6.3,5.2
Şasi|Frame|Motoru, ön takımı ve salıncağı bir arada tutan ana yapı.|6.1,1.1,2.1,3.1,5.1,5.2,6.2,6.3,7.1,7.2,7.3
Çift beşik şasi|Double cradle frame|İki borunun motorun altından dolaştığı şasi.|6.1
Tek beşik şasi|Single cradle frame|Furştan tek borunun inip motorun altından geçtiği şasi.|6.1
Omurga şasi|Backbone frame|Ana taşıyıcının motorun üstünden geriye uzandığı şasi.|6.1
Elmas şasi|Diamond frame|Motorun altından boru geçmeyen, motoru taşıyıcı olarak kullanan şasi.|6.1
Kafes şasi|Trellis frame|Kısa boruların üçgenler halinde birleştiği şasi.|6.1
Monokok şasi|Monocoque frame|Boru yerine içi boş tek bir gövdenin yükü taşıdığı şasi.|6.1
Taşıyıcı motor|Stressed member engine|Gövdesi şasinin bir parçası gibi yük taşıyan motor. Sökülmeden önce şasi desteklenir.|6.1
Rijitlik (sertlik)|Stiffness|Bir parçanın yük altında ne kadar az esnediği.|6.1
Dayanım|Strength|Bir parçanın kırılmadan ya da kalıcı eğilmeden taşıyabildiği yük.|6.1
Yanal esneme|Lateral flex|Tam yatışta tümsek darbesini yutan, şasinin yana doğru küçük hareketi.|6.1
Burulma|Torsion|Ön ve arka tekerin ayrı düzlemlere kaymasına yol açan dönme zorlanması.|6.1
Yük yolu|Load path|Kuvvetin lastikten salıncak pivotuna giderken geçtiği parçalar.|6.1
Motor bağlantısı|Engine mount|Motoru şasiye tutturan cıvatalı nokta.|6.1
Krom molibden çelik|Chromoly steel, 25CrMo4|İnce borularda yüksek dayanım veren alaşımlı şasi çeliği.|6.1
Yorulma çatlağı|Fatigue crack|Tekrarlayan yükle zamanla büyüyen çatlak. Önce kaynak kenarlarında aranır.|6.1
İp testi|String line test|Arka lastiğin iki yanından öne ip gererek tekerlerin aynı hatta olup olmadığına bakmak.|6.1
Şasi ölçümü|Frame measurement|Furşun açısının ve yerinin pivota göre lazerle ya da tezgâhta ölçülmesi.|6.1
Alüminyum şasi|Twin-spar frame|Furş ile salıncak pivotunu iki geniş alüminyum kolla birleştiren şasi.|6.1
Arka alt şasi|Rear subframe|Seleyi, yolcuyu ve bagajı taşıyan arka bölüm.|6.1
Furş|Steering head|Şasinin önünde direksiyon rulmanlarını taşıyan boru.|6.2,1.1,2.1,6.1,6.3,7.1,7.3,7.4
Furş rulmanı|Steering head bearing|Gidonun rahatça dönmesini sağlayan alttaki ve üstteki rulmanlar.|6.2,7.3,7.4
Bilyalı rulman|Ball bearing|Yükü küçük bilyaların değdiği noktalardan taşıyan rulman.|6.2
Konik makaralı rulman|Tapered roller bearing|Yükü eğik makaraların boyunca taşıyan, daha dayanıklı rulman.|6.2
Orta mil|Steering stem|Furşun içinden geçen ve alt ile üst mesneti birleştiren mil.|6.2
Ayar somunu|Steering stem nut|Furş rulmanının boşluğunu alan somun.|6.2
Alt ve üst mesnet|Triple clamps|Ön amortisör borularını tutan ve furştaki mile bağlayan iki parça.|6.2,7.1
Direksiyon ekseni|Steering axis|Ön takımın çevresinde döndüğü hayalî çizgi.|6.2,10.2
Kaster açısı|Rake|Direksiyon ekseni ile düşey arasındaki açı.|6.2,1.1,2.1,6.1,6.4,7.1
Ofset|Offset|Ön aksın direksiyon eksenine dik uzaklığı.|6.2
İz mesafesi (trail)|Trail|Direksiyon ekseninin yeri kestiği nokta ile lastiğin yere değdiği yerin ortası arasındaki yatay mesafe.|6.2,1.1,2.1,6.1,6.4,7.1,7.3,10.2
Temas izi|Contact patch|Lastiğin yola bastığı alan.|8.1
Aks|Axle|Tekerleğin üzerinde döndüğü mil.|6.2,5.1,5.2,6.1,6.3,7.1,7.3,8.3,9.1,9.4
Dingil mesafesi|Wheelbase|Ön ve arka aks arasındaki mesafe.|6.2,6.3,1.4,5.2,10.4,0.3
Gidon|Handlebar|Ön takımı çeviren kol. Üst mesnete bağlıdır.|6.2,1.5,2.3,4.1,7.2,7.3,8.1,8.2,8.3,9.2,9.4,10.2,10.4,10.5,7.4
Salıncak|Swingarm|Arka tekerleği taşıyan ve pivotundan dönen kol.|6.3,5.1,5.2,6.1,7.2,7.4
Salıncak pivotu|Swingarm pivot|Salıncağın döndüğü nokta.|6.3,6.1
Tek kollu salıncak|Single-sided swingarm|Tekerleği yalnız bir yandan tutan salıncak. Honda’daki adı Pro-Arm.|6.3
Gazda çökme (squat)|Squat|Hızlanırken yükün arkaya geçmesiyle arkanın alçalması.|6.3
Anti-squat|Anti-squat|Zincir çekişi ile salıncak açısının gazda çökmeye karşı koyması.|6.3
Eksantrik yuva|Eccentric hub|Tek kollu salıncakta döndürülerek zincir boşluğunu ayarlayan yuva.|6.3
Ön amortisör|Front fork|Ön tekerleği taşıyan, içinde yay ve yağ bulunan iki boru.|7.1,1.1,2.1,6.1,6.2,7.2,7.3,9.2,10.2,7.4
Geleneksel ön amortisör|Conventional fork|İnce borusu üstte, mesnetlerin arasında duran tip.|7.1
Ters ön amortisör (USD)|Upside-down fork|Kalın borusu üstte duran tip. Eğilmeye daha iyi direnir.|7.1,1.1,2.1,6.1,6.2
Ön amortisör yayı|Fork spring|Sıkışınca enerji depolar, açılırken geri verir.|7.1
Sönümleme (damping)|Damping|Yayın salınımını yağın direnciyle yavaşlatma.|7.1,6.2,7.3,7.4
Sönümleme kartuşu|Damper cartridge|Yağın pul paketlerinden geçtiği kapalı bölüm.|7.1
Pul paketi|Shim stack|Basınçla esneyip yağa yol açan ince çelik diskler.|7.1
Sıkışma sönümlemesi|Compression damping|Amortisör kısalırken yağın gösterdiği direnç.|7.1
Geri açılma sönümlemesi|Rebound damping|Amortisör uzarken yağın gösterdiği direnç.|7.1
Çekvalf|Check valve|Yağı yalnız tek yönde geçiren kapı.|7.1
Delikli ön amortisör|Damper rod fork|Yağın sabit deliklerden geçtiği sade tip. Sert darbede katılaşır.|7.1
Kartuşlu ön amortisör|Cartridge fork|Sönümlemeyi içindeki ayrı bir kartuşun yaptığı tip.|7.1
Büyük pistonlu ön amortisör (BPF)|Big Piston Fork|İç borunun silindir olduğu, içinde tek büyük pistonun gezdiği tip.|7.1
Ayrı görevli ön amortisör (SFF)|Separate Function Fork|Bir bacağında yay, ötekinde sönümleme bulunan tip.|7.1
Taban valfi|Base valve|Kartuşun dibindeki valf. Sıkışmada içeri giren milin yer değiştirdiği yağı denetler.|7.1
Hava payı|Air gap|Yay çıkarılıp amortisör kapatıldığında yağın üstünde kalan boşluk. Yağ seviyesini gösterir.|7.1
Yay sertliği|Spring rate|Yayı bir milimetre sıkıştırmak için gereken kuvvet, N/mm.|7.1,7.2
Tık (ayar)|Click|Sönümleme ayar vidasının her kademesi. Tam kapalıdan geriye doğru sayılır.|7.1,7.2
Ayar iğnesi|Adjuster needle|Yağın geçtiği deliğin ağzına girip çıkan konik uçlu mil. Girdikçe geçit daralır, direnç artar.|7.1
Hareket mesafesi|Travel, stroke|Süspansiyonun tam açık ve tam kapalı hâli arasındaki mesafe, mm. Tekerin ne kadar yukarı gelebileceğini belirler.|7.1,7.2
Dibe vurma|Bottoming out|Süspansiyonun hareket mesafesinin bitmesi ve sert parçaların birbirine değmesi.|7.1
Yağ keçesi|Oil seal|Kayan borunun çevresinden yağın dışarı çıkmasını önler.|7.1
Preload (ön yay yükü)|Preload|Yayın motosiklet yüksüzken ne kadar sıkıştırıldığı. Yayın sertliğini değil, duruş yüksekliğini değiştirir.|7.1,1.1,2.1,6.1,6.2,7.4
Çökme (sag)|Sag|Motosikletin kendi ağırlığı ve sürücüyle süspansiyonun ne kadar kısaldığı.|7.1,7.2,1.4,1.6,6.3,8.1,9.4,10.1
Arka amortisör|Rear shock|Salıncak ile şasi arasında çalışan yaylı ve yağlı parça.|7.2,6.1,7.3,10.2,10.4
Bağlantı kolları|Linkage|Tekerlek kalktıkça amortisörün daha hızlı sıkışmasını sağlayan kollar.|7.2
Pro-Link|Pro-Link|Honda’nın alttan bağlantılı arka süspansiyonu.|7.2
Unit Pro-Link|Unit Pro-Link|Amortisörün üst ucunun şasi yerine salıncağa bağlandığı Honda düzeni.|7.2
Full Floater|Full Floater|Amortisörün iki ucunun da hareketli olduğu Suzuki düzeni.|7.2
Uni-Trak|Uni-Trak|Kawasaki’nin bağlantılı tek amortisör düzeni.|7.2
PDS|Progressive Damping System|KTM’nin bağlantı kolu kullanmayan, sertleşmeyi amortisörün içinde sağlayan sistemi.|7.2
Süspansiyon oranı|Motion ratio|Tekerleğin hareketinin amortisörün hareketine bölümü.|7.2
Azot haznesi|Nitrogen reservoir|Yağı basınç altında tutup kabarcık oluşmasını önleyen gazlı bölme.|7.2
Gidon amortisörü|Steering damper|Gidonun ani savrulmasına yağla direnen küçük amortisör.|7.3,8.1,7.4
Gidon çırpması|Tank slapper|Gidonun hızla iki dayanak arasında gidip gelmesi.|7.3
Elektronik direksiyon desteği (EPS)|Electric power steering|Gidonun miline bağlı elektrik motoru. Yavaşken çevirmeye yardım eder, hızlıyken savrulmaya direnir.|7.3
Tork sensörü|Torque sensor|Bir mile uygulanan döndürme kuvvetini ölçen sensör.|7.3
Yalpa|Weave|Motosikletin arkası da dahil yılan gibi kıvrılması. Genelde yüksek hızda görülür.|7.3,1.3,1.5,6.4
Yarı aktif süspansiyon|Semi-active suspension|Sönümlemeyi elektrikli valfle yol boyunca değiştiren süspansiyon.|7.4,10.1
İğne valf|Needle valve|Yağın geçtiği aralığı ince ucuyla daraltan valf.|7.4
Bobin (selenoid)|Solenoid|Akım verilince manyetik alanla içindeki parçayı çeken sargı.|7.4,1.3,1.5,2.2,3.1,9.4
Strok sensörü|Stroke sensor|Süspansiyonun ne kadar sıkıştığını ölçer.|7.4
Skyhook|Skyhook|Gövdeyi gökyüzüne asılıymış gibi stabil tutmayı hedefleyen kontrol yöntemi.|7.4
Adaptive ride height (otomatik yükseklik)|Adaptive ride height|Motosiklet durunca alçalan, kalkınca yeniden yükselen süspansiyon.|7.4
Dalma|Dive|Fren yapınca ön amortisörün kısalması ve ön tarafın alçalması.|7.1,7.4,6.2,7.5
Karkas|Carcass|Lastiğin yükünü taşıyan iplikli iskelet.|8.1,8.2
Kuşak|Belt|Sırtın altında lastiğin biçimini koruyan kat. Radyal lastikte çoğunlukla çeliktendir.|8.1,8.2,9.4
Topuk teli|Bead wire|Lastiği janta kilitleyen çelik tel demeti.|8.1
Radyal lastik|Radial tyre|Karkas ipleri topuktan topuğa düz inen lastik.|8.1
Çapraz katlı lastik|Bias-ply tyre|Karkas katları birbirini çapraz kesen lastik.|8.1
Yanak|Sidewall|Lastiğin jant ile sırt arasındaki yan yüzü. Ölçüler burada yazar.|8.1,4.6,8.2
Omuz|Shoulder|Lastiğin yatınca yola değen kenar bölümü.|8.1,8.2,10.1,10.2,10.3,10.5
Lastik profili|Tyre profile|Sırtın kavisi. Sivri olan çabuk yatar, yuvarlak olan düz yolda stabildir.|8.1
Yanak oranı|Aspect ratio|Yanak yüksekliğinin genişliğe yüzde oranı. 180/55’teki 55.|8.1,0.3
Yük ve hız kodu|Load index and speed rating|Lastiğin taşıyabildiği yükü ve çıkabildiği hızı gösteren sayı ve harf. 73W gibi.|8.1
DOT tarihi|DOT date code|Lastiğin üretim haftasını ve yılını gösteren son dört rakam.|8.1,8.2
Hamur|Compound|Lastiğin yola değen kauçuk karışımı.|8.2,8.1,8.3
Silika|Silica|Hamura katılan dolgu. Islakta ve soğukta tutuşu artırır.|8.2
Karbon siyahı|Carbon black|Hamuru güçlendiren ve siyah rengini veren dolgu.|8.2
Çift hamur|Dual compound|Ortası sert ve uzun ömürlü, omzu yumuşak ve tutucu yapılan lastik.|8.2
Slick|Slick tyre|Deseni olmayan yarış lastiği. Kuru pist içindir.|8.2
Lastik deseni|Tread pattern|Suyu ve çamuru dışarı atan oluklar.|8.2
Aquaplaning|Aquaplaning|Lastiğin suyun üstüne çıkıp yolla temasını kaybetmesi.|8.2
M+S|Mud and snow|Çamur ve kar işareti. Kar tanesi işareti gibi kış testinden geçtiğini göstermez.|8.2
Kar tanesi işareti|Three-peak mountain snowflake, 3PMSF|Lastiğin kar üzerindeki testi geçtiğini gösteren işaret.|8.2
Aşınma göstergesi|Tread wear indicator, TWI|Oluğun dibindeki çıkıntı. Diş bu seviyeye inince lastik bitmiştir.|8.2
TPMS|Tyre pressure monitoring system|Lastik basıncını ölçüp göstergeye bildiren sistem.|8.2
Döküm jant|Cast wheel|Erimiş alüminyumun kalıba dökülmesiyle yapılan jant.|8.3
Dövme jant|Forged wheel|Metalin basınçla biçimlendirildiği, daha ince ve hafif jant.|8.3
Magnezyum jant|Magnesium wheel|Alüminyumdan hafif, daha hassas ve pahalı jant.|8.3
Karbon jant|Carbon fibre wheel|Karbon elyaftan yapılan çok hafif jant.|8.3
Tel jant|Spoked wheel|Çemberi göbeğe gerili tellerle bağlayan jant.|8.3
Tubeless|Tubeless|Şambriyelsiz çalışan lastik ya da jant. Yanakta TL yazar.|8.3,8.1
Tubeless tel jant|Tubeless spoked wheel, cross-spoke|Telleri çemberin dış kenarına bağlanan, hava kaçırmayan tel jant.|8.3
Şambriyel (iç lastik)|Inner tube|Havayı lastiğin içinde tutan ayrı kauçuk halka.|8.3,8.1
Göbek|Hub|Jantın aks çevresinde dönen orta bölümü.|8.3,6.3,9.1,9.3
Nipel|Spoke nipple|Tel jantta telin gerginliğini ayarlayan küçük somun.|8.3
Mousse|Mousse|Arazi lastiğinin içine hava yerine konan köpük halka.|8.3
Topuk kilidi|Rim lock|Düşük basınçta lastiğin jant üzerinde dönmesini önleyen pabuç.|8.3
Sibop|Tyre valve|Lastiğe hava basılan tek yönlü valf.|8.2,8.3
Balans noktası|Balance dot|Yanaktaki kırmızı ya da sarı boya. Motosiklet lastiğinde en hafif yeri gösterir, sibop bunun hizasına gelir.|8.2
Sibop iğnesi|Valve core|Sibobun içindeki yaylı küçük valf. Sökülüp değiştirilebilir.|8.2
Azot|Nitrogen|Lastiğe havanın yerine basılabilen kuru gaz. Biraz daha yavaş kaçar.|8.2
Kampana fren|Drum brake|Pabuçları içeriden dönen kampanaya bastıran fren.|9.1
Fren pabucu|Brake shoe|Kampananın içinde açılan, üzerinde balata taşıyan parça.|9.1
Balata|Brake pad, lining|Diske ya da kampanaya sürterek yavaşlatan malzeme.|9.1,4.1,4.2,4.5,7.3,9.2,9.3,9.4,10.2
Servo etkisi|Self-energising effect|Dönen kampananın pabucu içeri çekip fren kuvvetini artırması.|9.1
Disk fren|Disc brake|Dönen diski iki yandan balatayla sıkıştıran fren.|9.1
Fren maneti|Brake lever|Gidonun sağındaki, ön freni çalıştıran manet.|9.1,8.3,9.4,10.4
Fren zayıflaması|Brake fade|Isınan frenin aynı kuvvetle daha az yavaşlatması.|9.1
Aşınma oku|Wear indicator|Kampanada balatanın ne kadar kaldığını dışarıdan gösteren ok.|9.1
Fren hidroliği|Brake fluid|Manetin basıncını kalipere taşıyan sıvı. Zamanla nem çeker ve değiştirilir.|9.2,6.3,9.4,7.4
Ana merkez|Master cylinder|Manetin hareketini hidrolik basınca çeviren parça.|9.2,9.1,9.3
Radyal ana merkez|Radial master cylinder|Pistonu manetin çekildiği yöne giden ana merkez. Hissi daha nettir.|9.2
Kaliper|Brake caliper|Pistonlarıyla balataları diske bastıran parça.|9.2,5.2,6.3,9.1,9.3,9.4
Kayar kaliper|Floating caliper|Pistonları tek yanda olan, pimlerin üstünde kayan kaliper.|9.2,9.1
Sabit kaliper|Fixed caliper|Pistonları karşılıklı duran, gövdesi kıpırdamayan kaliper.|9.2
Radyal kaliper|Radial-mount caliper|Cıvataları diskin merkezine doğru bakan kaliper. Sert frende daha az oynar.|9.2
Aksiyal bağlantı|Axial mount|Kaliper cıvatalarının tekerlek aksına paralel durduğu bağlantı.|9.2
Monoblok kaliper|Monobloc caliper|Gövdesi tek parça alüminyumdan işlenen kaliper.|9.2
Çelik örgülü hortum|Braided brake line|Basınçta kauçuk hortumdan daha az şişen fren hortumu.|9.2
Sabit disk|Fixed disc|Halkası ve göbeği tek parça olan disk.|9.3
Yüzer disk|Floating disc|Isınan halkası göbeğe paylı pimlerle bağlanan disk. Eğilmeden genleşir.|9.3
Dalgalı disk|Wave disc|Kenarı dalgalı kesilmiş disk. Suya ve toza kaçacak yer açar.|9.3
Organik balata|Organic pad|Liflerini reçinenin tuttuğu, yumuşak ve sessiz balata.|9.3
Yarı metalik balata|Semi-metallic pad|Reçinesine çelik ve bakır lif karıştırılan balata.|9.3
Sinterli balata|Sintered pad|Metal tozunun basınçla pişirildiği balata. Isıya dayanır, diski daha çok aşındırır.|9.3
Camlaşma|Glazing|Aşırı ısınan balatanın yüzünün parlayıp kayganlaşması.|9.3
Karbon seramik disk|Carbon-ceramic disc|Karbon liflerinin arası seramikle doldurulan disk. Soğukta da tutar.|9.3
Yarış karbonu (karbon-karbon)|Carbon-carbon|Yalnız sıcakken iyi tutan yarış diski malzemesi.|9.3
ABS|Anti-lock braking system|Tekerlek kilitlenmeden fren basıncını kısa aralıklarla düşürüp artıran sistem.|9.4,1.1,1.2,1.3,1.4,1.5,1.6,1.8,2.1,2.2,2.3,3.1,3.2,4.1,4.2,4.3,4.4,4.5,4.6,5.1,5.2,6.1,6.2,6.3,7.1,7.2,7.3,8.1,8.2,8.3,9.1,9.2,9.3,10.1,10.2,10.3,10.4,10.5,7.4
ABS halkası|Tone ring|Tekerlekle dönen dişli halka. Sensör dişleri sayıp hızı bulur.|9.4,10.3
Teker hızı sensörü|Wheel speed sensor|ABS halkasının dişlerini okuyan sensör.|9.4,10.3
Hidrolik modül|ABS modulator|ABS’nin valflerini, pompasını ve elektronik kartını taşıyan blok.|9.4
Slip (kayma oranı)|Slip ratio|Tekerleğin dönüş hızı ile motosikletin hızı arasındaki yüzde fark.|9.4,4.1,4.2,4.5,5.2,10.3
Kombine fren (CBS)|Combined braking system|Tek manetle ya da pedalla iki tekerleği birlikte frenleyen sistem.|9.4,10.1
Brake-by-wire (elektronik kumandalı fren)|Brake-by-wire|Manetin basıncını ölçüp kaliperi elektrikle çalıştıran fren.|9.4
IMU (atalet ölçüm birimi)|Inertial measurement unit|Motosikletin ivmesini ve dönüşünü ölçen sensör kutusu.|10.1,10.2,10.3,10.4,10.5,7.4,3.4
İvmeölçer|Accelerometer|Hızlanmayı, yavaşlamayı ve yer çekimini hisseden sensör.|10.1
Jiroskop|Gyroscope|Dönüş hızını ölçen sensör.|10.1
Yatış|Roll|Motosikletin sağa sola yatması.|10.1
Dalma-kalkma|Pitch|Motosikletin öne ya da arkaya eğilmesi.|10.1,10.4
Dönüş|Yaw|Motosikletin düşey eksen çevresinde dönmesi.|10.1
Coriolis etkisi|Coriolis effect|Dönen bir ortamda hareket eden kütlenin yana kayması. Jiroskop çipi bunu ölçer.|10.1
Kalman filtresi|Kalman filter|Birden çok sensörün bilgisini güvenilirliğine göre birleştiren hesap.|10.1
Viraj ABS’si|Cornering ABS|Yatış açısını bilip fren basıncını virajda daha yumuşak kuran ABS.|10.2,9.4,10.1,10.3
Tutuş dairesi|Friction circle|Lastiğin yana tutunma ile fren ya da gaz arasında paylaştığı toplam tutuş.|10.2
Stand-up etkisi (doğrulma)|Stand-up effect|Yatıkken frene basınca motosikletin dikleşmek istemesi.|10.2
Trail braking (viraja frenle girme)|Trail braking|Freni yatarken yavaş yavaş bırakarak viraja girme tekniği.|10.2
Viraj aydınlatması|Cornering lights|Yatışa göre virajın içini aydınlatan far ya da ek LED’ler.|10.2,10.1,3.4
Çekiş kontrolü|Traction control|Arka tekerlek patinaj yapınca motor torkunu kısan sistem.|10.3,2.3,10.1,10.2,10.4
Patinaj|Wheelspin|Tekerleğin yoldan hızlı dönmesi.|10.3,4.1,4.3,10.1,10.4
Kayma kontrolü (slide control)|Slide control|Arkanın virajda yana açılmasını sınırlayan sistem.|10.3
Motor freni kontrolü|Engine brake control|Gaz kapanınca motorun arka tekerleği ne kadar yavaşlatacağını ayarlar.|10.3,4.2
High-side|High-side|Yana kayan arka lastiğin birden tutunup motosikleti dışa savurması.|10.3
Low-side|Low-side|Lastiğin tutuşunu kaybedip altından kayması. Motosiklet yattığı tarafa düşer.|10.3
Wheelie (ön kaldırma)|Wheelie|Ön tekerleğin yerden kalkması.|10.4,10.1,10.5
Wheelie kontrolü|Wheelie control|Ön tekerlek kalkarken torku ölçülü kısan sistem.|10.4
Stoppie (arka kaldırma)|Stoppie|Sert frende arka tekerleğin yerden kalkması.|10.4,10.1,10.5
Launch control (kalkış kontrolü)|Launch control|Gaz tam açıkken devri sabit tutup düzgün kalkış sağlayan sistem.|10.4,10.5
Yük transferi|Weight transfer|Hızlanırken arkaya, fren yaparken öne geçen yük.|10.4
Ağırlık merkezi|Centre of gravity|Motosikletin ağırlığının toplandığı düşünülen nokta.|10.4,1.4,1.6,5.2,6.3,9.4,10.1
Kanatçık (winglet)|Winglet|Havayla ön tarafı aşağı bastıran küçük kanat.|10.4
Yokuş kalkış desteği|Hill hold control|Yokuşta fren basıncını kısa süre tutup geri kaymayı önler.|10.4
Radar|Radar|Radyo dalgası gönderip yankısından uzaklığı ve hız farkını bulan sensör.|10.5
Adaptif hız sabitleyici (ACC)|Adaptive cruise control|Hızı öndeki araca göre kendiliğinden ayarlayan sabitleyici.|10.5,2.2,5.2,6.3
Kör nokta uyarısı|Blind spot detection|Aynada görünmeyen aracı ışıkla haber verir.|10.5
Çarpışma uyarısı|Forward collision warning|Öndeki araca çok hızlı yaklaşınca uyarır.|10.5
Acil fren desteği|Emergency brake assist|Sürücü yeterince sert basmazsa fren basıncını artırır.|10.5
Grup sürüşü desteği|Group ride assist|Çapraz dizilişte giden grupta doğru motosikleti takip eder.|10.5
eCall (acil çağrı)|eCall|Kazayı algılayıp konumu çağrı merkezine bildiren sistem.|10.5
Hava yastıklı mont|Airbag jacket|Düşüşte şişip gövdeyi koruyan mont ya da yelek.|10.5
Karenaj|Fairing|Gövdeyi saran ve rüzgârı yönlendiren parçalar. Plastik, cam elyafı ya da karbondan yapılır.|6.4
Siper|Windscreen|Önde duran, havayı sürücünün üstüne yönlendiren saydam parça.|6.4
Rüzgâr türbülansı|Buffeting|Siperin kenarından kopan girdapların kaskı sallaması.|6.4
Hava direnci|Aerodynamic drag|Havanın harekete karşı koyduğu kuvvet. Hızın karesiyle artar.|6.4
Direnç alanı (CdA)|Drag area|Önden görünen yüzey ile biçim katsayısının çarpımı. Küçükse aynı hız için daha az güç gerekir.|6.4
Girdap bölgesi|Wake|Motosikletin arkasında kalan, onu geri çeken karışık hava.|6.4
Topcase|Top case|Arkaya, selenin gerisine takılan üst çanta.|6.4
Yan çanta|Pannier, side case|Arka tekerin iki yanına takılan çanta.|6.4
ABS plastik|ABS plastic|Seri üretim karenajda yaygın kullanılan, esneyebilen plastik. Fren sistemindeki ABS ile ilgisi yoktur.|6.4
Cam elyafı|Fiberglass|Reçineyle sertleştirilmiş cam lifleri. Yarış karenajında yaygındır, kolay onarılır.|6.4
Karbon fiber|Carbon fibre|Reçineyle sertleştirilmiş karbon lifleri. Çok hafif ve serttir, darbede kırılır.|6.4
Aramid (Kevlar)|Aramid, Kevlar|Darbeye ve sürtünmeye dayanıklı sarı lif. Göçer ama kolay yırtılmaz.|6.4
Mono kapak|Seat cowl|Yolcu selesinin yerine takılan kapak.|6.4
Değişken supap zamanlaması|Variable valve timing, VVT|Supapların açılma zamanını ya da miktarını devre göre değiştiren sistem.|1.9,1.1
VTEC|VTEC|Honda’nın değişken supap sistemi. Motosikletteki bilinen uygulamasında düşük devirde silindir başına iki, yüksek devirde dört supap çalışır.|1.9
Faz değiştirici|Cam phaser|Zincir dişlisi ile eksantrik mili arasındaki parça. Mili dişliye göre birkaç derece çevirip supap zamanını erkene ya da geçe kaydırır.|1.9
Yağ kumanda valfi|Oil control (spool) valve|Solenoidle açılan, motor yağını Hyper VTEC’in pimine ya da faz değiştiriciye yollayan valf.|1.9
VVA|Variable Valve Actuation|Yamaha’nın iki emme kamı arasında geçen sistemi. Solenoid bir pimi iter, pim iki rocker arm’ı kilitler.|1.9
ShiftCam|BMW ShiftCam|BMW’nin emme eksantrik milini yana kaydırarak supabın üstüne başka bir kam getiren sistemi.|1.9
DVT|Desmodromic Variable Timing|Ducati’nin emme ve egzoz millerini yağ basıncıyla ayrı ayrı döndüren sistemi.|1.9
SR-VVT|Suzuki Racing VVT|Suzuki’nin emme milini merkezkaç kuvvetiyle hareket eden çelik bilyelerle döndüren sistemi. Elektronik kullanmaz.|1.9
Kam profili|Cam profile|Kamın dıştan görünen biçimi. Supabın ne kadar, ne hızla ve ne kadar süre açılacağını belirler.|1.9
Supap açılması|Valve lift|Supabın yuvasından kaç mm uzaklaştığı.|1.9
Merkezkaç kuvveti|Centrifugal force|Dönen parçayı dışarı doğru iten kuvvet. Devrin karesiyle artar.|1.9
Desmodromik supap|Desmodromic valve|Supabı yayla değil, ikinci bir kamla kapatan düzen. Ducati ile özdeşleşmiştir.|1.
Ters dönen krank|Counter-rotating crankshaft|Tekerleklerin tersine dönen krank. Motosikletin yatmaya direncini ve ön tarafın kalkma isteğini azaltır.|1.5,1.11
Ara mil|Jackshaft, idler shaft|İki dişli arasına giren ve dönüş yönünü bir kez daha çeviren mil.|1.5
Turbo|Turbocharger|Egzoz gazının döndürdüğü, motora basınçlı hava gönderen kompresör.|2.4
Süperşarj|Supercharger|Gücünü kranktan alan kompresör.|2.4
Elektrikli kompresör|Electric compressor|Havayı krankın devrinden bağımsız, elektrik motoruyla sıkıştıran kompresör.|2.4
Aşırı besleme|Forced induction|Silindire, pistonun kendi emdiğinden fazla hava sokma. Turbo, süperşarj ya da elektrikli kompresörle yapılır.|2.4
Turbo gecikmesi|Turbo lag|Gaz açıldıktan sonra turbo milinin hızlanıp basıncın gelmesine kadar geçen süre.|2.4
Türbin|Turbine|Turboda egzoz gazının döndürdüğü çark. Aynı mildeki kompresör çarkını döndürür.|2.4
Kompresör çarkı|Impeller|Hızla dönüp havayı kenara savurarak sıkıştıran kanatlı çark.|2.4
Tahliye kapağı (wastegate)|Wastegate|Basınç sınıra gelince egzozun bir kısmını türbine uğratmadan geçiren kapak.|2.4
Intercooler (ara soğutucu)|Intercooler|Kompresörden çıkan sıcak havayı silindire girmeden soğutan radyatör.|2.4
Planet dişli|Planetary gear|Ortadaki küçük dişlinin çevresinde dönen dişlilerden kurulu düzen. Küçük yerde hızı çok artırır ya da azaltır.|2.4
Basınç tahliye valfi|Blow-off valve|Gaz kapanınca kompresörden gelen fazla basıncı dışarı atan valf.|2.4
Bar|Bar|Basınç birimi. Deniz seviyesinde havanın basıncı yaklaşık 1 bardır.|2.4
Ram air|Ram air|Öndeki basınçlı havayı hızla giderken hava kutusuna yönlendiren giriş.|2.
Katalizör|Catalytic converter|Egzozdaki zararlı gazları kimyasal tepkimeyle azaltan parça.|2.5
Egzoz manifoldu (header)|Exhaust manifold, header|Silindirlerden çıkan egzoz borularının bütünü. Boyu ve birleşme biçimi torkun nerede yükseleceğini etkiler.|2.5
Kollektör (egzoz)|Collector|Egzoz borularının tek boruda birleştiği parça.|2.5
4-1 egzoz|4-into-1|Dört borunun tek yerde birleştiği düzen. Yüksek devirde güçlüdür.|2.5
4-2-1 egzoz|4-into-2-into-1|Boruların önce ikişer, sonra tek boruda birleştiği düzen. Orta devirde güçlüdür.|2.5
Egzoz valfi (EXUP)|Exhaust power valve, EXUP|Dört zamanlıda egzoz borusunu düşük devirde kısan, devir artınca açan servo kumandalı kapak. İki zamanlıdaki egzoz valfinden (power valve) farklı bir parçadır.|2.5
Basınç dalgası|Pressure wave|Egzoz supabı açılınca boruda koşan basınç. Borunun genişlediği yerden emiş, daraldığı yerden basınç olarak döner.|2.5,1.2
Susturucu|Silencer, muffler|Egzoz sesini odacıklarda ya da yünün içinde zayıflatan parça.|2.5
dB-killer|dB killer, baffle|Susturucunun ağzına takılan, sesi kısan daraltıcı parça.|2.5
Homologasyon|Homologation, type approval|Bir parçanın ya da motosikletin yolda kullanım için onaylanması. Onay belli modeller için geçerlidir.|2.5
Karbonmonoksit (CO)|Carbon monoxide|Eksik yanmadan çıkan renksiz, kokusuz ve zehirli gaz.|2.5
Hidrokarbon (HC)|Hydrocarbon|Egzozdan çıkan yanmamış yakıt.|2.5
Azot oksit (NOx)|Nitrogen oxides|Yüksek sıcaklıkta azotla oksijenin birleşmesinden doğan zararlı gazlar.|2.5
OBD|On-board diagnostics|Motosikletin kendi arızalarını izleyip kaydeden sistemi. Arıza kodu buradan okunur.|2.5,3.4
Servo|Servo motor|Bir parçayı istenen açıya çevirip orada tutan küçük elektrik motoru.|2.5
Euro 5+|Euro 5+|Avrupa’daki güncel motosiklet emisyon kuralı. Sistemin arızasını ve kullanım içindeki dayanıklılığını da denetler.|2.5
Alternatör|Alternator|Motor dönerken elektrik üreten parça. Dönen mıknatıs ile sabit sargıdan oluşur.|3.3
Akü|Battery|Motoru çalıştıran ve üretim yetmeyince elektrik veren depo. Motosiklette çoğunlukla 12 voltluktur.|3.3
AGM akü|Absorbed glass mat battery|Asidi levhalar arasındaki cam elyafa emdirilmiş kurşun akü. Akmaz, su eklenmez.|3.3
Soğuk marş akımı (CCA)|Cold cranking amps|Akünün soğukta kısa süre verebildiği akım. Yeni akü alırken üreticinin istediğinden düşük olmamalı.|3.3
Marş rölesi|Starter relay, solenoid|Düğmeden gelen küçük akımla, marş motoruna giden büyük akımı açıp kapayan anahtar.|3.3
Tek yönlü kavrama|One-way clutch, starter clutch|Gücü yalnız bir yönde geçiren parça. Motor çalışınca marş dişlilerini kranktan ayırır.|3.3
Stator|Stator|Alternatörün ya da elektrik motorunun dönmeyen, bobinlerin sarılı olduğu parçası.|3.3,11.1
Alternatörlü marş (ACG)|ACG starter, integrated starter generator|Hem elektrik üreten hem krankı çeviren alternatör. Ayrı marş motoru gerekmez. Mild hybrid’de kranka destek de verir.|3.3,11.2
Kaçak akım|Parasitic drain|Kontak kapalıyken çekilen akım. Alarm ve takip cihazı aküyü bu yolla boşaltır.|3.3
Multimetre|Multimeter|Gerilimi, akımı ve direnci ölçen el aleti.|3.3
Kutup başı|Battery terminal|Kablonun aküye bağlandığı uç. Gevşerse marş dönmez.|3.3
Takviye kablosu|Jumper cable|Boş aküyü başka bir akünün yardımıyla çalıştırmaya yarayan kalın kablo çifti.|3.3
Sigorta|Fuse|Akım fazla olunca eriyip devreyi kesen koruyucu.|3.3
Regülatör (konjektör)|Regulator-rectifier|Alternatörün dalgalı akımını doğru akıma çevirir ve gerilimi yaklaşık 14,4 voltta sınırlar.|3.3
Lityum akü|Lithium-ion starter battery|Kurşun aküden çok daha hafif akü. Uygun şarj cihazı ister.|3.3
Marş motoru|Starter motor|Motoru çalıştırmak için krankı çeviren elektrik motoru.|3.3
Start-stop|Idling stop, start-stop|Motosiklet durunca motoru durduran, gaz verince yeniden çalıştıran sistem.|3.3,11.2
CAN hattı|CAN bus|Motosikletteki bilgisayarların aynı iki tel üzerinden konuştuğu ağ.|3.4
Acil fren sinyali (ESS)|Emergency Stop Signal|Yüksek hızda çok sert fren yapılınca dört sinyali kendiliğinden hızla yakıp söndüren uyarı.|3.4
Bükümlü tel çifti|Twisted pair|Paraziti azaltmak için birbirine sarılmış iki tel. CAN hattı böyle yapılır.|3.4
Kablo demeti|Wiring harness|Motosikletin bütün tellerini bir arada taşıyan bağ.|3.4
Sıvı kristal (LCD)|Liquid crystal display|Ekranda ışığı nokta nokta geçiren ya da kesen katman. Kendisi ışık vermez.|3.4
Matrix LED far|Matrix LED headlight|Onlarca LED’den oluşan ve karşıdan gelene bakan bölümünü kendisi söndüren far.|3.4
Halojen ampul|Halogen bulb|Isınan telin ışık verdiği klasik far ampulü.|3.4
Uzun far|High beam|Uzağı aydınlatan far. Göstergede mavi ışıkla belli olur.|3.4
Kısa far|Low beam|Karşıdakinin gözünü almadan yakını aydınlatan far.|3.4
Dörtlü sinyal|Hazard lights|Dört sinyalin birden yanıp sönmesi. Tehlike uyarısıdır.|3.4
Motor arıza lambası (MIL)|Malfunction indicator lamp|Motor yönetiminde arıza olduğunu gösteren sarı lamba. Yanıp sönüyorsa dur.|3.4
Immobilizer|Immobiliser, HISS|Kayıtlı anahtar tanınmadan motorun çalışmasını engelleyen sistem.|3.4
Arıza kodu|Diagnostic trouble code, OBD|Bilgisayarın hafızaya yazdığı ve teşhis cihazıyla okunan hata.|3.4
TFT gösterge|TFT display|Renkli ekranlı gösterge.|3.4
Smart Key (Akıllı Anahtar)|Smart Key|Cebinden çıkarmadan kontağı açmanı sağlayan elektronik anahtar.|3.4
Elektrik motoru|Electric motor|Dönen manyetik alanla rotoru çeviren motor. Sıfır devirde tork verir.|11.1,11.2
Batarya|Traction battery|Elektrikli motosikleti hareket ettiren büyük lityum paket. 12 voltluk küçük olana akü denir.|11.1,11.2
İnvertör|Inverter|Bataryanın doğru akımını motorun kullandığı üç fazlı alternatif akıma çeviren ve gücü ayarlayan parça.|11.1,11.2
Batarya yönetim sistemi (BMS)|Battery management system|Her hücrenin gerilimini ve sıcaklığını izleyen, sınırda akımı kısan elektronik.|11.1
Batarya hücresi|Battery cell|Bataryanın en küçük parçası. Lityum hücre yaklaşık 3,6 volttur.|11.1
Batarya modülü|Battery module|Birbirine bağlanmış hücrelerden oluşan blok. Modüller paketi oluşturur.|11.1
kWh (kilovatsaat)|Kilowatt-hour|Bataryadaki enerji miktarı. Yakıt deposunun hacmi gibi düşünülür.|11.1
Menzil|Range|Dolu batarya ya da depoyla gidilebilen yol.|11.1,0.3
WMTC|World Motorcycle Test Cycle|Motosikletlerin tüketimini, emisyonunu ve menzilini ölçen ortak test.|11.1,2.5,0.3
Hızlı şarj (CCS2)|DC fast charging|Bataryayı istasyonda doğru akımla dolduran yöntem. CCS2 Avrupa’daki soket tipidir.|11.1
Duvar ünitesi|Wallbox|Evde ya da iş yerinde kullanılan, prizden güçlü şarj ünitesi.|11.1
Üç fazlı akım|Three-phase current|Sırayla yükselip alçalan üç alternatif akım. Motorda dönen manyetik alanı kurar.|11.1
Rotor|Rotor|Motorun ya da alternatörün dönen parçası.|11.1
Yüksek gerilim|High voltage|Elektrikli motosikletin batarya ve motor devresi. Kabloları turuncudur, yetkisiz açılmaz.|11.1
Rejeneratif fren (geri kazanım)|Regenerative braking|Yavaşlarken elektrik motorunun jeneratör gibi çalışıp bataryayı doldurması.|11.1,11.2
Hibrit motosiklet|Hybrid motorcycle|Benzinli motorla elektrik motorunu birlikte kullanan motosiklet.|11.2
Tam hibrit|Strong hybrid, full hybrid|Yalnız elektrikle de yürüyebilen hibrit.|11.2
Mild hybrid (hafif hibrit)|Mild hybrid|Küçük elektrik motorunun benzinli motora yalnız destek verdiği sistem. Tek başına yürütemez.|11.2
Paralel hibrit|Parallel hybrid|Benzinli motorun da elektrik motorunun da tekeri çevirebildiği düzen.|11.2
Seri hibrit|Series hybrid|Benzinli motorun yalnız jeneratörü çevirdiği, tekeri hep elektriğin döndürdüğü düzen.|11.2
Seri-paralel hibrit|Series-parallel hybrid|Hıza ve gaza göre seri ya da paralel çalışabilen düzen.|11.2
e-boost|e-boost|Elektrik motorunun gücünü birkaç saniyeliğine yükselten düğme. Kawasaki’nin adıdır.|11.2
Jeneratör|Generator|Dönme hareketinden elektrik üreten makine. Elektrik motoru ters çalışınca jeneratör olur.|11.2,11.1
Telelever|Telelever|BMW’nin ön takımı. A biçimli kol fren kuvvetini şasiye taşır, ön bacaklar yalnız yön verir, dalma azalır.|7.5
Duolever|Duolever|BMW’nin double wishbone ön takımına verdiği ad. K serisinde kullanılır.|7.5
Double wishbone|Double wishbone|Ön tekeri taşıyan parçanın üst ve alt iki kolla şasiye bağlandığı düzen. Honda Gold Wing’de kullanılır.|7.5
Dalma önleme (anti-dive)|Anti-dive|Fren kuvvetini kollarla karşılayıp ön tarafın alçalmasını azaltan geometri.|7.5
Küresel mafsal|Ball joint|Her yöne dönebilen bilyeli bağlantı. Kolu ön takıma bağlar.|7.5
Göbekten yönlendirme|Hub-centre steering|Dönme ekseni ön tekerin göbeğinde olan, tekeri salıncakla taşıyan düzen.|7.5
Üç tekerli|Leaning three-wheeler|Önünde iki teker olan ve motosiklet gibi yatan araç.|7.5
LMW|Leaning Multi Wheel|Yamaha’nın birlikte yatan çok tekerli düzenine verdiği ad. Tricity ve Niken’de vardır.|7.5
Yatma kilidi|Roll lock, tilt lock|Üç tekerlinin düşük hızda dik kalmasını sağlayan kilit.|7.5
`;
 const BOLUM=['Motosiklet 101','Motor','Hava ve yakıt','Ateşleme ve elektrik','Aktarma','Son tahrik','Şasi','Süspansiyon','Lastik','Fren','Sürüş elektroniği','Elektrikli ve hibrit'];
 const sade=s=>s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').trim();
 const kacis=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const terimler=VERI.trim().split('\n').map(l=>{const[ad,en,ac,d]=l.split('|'),dd=d.split(','),ders=dd[0];return{ad,en,ac,dd,ders:/\.\d/.test(ders)?ders:'',bolum:+ders.split('.')[0]}})
  .sort((a,b)=>a.ad.localeCompare(b.ad,'tr'));
 const CSS=`
 :host{--bg:#1a201e;--ink:#f0f2eb;--muted:#c0c6bd;--soft:#a8afa6;--hair:#3d453f;--wash:#272e29;--accent:#ff9a6e;--line:#ff7944}
 :host([data-tema=light]){--bg:#fff;--ink:#202320;--muted:#4f5650;--soft:#646b64;--hair:#d6d8d1;--wash:#f1f1eb;--accent:#ad3813;--line:#f05a27}
 *{box-sizing:border-box}[hidden]{display:none!important}
 dialog{width:min(760px,calc(100vw - 24px));height:min(820px,calc(100dvh - 24px));margin:auto;padding:0;border:1px solid var(--hair);border-radius:12px;background:var(--bg);color:var(--ink);font:16px/1.5 'Inter TR',Inter,Arial,sans-serif;overflow:hidden}
 dialog[open]{display:flex;flex-direction:column}dialog::backdrop{background:#0009}
 .ust{padding:18px 20px 12px;border-bottom:1px solid var(--hair)}
 .bas{display:flex;align-items:center;justify-content:space-between;gap:12px}
 h2{margin:0;font-size:1.5rem;line-height:1.2;letter-spacing:-.03em}h2 small{margin-left:.5rem;color:var(--soft);font-size:.86rem;font-weight:500;letter-spacing:0}
 button{font:inherit;color:inherit;cursor:pointer}
 .kapat{width:44px;height:44px;flex:none;border:0;border-radius:6px;background:none;color:var(--muted);font-size:1.6rem;line-height:1}.kapat:hover{background:var(--wash)}
 input{display:block;width:100%;height:46px;margin:12px 0 10px;padding:0 14px;border:1px solid var(--hair);border-radius:7px;background:var(--wash);color:var(--ink);font:inherit}
 .cip{display:flex;flex-wrap:wrap;gap:6px}
 .cip button{min-height:36px;padding:0 12px;border:1px solid var(--hair);border-radius:99px;background:none;color:var(--muted);font-size:.86rem;white-space:nowrap}
 .cip button[aria-pressed=true]{border-color:var(--line);color:var(--accent);font-weight:600}
 ul{flex:1;min-height:0;margin:0;padding:4px 20px 24px;list-style:none;overflow-y:auto;overscroll-behavior:contain}
 li{padding:13px 0;border-bottom:1px solid var(--hair)}
 li b{font-size:1.04rem;font-weight:650}li i{margin-left:.55rem;color:var(--soft);font-size:.88rem;font-style:normal}
 li p{margin:.2rem 0 0;color:var(--muted)}li a{display:inline-flex;align-items:center;min-height:32px;margin-top:2px;color:var(--accent);font-size:.88rem;text-underline-offset:3px}
 .bos{padding:26px 0;color:var(--muted)}
 :focus-visible{outline:2px solid var(--line);outline-offset:2px}
 @media(max-width:600px){.ust{padding:12px 14px 10px}ul{padding:2px 14px 20px}.cip{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -14px;padding:0 14px}.cip::-webkit-scrollbar{display:none}.cip button{min-height:40px;flex:none}}`;
 let kok,dlg,ara,liste,secim='';const buDers=(document.getElementById('mufredat')?.dataset.ders)||(()=>{try{return JSON.parse(document.getElementById('course-data').textContent).current||''}catch{return''}})();
 let dersler={};
 function ciz(){
  const q=sade(ara.value),g=terimler.filter(t=>(q||!secim||(secim==='ders'?t.dd.includes(buDers):t.bolum===+secim))&&(!q||sade(t.ad+' '+t.en+' '+t.ac).includes(q)));
  if(q)g.sort((a,b)=>puan(a,q)-puan(b,q)||a.ad.localeCompare(b.ad,'tr'));
  kok.querySelector('small').textContent=g.length+' terim';
  kok.querySelectorAll('.cip button').forEach(b=>b.setAttribute('aria-pressed',String(!q&&b.dataset.b===secim)));
  liste.innerHTML=g.map(t=>{const d=dersler[t.ders];return '<li><b>'+kacis(t.ad)+'</b><i lang="en">'+(sade(t.ad).includes(sade(t.en))?'':kacis(t.en))+'</i><p>'+kacis(t.ac)+'</p>'+(t.ders&&t.ders!==buDers&&d?'<a href="'+d.file+'">'+t.ders+' '+kacis(d.name)+' →</a>':'')+'</li>'}).join('')||'<li class="bos">Bu aramayla eşleşen terim yok.</li>';
  liste.scrollTop=0;
 }
 const puan=(t,q)=>{const a=sade(t.ad);return a===q?0:a.startsWith(q)?1:a.includes(q)?2:sade(t.en).includes(q)?3:4};
 function kur(){
  const ev=document.createElement('div');document.body.append(ev);kok=ev.attachShadow({mode:'open'});
  const varmi=buDers&&terimler.some(t=>t.dd.includes(buDers));secim=varmi?'ders':'';
  kok.innerHTML='<style>'+CSS+'</style><dialog aria-labelledby="b"><div class="ust"><div class="bas"><h2 id="b">Terimler<small aria-live="polite"></small></h2><button class="kapat" aria-label="Sözlüğü kapat">×</button></div><input type="search" placeholder="Türkçe ya da İngilizce ara" aria-label="Sözlükte ara"><div class="cip">'+(varmi?'<button data-b="ders">Bu derste</button>':'')+'<button data-b="">Tümü</button>'+BOLUM.map((b,i)=>'<button data-b="'+i+'">'+b+'</button>').join('')+'</div></div><ul tabindex="0" aria-label="Terim listesi"></ul></dialog>';
  dlg=kok.querySelector('dialog');ara=kok.querySelector('input');liste=kok.querySelector('ul');
  ara.oninput=ciz;kok.querySelector('.kapat').onclick=()=>dlg.close();
  kok.querySelector('.cip').onclick=e=>{const b=e.target.closest('button');if(b){secim=b.dataset.b;ara.value='';ciz()}};
  dlg.onclick=e=>{if(e.target!==dlg)return;const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()};
  fetch('index.json',{cache:'no-cache'}).then(r=>r.json()).then(d=>{for(const l of d.lessons)dersler[l.code]=l;ciz()}).catch(()=>{});
 }
 window.terimlerAc=()=>{if(!dlg)kur();kok.host.dataset.tema=document.documentElement.dataset.theme||'dark';ara.value='';ciz();dlg.showModal();if(matchMedia('(pointer:fine)').matches)ara.focus();else kok.querySelector('.kapat').focus()};
})();
