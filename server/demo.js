// Demo cases so the site is not empty on first run. All people/phones are fictional.
// Set SEED_DEMO=false in .env (or remove them in Admin → Settings) before going live.
export const DEMO_CASES = [
  {
    code: 'HL-1041', district: 'Kandy', category: 'medical', urgency: 'critical', date_collected: '2026-11-24',
    title_en: 'Heart Medicines for a 6-Year-Old Girl',
    title_si: 'වයස අවුරුදු 6ක දැරියකගේ හෘද රෝග ඖෂධ',
    title_ta: '6 வயது சிறுமிக்கு இதய நோய் மருந்துகள்',
    summary_en: 'A six-year-old girl needs monthly heart medicines and a follow-up scan at the teaching hospital. Her father is a daily-wage mason and cannot cover the cost.',
    summary_si: 'වයස අවුරුදු හයක දැරියකට මාසික හෘද රෝග ඖෂධ සහ ශික්ෂණ රෝහලේ පසු විපරම් ස්කෑන් පරීක්ෂණයක් අවශ්‍යයි. ඇගේ පියා දෛනික වේතනයෙන් වැඩ කරන මේසන් කම්කරුවෙකු වන අතර වියදම දරා ගැනීමට නොහැක.',
    summary_ta: 'ஆறு வயது சிறுமிக்கு மாதாந்திர இதய மருந்துகளும் போதனா மருத்துவமனையில் தொடர் ஸ்கேன் பரிசோதனையும் தேவை. அவளது தந்தை தினக்கூலி கொத்தனார்; செலவை ஏற்க முடியாத நிலையில் உள்ளார்.',
    needed_en: '6 months of prescribed medicines and one follow-up scan',
    needed_si: 'මාස 6ක ඖෂධ සහ පසු විපරම් ස්කෑන් පරීක්ෂණයක්',
    needed_ta: '6 மாதங்களுக்கான மருந்துகள் மற்றும் ஒரு தொடர் ஸ்கேன்',
    beneficiary_name: 'Demo Family A', beneficiary_phone: '0710000001', address: 'Demo address, Kandy', field_notes: 'Demo record. Clinic book seen.'
  },
  {
    code: 'HL-1042', district: 'Monaragala', category: 'education', urgency: 'high', date_collected: '2026-11-27',
    title_en: 'School Shoes, Science Books & a Solar Study Lamp',
    title_si: 'පාසල් සපත්තු, විද්‍යා පොත් සහ සූර්ය බලශක්ති පාඩම් ලාම්පුවක්',
    title_ta: 'பள்ளிக் காலணிகள், அறிவியல் புத்தகங்கள் மற்றும் சூரிய ஒளி படிப்பு விளக்கு',
    summary_en: 'Three siblings in grades 9, 11 and 12 walk 4 km to school and study without reliable electricity. They need school shoes, past-paper books and a rechargeable solar lamp.',
    summary_si: '9, 11 සහ 12 ශ්‍රේණිවල ඉගෙනුම ලබන සහෝදර සහෝදරියන් තිදෙනෙක් කිලෝමීටර් 4ක් පයින් පාසල් යන අතර විශ්වාසදායක විදුලියකින් තොරව ඉගෙන ගනිති. ඔවුන්ට පාසල් සපත්තු, පසුගිය විභාග ප්‍රශ්න පත්‍ර පොත් සහ නැවත ආරෝපණය කළ හැකි සූර්ය ලාම්පුවක් අවශ්‍යයි.',
    summary_ta: '9, 11, 12ஆம் வகுப்புகளில் படிக்கும் மூன்று சகோதர சகோதரிகள் 4 கி.மீ நடந்து பள்ளிக்குச் செல்கிறார்கள்; நம்பகமான மின்சாரம் இல்லாமல் படிக்கிறார்கள். அவர்களுக்கு பள்ளிக் காலணிகள், கடந்தகால வினாத்தாள் புத்தகங்கள் மற்றும் மீள்மின்னேற்ற சூரிய விளக்கு தேவை.',
    needed_en: '3 pairs of school shoes, A/L science books, 1 solar study lamp',
    needed_si: 'පාසල් සපත්තු යුගල 3ක්, උසස් පෙළ විද්‍යා පොත් සහ සූර්ය ලාම්පුවක්',
    needed_ta: '3 ஜோடி பள்ளிக் காலணிகள், உயர்தர அறிவியல் புத்தகங்கள், 1 சூரிய விளக்கு',
    beneficiary_name: 'Demo Family B', beneficiary_phone: '0710000002', address: 'Demo address, Monaragala', field_notes: 'Demo record. Principal confirmed attendance.'
  },
  {
    code: 'HL-1043', district: 'Anuradhapura', category: 'elderly', urgency: 'high', date_collected: '2026-11-25',
    title_en: 'Wheelchair & Pressure-Relief Mattress for an Elderly Farmer',
    title_si: 'වැඩිහිටි ගොවියෙකු සඳහා රෝද පුටුවක් සහ වෛද්‍ය ඇඳ ඇතිරිල්ලක්',
    title_ta: 'முதிய விவசாயிக்கு சக்கர நாற்காலி மற்றும் மருத்துவ மெத்தை',
    summary_en: 'A 74-year-old retired paddy farmer lost mobility after a stroke and rests on a wooden bed. A folding wheelchair and a medical mattress would restore daily dignity.',
    summary_si: 'වයස අවුරුදු 74ක විශ්‍රාමික වී ගොවියෙකුට පක්ෂඝාතයකින් පසු ගමන් කිරීමේ හැකියාව අහිමි වී ඇති අතර ඔහු දැනට ලී ඇඳක් මත සිටී. නැමිය හැකි රෝද පුටුවක් සහ වෛද්‍ය ඇඳ ඇතිරිල්ලක් ඔහුගේ දෛනික ගෞරවය නැවත ලබා දෙනු ඇත.',
    summary_ta: '74 வயதான ஓய்வுபெற்ற நெல் விவசாயி பக்கவாதத்திற்குப் பின் நடமாட முடியாமல் மரக் கட்டிலில் இருக்கிறார். மடிக்கக்கூடிய சக்கர நாற்காலியும் மருத்துவ மெத்தையும் அவரது அன்றாட மரியாதையை மீட்டுத் தரும்.',
    needed_en: '1 folding wheelchair and 1 medical air mattress',
    needed_si: 'නැමිය හැකි රෝද පුටුවක් සහ වෛද්‍ය වාත ඇඳ ඇතිරිල්ලක්',
    needed_ta: '1 மடிக்கக்கூடிய சக்கர நாற்காலி மற்றும் 1 மருத்துவ காற்று மெத்தை',
    beneficiary_name: 'Demo Family C', beneficiary_phone: '0710000003', address: 'Demo address, Anuradhapura', field_notes: 'Demo record.'
  },
  {
    code: 'HL-1044', district: 'Batticaloa', category: 'livelihood', urgency: 'moderate', date_collected: '2026-11-28',
    title_en: 'Sewing Machine Motor & Fabric to Restart a Home Business',
    title_si: 'ගෘහ ව්‍යාපාරයක් නැවත ආරම්භ කිරීමට මැහුම් යන්ත්‍ර මෝටරයක් සහ රෙදි',
    title_ta: 'வீட்டு தொழிலை மீண்டும் தொடங்க தையல் இயந்திர மோட்டாரும் துணியும்',
    summary_en: 'A single mother of two daughters lost her sewing machine motor in the recent floods. A repair and basic cotton fabric will bring back her daily income.',
    summary_si: 'දියණියන් දෙදෙනෙකු රැකබලා ගන්නා තනි මවකගේ මැහුම් යන්ත්‍රයේ මෝටරය මෑත ගංවතුරේදී විනාශ විය. එය අලුත්වැඩියා කර මූලික කපු රෙදි ලබා දීමෙන් ඇගේ දෛනික ආදායම නැවත ලැබෙනු ඇත.',
    summary_ta: 'இரண்டு மகள்களை வளர்க்கும் தனித்த தாயின் தையல் இயந்திர மோட்டார் சமீபத்திய வெள்ளத்தில் சேதமடைந்தது. அதை பழுதுபார்த்து அடிப்படை பருத்தித் துணி வழங்கினால் அவரது தினசரி வருமானம் மீளும்.',
    needed_en: '1 heavy-duty sewing motor and a starter bundle of fabric (about LKR 32,000)',
    needed_si: 'බර කාර්ය මැහුම් මෝටරයක් සහ ආරම්භක රෙදි මිටියක් (රු. 32,000ක් පමණ)',
    needed_ta: '1 உறுதியான தையல் மோட்டார் மற்றும் தொடக்க துணிக் கட்டு (சுமார் ரூ. 32,000)',
    beneficiary_name: 'Demo Family D', beneficiary_phone: '0710000004', address: 'Demo address, Batticaloa', field_notes: 'Demo record.'
  },
  {
    code: 'HL-1045', district: 'Nuwara Eliya', category: 'shelter', urgency: 'critical', date_collected: '2026-11-30',
    title_en: 'Roofing Sheets Before the Monsoon Rains',
    title_si: 'මෝසම් වැසි පැමිණීමට පෙර වහල තහඩු',
    title_ta: 'பருவமழைக்கு முன் கூரைத் தகடுகள்',
    summary_en: 'A family of five in an estate line-room has roof leaks every evening that soak the children’s bedding and schoolbooks.',
    summary_si: 'වතු ලයින් කාමරයක ජීවත් වන පස් දෙනෙකුගේ පවුලක වහලෙන් සෑම සවසකම වතුර ගලන අතර ළමයින්ගේ ඇඳ ඇතිරිලි සහ පාසල් පොත් තෙත් වේ.',
    summary_ta: 'தோட்டக் குடியிருப்பு அறையில் வாழும் ஐந்து பேர் கொண்ட குடும்பத்தின் கூரை ஒவ்வொரு மாலையும் ஒழுகி, பிள்ளைகளின் படுக்கையையும் பாடப் புத்தகங்களையும் நனைக்கிறது.',
    needed_en: '14 corrugated roofing sheets and ridge caps',
    needed_si: 'රැලි තහඩු 14ක් සහ ඉහළ ආවරණ',
    needed_ta: '14 நெளி கூரைத் தகடுகள் மற்றும் முகடு மூடிகள்',
    beneficiary_name: 'Demo Family E', beneficiary_phone: '0710000005', address: 'Demo address, Nuwara Eliya', field_notes: 'Demo record. Rafters intact.'
  },
  {
    code: 'HL-1046', district: 'Polonnaruwa', category: 'water', urgency: 'high', date_collected: '2026-12-01',
    title_en: 'Clean Drinking Water Filter for a Village Preschool',
    title_si: 'ගම්මානයේ පෙර පාසලක් සඳහා පිරිසිදු පානීය ජල පෙරහනක්',
    title_ta: 'கிராம மழலையர் பள்ளிக்கு சுத்தமான குடிநீர் வடிகட்டி',
    summary_en: 'A preschool serving 38 toddlers has no safe drinking water because the well water is high in minerals.',
    summary_si: 'ළමුන් 38 දෙනෙකුට සේවය කරන පෙර පාසලට, ළිං ජලයේ ඛනිජ ප්‍රමාණය වැඩි නිසා සුරක්ෂිත පානීය ජලය නොමැත.',
    summary_ta: '38 சிறுவர்கள் கற்கும் மழலையர் பள்ளியில் கிணற்று நீரில் கனிமங்கள் அதிகமாக இருப்பதால் பாதுகாப்பான குடிநீர் இல்லை.',
    needed_en: '1 community water filter unit (500 L)',
    needed_si: 'ලීටර් 500ක ජල පෙරහන් ඒකකයක්',
    needed_ta: '1 சமூக நீர் வடிகட்டி அலகு (500 லீ.)',
    beneficiary_name: 'Demo Preschool', beneficiary_phone: '0710000006', address: 'Demo address, Polonnaruwa', field_notes: 'Demo record.'
  }
];
