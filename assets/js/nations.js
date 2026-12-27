'use strict';
const nationRows=`0 DZ 1962 I Perang delapan tahun mengakhiri penjajahan Prancis.|An eight-year war ended French colonial rule.
0 AO 1975 I Revolusi di Portugal membuka jalan bagi kemerdekaan setelah perang panjang.|A revolution in Portugal paved the way to independence after a long war.
0 BJ 1960 I Dahomey merdeka dari Prancis dan berganti nama menjadi Benin pada 1975.|Dahomey gained independence from France and became Benin in 1975.
0 BW 1966 I Protektorat Inggris Bechuanaland menjadi republik dengan Seretse Khama sebagai presiden pertama.|The British protectorate of Bechuanaland became a republic under Seretse Khama.
0 BF 1960 I Volta Hulu merdeka dari Prancis dan mengambil nama Burkina Faso pada 1984.|Upper Volta left French rule and adopted the name Burkina Faso in 1984.
0 BI 1962 I Setelah perwalian Belgia, Burundi menjadi kerajaan merdeka hingga menjadi republik pada 1966.|After Belgian trusteeship Burundi became an independent kingdom, then a republic in 1966.
0 CV 1975 I Gerakan bersama Guinea-Bissau memperjuangkan berakhirnya kekuasaan Portugal di kepulauan ini.|A movement shared with Guinea-Bissau campaigned to end Portuguese rule on the islands.
0 CM 1960 I Kamerun Prancis merdeka. Wilayah selatan Kamerun Inggris bergabung pada 1961.|French Cameroon gained independence. British Southern Cameroons joined in 1961.
0 CF 1960 I Ubangi-Shari menjadi republik otonom pada 1958 sebelum merdeka dari Prancis.|Ubangi-Shari became an autonomous republic in 1958 before independence from France.
0 TD 1960 I Bekas bagian Afrika Khatulistiwa Prancis ini merdeka di bawah François Tombalbaye.|This former part of French Equatorial Africa gained independence under François Tombalbaye.
0 KM 1975 D Tiga pulau memisahkan diri dari Prancis. Mayotte tetap di bawah administrasi Prancis.|Three islands broke away from France. Mayotte remained under French administration.
0 CG 1960 I Bekas Kongo Prancis merdeka dengan Brazzaville sebagai ibu kota.|The former French Congo gained independence with Brazzaville as its capital.
0 CD 1960 I Kongo Belgia merdeka dengan Patrice Lumumba sebagai perdana menteri pertama.|The Belgian Congo gained independence with Patrice Lumumba as its first prime minister.
0 CI 1960 I Setelah masa otonomi dalam Komunitas Prancis, Félix Houphouët-Boigny menjadi presiden pertama.|Following autonomy in the French Community, Félix Houphouët-Boigny became the first president.
0 DJ 1977 I Referendum mengakhiri kekuasaan Prancis di wilayah Afar dan Issa.|A referendum ended French rule in the Territory of the Afars and Issas.
0 EG 1922 I Inggris mengakhiri protektorat secara sepihak tetapi tetap memegang sejumlah kewenangan. Republik lahir pada 1953.|Britain ended its protectorate but retained several powers. A republic followed in 1953.
0 GQ 1968 I Wilayah daratan Río Muni dan kepulauan termasuk Bioko merdeka dari Spanyol.|Mainland Río Muni and islands including Bioko gained independence from Spain.
0 ER 1993 I Referendum mengukuhkan pemisahan dari Etiopia setelah perang selama tiga dekade.|A referendum confirmed separation from Ethiopia after three decades of war.
0 SZ 1968 I Kerajaan Swaziland merdeka dari Inggris dan berganti nama pada 2018.|The Kingdom of Swaziland left British rule and changed its name in 2018.
0 ET 1941 R Haile Selassie kembali ke Addis Ababa setelah pendudukan Italia sejak 1936. Kerajaan Etiopia jauh lebih tua.|Haile Selassie returned to Addis Ababa after Italian occupation from 1936. Ethiopian statehood is much older.
0 GA 1960 I Setelah menjadi republik otonom pada 1958, Gabon merdeka dari Prancis.|Gabon became autonomous in 1958 before gaining independence from France.
0 GM 1965 I Wilayah di sepanjang Sungai Gambia merdeka dari Inggris dan menjadi republik pada 1970.|The territory along the Gambia River left British rule and became a republic in 1970.
0 GH 1957 I Pantai Emas dan Togoland Inggris bersatu sebagai Ghana di bawah Kwame Nkrumah.|The Gold Coast and British Togoland became Ghana under Kwame Nkrumah.
0 GN 1958 I Pemilih menolak konstitusi baru Prancis dan memilih kemerdekaan segera.|Voters rejected the new French constitution and opted for immediate independence.
0 GW 1973 D Gerakan PAIGC memproklamasikan kemerdekaan yang diakui Portugal pada 1974.|The PAIGC declared independence, recognized by Portugal in 1974.
0 KE 1963 I Setelah masa darurat Mau Mau dan perundingan konstitusi, Inggris menyerahkan kekuasaan.|After the Mau Mau emergency and constitutional negotiations, Britain transferred power.
0 LS 1966 I Basutoland mengakhiri status protektorat Inggris sebagai Kerajaan Lesotho.|Basutoland ended its British protectorate status as the Kingdom of Lesotho.
0 LR 1847 D Permukiman yang didirikan oleh pendatang kulit hitam dari Amerika mendeklarasikan republik merdeka.|Settlements established by Black migrants from America declared an independent republic.
0 LY 1951 I Tripolitania, Kirenaika, dan Fezzan membentuk kerajaan di bawah Idris setelah pemerintahan kolonial Italia dan administrasi Sekutu.|Tripolitania, Cyrenaica and Fezzan formed a kingdom under Idris after Italian and Allied rule.
0 MG 1960 I Republik Malagasi merdeka dari Prancis setelah dua tahun otonomi.|The Malagasy Republic gained independence from France after two years of autonomy.
0 MW 1964 I Nyasaland merdeka dari Inggris setelah bubarnya Federasi Rhodesia dan Nyasaland.|Nyasaland gained independence from Britain after the Central African Federation dissolved.
0 ML 1960 I Federasi Mali merdeka dari Prancis pada Juni. Setelah Senegal keluar, Republik Mali lahir pada September.|The Mali Federation gained independence from France in June. Senegal withdrew before the republic formed in September.
0 MR 1960 I Setelah masa otonomi, Mauritania merdeka dari Prancis dengan Nouakchott sebagai ibu kota.|After autonomy, Mauritania gained independence from France with Nouakchott as capital.
0 MU 1968 I Koalisi prokemerdekaan menang dalam pemilu 1967 sebelum Inggris menyerahkan kekuasaan.|A pro-independence coalition won the 1967 election before Britain transferred power.
0 MA 1956 R Prancis dan Spanyol mengakhiri protektorat atas sebagian besar wilayah kesultanan.|France and Spain ended their protectorates over most of the sultanate.
0 MZ 1975 I Perjuangan FRELIMO dan perubahan politik di Portugal mengakhiri penjajahan.|The FRELIMO struggle and political change in Portugal ended colonial rule.
0 NA 1990 I Pemilu yang diawasi PBB mengakhiri pemerintahan Afrika Selatan atas bekas Afrika Barat Daya.|UN-supervised elections ended South African rule over the former South West Africa.
0 NE 1960 I Bekas wilayah Afrika Barat Prancis merdeka dengan Hamani Diori sebagai presiden pertama.|The former French West African territory became independent under President Hamani Diori.
0 NG 1960 I Federasi Nigeria merdeka dari Inggris dan menjadi republik pada 1963.|The federation gained independence from Britain and became a republic in 1963.
0 RW 1962 I Penghapusan monarki mendahului berakhirnya perwalian Belgia atas Ruanda-Urundi.|Abolition of the monarchy preceded the end of Belgian trusteeship over Ruanda-Urundi.
0 ST 1975 I Perundingan setelah Revolusi Anyelir mengakhiri pemerintahan Portugal di kedua pulau.|Negotiations after the Carnation Revolution ended Portuguese rule over both islands.
0 SN 1960 I Senegal merdeka dari Prancis dalam Federasi Mali lalu keluar dari federasi pada Agustus.|Senegal gained independence from France within the Mali Federation and withdrew in August.
0 SC 1976 I Kepulauan ini menjadi republik merdeka dari Inggris dengan James Mancham sebagai presiden pertama.|The islands gained independence from Britain with James Mancham as first president.
0 SL 1961 I Koloni Freetown dan protektorat pedalaman menjadi satu negara merdeka dari Inggris.|The Freetown colony and inland protectorate became one state independent of Britain.
0 SO 1960 U Somaliland Inggris dan bekas Somalia Italia membentuk Republik Somalia.|British Somaliland and former Italian Somalia formed the Somali Republic.
0 ZA 1910 U Empat koloni Inggris membentuk Uni Afrika Selatan. Republik berdiri pada 1961 dan pemilu multiras berlangsung pada 1994.|Four British colonies formed the Union. A republic followed in 1961 and multiracial elections in 1994.
0 SS 2011 I Referendum setelah perjanjian damai 2005 menghasilkan pemisahan dari Sudan.|A referendum following the 2005 peace agreement led to separation from Sudan.
0 SD 1956 I Parlemen menyatakan kemerdekaan pada 1955 dan pemerintahan bersama Inggris–Mesir berakhir pada Januari berikutnya.|Parliament voted for independence in 1955 and Anglo-Egyptian rule ended the following January.
0 TZ 1964 U Tanganyika yang merdeka pada 1961 bersatu dengan Zanzibar yang merdeka pada 1963.|Tanganyika, independent in 1961, united with Zanzibar, independent in 1963.
0 TG 1960 I Wilayah perwalian PBB yang dikelola Prancis merdeka di bawah Sylvanus Olympio.|The French-administered UN trust territory gained independence under Sylvanus Olympio.
0 TN 1956 I Perundingan gerakan nasionalis mengakhiri protektorat Prancis. Republik menyusul pada 1957.|Nationalist negotiations ended the French protectorate. A republic followed in 1957.
0 UG 1962 I Kerajaan Buganda dan wilayah lain dalam protektorat Inggris menjadi bagian Uganda merdeka.|Buganda and other territories of the British protectorate became part of independent Uganda.
0 ZM 1964 I Rhodesia Utara merdeka dari Inggris di bawah Kenneth Kaunda.|Northern Rhodesia gained independence from Britain under Kenneth Kaunda.
0 ZW 1980 I Perjanjian Lancaster House dan pemilu membuka jalan menuju kemerdekaan yang diakui internasional.|The Lancaster House Agreement and elections led to internationally recognized independence.
1 AF 1919 R Perang Inggris–Afghanistan ketiga memulihkan kendali atas hubungan luar negeri.|The Third Anglo-Afghan War restored control of foreign affairs.
1 AM 1991 R Referendum mengakhiri masa Soviet setelah republik pertama 1918–1920.|A referendum ended Soviet rule following an earlier republic in 1918–1920.
1 AZ 1991 R Parlemen memulihkan kemerdekaan republik yang pertama berdiri pada 1918.|Parliament restored the independence of the republic first founded in 1918.
1 BH 1971 I Bahrain mengakhiri hubungan perlindungan dengan Inggris dan tidak bergabung dengan federasi emirat tetangga.|Bahrain ended British protection and stayed outside the neighbouring federation.
1 BD 1971 D Pakistan Timur memproklamasikan kemerdekaan pada Maret dan perang berakhir pada Desember.|East Pakistan declared independence in March. The war ended in December.
1 BT 1907 F Ugyen Wangchuck menjadi raja turun-temurun pertama setelah berabad-abad pemerintahan lokal.|Ugyen Wangchuck became the first hereditary king after centuries of local rule.
1 BN 1984 I Brunei mengambil alih pertahanan dan urusan luar negeri dari Inggris.|Brunei took over defence and foreign affairs from Britain.
1 KH 1953 I Kampanye Raja Norodom Sihanouk mengakhiri protektorat Prancis.|King Norodom Sihanouk’s campaign ended the French protectorate.
1 CN 1949 F Mao Zedong memproklamasikan Republik Rakyat Tiongkok di Beijing setelah perang saudara.|Mao Zedong proclaimed the People’s Republic in Beijing following civil war.
1 CY 1960 I Kesepakatan Zürich dan London membentuk republik merdeka dari Inggris.|The Zürich and London agreements created a republic independent of Britain.
1 GE 1991 R Referendum memulihkan kemerdekaan yang pernah diproklamasikan pada 1918 sebelum masa Soviet.|A referendum restored independence first declared in 1918 before Soviet rule.
1 IN 1947 I Pembagian India Britania melahirkan India dan Pakistan. India menjadi republik pada 1950.|Partition of British India created India and Pakistan. India became a republic in 1950.
1 ID 1945 D Sukarno dan Hatta memproklamasikan kemerdekaan pada 17 Agustus. Belanda menyerahkan kedaulatan kepada Republik Indonesia Serikat pada 1949, kecuali atas Papua Barat saat itu.|Sukarno and Hatta proclaimed independence on 17 August. In 1949 the Netherlands transferred sovereignty to the federal republic, excluding western New Guinea.
1 IR 1979 F Revolusi mengakhiri monarki Pahlavi dan referendum membentuk Republik Islam.|Revolution ended the Pahlavi monarchy and a referendum established the Islamic Republic.
1 IQ 1932 I Mandat Inggris berakhir ketika Irak bergabung dengan Liga Bangsa-Bangsa.|The British mandate ended when Iraq joined the League of Nations.
1 IL 1948 D David Ben-Gurion memproklamasikan negara Israel menjelang berakhirnya Mandat Inggris di Palestina.|David Ben-Gurion declared the State of Israel as the British Mandate for Palestine ended.
1 JP 1947 C Konstitusi pascaperang berlaku pada 1947. Pendudukan Sekutu berakhir pada 1952.|The postwar constitution took effect in 1947. Allied occupation ended in 1952.
1 JO 1946 I Perjanjian London mengakui kemerdekaan Transyordania dari Inggris.|The Treaty of London recognized Transjordan’s independence from Britain.
1 KZ 1991 I Kazakhstan adalah republik terakhir yang menyatakan kemerdekaan dari Uni Soviet.|Kazakhstan was the last republic to declare independence from the USSR.
1 KW 1961 I Pertukaran nota dengan Inggris mengakhiri perjanjian perlindungan 1899.|An exchange of notes with Britain ended the 1899 protection agreement.
1 KG 1991 I Parlemen di Bishkek menyatakan kemerdekaan dari Uni Soviet pada 31 Agustus.|Parliament in Bishkek declared independence from the USSR on 31 August.
1 LA 1953 I Setelah otonomi dalam Uni Prancis pada 1949, Laos memperoleh kedaulatan penuh.|Autonomy in the French Union in 1949 preceded full sovereignty.
1 LB 1943 I Pemerintah Lebanon menghapus ketentuan mandat Prancis. Pasukan terakhir pergi pada 1946.|Lebanon removed French mandate provisions. The last French troops left in 1946.
1 MY 1963 U Malaya merdeka pada 1957 lalu membentuk Malaysia bersama Sabah, Sarawak, dan Singapura. Singapura keluar pada 1965.|Malaya gained independence in 1957 and formed Malaysia with Sabah, Sarawak and Singapore. Singapore left in 1965.
1 MV 1965 I Perjanjian dengan Inggris mengakhiri protektorat. Republik dibentuk kembali pada 1968.|An agreement with Britain ended the protectorate. The republic was restored in 1968.
1 MN 1911 D Mongolia memisahkan diri dari Dinasti Qing. Revolusi 1921 memperkuat kemerdekaan.|Mongolia broke from Qing rule. The 1921 revolution consolidated independence.
1 MM 1948 I Burma merdeka dari Inggris sebagai republik di luar Persemakmuran.|Burma gained independence from Britain as a republic outside the Commonwealth.
1 NP 1768 U Prithvi Narayan Shah merebut Kathmandu dalam proses penyatuan kerajaan Himalaya.|Prithvi Narayan Shah took Kathmandu during the unification of Himalayan kingdoms.
1 KP 1948 F Setelah penjajahan Jepang berakhir pada 1945, republik di utara diproklamasikan pada September 1948.|After Japanese rule ended in 1945, the northern republic was proclaimed in September 1948.
1 OM 1650 R Dinasti Ya’ruba mengusir Portugis dari Muskat. Dinasti Al Said berkuasa sejak abad ke-18.|The Ya’ruba expelled Portugal from Muscat. The Al Said dynasty took power in the 18th century.
1 PK 1947 I Pembagian India Britania membentuk Pakistan dengan dua wilayah hingga Bangladesh merdeka pada 1971.|Partition created Pakistan in two wings until Bangladesh gained independence in 1971.
1 PS 1988 D Dewan Nasional Palestina memproklamasikan negara Palestina di Aljir. PBB memberi status negara pengamat nonanggota pada 2012.|The Palestinian National Council proclaimed statehood in Algiers. UN non-member observer state status followed in 2012.
1 PH 1946 I Setelah proklamasi 1898 melawan Spanyol, Amerika Serikat mengakui kemerdekaan Filipina pada 1946.|After the 1898 declaration against Spain, the United States recognized independence in 1946.
1 QA 1971 I Qatar mengakhiri perjanjian perlindungan dengan Inggris pada September.|Qatar ended its protection agreement with Britain in September.
1 SA 1932 U Abdulaziz menyatukan Hijaz dan Najd beserta wilayah lain dalam satu kerajaan.|Abdulaziz united the Hejaz, Najd and other territories in one kingdom.
1 SG 1965 I Singapura berpisah dari Malaysia dua tahun setelah bergabung dalam federasi.|Singapore separated from Malaysia two years after joining the federation.
1 KR 1948 F Setelah pembebasan dari Jepang pada 1945, Republik Korea berdiri pada Agustus 1948.|After liberation from Japan in 1945, the Republic of Korea was established in August 1948.
1 LK 1948 I Ceylon merdeka dari Inggris dan mengambil nama Sri Lanka saat menjadi republik pada 1972.|Ceylon gained independence from Britain and became the republic of Sri Lanka in 1972.
1 SY 1946 I Penarikan pasukan Prancis terakhir menandai berakhirnya kekuasaan mandat.|The last French troops withdrew, marking the end of mandate rule.
1 TJ 1991 I Dewan Tertinggi menyatakan kemerdekaan dari Uni Soviet pada 9 September.|The Supreme Soviet declared independence from the USSR on 9 September.
1 TH 1932 C Siam mempertahankan kemerdekaan selama kolonialisme Eropa. Revolusi 1932 membentuk monarki konstitusional.|Siam retained independence during European colonialism. The 1932 revolution created a constitutional monarchy.
1 TL 2002 R Proklamasi 1975 diikuti pendudukan Indonesia. Setelah jajak pendapat 1999 dan administrasi PBB, kemerdekaan dipulihkan.|Indonesian occupation followed the 1975 declaration. Independence returned after a 1999 vote and UN administration.
1 TR 1923 F Setelah perang kemerdekaan dan Perjanjian Lausanne, parlemen di Ankara memproklamasikan republik.|Following the independence war and Treaty of Lausanne, parliament in Ankara proclaimed a republic.
1 TM 1991 I Referendum Oktober mendukung pemisahan dari Uni Soviet.|An October referendum backed separation from the Soviet Union.
1 AE 1971 U Enam emirat berfederasi setelah perlindungan Inggris berakhir. Ras al-Khaimah menyusul pada 1972.|Six emirates federated after British protection ended. Ras al-Khaimah joined in 1972.
1 UZ 1991 I Parlemen menyatakan kemerdekaan dari Uni Soviet pada 31 Agustus. Hari kemerdekaan diperingati 1 September.|Parliament declared independence from the USSR on 31 August. Independence Day falls on 1 September.
1 VN 1945 D Hồ Chí Minh memproklamasikan kemerdekaan di Hanoi. Vietnam Utara dan Selatan secara resmi bersatu pada 1976.|Hồ Chí Minh declared independence in Hanoi. North and South formally reunited in 1976.
1 YE 1990 U Yaman Utara dan Yaman Selatan bersatu menjadi Republik Yaman.|North and South Yemen united as the Republic of Yemen.
2 AL 1912 D Majelis Vlorë menyatakan kemerdekaan dari Kesultanan Utsmaniyah.|The Vlorë assembly declared independence from Ottoman rule.
2 AD 1278 F Perjanjian antara Uskup Urgell dan Count Foix membentuk pemerintahan bersama.|A pact between the Bishop of Urgell and Count of Foix established joint rule.
2 AT 1955 R Perjanjian Negara Austria mengakhiri pendudukan Sekutu setelah republik dipulihkan pada 1945.|The State Treaty ended Allied occupation after the republic’s restoration in 1945.
2 BY 1991 I Deklarasi kedaulatan 1990 memperoleh kekuatan konstitusional saat Uni Soviet runtuh.|The 1990 sovereignty declaration gained constitutional force as the USSR collapsed.
2 BE 1830 D Revolusi di Brussel memisahkan provinsi selatan dari Kerajaan Belanda.|Revolution in Brussels separated the southern provinces from the Netherlands.
2 BA 1992 I Referendum mendahului pengakuan internasional atas pemisahan dari Yugoslavia.|A referendum preceded international recognition of separation from Yugoslavia.
2 BG 1908 D Kepangeranan otonom sejak 1878 menyatakan kemerdekaan penuh dari Utsmaniyah.|The principality, autonomous since 1878, declared full independence from the Ottomans.
2 HR 1991 I Referendum dan keputusan parlemen mengakhiri ikatan dengan Yugoslavia.|A referendum and parliamentary decisions severed ties with Yugoslavia.
2 CZ 1993 F Pembubaran Cekoslowakia secara damai menghasilkan dua republik.|The peaceful dissolution of Czechoslovakia produced two republics.
2 DK 1849 C Kerajaan yang berakar pada abad ke-10 mengakhiri monarki absolut melalui konstitusi.|The kingdom, rooted in the tenth century, ended absolute monarchy through a constitution.
2 EE 1991 R Estonia memulihkan republik yang diproklamasikan pada 1918 sebelum pendudukan Soviet.|Estonia restored the republic proclaimed in 1918 before Soviet occupation.
2 FI 1917 D Parlemen menyatakan kemerdekaan dari Rusia pada 6 Desember.|Parliament declared independence from Russia on 6 December.
2 FR 1958 C Republik pertama berdiri pada 1792. Konstitusi 1958 membentuk Republik Kelima.|The first republic began in 1792. The 1958 constitution created the Fifth Republic.
2 DE 1871 U Negara-negara Jerman membentuk kekaisaran. Jerman Timur dan Barat bersatu kembali pada 1990.|German states formed an empire. East and West Germany reunited in 1990.
2 GR 1830 I Protokol London mengakui kemerdekaan setelah pemberontakan melawan Utsmaniyah pada 1821.|The London Protocol recognized independence after the 1821 uprising against Ottoman rule.
2 HU 1918 I Kerajaan berakar sekitar tahun 1000. Bubarnya Austria-Hongaria menghasilkan negara terpisah.|The kingdom dates to around 1000. Austria-Hungary’s collapse produced a separate state.
2 IS 1918 I Islandia menjadi kerajaan berdaulat dengan raja yang sama dengan Denmark hingga republik berdiri pada 1944.|Iceland became sovereign and shared a king with Denmark until becoming a republic in 1944.
2 IE 1922 F Perjanjian Inggris–Irlandia 1921 menghasilkan Negara Bebas Irlandia. Irlandia Utara tetap dalam Britania Raya.|The 1921 Anglo-Irish Treaty led to the Irish Free State. Northern Ireland remained in the UK.
2 IT 1861 U Kerajaan Italia diproklamasikan di Turin. Roma bergabung pada 1870.|The kingdom was proclaimed in Turin. Rome joined in 1870.
2 LV 1991 R Latvia menuntaskan pemulihan kemerdekaan 1918 setelah deklarasi transisi pada 1990.|Latvia completed restoration of its 1918 independence after a 1990 transition declaration.
2 LI 1806 I Kepangeranan yang dibentuk pada 1719 memperoleh kedaulatan saat Kekaisaran Romawi Suci bubar.|The principality created in 1719 gained sovereignty as the Holy Roman Empire dissolved.
2 LT 1990 R Parlemen memulihkan kemerdekaan 1918. Uni Soviet mengakuinya pada 1991.|Parliament restored the independence of 1918. The USSR recognized it in 1991.
2 LU 1839 F Perjanjian London menetapkan batas modern. Uni personal dengan Belanda berakhir pada 1890.|The Treaty of London set modern borders. The personal union with the Netherlands ended in 1890.
2 MT 1964 I Malta merdeka dari Inggris dan menjadi republik pada 1974.|Malta gained independence from Britain and became a republic in 1974.
2 MD 1991 D Parlemen di Chișinău menyatakan kemerdekaan dari Uni Soviet pada 27 Agustus.|Parliament in Chișinău declared independence from the USSR on 27 August.
2 MC 1861 I Perjanjian dengan Prancis mengakui kedaulatan Monako setelah pelepasan Menton dan Roquebrune.|A treaty with France recognized sovereignty after Monaco ceded Menton and Roquebrune.
2 ME 2006 R Referendum mengakhiri persatuan dengan Serbia. Kemerdekaan sebelumnya diakui pada 1878.|A referendum ended union with Serbia. Earlier independence was recognized in 1878.
2 NL 1581 D Provinsi utara menolak kekuasaan raja Spanyol. Spanyol mengakui kemerdekaan pada 1648.|The northern provinces rejected Spanish royal authority. Spain recognized independence in 1648.
2 MK 1991 I Referendum mendukung pemisahan dari Yugoslavia. Nama sekarang berlaku sejak 2019.|A referendum backed separation from Yugoslavia. The current name took effect in 2019.
2 NO 1905 I Pembubaran uni dengan Swedia diikuti pengangkatan Haakon VII sebagai raja.|Dissolution of the union with Sweden was followed by the election of King Haakon VII.
2 PL 1918 R Perang Dunia I mengakhiri lebih dari satu abad pembagian wilayah Polandia.|World War I ended more than a century of partition.
2 PT 1143 F Perjanjian Zamora menandai pemisahan dari León. Pengakuan kepausan menyusul pada 1179.|The Treaty of Zamora marked separation from León. Papal recognition followed in 1179.
2 RO 1877 D Rumania menyatakan kemerdekaan dari Utsmaniyah. Kongres Berlin mengakuinya pada 1878.|Romania declared independence from Ottoman rule. The Berlin Congress recognized it in 1878.
2 RU 1991 F Federasi Rusia melanjutkan kursi Uni Soviet di PBB setelah pembubaran Uni Soviet.|The Russian Federation continued the Soviet UN seat after the USSR dissolved.
2 SM 1600 C Tradisi menyebut tahun 301 sebagai awal komunitas. Statuta 1600 menjadi dasar hukum republik.|Tradition dates the community to 301. The 1600 statutes underpin the republic’s legal system.
2 RS 2006 F Serbia melanjutkan kedudukan hukum negara persatuan setelah Montenegro keluar. Kemerdekaan sebelumnya diakui pada 1878.|Serbia continued the union’s legal identity after Montenegro left. Earlier independence was recognized in 1878.
2 SK 1993 F Slovakia berdiri sebagai republik terpisah setelah pembubaran Cekoslowakia.|Slovakia became a separate republic after Czechoslovakia dissolved.
2 SI 1991 D Deklarasi kemerdekaan dari Yugoslavia diikuti Perang Sepuluh Hari.|The declaration of independence from Yugoslavia was followed by the Ten-Day War.
2 ES 1479 U Takhta Aragon dan Kastilia bersatu secara dinasti di bawah Fernando dan Isabel dengan lembaga terpisah.|Ferdinand and Isabella linked the crowns of Aragon and Castile while retaining separate institutions.
2 SE 1523 I Pemilihan Gustav Vasa sebagai raja menandai keluarnya Swedia dari Uni Kalmar.|Gustav Vasa’s election as king marked Sweden’s departure from the Kalmar Union.
2 CH 1848 C Piagam 1291 menjadi lambang asal konfederasi. Konstitusi 1848 membentuk negara federal.|The 1291 charter symbolizes confederal origins. The 1848 constitution created a federal state.
2 UA 1991 D Parlemen menyatakan kemerdekaan dari Uni Soviet pada Agustus. Referendum Desember mengukuhkannya.|Parliament declared independence from the USSR in August. A December referendum confirmed it.
2 GB 1707 U Inggris dan Skotlandia membentuk Britania Raya. Persatuan dengan Irlandia pada 1801 membentuk United Kingdom.|England and Scotland formed Great Britain. Union with Ireland in 1801 created the United Kingdom.
2 VA 1929 F Perjanjian Lateran antara Italia dan Takhta Suci membentuk Negara Kota Vatikan. Takhta Suci berstatus pengamat di PBB.|The Lateran Treaty between Italy and the Holy See created Vatican City. The Holy See holds UN observer status.
3 AG 1981 I Setelah berasosiasi dengan Inggris sejak 1967, kedua pulau merdeka dalam Persemakmuran.|Associated with Britain since 1967, the islands gained independence within the Commonwealth.
3 AR 1816 D Kongres Tucumán menyatakan kemerdekaan dari Spanyol setelah Revolusi Mei 1810.|The Congress of Tucumán declared independence from Spain after the 1810 May Revolution.
3 BS 1973 I Setelah pemerintahan mandiri pada 1964, kepulauan ini merdeka dari Inggris.|Internal self-government in 1964 preceded independence from Britain.
3 BB 1966 I Barbados merdeka dari Inggris lalu menjadi republik pada 2021.|Barbados gained independence from Britain and became a republic in 2021.
3 BZ 1981 I Bekas Honduras Britania merdeka di bawah George Price.|Former British Honduras gained independence under George Price.
3 BO 1825 D Majelis di Chuquisaca menyatakan kemerdekaan Peru Hulu dan menamai negara baru untuk Bolívar.|An assembly in Chuquisaca declared Upper Peru independent and named the country after Bolívar.
3 BR 1822 D Pedro menyatakan kemerdekaan dari Portugal dan menjadi kaisar pertama Brasil.|Pedro declared independence from Portugal and became Brazil’s first emperor.
3 CA 1867 U Tiga koloni Inggris membentuk federasi. Statuta Westminster 1931 memperluas otonomi legislatif dan konstitusi dipulangkan pada 1982.|Three British colonies federated. The 1931 Statute of Westminster expanded legislative autonomy and constitutional patriation followed in 1982.
3 CL 1818 D Dewan pemerintahan 1810 mengawali perjuangan yang menghasilkan deklarasi kemerdekaan dari Spanyol.|A governing junta in 1810 began the struggle leading to a declaration of independence from Spain.
3 CO 1810 D Gerakan pemerintahan mandiri di Bogotá mendahului kemenangan atas Spanyol di Boyacá pada 1819.|Self-government in Bogotá preceded victory over Spain at Boyacá in 1819.
3 CR 1821 I Setelah merdeka dari Spanyol, Kosta Rika bergabung dalam federasi Amerika Tengah hingga 1838.|After independence from Spain, Costa Rica joined the Central American federation until 1838.
3 CU 1902 F Kekuasaan Spanyol berakhir pada 1898. Republik berdiri setelah pendudukan militer AS.|Spanish rule ended in 1898. The republic followed US military occupation.
3 DM 1978 I Dominika merdeka dari Inggris sebagai republik setelah masa asosiasi sejak 1967.|Dominica gained independence from Britain as a republic after association from 1967.
3 DO 1844 D Gerakan La Trinitaria memimpin pemisahan dari Haiti. Kemerdekaan dipulihkan dari Spanyol pada 1865.|La Trinitaria led separation from Haiti. Independence from renewed Spanish rule came in 1865.
3 EC 1822 I Kemenangan Pichincha mengakhiri kekuasaan Spanyol di Quito. Ekuador keluar dari Gran Kolombia pada 1830.|Victory at Pichincha ended Spanish rule in Quito. Ecuador left Gran Colombia in 1830.
3 SV 1821 I Setelah merdeka dari Spanyol dan mengikuti federasi regional, El Salvador menjadi republik tersendiri pada 1841.|After independence from Spain and regional federation, El Salvador became a separate republic in 1841.
3 GD 1974 I Grenada merdeka dari Inggris di bawah Eric Gairy setelah masa pemerintahan sendiri.|Grenada gained independence from Britain under Eric Gairy after self-government.
3 GT 1821 D Akta kemerdekaan Amerika Tengah dari Spanyol ditandatangani di Kota Guatemala pada 15 September.|The Central American act of independence from Spain was signed in Guatemala City on 15 September.
3 GY 1966 I Guyana Britania merdeka dan menjadi republik pada 1970.|British Guiana gained independence and became a republic in 1970.
3 HT 1804 D Revolusi melawan perbudakan dan penjajahan Prancis menghasilkan deklarasi di Gonaïves.|A revolution against slavery and French rule culminated in the declaration at Gonaïves.
3 HN 1821 I Honduras merdeka dari Spanyol bersama wilayah Amerika Tengah lain dan keluar dari federasi pada 1838.|Honduras gained independence from Spain with its neighbours and left the federation in 1838.
3 JM 1962 I Referendum untuk meninggalkan Federasi Hindia Barat mendahului kemerdekaan dari Inggris.|A referendum to leave the West Indies Federation preceded independence from Britain.
3 MX 1821 I Pemberontakan dimulai di Dolores pada 1810. Pasukan Tiga Jaminan memasuki ibu kota pada 1821.|Revolt began in Dolores in 1810. The Army of the Three Guarantees entered the capital in 1821.
3 NI 1821 I Nikaragua lepas dari Spanyol lalu menjadi negara terpisah dari federasi Amerika Tengah pada 1838.|Nicaragua left Spanish rule and separated from the Central American federation in 1838.
3 PA 1903 I Panama memisahkan diri dari Kolombia setelah sebelumnya merdeka dari Spanyol pada 1821.|Panama separated from Colombia after gaining independence from Spain in 1821.
3 PY 1811 I Gerakan Mei di Asunción menggulingkan pemerintahan kolonial Spanyol.|The May movement in Asunción displaced Spanish colonial rule.
3 PE 1821 D José de San Martín memproklamasikan kemerdekaan di Lima. Kemenangan Ayacucho menyusul pada 1824.|José de San Martín proclaimed independence in Lima. Victory at Ayacucho followed in 1824.
3 KN 1983 I Kedua pulau merdeka dari Inggris sebagai federasi setelah pemisahan Anguilla.|The islands gained independence from Britain as a federation after Anguilla separated.
3 LC 1979 I Setelah masa persaingan Prancis dan Inggris, Saint Lucia akhirnya merdeka dari Inggris.|After centuries of French and British rivalry, Saint Lucia gained independence from Britain.
3 VC 1979 I Satu dekade pemerintahan mandiri mendahului kemerdekaan dari Inggris.|A decade of internal self-government preceded independence from Britain.
3 SR 1975 I Perundingan dengan Belanda mengubah negara otonom dalam kerajaan menjadi republik merdeka.|Negotiations with the Netherlands transformed an autonomous part of the kingdom into an independent republic.
3 TT 1962 I Kedua pulau merdeka dari Inggris dan menjadi republik pada 1976.|The islands gained independence from Britain and became a republic in 1976.
3 US 1776 D Tiga belas koloni menyatakan kemerdekaan pada 4 Juli. Inggris mengakuinya melalui Perjanjian Paris 1783.|Thirteen colonies declared independence on 4 July. Britain recognized it in the 1783 Treaty of Paris.
3 UY 1828 I Deklarasi 1825 diikuti perjanjian antara Brasil dan Provinsi Bersatu yang mengakui negara terpisah.|A declaration in 1825 preceded an agreement between Brazil and the United Provinces recognizing a separate state.
3 VE 1811 D Kongres menyatakan kemerdekaan dari Spanyol. Venezuela berpisah dari Gran Kolombia pada 1830.|Congress declared independence from Spain. Venezuela separated from Gran Colombia in 1830.
4 AU 1901 U Enam koloni Inggris berfederasi. Australia Acts 1986 menghapus sisa kewenangan legislatif Inggris.|Six British colonies federated. The 1986 Australia Acts ended remaining British legislative powers.
4 FJ 1970 I Setelah hampir satu abad pemerintahan Inggris, Fiji merdeka dan menjadi republik pada 1987.|After nearly a century of British rule, Fiji gained independence and became a republic in 1987.
4 KI 1979 I Kepulauan Gilbert merdeka dari Inggris setelah pemisahan Kepulauan Ellice.|The Gilbert Islands gained independence from Britain after the Ellice Islands separated.
4 MH 1986 F Perjanjian asosiasi bebas dengan AS berlaku pada 1986. Perwalian PBB berakhir pada 1990.|Free association with the US took effect in 1986. UN trusteeship ended in 1990.
4 FM 1986 F Empat negara bagian mengadopsi konstitusi pada 1979 lalu memasuki asosiasi bebas dengan AS.|Four states adopted a constitution in 1979 before entering free association with the US.
4 NR 1968 I Perwalian PBB yang dikelola Australia atas nama tiga negara berakhir.|UN trusteeship administered by Australia on behalf of three countries ended.
4 NZ 1907 F Selandia Baru menjadi dominion dan mengadopsi Statuta Westminster pada 1947.|New Zealand became a dominion and adopted the Statute of Westminster in 1947.
4 PW 1994 I Perwalian terakhir PBB berakhir ketika Palau memasuki asosiasi bebas dengan AS.|The last UN trusteeship ended as Palau entered free association with the US.
4 PG 1975 I Pemerintahan sendiri pada 1973 diikuti kemerdekaan dari Australia.|Self-government in 1973 preceded independence from Australia.
4 WS 1962 I Samoa Barat merdeka setelah perwalian yang dikelola Selandia Baru.|Western Samoa gained independence after New Zealand administration under trusteeship.
4 SB 1978 I Pemerintahan mandiri pada 1976 mendahului berakhirnya protektorat Inggris.|Self-government in 1976 preceded the end of the British protectorate.
4 TO 1970 R Kerajaan bersatu sejak 1845 mengambil kembali kendali urusan luar negeri dari Inggris.|The kingdom united in 1845 regained control of foreign affairs from Britain.
4 TV 1978 I Kepulauan Ellice berpisah dari Kepulauan Gilbert sebelum merdeka dari Inggris.|The Ellice Islands separated from the Gilbert Islands before gaining independence from Britain.
4 VU 1980 I Kemerdekaan mengakhiri pemerintahan bersama Inggris dan Prancis atas Hebrides Baru.|Independence ended joint British and French administration of the New Hebrides.`;
