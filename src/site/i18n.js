import base from './base-strings.json';

export const LANGS = [
  { code: 'en', short: 'EN', label: 'English', greeting: 'Welcome' },
  { code: 'si', short: 'සිංහල', label: 'සිංහල', greeting: 'සාදරයෙන් පිළිගනිමු' },
  { code: 'ta', short: 'தமிழ்', label: 'தமிழ்', greeting: 'வரவேற்கிறோம்' },
];

const extra = {
  en: {
    signIn: 'Donor Sign In', signOut: 'Sign out', pickLangTitle: 'Choose your language', pickLangSub: 'You can change it any time from the top of the page.',
    allDistricts: 'All districts', allCategories: 'All categories', noResults: 'No stories match these filters yet.',
    howTitle: 'How every footstep becomes help',
    how1t: 'Listened to on foot', how1: 'Our field walkers go from village to village and listen to families in person.',
    how2t: 'Verified, identity protected', how2: 'Our admin team verifies each story. Only the need is published — never names, phone numbers or addresses.',
    how3t: 'Donors step forward', how3: 'Choose a need you can meet. Our team contacts you, verifies your pledge and connects you safely with the family.',
    needsTitle: 'Stories waiting for a heart to answer', myPledgesTitle: 'Your pledges',
    noPledges: 'You haven’t pledged yet. Pick a story below.', viewCard: 'View thank-you card', backToAll: 'All stories',
    signInTitle: 'Sign in to help', signInDesc: 'Your details stay with our coordination team. They are never shown on the website.',
    optionalEmail: 'Email (optional)', close: 'Close', cancel: 'Cancel', wait: 'One moment…', helloDonor: 'Hello',
    thanksPersonal: 'Thank you', cardReady: 'Your appreciation card is ready',
    p_pending: 'Waiting for our team', p_contacted: 'We’ve reached out to you', p_verified: 'Verified — thank you', p_completed: 'Help delivered', p_rejected: 'Released back',
    cardKicker: 'Sri Lankan Unity • Certificate of Compassion', cardPresented: 'With heartfelt gratitude, Hope Lanka thanks',
    cardFrom: 'From {district}', cardFor: 'for stepping forward to help a family in {district}', cardHelp: 'The help you pledged',
    cardDate: 'Issued on', cardCase: 'Story', cardNo: 'Certificate', cardMotto: 'One Island • One Family • Shared Humanity', cardSign: 'Hope Lanka Coordination Desk', cardSignSub: 'Verified humanitarian bridge',
    footerNote: 'Personal details of families are never published.', byYou: 'Your pledge',
  },
  si: {
    signIn: 'පරිත්‍යාගශීලී ඇතුල්වීම', signOut: 'ඉවත් වන්න', pickLangTitle: 'ඔබගේ භාෂාව තෝරන්න', pickLangSub: 'පිටුවේ ඉහළින් ඕනෑම වේලාවක මෙය වෙනස් කළ හැක.',
    allDistricts: 'සියලු දිස්ත්‍රික්ක', allCategories: 'සියලු කාණ්ඩ', noResults: 'මෙම පෙරහන් වලට ගැළපෙන කතා තවම නැත.',
    howTitle: 'සෑම පියවරක්ම උපකාරයක් බවට පත්වන ආකාරය',
    how1t: 'පයින් ගොස් සවන් දෙයි', how1: 'අපගේ ක්ෂේත්‍ර පා ගමන් සේවකයෝ ගමින් ගමට ගොස් පවුල් සමඟ මුහුණට මුහුණ කතා කර ඔවුන්ගේ අවශ්‍යතා අසා දැනගනිති.',
    how2t: 'සත්‍යාපනය කර, අනන්‍යතාව සුරකී', how2: 'අපගේ පරිපාලක කණ්ඩායම සෑම කතාවක්ම තහවුරු කරයි. පළ කරන්නේ අවශ්‍යතාව පමණි — නම්, දුරකථන අංක හෝ ලිපිනයන් කිසිවිටෙක නොවේ.',
    how3t: 'පරිත්‍යාගශීලීන් ඉදිරිපත් වේ', how3: 'ඔබට සපුරාලිය හැකි අවශ්‍යතාවක් තෝරන්න. අපගේ කණ්ඩායම ඔබව සම්බන්ධ කර ගෙන, ඔබේ පොරොන්දුව තහවුරු කර, පවුල සමඟ ආරක්ෂිතව සම්බන්ධ කරයි.',
    needsTitle: 'හදවතක පිළිතුර බලා සිටින කතා', myPledgesTitle: 'ඔබගේ පොරොන්දු',
    noPledges: 'ඔබ තවම පොරොන්දු වී නැත. පහතින් කතාවක් තෝරන්න.', viewCard: 'ස්තුති කාඩ්පත බලන්න', backToAll: 'සියලු කතා',
    signInTitle: 'උපකාර කිරීමට ඇතුල් වන්න', signInDesc: 'ඔබගේ තොරතුරු අපගේ සම්බන්ධීකරණ කණ්ඩායම සතුව පමණක් පවතී. ඒවා වෙබ් අඩවියේ කිසිවිටෙක පෙන්වන්නේ නැත.',
    optionalEmail: 'විද්‍යුත් තැපෑල (විකල්ප)', close: 'වසන්න', cancel: 'අවලංගු කරන්න', wait: 'මොහොතක්…', helloDonor: 'ආයුබෝවන්',
    thanksPersonal: 'ස්තූතියි', cardReady: 'ඔබගේ ප්‍රශංසා කාඩ්පත සූදානම්',
    p_pending: 'අපගේ කණ්ඩායම බලා සිටී', p_contacted: 'අපි ඔබව සම්බන්ධ කර ගත්තෙමු', p_verified: 'තහවුරු කළා — ස්තූතියි', p_completed: 'උපකාරය ලබා දී ඇත', p_rejected: 'නැවත නිදහස් කර ඇත',
    cardKicker: 'ශ්‍රී ලාංකික එකමුතුව • කරුණාවේ සහතිකය', cardPresented: 'හදපිරි කෘතඥතාවෙන්, Hope Lanka ස්තූති කරයි',
    cardFrom: '{district} දිස්ත්‍රික්කයෙන්', cardFor: '{district} හි පවුලකට උපකාර කිරීමට ඉදිරිපත් වීම වෙනුවෙන්', cardHelp: 'ඔබ පොරොන්දු වූ උපකාරය',
    cardDate: 'නිකුත් කළ දිනය', cardCase: 'කතා අංකය', cardNo: 'සහතිකය', cardMotto: 'එක් දිවයිනක් • එක් පවුලක් • හවුල් මනුෂ්‍යත්වයක්', cardSign: 'Hope Lanka සම්බන්ධීකරණ මේසය', cardSignSub: 'සත්‍යාපිත මානුෂීය පාලම',
    footerNote: 'පවුල්වල පෞද්ගලික තොරතුරු කිසිවිටෙක පළ නොකෙරේ.', byYou: 'ඔබගේ පොරොන්දුව',
  },
  ta: {
    signIn: 'நன்கொடையாளர் உள்நுழைவு', signOut: 'வெளியேறு', pickLangTitle: 'உங்கள் மொழியைத் தேர்ந்தெடுங்கள்', pickLangSub: 'பக்கத்தின் மேலே எப்போது வேண்டுமானாலும் மாற்றலாம்.',
    allDistricts: 'அனைத்து மாவட்டங்கள்', allCategories: 'அனைத்துப் பிரிவுகளும்', noResults: 'இந்த வடிகட்டிகளுக்குப் பொருந்தும் கதைகள் இன்னும் இல்லை.',
    howTitle: 'ஒவ்வொரு அடியும் உதவியாக மாறும் விதம்',
    how1t: 'நடந்து சென்று செவிமடுக்கிறோம்', how1: 'எங்கள் களப் பயணிகள் கிராமம் கிராமமாகச் சென்று குடும்பங்களை நேரில் சந்தித்து அவர்களின் தேவைகளைக் கேட்கிறார்கள்.',
    how2t: 'சரிபார்த்து, அடையாளத்தைப் பாதுகாக்கிறோம்', how2: 'எங்கள் நிர்வாகக் குழு ஒவ்வொரு கதையையும் சரிபார்க்கிறது. தேவை மட்டுமே வெளியிடப்படும் — பெயர், தொலைபேசி எண், முகவரி ஒருபோதும் இல்லை.',
    how3t: 'நன்கொடையாளர்கள் முன்வருகிறார்கள்', how3: 'உங்களால் நிறைவேற்றக்கூடிய தேவையைத் தேர்ந்தெடுங்கள். எங்கள் குழு உங்களைத் தொடர்புகொண்டு, உறுதிப்படுத்தி, குடும்பத்துடன் பாதுகாப்பாக இணைக்கும்.',
    needsTitle: 'ஓர் இதயத்தின் பதிலுக்காகக் காத்திருக்கும் கதைகள்', myPledgesTitle: 'உங்கள் உறுதிமொழிகள்',
    noPledges: 'நீங்கள் இன்னும் உறுதியளிக்கவில்லை. கீழே ஒரு கதையைத் தேர்ந்தெடுங்கள்.', viewCard: 'நன்றி அட்டையைப் பார்க்க', backToAll: 'அனைத்துக் கதைகளும்',
    signInTitle: 'உதவ உள்நுழையுங்கள்', signInDesc: 'உங்கள் விவரங்கள் எங்கள் ஒருங்கிணைப்புக் குழுவிடம் மட்டுமே இருக்கும். அவை இணையதளத்தில் ஒருபோதும் காட்டப்படாது.',
    optionalEmail: 'மின்னஞ்சல் (விருப்பம்)', close: 'மூடு', cancel: 'ரத்து செய்', wait: 'ஒரு நிமிடம்…', helloDonor: 'வணக்கம்',
    thanksPersonal: 'நன்றி', cardReady: 'உங்கள் பாராட்டு அட்டை தயார்',
    p_pending: 'எங்கள் குழுவுக்காகக் காத்திருக்கிறது', p_contacted: 'நாங்கள் உங்களைத் தொடர்புகொண்டோம்', p_verified: 'சரிபார்க்கப்பட்டது — நன்றி', p_completed: 'உதவி வழங்கப்பட்டது', p_rejected: 'மீண்டும் விடுவிக்கப்பட்டது',
    cardKicker: 'இலங்கை ஒற்றுமை • கருணைச் சான்றிதழ்', cardPresented: 'இதயபூர்வ நன்றியுடன், Hope Lanka நன்றி கூறுகிறது',
    cardFrom: '{district} மாவட்டத்திலிருந்து', cardFor: '{district} மாவட்டத்தில் ஒரு குடும்பத்துக்கு உதவ முன்வந்ததற்காக', cardHelp: 'நீங்கள் உறுதியளித்த உதவி',
    cardDate: 'வழங்கிய நாள்', cardCase: 'கதை எண்', cardNo: 'சான்றிதழ்', cardMotto: 'ஒரே தீவு • ஒரே குடும்பம் • பகிரப்பட்ட மனிதநேயம்', cardSign: 'Hope Lanka ஒருங்கிணைப்புப் பிரிவு', cardSignSub: 'சரிபார்க்கப்பட்ட மனிதாபிமானப் பாலம்',
    footerNote: 'குடும்பங்களின் தனிப்பட்ட விவரங்கள் ஒருபோதும் வெளியிடப்படாது.', byYou: 'உங்கள் உறுதிமொழி',
  },
};


const foot = {
  en: { footExplore: 'Explore', footHow: 'How it works', footStories: 'Open stories', footTrust: 'Our promise', footTrust1: 'Families’ identities are never published', footTrust2: 'Every story is verified by our team', footTrust3: 'Donors are verified before any contact', footLang: 'Language', footRights: 'All rights reserved.', footBack: 'Back to top', ctaTitle: 'One pledge can change a life.', ctaSub: 'Pick a verified story and our team will take it from there.' },
  si: { footExplore: 'සොයා බලන්න', footHow: 'ක්‍රියා කරන ආකාරය', footStories: 'විවෘත කතා', footTrust: 'අපගේ පොරොන්දුව', footTrust1: 'පවුල්වල අනන්‍යතාව කිසිවිටෙක පළ නොකෙරේ', footTrust2: 'සෑම කතාවක්ම අපගේ කණ්ඩායම විසින් තහවුරු කෙරේ', footTrust3: 'සම්බන්ධ කිරීමට පෙර පරිත්‍යාගශීලීන් තහවුරු කෙරේ', footLang: 'භාෂාව', footRights: 'සියලු හිමිකම් ඇවිරිණි.', footBack: 'ඉහළට', ctaTitle: 'එක් පොරොන්දුවකට ජීවිතයක් වෙනස් කළ හැක.', ctaSub: 'තහවුරු කළ කතාවක් තෝරන්න; ඉතිරිය අපගේ කණ්ඩායම බලා ගනී.' },
  ta: { footExplore: 'ஆராயுங்கள்', footHow: 'எப்படி செயல்படுகிறது', footStories: 'திறந்த கதைகள்', footTrust: 'எங்கள் உறுதிமொழி', footTrust1: 'குடும்பங்களின் அடையாளம் ஒருபோதும் வெளியிடப்படாது', footTrust2: 'ஒவ்வொரு கதையும் எங்கள் குழுவால் சரிபார்க்கப்படுகிறது', footTrust3: 'தொடர்புக்கு முன் நன்கொடையாளர்கள் சரிபார்க்கப்படுகிறார்கள்', footLang: 'மொழி', footRights: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.', footBack: 'மேலே', ctaTitle: 'ஒரு உறுதிமொழி ஒரு வாழ்க்கையையே மாற்றும்.', ctaSub: 'சரிபார்க்கப்பட்ட ஒரு கதையைத் தேர்ந்தெடுங்கள்; மீதியை எங்கள் குழு கவனித்துக்கொள்ளும்.' },
};


// Wording aligned with the final proposal (letters received during the walk, field visits later; no religion/ethnic references).
const fix = {
  en: {
    signInShort: 'Sign in',
    heroSubtitle: 'Needs shared with us in letters along the walk across Sri Lanka. Personal identities remain strictly protected while verified donors step forward to help.',
    searchPlaceholder: 'Search by need, district or keyword...',
    privacyBadge: 'Identity Protected • Verified by our team',
    claimPrivacyNote: 'For dignity and safety, personal contact details are shared only after our admin team verifies your pledge and coordinates directly.',
    footerMission: 'A privacy-first bridge that connects verified needs with caring donors, for every Sri Lankan.',
    statsCases: 'Stories Recorded', statsHelped: 'Needs Matched',
    mapLiveLabel: 'Sri Lankan Unity Initiative',
    how1t: 'Heard through letters', how1: 'People share their hardships in letters handed over during the walk across Sri Lanka. Our team keeps them safe and records each need. Field visits will follow.',
    footerNote: 'Personal details of people who write to us are never published.',
    footTrust1: 'Identities of people in need are never published',
    cardFor: 'for stepping forward to help someone in need in {district}',
  },
  si: {
    signInShort: 'ඇතුල් වන්න',
    heroSubtitle: 'ශ්‍රී ලංකාව හරහා ගමන අතරතුර ලිපි මගින් අපට ලැබුණු අවශ්‍යතා. පුද්ගලික අනන්‍යතා දැඩි ලෙස ආරක්ෂා කෙරෙන අතර, සත්‍යාපිත පරිත්‍යාගශීලීන් උපකාර කිරීමට ඉදිරිපත් වෙති.',
    searchPlaceholder: 'අවශ්‍යතාව, දිස්ත්‍රික්කය හෝ මූල පදය අනුව සොයන්න...',
    privacyBadge: 'අනන්‍යතාව ආරක්ෂිතයි • අපගේ කණ්ඩායම විසින් තහවුරු කළා',
    claimPrivacyNote: 'ගෞරවය සහ ආරක්ෂාව වෙනුවෙන්, පෞද්ගලික සම්බන්ධතා තොරතුරු බෙදා ගන්නේ අපගේ පරිපාලක කණ්ඩායම ඔබේ පොරොන්දුව තහවුරු කර සෘජුව සම්බන්ධීකරණය කළ පසුව පමණි.',
    footerMission: 'තහවුරු කළ අවශ්‍යතා සැලකිලිමත් පරිත්‍යාගශීලීන් සමඟ සම්බන්ධ කරන, සෑම ශ්‍රී ලාංකිකයෙකු සඳහාම වූ, පෞද්ගලිකත්වය මුල් කරගත් පාලමකි.',
    statsCases: 'සටහන් කළ කතා', statsHelped: 'සම්බන්ධ කළ අවශ්‍යතා',
    mapLiveLabel: 'ශ්‍රී ලාංකික එකමුතු ව්‍යාපාරය',
    how1t: 'ලිපි මගින් අසා දැනගනිමු', how1: 'ශ්‍රී ලංකාව හරහා ගමන අතරතුර භාර දෙන ලිපි මගින් මිනිසුන් තම දුක් කරදර බෙදා ගනිති. අපගේ කණ්ඩායම ඒවා ආරක්ෂිතව තබා ගෙන සෑම අවශ්‍යතාවක්ම සටහන් කරයි. පසුව ක්ෂේත්‍ර සංචාර ද ආරම්භ කෙරේ.',
    footerNote: 'අපට ලියන අයගේ පෞද්ගලික තොරතුරු කිසිවිටෙක පළ නොකෙරේ.',
    footTrust1: 'අවශ්‍යතා ඇති අයගේ අනන්‍යතාව කිසිවිටෙක පළ නොකෙරේ',
    cardFor: '{district} හි අවශ්‍යතා ඇති කෙනෙකුට උපකාර කිරීමට ඉදිරිපත් වීම වෙනුවෙන්',
  },
  ta: {
    signInShort: 'உள்நுழைய',
    heroSubtitle: 'இலங்கை முழுவதும் நடைப்பயணத்தின் போது கடிதங்கள் மூலம் எங்களுக்குக் கிடைத்த தேவைகள். தனிப்பட்ட அடையாளங்கள் கண்டிப்பாகப் பாதுகாக்கப்படும்; சரிபார்க்கப்பட்ட நன்கொடையாளர்கள் உதவ முன்வருகிறார்கள்.',
    searchPlaceholder: 'தேவை, மாவட்டம் அல்லது முக்கிய சொல் மூலம் தேடுங்கள்...',
    privacyBadge: 'அடையாளம் பாதுகாக்கப்பட்டது • எங்கள் குழுவால் சரிபார்க்கப்பட்டது',
    claimPrivacyNote: 'மரியாதை மற்றும் பாதுகாப்புக்காக, எங்கள் நிர்வாகக் குழு உங்கள் உறுதிமொழியைச் சரிபார்த்து நேரடியாக ஒருங்கிணைத்த பின்னரே தனிப்பட்ட தொடர்பு விவரங்கள் பகிரப்படும்.',
    footerMission: 'சரிபார்க்கப்பட்ட தேவைகளை அக்கறையுள்ள நன்கொடையாளர்களுடன் இணைக்கும், ஒவ்வொரு இலங்கையருக்குமான, தனியுரிமையை முதன்மையாகக் கொண்ட பாலம்.',
    statsCases: 'பதிவு செய்யப்பட்ட கதைகள்', statsHelped: 'இணைக்கப்பட்ட தேவைகள்',
    mapLiveLabel: 'இலங்கை ஒற்றுமை முயற்சி',
    how1t: 'கடிதங்கள் மூலம் கேட்கிறோம்', how1: 'இலங்கை முழுவதும் நடைப்பயணத்தின் போது கையளிக்கப்படும் கடிதங்கள் மூலம் மக்கள் தங்கள் துயரங்களைப் பகிர்கிறார்கள். எங்கள் குழு அவற்றைப் பாதுகாப்பாக வைத்து ஒவ்வொரு தேவையையும் பதிவு செய்கிறது. பின்னர் களப் பயணங்களும் தொடரும்.',
    footerNote: 'எங்களுக்கு எழுதுபவர்களின் தனிப்பட்ட விவரங்கள் ஒருபோதும் வெளியிடப்படாது.',
    footTrust1: 'தேவையுள்ளவர்களின் அடையாளம் ஒருபோதும் வெளியிடப்படாது',
    cardFor: '{district} மாவட்டத்தில் தேவையுள்ள ஒருவருக்கு உதவ முன்வந்ததற்காக',
  },
};

export const STRINGS = Object.fromEntries(['en', 'si', 'ta'].map((l) => [l, { ...base[l], ...extra[l], ...foot[l], ...fix[l] }]));

export const DISTRICTS = {
  Ampara: ['Ampara', 'අම්පාර', 'அம்பாறை'], Anuradhapura: ['Anuradhapura', 'අනුරාධපුරය', 'அனுராதபுரம்'], Badulla: ['Badulla', 'බදුල්ල', 'பதுளை'],
  Batticaloa: ['Batticaloa', 'මඩකලපුව', 'மட்டக்களப்பு'], Colombo: ['Colombo', 'කොළඹ', 'கொழும்பு'], Galle: ['Galle', 'ගාල්ල', 'காலி'],
  Gampaha: ['Gampaha', 'ගම්පහ', 'கம்பஹா'], Hambantota: ['Hambantota', 'හම්බන්තොට', 'அம்பாந்தோட்டை'], Jaffna: ['Jaffna', 'යාපනය', 'யாழ்ப்பாணம்'],
  Kalutara: ['Kalutara', 'කළුතර', 'களுத்துறை'], Kandy: ['Kandy', 'මහනුවර', 'கண்டி'], Kegalle: ['Kegalle', 'කෑගල්ල', 'கேகாலை'],
  Kilinochchi: ['Kilinochchi', 'කිලිනොච්චිය', 'கிளிநொச்சி'], Kurunegala: ['Kurunegala', 'කුරුණෑගල', 'குருணாகல்'], Mannar: ['Mannar', 'මන්නාරම', 'மன்னார்'],
  Matale: ['Matale', 'මාතලේ', 'மாத்தளை'], Matara: ['Matara', 'මාතර', 'மாத்தறை'], Monaragala: ['Monaragala', 'මොණරාගල', 'மொனராகலை'],
  Mullaitivu: ['Mullaitivu', 'මුලතිව්', 'முல்லைத்தீவு'], 'Nuwara Eliya': ['Nuwara Eliya', 'නුවරඑළිය', 'நுவரெலியா'], Polonnaruwa: ['Polonnaruwa', 'පොළොන්නරුව', 'பொலன்னறுவை'],
  Puttalam: ['Puttalam', 'පුත්තලම', 'புத்தளம்'], Ratnapura: ['Ratnapura', 'රත්නපුරය', 'இரத்தினபுரி'], Trincomalee: ['Trincomalee', 'ත්‍රිකුණාමලය', 'திருகோணமலை'],
  Vavuniya: ['Vavuniya', 'වවුනියාව', 'வவுனியா'],
};
const li = { en: 0, si: 1, ta: 2 };
export const districtName = (d, lang) => DISTRICTS[d]?.[li[lang]] || d;
export const DISTRICT_KEYS = Object.keys(DISTRICTS);

export const CATEGORIES = {
  medical: { en: 'Medical & Health', si: 'වෛද්‍ය සහ සෞඛ්‍ය', ta: 'மருத்துவம் & சுகாதாரம்' },
  education: { en: 'Education', si: 'අධ්‍යාපනය', ta: 'கல்வி' },
  shelter: { en: 'Shelter & Housing', si: 'නවාතැන් සහ නිවාස', ta: 'தங்குமிடம் & வீடு' },
  livelihood: { en: 'Livelihood & Tools', si: 'ජීවනෝපාය සහ මෙවලම්', ta: 'வாழ்வாதாரம் & கருவிகள்' },
  elderly: { en: 'Elderly & Disability Care', si: 'වැඩිහිටි සහ ආබාධිත රැකවරණය', ta: 'முதியோர் & மாற்றுத்திறன் பராமரிப்பு' },
  water: { en: 'Clean Water & Nutrition', si: 'පිරිසිදු ජලය සහ පෝෂණය', ta: 'சுத்தமான நீர் & ஊட்டச்சத்து' },
};
export const CATEGORY_KEYS = Object.keys(CATEGORIES);
