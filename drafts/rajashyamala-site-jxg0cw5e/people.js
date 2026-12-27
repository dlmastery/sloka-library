/* Our priests and trust.
   Fill a field below as {te:'…',en:'…'} only with facts the family has confirmed. A null field shows nothing on the site.
   photo: a file name in p/ without its ending, only with that person's consent. */
const EMPTY={shakha:null,guru:null,years:null,studied:null,titles:null,languages:null,photo:null};
const PEOPLE=[
{id:'venkat',...EMPTY,pic:'m_homam',k:'k-homam',ic:'c-homam',te:'వెన్నంపల్లి వెంకట సత్యనారాయణ శర్మ',en:'Vennampalli Venkata Satyanarayana Sharma',role_te:'ప్రధాన అర్చకులు, పురోహితులు',role_en:'Head priest and purohit',
 lead_te:'ఈ ఆలయం వెలసింది వీరి వంటి వేద పండితుల మార్గదర్శకత్వంలోనే.',lead_en:'The temple rose under the guidance of Vedic scholars such as him.',
 say:[['ఆలయ అభిషేకాలు, హోమాలు నిర్వహిస్తారు.','Performs the temple’s abhishekams and homams.'],['తండ్రి గారు, సోదరులతో కలిసి జ్యోతిష, వాస్తు సలహా ఇస్తారు.','Gives jyotisha and vastu guidance with his father and brothers.'],['స్థానిక అగ్రహారాల పురోహితులకు శిక్షణ, మార్గదర్శనం ఇవ్వనున్నారు.','Will train and guide priests from the local agraharams.']],
 can:[['#/sevas/homam','homam'],['#/sevas/abhishekam','abhishekam'],['#/sevas/vratham','vratham'],['#/sevas/graha','graha'],['#/sevas/archana','archana'],['#/guide/jyotisha','k-rashi','jyotisha','m_jataka','జ్యోతిషం','Jyotisha'],['#/guide/vastu','k-items','visit','m_vastu','వాస్తు','Vastu'],['#/guide/gems','k-graha','c-items','m_gems','రత్నాలు','Gemstones']],films:/abhishekam|homam|harathi/i},
{id:'nishanth',...EMPTY,pic:'t_amma',k:'k-archana',ic:'temple',te:'వెన్నంపల్లి నిశాంత్ శర్మ',en:'Vennampally Nishanth Sharma',role_te:'ట్రస్ట్ చైర్మన్',role_en:'Trust Chairman',
 lead_te:'అర్చక కుటుంబం నుంచి వచ్చిన వేద పండితులు; ఆలయానికి మార్గదర్శకులు.',lead_en:'A Vedic scholar from a priestly family, and a guide of the temple.',
 say:[['వీరి ట్రస్ట్ ఆధ్వర్యంలో 2025లో ఆలయం రూపుదిద్దుకుంది.','The temple was built in 2025 under the trust he chairs.'],['ప్రతి సేవకూ భక్తులు సంప్రదించేది వీరినే.','He is the person devotees reach for every seva.']],
 can:[['#/sevas','k-abhishekam','seva','t_rudra','సేవ చేయించుకోండి','Offer a seva'],['#/members','k-vratham','members','t_pushpa','సభ్యత్వం','Membership'],['#/festivals','k-festival','c-festival','t32','పండుగ సేవలు','Festival sevas'],['#/visit','k-nitya','visit','t10','ఆలయ సందర్శన','Visit the temple']]},
{id:'goutam',...EMPTY,pic:'m_yantra',k:'k-graha',ic:'c-homam',te:'బ్రహ్మశ్రీ పాలకుర్తి గౌతమ్ సుధాకర్ శర్మ సిద్ధాంతి',en:'Brahmasri Palakurthi Goutam Sudhakar Sharma Siddhanti',role_te:'వైదిక నిర్వాహకులు, సిద్ధాంతి',role_en:'Vaidika director and siddhanti',
 lead_te:'2025 ప్రతిష్ఠలో వైదిక బృందానికి నేతృత్వం వహించారు.',lead_en:'Led the vaidika team at the consecration of 2025.',say:[['అయిదు రోజుల పవిత్ర క్రతువులు వీరి నేతృత్వంలో జరిగాయి.','The five days of sacred rites were held under his leadership.']],
 can:[['#/temple','k-nitya','temple','t_murti','ప్రతిష్ఠ కథ','The consecration'],['#/sevas/homam','homam']]},
{id:'sambaiah',...EMPTY,pic:'t10',k:'k-deeksha',ic:'members',te:'వేముల సాంబయ్య గౌడ్',en:'Vemula Sambaiah Goud',role_te:'ఫ్లోర్ లీడర్, ముఖ్య పోషకులు',role_en:'Floor leader and primary patron',
 lead_te:'వీరి నేతృత్వంలో ఆలయం వెలసింది.',lead_en:'The temple came up under his leadership.',say:[],can:[['#/temple','k-nitya','temple','t_murti','ఆలయ కథ','The temple’s story'],['#/darshan','k-archana','darshan','t_amma','దర్శనం','Darshan']]}];
