import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { BookOpen, Clock, CheckCircle, XCircle, RotateCcw, Trophy, LogIn, UserPlus, Lock } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

// ─── Credentials ───
const ADMIN_EMAIL = "kajalpradhan800@gmail.com";
const ADMIN_PASS = "nishashree@90";

// ─── Quiz questions (50) ───
const allQuestions = [
  { q: "Which tribe is famous for Warli paintings?", options: ["Gond", "Warli", "Bhil", "Santhal"], answer: 1 },
  { q: "The Santhal Rebellion took place in which year?", options: ["1857", "1855", "1860", "1848"], answer: 1 },
  { q: "Which state is home to the Dongria Kondh tribe?", options: ["Jharkhand", "Madhya Pradesh", "Odisha", "Rajasthan"], answer: 2 },
  { q: "Birsa Munda belonged to which tribe?", options: ["Santhal", "Oraon", "Munda", "Gond"], answer: 2 },
  { q: "Which tribe follows a matrilineal system?", options: ["Gond", "Bhil", "Khasi", "Munda"], answer: 2 },
  { q: "Dokra metal casting is practiced using which technique?", options: ["Sand casting", "Lost-wax method", "Die casting", "Forging"], answer: 1 },
  { q: "Which tribal festival is celebrated in Nagaland?", options: ["Sohrai", "Hornbill", "Sarhul", "Bohada"], answer: 1 },
  { q: "The living root bridges are found in which state?", options: ["Assam", "Mizoram", "Meghalaya", "Manipur"], answer: 2 },
  { q: "Which tribe has developed natural immunity to malaria?", options: ["Irula", "Tharu", "Toda", "Chenchu"], answer: 1 },
  { q: "Gond art originated in which state?", options: ["Maharashtra", "Madhya Pradesh", "Odisha", "Gujarat"], answer: 1 },
  { q: "Which act protects tribal forest rights in India?", options: ["Forest Rights Act 2006", "Wildlife Act 1972", "Environment Act 1986", "Land Reform Act 1950"], answer: 0 },
  { q: "Pithora paintings are created by which tribe?", options: ["Warli", "Rathwa", "Gond", "Bhil"], answer: 1 },
  { q: "What is 'Handi' in Santhal culture?", options: ["A dance form", "Rice beer", "A festival", "A musical instrument"], answer: 1 },
  { q: "Which tribe is known for expert snake catching?", options: ["Toda", "Irula", "Bonda", "Lepcha"], answer: 1 },
  { q: "The Bhagoria Haat Festival belongs to which tribe?", options: ["Gond", "Santhal", "Bhil", "Meena"], answer: 2 },
  { q: "Which is the largest tribal group in India?", options: ["Santhal", "Gond", "Bhil", "Munda"], answer: 2 },
  { q: "Toda tribe is found on which plateau?", options: ["Deccan Plateau", "Chota Nagpur", "Nilgiri Plateau", "Malwa Plateau"], answer: 2 },
  { q: "What does 'Adivasi' literally mean?", options: ["Forest dweller", "Original inhabitant", "Mountain people", "River people"], answer: 1 },
  { q: "Which schedule of the Indian Constitution lists Scheduled Tribes?", options: ["Third", "Fifth", "Sixth", "Eighth"], answer: 1 },
  { q: "The Jarawa tribe lives in which region?", options: ["Northeast India", "Western Ghats", "Andaman Islands", "Lakshadweep"], answer: 2 },
  { q: "Which tribe is known for the Bwisagu festival?", options: ["Mizo", "Bodo", "Khasi", "Angami"], answer: 1 },
  { q: "What is Kokborok?", options: ["A festival", "A language", "A food dish", "A dance form"], answer: 1 },
  { q: "Which tribe uses Puan as traditional clothing?", options: ["Mizo", "Naga", "Khasi", "Bodo"], answer: 0 },
  { q: "The Soliga tribe lives in which hills?", options: ["Nilgiri", "Biligiriranga", "Satpura", "Aravalli"], answer: 1 },
  { q: "Bakhu is the traditional dress of which tribe?", options: ["Lepcha", "Bhutia", "Gujjar", "Gaddi"], answer: 1 },
  { q: "Which tribe practices 'Tlawmngaihna'?", options: ["Khasi", "Mizo", "Bodo", "Gond"], answer: 1 },
  { q: "Rignai and Risa are worn by which tribe?", options: ["Tripuri", "Meitei", "Bhutia", "Lepcha"], answer: 0 },
  { q: "Which tribe was led by Birsa Munda?", options: ["Santhal", "Munda", "Oraon", "Ho"], answer: 1 },
  { q: "The Chapchar Kut festival belongs to which state?", options: ["Nagaland", "Mizoram", "Meghalaya", "Tripura"], answer: 1 },
  { q: "Which tribal art uses dots and lines in geometric patterns?", options: ["Gond", "Warli", "Madhubani", "Pithora"], answer: 1 },
  { q: "What is the traditional occupation of the Gaddi tribe?", options: ["Fishing", "Pastoralism", "Mining", "Weaving"], answer: 1 },
  { q: "Which tribe is known for Dokhona dress?", options: ["Bodo", "Mizo", "Naga", "Garo"], answer: 0 },
  { q: "Sidu bread is a staple of which tribe?", options: ["Gaddi", "Jaunsari", "Gujjar", "Tharu"], answer: 0 },
  { q: "Which festival is the New Year of Bodo tribe?", options: ["Sarhul", "Bwisagu", "Chapchar Kut", "Losar"], answer: 1 },
  { q: "The Lambadi tribe is also known as?", options: ["Banjara", "Gond", "Bhil", "Chenchu"], answer: 0 },
  { q: "Which state has the highest tribal population?", options: ["Jharkhand", "Madhya Pradesh", "Odisha", "Chhattisgarh"], answer: 1 },
  { q: "Phanek is the traditional dress of which state?", options: ["Nagaland", "Manipur", "Mizoram", "Assam"], answer: 1 },
  { q: "What is Ngari in Manipuri cuisine?", options: ["A dessert", "Fermented fish", "Rice cake", "Wild herb"], answer: 1 },
  { q: "Which is the smallest tribal group in India?", options: ["Sentinelese", "Great Andamanese", "Toda", "Bonda"], answer: 1 },
  { q: "TRIFED stands for?", options: ["Tribal Federation of India", "Tribal Cooperative Marketing Development", "Tribal Crafts Federation", "Tribal Farming Development"], answer: 1 },
  { q: "Which tribe builds barrel-shaped huts?", options: ["Khasi", "Toda", "Gond", "Irula"], answer: 1 },
  { q: "Ziro Valley is home to which tribe?", options: ["Nishi", "Apatani", "Adi", "Monpa"], answer: 1 },
  { q: "Which festival involves community honey collection?", options: ["Soliga festivals", "Bwisagu", "Sarhul", "Madai"], answer: 0 },
  { q: "The word 'Adivasi' comes from which language?", options: ["Hindi", "Sanskrit", "Tamil", "Urdu"], answer: 1 },
  { q: "Which tribe is known for terraced cultivation in Nagaland?", options: ["Ao Naga", "Angami Naga", "Konyak", "Sema"], answer: 1 },
  { q: "Nongkrem Dance Festival is celebrated by which tribe?", options: ["Garo", "Khasi", "Jaintia", "Mizo"], answer: 1 },
  { q: "What is Van Dhan Yojana about?", options: ["Education", "Forest produce value addition", "Healthcare", "Housing"], answer: 1 },
  { q: "Which tribe uses Aronai scarf?", options: ["Mizo", "Bodo", "Naga", "Khasi"], answer: 1 },
  { q: "Eklavya Model Residential Schools are for?", options: ["General students", "Tribal students", "Urban poor", "Disabled"], answer: 1 },
  { q: "Jainsem is the traditional dress of which tribe?", options: ["Mizo", "Khasi", "Garo", "Naga"], answer: 1 },
];

const QUIZ_SIZE = 10;
const TIMER_SECONDS = 30;

// ─── 300 Study Notes grouped by topic ───
const studyNotes = [
  // Introduction (1-20)
  { id: 1, topic: "Introduction", title: "What are Scheduled Tribes?", content: "Scheduled Tribes (STs) are communities recognized under the Fifth and Sixth Schedules of the Indian Constitution. They receive special protections and benefits." },
  { id: 2, topic: "Introduction", title: "Population & Distribution", content: "India has over 700 tribal communities comprising about 8.6% of the total population (over 104 million). The largest concentration is in central India." },
  { id: 3, topic: "Introduction", title: "Meaning of Adivasi", content: "The word 'Adivasi' comes from Sanskrit — 'Adi' means original and 'Vasi' means inhabitant. Tribal people are the original inhabitants of India." },
  { id: 4, topic: "Introduction", title: "Constitutional Protection", content: "Articles 342, 244, and the Fifth & Sixth Schedules of the Constitution provide legal protection to tribal communities." },
  { id: 5, topic: "Introduction", title: "Tribal Areas in India", content: "Tribal populations are mainly concentrated in central India (MP, Chhattisgarh, Jharkhand, Odisha), northeast India, and parts of south and west India." },
  { id: 6, topic: "Introduction", title: "Tribal Languages", content: "Tribal communities speak over 100 distinct languages belonging to Austroasiatic, Dravidian, Tibeto-Burman, and Indo-Aryan language families." },
  { id: 7, topic: "Introduction", title: "Relationship with Nature", content: "Tribal people have a deep spiritual connection with nature. They worship trees, rivers, mountains, and animals as sacred entities." },
  { id: 8, topic: "Introduction", title: "Tribal Economy", content: "Most tribal communities depend on shifting cultivation, forest produce collection, hunting, fishing, and animal husbandry for livelihood." },
  { id: 9, topic: "Introduction", title: "Social Organization", content: "Tribal societies are generally egalitarian with community-based decision making through village councils or traditional panchayats." },
  { id: 10, topic: "Introduction", title: "Matrilineal Tribes", content: "Some tribes like Khasi, Garo, and Jaintia follow matrilineal systems where property and lineage pass through the mother." },
  { id: 11, topic: "Introduction", title: "Tribal Art Traditions", content: "Tribal art includes wall paintings (Warli, Gond), body tattoos (Baiga), metal craft (Dokra), and textile arts unique to each community." },
  { id: 12, topic: "Introduction", title: "Tribal Music & Dance", content: "Music and dance are integral to tribal life. Each tribe has unique instruments like the mandar drum, flute, and string instruments." },
  { id: 13, topic: "Introduction", title: "Tribal Governance", content: "Many tribes have traditional governance systems like the Khasi Durbar, Naga Village Council, and Santhal Manjhi system." },
  { id: 14, topic: "Introduction", title: "Tribal Religion", content: "Most tribal religions are animistic, worshipping nature spirits, ancestors, and natural phenomena. Some have adopted Hinduism, Christianity, or Buddhism." },
  { id: 15, topic: "Introduction", title: "Forest Dependence", content: "Over 100 million tribal people depend on forests for food, medicine, shelter, and cultural practices." },
  { id: 16, topic: "Introduction", title: "Tribal Food Systems", content: "Tribal food systems are diverse and sustainable, utilizing wild plants, millets, tubers, honey, and forest produce." },
  { id: 17, topic: "Introduction", title: "Tribal Knowledge Systems", content: "Tribal communities possess vast traditional knowledge about medicinal plants, weather patterns, and sustainable agriculture." },
  { id: 18, topic: "Introduction", title: "Tribal Housing", content: "Traditional tribal housing uses locally available materials — bamboo, mud, thatch, and stone — adapted to local climate." },
  { id: 19, topic: "Introduction", title: "Tribal Identity", content: "Tribal identity is maintained through distinct language, customs, dress, ornaments, and cultural practices passed through generations." },
  { id: 20, topic: "Introduction", title: "Importance of Tribal Studies", content: "Understanding tribal cultures promotes cultural diversity, environmental sustainability, and social justice in India." },
  // Gond Tribe (21-40)
  { id: 21, topic: "Gond Tribe", title: "Gond History", content: "Gonds are one of the largest tribal groups with a population of over 4 million. They ruled the Gondwana kingdom in central India during medieval times." },
  { id: 22, topic: "Gond Tribe", title: "Gond Art", content: "Gond painting is a form of folk art characterized by dots and dashes creating intricate patterns depicting nature, animals, and mythology." },
  { id: 23, topic: "Gond Tribe", title: "Gond Language", content: "Gondi belongs to the Dravidian language family and is spoken by about 3 million people across central India." },
  { id: 24, topic: "Gond Tribe", title: "Gond Religion", content: "Gonds worship Bara Deo (supreme god), Pharsa Pen (clan deities), and various nature spirits through elaborate rituals." },
  { id: 25, topic: "Gond Tribe", title: "Gond Social Structure", content: "Gond society is divided into clans (saga) and sub-clans. Marriage rules are strict — one must marry outside their clan." },
  { id: 26, topic: "Gond Tribe", title: "Gond Festivals", content: "Madai is the most important Gond festival — a colorful fair with dancing, music, and community feasting lasting several days." },
  { id: 27, topic: "Gond Tribe", title: "Gond Agriculture", content: "Gonds practice both settled and shifting cultivation growing rice, millets, pulses, and oilseeds." },
  { id: 28, topic: "Gond Tribe", title: "Gond Music", content: "Gond music features drums (mandri), flute, and string instruments. Songs narrate legends, celebrate seasons, and honor ancestors." },
  { id: 29, topic: "Gond Tribe", title: "Gond Marriage Customs", content: "Gond marriages involve elaborate rituals including bride price, community feasts, and traditional dances." },
  { id: 30, topic: "Gond Tribe", title: "Gond Traditional Medicine", content: "Gond tribal healers (Gunias) use hundreds of medicinal plants for treating various ailments." },
  // Santhal Tribe (31-50)
  { id: 31, topic: "Santhal Tribe", title: "Santhal Rebellion 1855", content: "The Santhal Rebellion was one of India's first armed rebellions against British rule. Led by Sidhu and Kanhu, over 10,000 Santhals rose against exploitation." },
  { id: 32, topic: "Santhal Tribe", title: "Santhali Language", content: "Santhali is an Austroasiatic language with its own script called Ol Chiki, developed by Pandit Raghunath Murmu in 1925." },
  { id: 33, topic: "Santhal Tribe", title: "Santhal Dance Forms", content: "Santhals have various dance forms — Dong, Dasai, Sohrai, and Baha — performed during different seasons and festivals." },
  { id: 34, topic: "Santhal Tribe", title: "Santhal Village Organization", content: "Each Santhal village has a Manjhi (headman) and Paranik (deputy) who manage community affairs and disputes." },
  { id: 35, topic: "Santhal Tribe", title: "Sohrai Festival", content: "Sohrai is the Santhal harvest festival celebrated after the paddy harvest with songs, dance, and elaborate wall paintings." },
  { id: 36, topic: "Santhal Tribe", title: "Santhal Art Forms", content: "Santhal women create beautiful floor and wall paintings called Sohrai and Khovar art, using natural colors." },
  { id: 37, topic: "Santhal Tribe", title: "Santhal Religion", content: "Santhals worship Marang Buru (supreme deity), Jaher Ayo (goddess), and nature spirits through the Bonga ritual system." },
  { id: 38, topic: "Santhal Tribe", title: "Handi (Rice Beer)", content: "Handi is a traditional rice beer central to Santhal social and religious life, offered to deities and served at celebrations." },
  { id: 39, topic: "Santhal Tribe", title: "Baha Festival", content: "Baha (flower festival) marks the beginning of spring. Santhals offer Sal flowers to the sacred grove and celebrate with dance." },
  { id: 40, topic: "Santhal Tribe", title: "Santhal Economy", content: "Santhals are primarily agriculturists growing paddy, millets, and vegetables. Many also work as laborers and in small trades." },
  // Bhil Tribe (41-55)
  { id: 41, topic: "Bhil Tribe", title: "Bhil History", content: "Bhils are among the oldest tribes, mentioned in the Mahabharata and Ramayana. The word 'Bhil' means 'bow' in Dravidian." },
  { id: 42, topic: "Bhil Tribe", title: "Bhagoria Haat Festival", content: "Bhagoria is a unique festival where young men and women choose their partners at a colorful market fair." },
  { id: 43, topic: "Bhil Tribe", title: "Bhil Art (Pithora)", content: "Bhil Pithora paintings are sacred wall paintings depicting the legend of Pithora (a divine horse) and tribal mythology." },
  { id: 44, topic: "Bhil Tribe", title: "Bhil Archery", content: "Bhils are legendary archers. Their skill with bow and arrow is celebrated in folklore and was their primary mode of hunting." },
  { id: 45, topic: "Bhil Tribe", title: "Bhil Social Structure", content: "Bhil society has clans called 'Pal'. They have a democratic system with a village headman called 'Gameti'." },
  // Munda Tribe (46-55)
  { id: 46, topic: "Munda Tribe", title: "Birsa Munda", content: "Birsa Munda (1875-1900) is a legendary tribal leader who led the Munda Rebellion against British rule. He is called 'Dharti Aaba' (Father of Earth)." },
  { id: 47, topic: "Munda Tribe", title: "Munda Rebellion", content: "The Munda Rebellion (Ulgulan, 1899-1900) fought against the zamindari system and British exploitation of tribal lands." },
  { id: 48, topic: "Munda Tribe", title: "Khuntkatti System", content: "The Khuntkatti system is the traditional Munda land tenure system where the original settler's descendants have communal rights." },
  { id: 49, topic: "Munda Tribe", title: "Sarhul Festival", content: "Sarhul is the spring festival of Mundas celebrating the marriage of the earth with the sky. Sal flowers are offered to deities." },
  { id: 50, topic: "Munda Tribe", title: "Mundari Language", content: "Mundari belongs to the Austroasiatic language family and is one of the oldest languages spoken in the Indian subcontinent." },
  // Khasi Tribe (51-65)
  { id: 51, topic: "Khasi Tribe", title: "Matrilineal System", content: "Khasis follow a matrilineal system — children take the mother's surname, and the youngest daughter inherits property." },
  { id: 52, topic: "Khasi Tribe", title: "Living Root Bridges", content: "Khasis create living bridges by training roots of rubber fig trees across rivers — some are over 500 years old." },
  { id: 53, topic: "Khasi Tribe", title: "Nongkrem Dance", content: "The Nongkrem Dance Festival is the largest Khasi festival celebrating thanksgiving with traditional music and dance." },
  { id: 54, topic: "Khasi Tribe", title: "Khasi Sacred Groves", content: "Khasis protect sacred forests (Law Kyntang) where no trees can be cut. These groves are biodiversity hotspots." },
  { id: 55, topic: "Khasi Tribe", title: "Khasi Food", content: "Jadoh (rice cooked with pork), Tungrymbai (fermented soybean), and Dohkhlieh (pork salad) are signature Khasi dishes." },
  // Naga Tribes (56-70)
  { id: 56, topic: "Naga Tribes", title: "Hornbill Festival", content: "The Hornbill Festival, held in December in Nagaland, showcases all Naga tribes' cultures through dance, music, and sports." },
  { id: 57, topic: "Naga Tribes", title: "Naga Warrior Tradition", content: "Naga warriors were fierce headhunters until the practice was banned. They wore hornbill feathers and boar tusks." },
  { id: 58, topic: "Naga Tribes", title: "Naga Shawls", content: "Each Naga tribe has distinctive shawl patterns. The designs indicate clan, social status, and achievements." },
  { id: 59, topic: "Naga Tribes", title: "Naga Cuisine", content: "Naga food is famous for fiery chilies, smoked meats, bamboo shoots, and fermented soybean (akhuni/axone)." },
  { id: 60, topic: "Naga Tribes", title: "Morung System", content: "The Morung (bachelor dormitory) was the center of education, social life, and defense in traditional Naga society." },
  // Northeast Tribes (61-80)
  { id: 61, topic: "Northeast Tribes", title: "Mizo Tlawmngaihna", content: "Tlawmngaihna is the Mizo code of ethics emphasizing selflessness, hospitality, and helping others without expecting reward." },
  { id: 62, topic: "Northeast Tribes", title: "Apatani Zero-waste Farming", content: "Apatanis practice integrated rice-fish farming in Ziro Valley — one of the most sustainable agricultural systems in the world." },
  { id: 63, topic: "Northeast Tribes", title: "Bodo Culture", content: "Bodos have a rich Tibeto-Burman culture with distinctive music (Kham, Sifung), dance (Bagurumba), and silk weaving." },
  { id: 64, topic: "Northeast Tribes", title: "Tripuri Heritage", content: "Tripuris have a 2000-year-old monarchy tradition. Their Garia Puja festival honors the deity of good harvest." },
  { id: 65, topic: "Northeast Tribes", title: "Manipuri Martial Arts", content: "Thang-Ta is a Meitei martial art combining sword and spear fighting. It is also performed as an art form." },
  // Art & Craft (66-85)
  { id: 66, topic: "Art & Craft", title: "Warli Art", content: "Warli paintings use white paint on mud walls to create scenes of daily life using circles, triangles, and squares." },
  { id: 67, topic: "Art & Craft", title: "Gond Painting Technique", content: "Gond artists use fine dots and lines to fill shapes, creating intricate patterns inspired by nature and mythology." },
  { id: 68, topic: "Art & Craft", title: "Dokra Metal Casting", content: "Dokra is a 4,000-year-old lost-wax metal casting technique used by tribal artisans in Chhattisgarh and West Bengal." },
  { id: 69, topic: "Art & Craft", title: "Tribal Pottery", content: "Tribal pottery varies by region — from simple utilitarian pots to elaborate ritual vessels decorated with tribal motifs." },
  { id: 70, topic: "Art & Craft", title: "Bamboo Crafts", content: "Northeast tribes are master bamboo craftspeople, creating everything from houses to musical instruments to baskets." },
  { id: 71, topic: "Art & Craft", title: "Tribal Weaving", content: "Each tribe has unique weaving patterns — Mizo Puan, Naga shawls, Bodo Dokhona, Manipuri Phanek." },
  { id: 72, topic: "Art & Craft", title: "Tribal Tattoo Art", content: "Baiga women are famous for full-body tattoos (godna) that serve as permanent clothing and spiritual protection." },
  { id: 73, topic: "Art & Craft", title: "Sohrai Art", content: "Sohrai paintings are made by Santhal women on walls during harvest. They depict animals, plants, and geometric patterns." },
  { id: 74, topic: "Art & Craft", title: "Tribal Musical Instruments", content: "Mandar drum (Santhal), Sifung flute (Bodo), Morchang (Rajasthan tribes), Tati (Gond) are important tribal instruments." },
  { id: 75, topic: "Art & Craft", title: "Tribal Jewelry Making", content: "Tribal jewelry is made from silver, brass, beads, shells, seeds, and bones. Each piece has cultural significance." },
  // Government Initiatives (76-95)
  { id: 76, topic: "Government", title: "Forest Rights Act 2006", content: "FRA recognizes tribal communities' rights over forest land and resources they have traditionally depended on." },
  { id: 77, topic: "Government", title: "PESA Act 1996", content: "Panchayats Extension to Scheduled Areas Act gives tribal village councils power over local governance, resources, and disputes." },
  { id: 78, topic: "Government", title: "Tribal Sub-Plan", content: "The Tribal Sub-Plan ensures proportional allocation of government funds for tribal development programs." },
  { id: 79, topic: "Government", title: "TRIFED", content: "Tribal Cooperative Marketing Development Federation helps tribal artisans market products through Tribes India outlets." },
  { id: 80, topic: "Government", title: "Van Dhan Yojana", content: "Van Dhan scheme promotes value addition of tribal forest produce through Van Dhan Vikas Kendras." },
  { id: 81, topic: "Government", title: "Eklavya Model Schools", content: "EMRS provides quality education to tribal children with modern facilities in tribal areas across India." },
  { id: 82, topic: "Government", title: "National Commission for STs", content: "NCST monitors safeguards for Scheduled Tribes and investigates complaints of rights deprivation." },
  { id: 83, topic: "Government", title: "Particularly Vulnerable Tribal Groups", content: "75 tribal groups are classified as PVTGs requiring special protection due to dwindling populations and pre-agricultural technology." },
  { id: 84, topic: "Government", title: "Tribal Welfare Schemes", content: "Key schemes include scholarships, hostels, vocational training, and marketing support for tribal communities." },
  { id: 85, topic: "Government", title: "Tribal Health", content: "National Tribal Health Mission addresses healthcare gaps including malaria, malnutrition, and sickle cell disease in tribal areas." },
  // Festivals & Culture (86-105)
  { id: 86, topic: "Festivals", title: "Karma Festival", content: "Karma is celebrated across central India by Gond, Munda, and Oraon tribes honoring the Karma tree and fertility." },
  { id: 87, topic: "Festivals", title: "Sarhul", content: "Sarhul celebrates the marriage of earth and sky. Sal flowers are offered and village priest performs sacred rituals." },
  { id: 88, topic: "Festivals", title: "Madai Festival", content: "Madai is a colorful Gond festival featuring week-long celebrations with markets, dance, and community bonding." },
  { id: 89, topic: "Festivals", title: "Bhagoria Haat", content: "Bhagoria is a unique Bhil marriage festival held at weekly markets where youth select life partners." },
  { id: 90, topic: "Festivals", title: "Baha Festival", content: "Baha marks the arrival of spring for Santhals. Sal flowers are offered in the sacred grove (Jaher Than)." },
  { id: 91, topic: "Festivals", title: "Chapchar Kut", content: "Chapchar Kut is the most important Mizo festival celebrating the completion of jhum (slash-and-burn) clearing." },
  { id: 92, topic: "Festivals", title: "Lai Haraoba", content: "Lai Haraoba is the oldest festival of Meiteis in Manipur — a grand celebration of indigenous deities." },
  { id: 93, topic: "Festivals", title: "Losar Festival", content: "Losar is the Tibetan/Buddhist New Year celebrated by Bhutia, Monpa, and other Himalayan tribes." },
  { id: 94, topic: "Festivals", title: "Sekrenyi Festival", content: "Sekrenyi is the Angami Naga purification festival marking the end of the agricultural cycle." },
  { id: 95, topic: "Festivals", title: "Myoko Festival", content: "Myoko is the Apatani festival of friendship and prosperity, celebrated with rituals and community feasts." },
  // Food & Cuisine (96-115)
  { id: 96, topic: "Food", title: "Tribal Millet Cuisine", content: "Millets like ragi, kodo, and kutki are staples of tribal diet — nutritious, drought-resistant, and culturally significant." },
  { id: 97, topic: "Food", title: "Mahua — Sacred Flower", content: "Mahua flowers are used to make liquor, sweets, and oil. It is central to tribal economy and rituals in central India." },
  { id: 98, topic: "Food", title: "Bamboo Shoot Dishes", content: "Bamboo shoots are a northeast tribal delicacy — fermented, pickled, smoked, or cooked fresh in curries." },
  { id: 99, topic: "Food", title: "Rice Beer Traditions", content: "Rice beer (Handi, Zou, Apong) is integral to tribal hospitality, religious rituals, and community celebrations." },
  { id: 100, topic: "Food", title: "Forest Food Systems", content: "Tribal communities consume over 400 species of wild plants, providing nutrition and food security during lean seasons." },
  { id: 101, topic: "Food", title: "Fermented Foods", content: "Tribes across India prepare fermented foods — Ngari (fish), Tungrymbai (soybean), Axone (soybean) — rich in probiotics." },
  { id: 102, topic: "Food", title: "Tribal Honey Collection", content: "Forest honey is collected by tribes like Soliga and Irula using traditional techniques, supporting local economy." },
  { id: 103, topic: "Food", title: "Wild Tubers & Roots", content: "Tribes gather wild yams, tubers, and roots from forests — a critical food source and traditional knowledge system." },
  { id: 104, topic: "Food", title: "Smoked Meat Traditions", content: "Smoking is the primary preservation method in northeast India. Pork, beef, and fish are smoked over wood fires." },
  { id: 105, topic: "Food", title: "Tribal Medicinal Foods", content: "Many tribal foods double as medicine — turmeric, neem leaves, wild herbs are consumed for health benefits." },
  // Clothing & Ornaments (106-125)
  { id: 106, topic: "Clothing", title: "Naga Shawl Patterns", content: "Each Naga tribe has distinct shawl patterns. The black and red warrior shawl indicates successful headhunting." },
  { id: 107, topic: "Clothing", title: "Mizo Puan", content: "Puan is a handwoven cloth with distinctive stripes. Different patterns indicate region, clan, and occasion." },
  { id: 108, topic: "Clothing", title: "Bodo Dokhona", content: "Dokhona is a cylindrical garment wrapped around the body, woven with intricate geometric patterns by Bodo women." },
  { id: 109, topic: "Clothing", title: "Tribal Tattoo Culture", content: "Tattoos serve as identity markers, spiritual protection, and beauty enhancement in tribes like Baiga, Bonda, and Naga." },
  { id: 110, topic: "Clothing", title: "Toda Embroidery", content: "Toda embroidery (Putkuli) features red and black geometric patterns on white cloth — recognized as a GI product." },
  { id: 111, topic: "Clothing", title: "Tribal Silver Jewelry", content: "Heavy silver anklets, necklaces, and waist bands are common across tribal India, representing wealth and beauty." },
  { id: 112, topic: "Clothing", title: "Bead Necklaces", content: "Multi-layered bead necklaces are worn by Bonda, Dongria Kondh, and other tribes as essential body decoration." },
  { id: 113, topic: "Clothing", title: "Feathered Headgear", content: "Naga warriors wear hornbill feather headgear as a mark of valor. Bear fur and boar tusks add to the grandeur." },
  { id: 114, topic: "Clothing", title: "Mirror Work Embroidery", content: "Lambadi and Bhil tribes create stunning mirror work (abhla bharat) on their garments reflecting light beautifully." },
  { id: 115, topic: "Clothing", title: "Tribal Body Painting", content: "Body painting with natural pigments is practiced by Jarawa, Bonda, and other tribes for ceremonies and daily decoration." },
  // History & Movements (116-140)
  { id: 116, topic: "History", title: "Santhal Rebellion 1855", content: "Led by Sidhu and Kanhu Murmu, over 60,000 Santhals revolted against zamindars and British rule in modern-day Jharkhand." },
  { id: 117, topic: "History", title: "Munda Ulgulan", content: "Birsa Munda's rebellion (1899-1900) fought to reclaim tribal lands. His sacrifice inspired the Chota Nagpur Tenancy Act." },
  { id: 118, topic: "History", title: "Kol Rebellion 1831", content: "Kol tribals of Chota Nagpur revolted against land alienation and oppression by landlords and moneylenders." },
  { id: 119, topic: "History", title: "Bhil Revolt", content: "Bhils revolted multiple times against British exploitation. Tantya Bhil (1842-1889) is known as the 'Robin Hood of India'." },
  { id: 120, topic: "History", title: "Gond Kingdom", content: "The Gond Kingdom of Garha-Mandla was one of the largest tribal kingdoms, ruled by Rani Durgavati in the 16th century." },
  { id: 121, topic: "History", title: "Tribal Freedom Fighters", content: "Sidhu-Kanhu (Santhal), Birsa Munda (Munda), Alluri Sitarama Raju (Koya), Tantya Bhil — tribal heroes of India's freedom struggle." },
  { id: 122, topic: "History", title: "Rampa Rebellion 1922", content: "Led by Alluri Sitarama Raju, Koya tribals revolted against British forest policies in Andhra Pradesh." },
  { id: 123, topic: "History", title: "Naga Resistance", content: "Naga tribes resisted British colonization for decades. The Battle of Khonoma (1879) is a famous Naga resistance event." },
  { id: 124, topic: "History", title: "Tana Bhagat Movement", content: "Oraon tribals launched the Tana Bhagat Movement (1914) — a non-violent resistance against landlords and missionaries." },
  { id: 125, topic: "History", title: "Tribal Kingdoms", content: "Many tribal groups had powerful kingdoms — Gond Kingdom, Ahom Kingdom (Assam), and Khasi Hills Kingdoms." },
  // Geography & Environment (126-145)
  { id: 126, topic: "Geography", title: "Tribal Regions of India", content: "Five major tribal zones: Central (MP, CG, JH), Western (RJ, GJ, MH), Southern (AP, KA, KL), Northeast, and Islands." },
  { id: 127, topic: "Geography", title: "Niyamgiri Hills", content: "Home to Dongria Kondh, Niyamgiri was saved from bauxite mining after a landmark Supreme Court ruling in 2013." },
  { id: 128, topic: "Geography", title: "Chota Nagpur Plateau", content: "This mineral-rich plateau in Jharkhand is home to Munda, Santhal, Ho, and Oraon tribes." },
  { id: 129, topic: "Geography", title: "Nilgiri Hills", content: "The Nilgiri Hills in Tamil Nadu are home to Toda, Irula, and Kurumba tribes living in distinct ecological niches." },
  { id: 130, topic: "Geography", title: "Andaman Forests", content: "The Andaman Islands are home to some of the most isolated tribes — Jarawa, Sentinelese, and Great Andamanese." },
  { id: 131, topic: "Geography", title: "Ziro Valley", content: "Ziro Valley in Arunachal Pradesh is home to Apatani tribe and their remarkable rice-fish farming system." },
  { id: 132, topic: "Geography", title: "Sacred Groves", content: "Tribal communities maintain sacred groves across India — natural forest patches protected for religious and ecological reasons." },
  { id: 133, topic: "Geography", title: "Western Ghats Tribes", content: "Over 50 tribal communities live in the Western Ghats biodiversity hotspot, including Irula, Toda, Soliga, and Kurumba." },
  { id: 134, topic: "Geography", title: "Northeast Hill Tribes", content: "The hills of northeast India host over 200 tribal communities, each with distinct language and culture." },
  { id: 135, topic: "Geography", title: "Tribal Forest Conservation", content: "Tribal communities are effective forest guardians — community-managed forests show better conservation outcomes." },
  // Education & Development (136-155)
  { id: 136, topic: "Education", title: "Tribal Literacy", content: "Tribal literacy rate is 59% vs national average of 74%. Female tribal literacy is even lower at 49%." },
  { id: 137, topic: "Education", title: "Language Barriers", content: "Tribal children are often taught in Hindi or English, not their mother tongue, creating learning difficulties." },
  { id: 138, topic: "Education", title: "EMRS Program", content: "740+ Eklavya Model Residential Schools provide quality education with modern facilities in tribal areas." },
  { id: 139, topic: "Education", title: "Tribal Scholarships", content: "Pre-matric, post-matric, and fellowship scholarships support tribal students from school to PhD level." },
  { id: 140, topic: "Education", title: "Digital Divide", content: "Lack of internet and digital devices in tribal areas creates a significant gap in access to online education." },
  { id: 141, topic: "Education", title: "Tribal Universities", content: "Central Tribal University in Amarkantak and Sido Kanhu Murmu University serve tribal education needs." },
  { id: 142, topic: "Education", title: "Dropout Rates", content: "High dropout rates among tribal students are caused by poverty, distance, language barriers, and cultural factors." },
  { id: 143, topic: "Education", title: "Ashram Schools", content: "Ashram schools provide residential education to tribal children in remote areas with free food and supplies." },
  { id: 144, topic: "Education", title: "Tribal Knowledge in Curriculum", content: "Efforts to include tribal history, art, and knowledge in school curriculum help preserve tribal heritage." },
  { id: 145, topic: "Education", title: "Skill Development", content: "ITIs and vocational centers in tribal areas provide skills training in areas like bamboo craft, weaving, and agriculture." },
  // Health & Livelihood (146-165)
  { id: 146, topic: "Health", title: "Tribal Health Issues", content: "Malaria, malnutrition, sickle cell disease, and lack of healthcare facilities are major tribal health challenges." },
  { id: 147, topic: "Health", title: "Tribal Medicine Systems", content: "Each tribal community has traditional healers using medicinal plants. Over 7,500 plant species are used medicinally." },
  { id: 148, topic: "Health", title: "Sickle Cell Disease", content: "Sickle cell disease is prevalent among tribal populations in central India, affecting up to 35% in some areas." },
  { id: 149, topic: "Health", title: "Malnutrition", content: "42% of tribal children under 5 are underweight. Programs like Mid-Day Meal aim to address this." },
  { id: 150, topic: "Health", title: "Traditional Birth Practices", content: "Tribal communities have traditional birth attendants (dais) who use herbal medicines and rituals during childbirth." },
  { id: 151, topic: "Livelihood", title: "Forest Produce Economy", content: "Minor Forest Produce (MFP) like tendu leaves, mahua, sal seeds, and honey provides 40-60% of tribal income." },
  { id: 152, topic: "Livelihood", title: "Tribal Handicraft Industry", content: "Tribal handicrafts generate over ₹5,000 crore annually. Products include bamboo work, pottery, and textiles." },
  { id: 153, topic: "Livelihood", title: "Tribal Tourism", content: "Eco-tourism and cultural tourism in tribal areas provide alternative livelihoods while preserving heritage." },
  { id: 154, topic: "Livelihood", title: "Self-Help Groups", content: "Women-led SHGs in tribal areas focus on savings, microfinance, and collective marketing of forest produce." },
  { id: 155, topic: "Livelihood", title: "Tribal Agriculture", content: "Shifting cultivation (jhum) is still practiced by 15 million tribals, though settled farming is increasing." },
  // Rights & Issues (156-180)
  { id: 156, topic: "Rights", title: "Land Alienation", content: "Despite protective laws, tribal land is often acquired for mining, dams, and development projects, displacing communities." },
  { id: 157, topic: "Rights", title: "Displacement", content: "Over 40 million tribals have been displaced by development projects since independence — the highest displaced group." },
  { id: 158, topic: "Rights", title: "Fifth Schedule Areas", content: "Schedule V areas have special provisions for tribal self-governance, land protection, and customs preservation." },
  { id: 159, topic: "Rights", title: "Sixth Schedule", content: "Sixth Schedule provides autonomous governance for tribal areas in Assam, Meghalaya, Tripura, and Mizoram." },
  { id: 160, topic: "Rights", title: "Mining on Tribal Land", content: "Coal, iron, bauxite mining frequently displaces tribal communities despite their ancestral claims." },
  { id: 161, topic: "Rights", title: "Tribal Land Laws", content: "Laws like Chota Nagpur Tenancy Act and CNTA protect tribal land from non-tribal acquisition." },
  { id: 162, topic: "Rights", title: "Community Forest Rights", content: "CFR under FRA allows tribal communities to manage and protect their traditional forest areas." },
  { id: 163, topic: "Rights", title: "Gram Sabha Rights", content: "The Gram Sabha in tribal areas has the power to safeguard customs, manage resources, and approve projects." },
  { id: 164, topic: "Rights", title: "PESA Act Implementation", content: "PESA gives significant powers to tribal panchayats but implementation remains weak in many states." },
  { id: 165, topic: "Rights", title: "Tribal Advisory Council", content: "TACs advise governors on tribal welfare in Schedule V states. They include tribal leaders and experts." },
  // More tribes (166-200)
  { id: 166, topic: "Toda Tribe", title: "Toda Buffalo Culture", content: "Todas are pastoralists who consider buffalo sacred. Buffalo milk and dairy products are central to their economy and rituals." },
  { id: 167, topic: "Toda Tribe", title: "Toda Architecture", content: "Toda barrel-shaped huts (mund) are built without nails, using bamboo and grass. The small entrance symbolizes humility." },
  { id: 168, topic: "Bonda Tribe", title: "Bonda Lifestyle", content: "Bondas are one of the most primitive tribes. Women wear minimal clothing with elaborate bead necklaces and shaved heads." },
  { id: 169, topic: "Bonda Tribe", title: "Bonda Isolation", content: "Living in remote hills of Malkangiri, Bondas have limited contact with outside world and maintain ancient traditions." },
  { id: 170, topic: "Irula Tribe", title: "Snake Catching", content: "Irulas are expert snake catchers who supply venom for anti-venom production. They catch over 30,000 snakes annually." },
  { id: 171, topic: "Irula Tribe", title: "Irula Medicine", content: "Irulas possess extensive knowledge of herbal medicine, treating snakebites, scorpion stings, and various diseases." },
  { id: 172, topic: "Jarawa Tribe", title: "Jarawa Isolation", content: "Jarawas are one of the most isolated tribes. Government policy prohibits contact with them to protect their culture." },
  { id: 173, topic: "Jarawa Tribe", title: "Andaman Tribal Rights", content: "The Andaman & Nicobar Protection Act protects indigenous tribes from exploitation and unauthorized contact." },
  { id: 174, topic: "Lepcha Tribe", title: "Lepcha Nature Knowledge", content: "Lepchas have encyclopedic knowledge of Himalayan flora and fauna, identifying over 300 plant species for medicine." },
  { id: 175, topic: "Lepcha Tribe", title: "Lepcha Script", content: "The Lepcha script (Rong) is one of the oldest scripts in the region, dating back to the 17th century." },
  { id: 176, topic: "Meena Tribe", title: "Meena History", content: "Meenas ruled much of Rajasthan before the Rajputs. They consider themselves descendants of the fish avatar of Vishnu." },
  { id: 177, topic: "Lambadi Tribe", title: "Banjara Heritage", content: "Banjaras were India's nomadic traders who transported grain, salt, and goods across the subcontinent on bullock carts." },
  { id: 178, topic: "Lambadi Tribe", title: "Lambadi Embroidery", content: "Lambadi women create vibrant mirror-work embroidery on their garments — a living art tradition passed down generations." },
  { id: 179, topic: "Baiga Tribe", title: "Baiga Cosmology", content: "Baigas believe they were the first people created by God to protect the earth. They call themselves 'First People'." },
  { id: 180, topic: "Baiga Tribe", title: "Baiga Tattoo Art", content: "Baiga women receive elaborate full-body tattoos (gudna) considered more precious than gold jewelry." },
  // Contemporary Issues (181-210)
  { id: 181, topic: "Contemporary", title: "Tribal Migration", content: "Millions of tribals migrate to cities for work, facing exploitation, discrimination, and loss of cultural identity." },
  { id: 182, topic: "Contemporary", title: "Naxal Movement", content: "Naxal insurgency in tribal areas of central India is rooted in tribal land alienation and development neglect." },
  { id: 183, topic: "Contemporary", title: "Climate Change Impact", content: "Climate change threatens tribal livelihoods by altering forest ecosystems, rainfall patterns, and crop cycles." },
  { id: 184, topic: "Contemporary", title: "Digital Inclusion", content: "Programs like Digital India aim to connect tribal areas, but infrastructure gaps persist in remote regions." },
  { id: 185, topic: "Contemporary", title: "Tribal Entrepreneurship", content: "Young tribal entrepreneurs are creating businesses in eco-tourism, organic farming, and handicraft marketing." },
  { id: 186, topic: "Contemporary", title: "Tribal Women Empowerment", content: "SHGs, education, and livelihood programs are empowering tribal women as community leaders and entrepreneurs." },
  { id: 187, topic: "Contemporary", title: "Cultural Erosion", content: "Globalization and urbanization threaten tribal languages, customs, and traditional knowledge systems." },
  { id: 188, topic: "Contemporary", title: "Tribal Sports", content: "Tribal youth excel in archery, athletics, and hockey. Many Olympic athletes come from tribal communities." },
  { id: 189, topic: "Contemporary", title: "Tribal Literature", content: "Growing tribal literature in Santhali, Bodo, and other languages preserves oral traditions in written form." },
  { id: 190, topic: "Contemporary", title: "Tribal Cinema", content: "Films in Santhali, Bodo, and other tribal languages are growing, documenting tribal life and issues." },
  { id: 191, topic: "Contemporary", title: "Tribes India Brand", content: "TRIFED's 'Tribes India' brand markets tribal handicrafts through 90+ outlets and an online platform." },
  { id: 192, topic: "Contemporary", title: "Tribal Museums", content: "Tribal museums in Bhopal, Ranchi, and Shillong preserve and showcase tribal heritage and artifacts." },
  { id: 193, topic: "Contemporary", title: "Organic Farming", content: "Tribal farming practices are inherently organic. Many tribal products now receive organic certification." },
  { id: 194, topic: "Contemporary", title: "Water Issues", content: "Access to clean water remains a challenge in many tribal areas. Springs and rivers are the primary water sources." },
  { id: 195, topic: "Contemporary", title: "Road Connectivity", content: "Poor road infrastructure isolates many tribal villages. PMGSY aims to connect habitations with all-weather roads." },
  // Mythology & Beliefs (196-220)
  { id: 196, topic: "Mythology", title: "Creation Myths", content: "Most tribes have creation myths — Santhal believe Marang Buru created the first humans from bird eggs." },
  { id: 197, topic: "Mythology", title: "Sacred Animals", content: "Different tribes consider various animals sacred — Toda (buffalo), Gond (tiger), Santhal (sal tree)." },
  { id: 198, topic: "Mythology", title: "Ancestor Worship", content: "Ancestor worship is common across tribal India. Spirits of ancestors are believed to guide and protect the living." },
  { id: 199, topic: "Mythology", title: "Nature Spirits", content: "Tribal religions honor spirits dwelling in trees, rivers, mountains, and stones through regular offerings and rituals." },
  { id: 200, topic: "Mythology", title: "Gond Mythology", content: "Gond mythology centers on Lingo Pen — a culture hero who taught Gonds their customs, songs, and social rules." },
  { id: 201, topic: "Mythology", title: "Santhal Sacred Grove", content: "Jaher Than is the sacred grove where Santhals worship Jaher Ayo and other deities under sal trees." },
  { id: 202, topic: "Mythology", title: "Naga Origin Myths", content: "Many Naga tribes trace their origin to a stone or a hole in the earth, with each clan descending from a common ancestor." },
  { id: 203, topic: "Mythology", title: "Khasi Origin Story", content: "Khasis believe 16 families descended from heaven on a golden ladder. Seven returned, nine stayed on earth." },
  { id: 204, topic: "Mythology", title: "Dream Interpretation", content: "Dreams hold great significance in tribal culture — they guide decisions, warn of danger, and communicate with spirits." },
  { id: 205, topic: "Mythology", title: "Sacred Mountains", content: "Mountains like Niyamgiri (Dongria Kondh), Parasnath (Santhal), and Saramati (Naga) are considered abodes of gods." },
  // Additional Notes (206-300)
  { id: 206, topic: "Language", title: "Ol Chiki Script", content: "Raghunath Murmu invented Ol Chiki in 1925 to write Santhali. It has 30 letters and 6 basic vowel marks." },
  { id: 207, topic: "Language", title: "Eighth Schedule Languages", content: "Santhali and Bodo are the only tribal languages included in the Eighth Schedule of the Constitution." },
  { id: 208, topic: "Language", title: "Endangered Languages", content: "Many tribal languages with fewer than 10,000 speakers are endangered, facing extinction within a generation." },
  { id: 209, topic: "Language", title: "Tribal Scripts", content: "Besides Ol Chiki, other tribal scripts include Lepcha (Rong), Meitei Mayek, and Sorang Sompeng." },
  { id: 210, topic: "Language", title: "Language Documentation", content: "CIIL Mysore and various universities work to document and preserve endangered tribal languages." },
  { id: 211, topic: "Social Structure", title: "Clan System", content: "Most tribes organize into clans (gotras/sagaas) that regulate marriage, resource sharing, and social obligations." },
  { id: 212, topic: "Social Structure", title: "Youth Dormitories", content: "Institutions like Naga Morung and Muria Ghotul serve as community education centers for young people." },
  { id: 213, topic: "Social Structure", title: "Tribal Democracy", content: "Traditional village councils practiced democratic governance long before modern democracy arrived in India." },
  { id: 214, topic: "Social Structure", title: "Gender in Tribes", content: "Many tribes have relatively gender-equal societies. Women participate in farming, decision-making, and trade." },
  { id: 215, topic: "Social Structure", title: "Inter-tribal Relations", content: "Tribal communities maintain complex relationships — trade partnerships, marriage alliances, and occasional conflicts." },
  { id: 216, topic: "Economy", title: "Tendu Leaf Economy", content: "Collecting tendu leaves for beedi-making provides seasonal income to millions of tribal families in central India." },
  { id: 217, topic: "Economy", title: "Lac Production", content: "Tribal communities in Jharkhand produce 60% of India's lac. It is used in jewelry, cosmetics, and shellac." },
  { id: 218, topic: "Economy", title: "Tribal Silk", content: "Eri, muga, and tasar silk produced by tribal communities are premium products with global demand." },
  { id: 219, topic: "Economy", title: "Medicinal Plant Trade", content: "Tribal communities harvest and trade thousands of medicinal plants worth billions of rupees annually." },
  { id: 220, topic: "Economy", title: "Tribal Cooperatives", content: "LAMPS (Large-sized Adivasi Multi-Purpose Societies) support tribal economic activities through credit and marketing." },
  { id: 221, topic: "Dance", title: "Chhau Dance", content: "Chhau is a semi-classical dance form of tribal origin from Jharkhand/West Bengal. It combines martial arts and storytelling." },
  { id: 222, topic: "Dance", title: "Saila Dance", content: "Saila is a Gond group dance performed by young men with sticks during festivals — rhythmic and energetic." },
  { id: 223, topic: "Dance", title: "Bagurumba", content: "Bagurumba is the butterfly dance of Bodo women, mimicking the movement of butterflies with graceful steps." },
  { id: 224, topic: "Dance", title: "Bihu Dance", content: "Bihu dance of Assam has tribal roots, celebrating spring harvest with energetic movements and drum beats." },
  { id: 225, topic: "Dance", title: "Ghoomar Dance", content: "Ghoomar of Rajasthan is a whirling dance performed by Bhil and other tribal women during festivals." },
  { id: 226, topic: "Environment", title: "Community Conserved Areas", content: "Tribal communities protect over 4,000 community conserved areas across India — crucial for biodiversity." },
  { id: 227, topic: "Environment", title: "Traditional Water Management", content: "Tribes use traditional systems like bamboo drip irrigation (Khasi), springs, and step wells for water management." },
  { id: 228, topic: "Environment", title: "Fire Management", content: "Tribal communities use controlled burning to manage forests, prevent large wildfires, and promote new growth." },
  { id: 229, topic: "Environment", title: "Seed Conservation", content: "Tribal women conserve hundreds of rice varieties and seed varieties, maintaining agricultural biodiversity." },
  { id: 230, topic: "Environment", title: "Ethno-botany", content: "Tribal ethno-botanical knowledge includes using over 7,500 plant species for food, medicine, and cultural purposes." },
  { id: 231, topic: "Famous Tribal People", title: "Birsa Munda", content: "Birsa Munda (1875-1900) — the legendary tribal leader of the Munda rebellion, revered as 'Dharti Aaba'." },
  { id: 232, topic: "Famous Tribal People", title: "Rani Durgavati", content: "Rani Durgavati was a Gond queen who fought against Mughal emperor Akbar and chose death over surrender." },
  { id: 233, topic: "Famous Tribal People", title: "Tantya Bhil", content: "Tantya Bhil (1842-1889) was a Bhil leader who robbed the rich to help the poor — India's Robin Hood." },
  { id: 234, topic: "Famous Tribal People", title: "Jaipal Singh Munda", content: "India's hockey captain at 1928 Olympics and a tribal rights leader who fought for Jharkhand state." },
  { id: 235, topic: "Famous Tribal People", title: "Raghunath Murmu", content: "Creator of Ol Chiki script for Santhali language, enabling Santhals to preserve their literature." },
  { id: 236, topic: "Modern Issues", title: "Tribal Land Title", content: "Lack of formal land titles makes tribals vulnerable to land grabbing and forced displacement." },
  { id: 237, topic: "Modern Issues", title: "Mental Health", content: "Displacement, poverty, and cultural erosion contribute to mental health challenges in tribal communities." },
  { id: 238, topic: "Modern Issues", title: "Bonded Labor", content: "Despite laws, bonded labor persists among some tribal communities, especially among migrant workers." },
  { id: 239, topic: "Modern Issues", title: "Human Trafficking", content: "Tribal women and children are vulnerable to trafficking for domestic labor and exploitation in cities." },
  { id: 240, topic: "Modern Issues", title: "Alcoholism", content: "While traditional brewing is cultural, commercially available alcohol has created addiction problems in tribal areas." },
  { id: 241, topic: "Craft", title: "Tribal Basketry", content: "Bamboo and cane basket weaving is practiced across tribal India, producing functional and decorative items." },
  { id: 242, topic: "Craft", title: "Stone Carving", content: "Tribal stone carving traditions exist in Bastar (CG), producing memorial pillars, figures, and ritual objects." },
  { id: 243, topic: "Craft", title: "Wood Carving", content: "Intricate wood carving is practiced by Naga, Gond, and other tribes for masks, doors, and totems." },
  { id: 244, topic: "Craft", title: "Tribal Painting Styles", content: "India has many tribal painting traditions — Warli (MH), Gond (MP), Sohrai (JH), Saura (OD), Pithora (GJ)." },
  { id: 245, topic: "Craft", title: "Iron Smelting", content: "Tribes like Agaria in MP practiced traditional iron smelting for centuries before industrial methods arrived." },
  { id: 246, topic: "Music", title: "Tribal Instruments Overview", content: "Tribal instruments include drums (mandar, dhol), flutes (bansuri), string (tuila), and unique items like jaw harps." },
  { id: 247, topic: "Music", title: "Mandar Drum", content: "The mandar is a two-headed drum central to Santhal music. Different rhythms accompany different occasions." },
  { id: 248, topic: "Music", title: "Tribal Songs", content: "Tribal songs cover every aspect of life — birth, work, love, marriage, harvest, death, and interaction with nature." },
  { id: 249, topic: "Music", title: "War Songs", content: "Naga, Munda, and other warrior tribes have traditional war songs that inspire courage and community solidarity." },
  { id: 250, topic: "Music", title: "Lullabies", content: "Tribal lullabies often contain stories of ancestors, nature, and life lessons passed to children from birth." },
  { id: 251, topic: "Specific Tribes", title: "Ho Tribe", content: "Ho tribe of Jharkhand has their own script (Warang Citi) and celebrate Mage Parab harvest festival." },
  { id: 252, topic: "Specific Tribes", title: "Garo Tribe", content: "Garos of Meghalaya are matrilineal. Wangala (100 Drums Festival) is their most important celebration." },
  { id: 253, topic: "Specific Tribes", title: "Konyak Naga", content: "Konyaks were the last headhunting tribe. Tattooed warriors with monkey skulls around their necks are iconic." },
  { id: 254, topic: "Specific Tribes", title: "Muria Tribe", content: "Murias of Bastar are known for their Ghotul — a community youth dormitory system for social education." },
  { id: 255, topic: "Specific Tribes", title: "Korku Tribe", content: "Korkus live in the Satpura-Maikal ranges. They practice traditional fire management and worship Shiva." },
  { id: 256, topic: "Specific Tribes", title: "Sauria Paharia", content: "Sauria Paharias are a PVTG in Jharkhand living in hill forests. They practice shifting cultivation." },
  { id: 257, topic: "Specific Tribes", title: "Birhor Tribe", content: "Birhors are a nomadic PVTG who hunt and gather. They make rope from bark fiber and live in leaf shelters." },
  { id: 258, topic: "Specific Tribes", title: "Juang Tribe", content: "Juangs of Odisha are among the most primitive tribes. Women traditionally wore only leaf aprons." },
  { id: 259, topic: "Specific Tribes", title: "Chenchu Conservation", content: "Chenchus play a crucial role in forest conservation in the Nallamala Hills, protecting tiger habitats." },
  { id: 260, topic: "Specific Tribes", title: "Kamar Tribe", content: "Kamars of Chhattisgarh are skilled blacksmiths and carpenters who create agricultural implements." },
  { id: 261, topic: "Culture", title: "Tribal Markets", content: "Weekly tribal markets (haats) are economic and social centers where tribes trade, socialize, and find partners." },
  { id: 262, topic: "Culture", title: "Death Rituals", content: "Tribal death rituals vary widely — from burial (Santhal) to cremation (Gond) to megalithic memorials (Khasi)." },
  { id: 263, topic: "Culture", title: "Marriage Customs", content: "Tribal marriages include bride price, elopement, capture, and negotiated marriages depending on the tribe." },
  { id: 264, topic: "Culture", title: "Birth Customs", content: "Tribal birth customs include naming ceremonies, purification rituals, and community celebrations." },
  { id: 265, topic: "Culture", title: "Coming of Age", content: "Many tribes have initiation ceremonies marking the transition from childhood to adulthood." },
  { id: 266, topic: "Culture", title: "Tribal Sports", content: "Traditional sports include archery, wrestling, buffalo racing, and traditional martial arts." },
  { id: 267, topic: "Culture", title: "Storytelling Traditions", content: "Oral storytelling preserves tribal history, mythology, and moral teachings across generations." },
  { id: 268, topic: "Culture", title: "Tribal Cosmology", content: "Tribal cosmologies explain the universe through myths about creation, celestial bodies, and natural phenomena." },
  { id: 269, topic: "Culture", title: "Totemic System", content: "Many tribes follow totemism — each clan has a plant or animal totem that they revere and protect." },
  { id: 270, topic: "Culture", title: "Tribal Calendar", content: "Tribal calendars follow agricultural and natural cycles — seasons, monsoons, and celestial events mark time." },
  { id: 271, topic: "Development", title: "Tribal Cooperative Banking", content: "Cooperative banks in tribal areas provide credit for agriculture, small business, and housing." },
  { id: 272, topic: "Development", title: "Road Building", content: "PMGSY has connected thousands of tribal villages, improving access to markets, education, and healthcare." },
  { id: 273, topic: "Development", title: "Electrification", content: "Saubhagya scheme aims to electrify every household, including remote tribal villages across India." },
  { id: 274, topic: "Development", title: "Tribal Panchayats", content: "Tribal panchayats manage local governance, resources, and disputes through traditional and democratic systems." },
  { id: 275, topic: "Development", title: "Skill India for Tribes", content: "Skill development programs train tribal youth in modern trades while preserving traditional craft skills." },
  { id: 276, topic: "Notable Facts", title: "Tribal Population Rank", content: "India has the largest tribal population in the world — over 104 million, more than many countries' total population." },
  { id: 277, topic: "Notable Facts", title: "Tribal Diversity", content: "India has over 700 scheduled tribes, each with unique language, culture, and traditions." },
  { id: 278, topic: "Notable Facts", title: "Oldest Inhabitants", content: "Andaman tribes like Jarawas and Sentinelese are among the oldest surviving human populations, dating back 60,000 years." },
  { id: 279, topic: "Notable Facts", title: "Tribal Independence", content: "Many tribal areas maintained independence during Mughal and British rule, with their own kings and governance." },
  { id: 280, topic: "Notable Facts", title: "Biodiversity Guardians", content: "Tribal communities protect 80% of the world's remaining biodiversity through traditional conservation practices." },
  { id: 281, topic: "Art Techniques", title: "Warli Painting Process", content: "Warli art uses rice paste and bamboo sticks on mud walls. The basic unit is a triangle representing mountains and trees." },
  { id: 282, topic: "Art Techniques", title: "Gond Dot Technique", content: "Gond artists fill shapes with tiny dots and lines creating intricate textures. Each pattern has symbolic meaning." },
  { id: 283, topic: "Art Techniques", title: "Lost Wax Casting Steps", content: "Dokra casting: Create wax model → coat with clay → heat to melt wax → pour molten metal → break clay mold." },
  { id: 284, topic: "Art Techniques", title: "Natural Dyes", content: "Tribal textiles use natural dyes from plants — indigo, turmeric, madder, and lac for vibrant, lasting colors." },
  { id: 285, topic: "Art Techniques", title: "Sohrai Painting", content: "Santhal women create Sohrai art by finger painting on freshly plastered walls using natural earth pigments." },
  { id: 286, topic: "Tribal Wisdom", title: "Weather Prediction", content: "Tribal elders predict weather by observing animal behavior, wind patterns, cloud formations, and plant cycles." },
  { id: 287, topic: "Tribal Wisdom", title: "Sustainable Agriculture", content: "Tribal farming techniques maintain soil health through crop rotation, mixed cropping, and fallow periods." },
  { id: 288, topic: "Tribal Wisdom", title: "Water Divination", content: "Tribal communities identify underground water sources through observation of vegetation and geological features." },
  { id: 289, topic: "Tribal Wisdom", title: "Forest Management", content: "Traditional forest management includes seasonal harvesting rules, fire management, and sacred grove protection." },
  { id: 290, topic: "Tribal Wisdom", title: "Disaster Preparedness", content: "Tribal communities have traditional knowledge of earthquake, flood, and cyclone signs based on natural observations." },
  { id: 291, topic: "Legal Framework", title: "Article 342", content: "Article 342 empowers the President to specify Scheduled Tribes, and Parliament to modify the list." },
  { id: 292, topic: "Legal Framework", title: "Article 244", content: "Article 244 provides for administration of Scheduled Areas and Tribal Areas under Fifth and Sixth Schedules." },
  { id: 293, topic: "Legal Framework", title: "Article 275", content: "Article 275 provides grants from the central government for promoting welfare of Scheduled Tribes." },
  { id: 294, topic: "Legal Framework", title: "SC/ST Prevention of Atrocities Act", content: "This act protects tribals from caste-based violence, discrimination, and exploitation with strict punishments." },
  { id: 295, topic: "Legal Framework", title: "Tribal Advisory Council Mandate", content: "TACs in Schedule V states advise governors on tribal welfare, land rights, and development matters." },
  { id: 296, topic: "Future", title: "Tribal Startups", content: "Young tribal entrepreneurs are launching startups in organic farming, eco-tourism, and digital marketing of crafts." },
  { id: 297, topic: "Future", title: "GI Tags for Tribal Products", content: "Products like Toda embroidery, Madhubani paintings, and Phulkari are receiving GI tags, protecting tribal heritage." },
  { id: 298, topic: "Future", title: "Climate Adaptation", content: "Tribal knowledge of climate adaptation is increasingly recognized for sustainable development and resilience." },
  { id: 299, topic: "Future", title: "Cultural Tourism", content: "Responsible tribal tourism can preserve culture while providing economic benefits to communities." },
  { id: 300, topic: "Future", title: "Tribal Data Sovereignty", content: "Movements for tribal data sovereignty aim to protect indigenous knowledge from biopiracy and exploitation." },
];

const topics = [...new Set(studyNotes.map((n) => n.topic))];

const Education = () => {
  // Auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [showRegister, setShowRegister] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPass, setRegPass] = useState("");
  const [regSuccess, setRegSuccess] = useState(false);

  // Notes state
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [noteSearch, setNoteSearch] = useState("");

  // Quiz state
  const [quizStarted, setQuizStarted] = useState(false);
  const [questions, setQuestions] = useState<typeof allQuestions>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [finished, setFinished] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleLogin = () => {
    if (loginEmail === ADMIN_EMAIL && loginPass === ADMIN_PASS) {
      setIsLoggedIn(true);
      setIsAdmin(true);
      setLoginError("");
    } else {
      setLoginError("Invalid credentials. Please try again.");
    }
  };

  const handleRegister = () => {
    if (regName && regEmail && regPass) {
      setRegSuccess(true);
      setTimeout(() => {
        setIsLoggedIn(true);
        setIsAdmin(false);
        setShowRegister(false);
      }, 1500);
    }
  };

  const filteredNotes = studyNotes.filter((n) => {
    const matchTopic = selectedTopic === "All" || n.topic === selectedTopic;
    const matchSearch = noteSearch === "" || n.title.toLowerCase().includes(noteSearch.toLowerCase()) || n.content.toLowerCase().includes(noteSearch.toLowerCase());
    return matchTopic && matchSearch;
  });

  const startQuiz = useCallback(() => {
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5).slice(0, QUIZ_SIZE);
    setQuestions(shuffled);
    setCurrentQ(0);
    setScore(0);
    setAnswers([]);
    setTimeLeft(TIMER_SECONDS);
    setFinished(false);
    setSelectedAnswer(null);
    setQuizStarted(true);
  }, []);

  const handleAnswer = useCallback((idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    const isCorrect = idx === questions[currentQ].answer;
    if (isCorrect) setScore((s) => s + 1);
    setAnswers((a) => [...a, idx]);
    setTimeout(() => {
      if (currentQ + 1 >= QUIZ_SIZE) {
        setFinished(true);
      } else {
        setCurrentQ((q) => q + 1);
        setTimeLeft(TIMER_SECONDS);
        setSelectedAnswer(null);
      }
    }, 1000);
  }, [selectedAnswer, currentQ, questions]);

  useEffect(() => {
    if (!quizStarted || finished || selectedAnswer !== null) return;
    if (timeLeft <= 0) {
      setAnswers((a) => [...a, null]);
      if (currentQ + 1 >= QUIZ_SIZE) {
        setFinished(true);
      } else {
        setCurrentQ((q) => q + 1);
        setTimeLeft(TIMER_SECONDS);
      }
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, quizStarted, finished, selectedAnswer, currentQ]);

  // ─── Login / Register Screen ───
  if (!isLoggedIn) {
    return (
      <div className="section-padding max-w-md mx-auto">
        <SectionTitle title="Educational Resources" subtitle="Login or register to access study materials" />

        {showLogin && !showRegister && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl border border-border p-8">
            <div className="flex items-center gap-2 mb-6">
              <LogIn className="text-tribal-terracotta" size={24} />
              <h3 className="font-display text-xl font-bold">Admin / Student Login</h3>
            </div>
            {loginError && <p className="text-destructive text-sm mb-4">{loginError}</p>}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input type="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-tribal-terracotta" placeholder="Enter email" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Password</label>
                <input type="password" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-tribal-terracotta" placeholder="Enter password" />
              </div>
              <button onClick={handleLogin} className="w-full py-2.5 rounded-lg tribal-gradient text-tribal-cream font-semibold hover:opacity-90 transition-opacity">
                Login
              </button>
            </div>
            <p className="text-sm text-muted-foreground mt-4 text-center">
              New student?{" "}
              <button onClick={() => { setShowRegister(true); setShowLogin(false); }} className="text-tribal-terracotta font-medium hover:underline">
                Register here
              </button>
            </p>
          </motion.div>
        )}

        {showRegister && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-xl border border-border p-8">
            <div className="flex items-center gap-2 mb-6">
              <UserPlus className="text-tribal-terracotta" size={24} />
              <h3 className="font-display text-xl font-bold">Student Registration</h3>
            </div>
            {regSuccess && <p className="text-tribal-forest text-sm mb-4">Registration successful! Redirecting...</p>}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input type="text" value={regName} onChange={(e) => setRegName(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-tribal-terracotta" placeholder="Enter your name" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-tribal-terracotta" placeholder="Enter email" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Password</label>
                <input type="password" value={regPass} onChange={(e) => setRegPass(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-tribal-terracotta" placeholder="Create password" />
              </div>
              <button onClick={handleRegister} className="w-full py-2.5 rounded-lg tribal-gradient text-tribal-cream font-semibold hover:opacity-90 transition-opacity">
                Register
              </button>
            </div>
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Already registered?{" "}
              <button onClick={() => { setShowRegister(false); setShowLogin(true); }} className="text-tribal-terracotta font-medium hover:underline">
                Login here
              </button>
            </p>
          </motion.div>
        )}
      </div>
    );
  }

  // ─── Main Education Content (after login) ───
  return (
    <div className="section-padding max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <SectionTitle title="Educational Resources" subtitle={isAdmin ? "Welcome Admin! You can manage content." : "Browse study notes and take quizzes"} />
        <button onClick={() => { setIsLoggedIn(false); setIsAdmin(false); setLoginEmail(""); setLoginPass(""); }} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-sm">
          <Lock size={14} /> Logout
        </button>
      </div>

      {isAdmin && (
        <div className="mb-6 p-4 rounded-lg bg-tribal-terracotta/10 border border-tribal-terracotta/30">
          <p className="text-sm font-medium text-tribal-terracotta">🔐 Admin Mode — You can view all notes and quiz content. To change images, extract the source code and modify the data files.</p>
        </div>
      )}

      {/* Study Notes */}
      <div className="mb-16">
        <h3 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
          <BookOpen className="text-tribal-terracotta" size={24} /> Study Notes ({filteredNotes.length} of {studyNotes.length})
        </h3>

        <div className="flex flex-wrap gap-3 mb-4">
          <input
            type="text"
            placeholder="Search notes..."
            value={noteSearch}
            onChange={(e) => setNoteSearch(e.target.value)}
            className="px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-tribal-terracotta flex-1 min-w-[200px]"
          />
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:border-tribal-terracotta"
          >
            <option value="All">All Topics</option>
            {topics.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="grid md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-2">
          {filteredNotes.map((note) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-4 rounded-xl bg-card border border-border"
            >
              <span className="text-xs px-2 py-0.5 rounded-full bg-tribal-terracotta/10 text-tribal-terracotta font-medium">{note.topic}</span>
              <h4 className="font-display font-bold mt-2 mb-1">{note.title}</h4>
              <p className="text-sm text-foreground/80 leading-relaxed">{note.content}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quiz Section */}
      <div className="max-w-2xl mx-auto">
        <h3 className="font-display text-2xl font-bold mb-6 text-center">🧠 Tribal Knowledge Quiz</h3>

        {!quizStarted && (
          <div className="text-center">
            <p className="text-muted-foreground mb-6">10 questions from a pool of {allQuestions.length} • 30 seconds each • Random order</p>
            <button onClick={startQuiz} className="px-8 py-3 rounded-full tribal-gradient text-tribal-cream font-semibold hover:opacity-90 transition-opacity">
              Start Quiz
            </button>
          </div>
        )}

        {quizStarted && !finished && (
          <div className="bg-card p-6 rounded-xl border border-border">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-medium">Question {currentQ + 1}/{QUIZ_SIZE}</span>
              <span className={`flex items-center gap-1 text-sm font-bold ${timeLeft <= 10 ? "text-destructive" : "text-tribal-forest"}`}>
                <Clock size={16} /> {timeLeft}s
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2 mb-6">
              <div className="tribal-gradient h-2 rounded-full transition-all" style={{ width: `${((currentQ + 1) / QUIZ_SIZE) * 100}%` }} />
            </div>
            <h4 className="font-display text-lg font-bold mb-4">{questions[currentQ].q}</h4>
            <div className="space-y-3">
              {questions[currentQ].options.map((opt, idx) => {
                let optClass = "bg-background border border-border hover:border-tribal-terracotta";
                if (selectedAnswer !== null) {
                  if (idx === questions[currentQ].answer) optClass = "bg-tribal-forest/20 border border-tribal-forest";
                  else if (idx === selectedAnswer) optClass = "bg-destructive/20 border border-destructive";
                }
                return (
                  <button key={idx} onClick={() => handleAnswer(idx)} disabled={selectedAnswer !== null} className={`w-full text-left p-3 rounded-lg transition-colors ${optClass}`}>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {finished && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-card p-8 rounded-xl border border-border text-center">
            <Trophy className="mx-auto text-tribal-gold mb-4" size={48} />
            <h3 className="font-display text-3xl font-bold mb-2">Quiz Complete!</h3>
            <p className="text-4xl font-bold tribal-text-gradient mb-4">{score}/{QUIZ_SIZE}</p>
            <div className="flex justify-center gap-6 mb-6 text-sm">
              <span className="flex items-center gap-1 text-tribal-forest"><CheckCircle size={16} /> {score} Correct</span>
              <span className="flex items-center gap-1 text-destructive"><XCircle size={16} /> {QUIZ_SIZE - score} Wrong</span>
            </div>
            <div className="space-y-3 text-left mb-6 max-h-60 overflow-y-auto">
              {questions.map((q, i) => (
                <div key={i} className={`p-3 rounded-lg text-sm ${answers[i] === q.answer ? "bg-tribal-forest/10" : "bg-destructive/10"}`}>
                  <p className="font-medium">{q.q}</p>
                  <p className="text-muted-foreground">Your answer: {answers[i] !== null ? q.options[answers[i]!] : "Timed out"} | Correct: {q.options[q.answer]}</p>
                </div>
              ))}
            </div>
            <button onClick={startQuiz} className="inline-flex items-center gap-2 px-6 py-2 rounded-full tribal-gradient text-tribal-cream font-semibold">
              <RotateCcw size={16} /> Try Again
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Education;
