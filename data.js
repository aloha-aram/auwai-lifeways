const islands=['Maui','Oʻahu','Kauaʻi','Hawaiʻi Island','Molokaʻi','Lānaʻi','Niʻihau','Kahoʻolawe']
const interests=['Growing food','Cooking','Restoring ʻāina','Marine cultivation','Nutrition','Food business','Research','Food policy']
const goals=[
['Operate a regenerative farm','Farm operator or production lead','0256','Build soil, plan crop rotations and price a harvest','Sketch a rotation with a grower. Compare yield and input costs across beds.','Who controls the land and water, and what would a first growing season cost?','farm','maui','13'],
['Transform Hawaiʻi’s school meals','School food coordinator or kitchen lead','1475','Scale a recipe, evaluate nutrition and work with procurement rules','Cost a school menu using one local crop. Ask a kitchen manager to review volume and sourcing.','Who approves vendors, kitchen visits and menu changes?','school','policy','02'],
['Cultivate limu with my community','Cultivation technician or pond steward','326','Identify species, measure water conditions and follow local protocols','Ask a practitioner which observations would help. Design a monitoring log before any fieldwork.','Whose permission is needed, and where can I get supervised lab time?','limu','wind','1'],
['Restore a wetland food system','Restoration crew lead or field educator','206','Read water flow, identify invasive species and plan with stewards','Join an invited workday and ask how the crew assesses wetland health.','What access, physical tasks and ongoing commitments does the host require?','land','agro','13'],
['Launch a local food business','Food producer or culinary entrepreneur','510','Calculate margins, forecast demand and source ingredients','Draft a batch budget and ask a grower and a cook to challenge the assumptions.','Which facilities, permits and buyers would a pilot need?','farm','maui','03'],
['Study how farms affect soil','Field researcher or research technician','602','Sample consistently, compare treatments and communicate uncertainty','Propose paired plots and ask a lab supervisor to review a sampling plan.','Is there a supervisor, a field site and funding for repeat visits?','research','agro','132'],
['Change agricultural policy','Policy analyst or community organizer','726','Read legislation, interview stakeholders and assess tradeoffs','Trace a proposal from testimony to decision and draft a brief with a community reviewer.','Which decision is still open and who should review the brief?','policy','policy','2'],
['Improve access to nutritious food','Community nutrition educator or food access coordinator','417','Assess barriers, plan menus and listen to households','Map a distribution route with a food provider and test a menu against available ingredients.','What training does the role require and who can approve outreach?','school','nutrition','02']]
const edges=network.edges, node=id=>network.nodes.find(n=>n.id===id).label
const urls={farm:'https://gofarmhawaii.org/gofarm-training-program/',maui:'https://maui.hawaii.edu/programs/ag',ag:'https://catalog.maui.hawaii.edu/sites/default/files/university-of-hawaii-maui-college-catalog-20242025-9-16-25.pdf#page=94',wind:edges[9].url,scfs:edges[8].url,ba:'https://westoahu.hawaii.edu/wp-content/uploads/docs/catalog/UHWO_Catalog_2026-2027.pdf#page=63',field:edges[13].url,school:edges[17].url,pond:'https://paepaeoheeia.org/volunteer/',limu:'https://kuahawaii.org/limu-hui/',kauai:'https://www.kauai.hawaii.edu/Plant-Biology-Tropical-Agriculture',bank:'https://mauifoodbank.org/volunteer-opportunities/',hilo:'https://hilo.hawaii.edu/chancellor/stories/2021/02/18/alumnus-jake-rodrique/',roy:'https://www.ciachef.edu/cia-bios/roy-yamaguchi/',noa:'https://gms.ctahr.hawaii.edu/gs/handler/getmedia.ashx?dt=2&g=12&moid=73917',albie:'https://www.albiemiles.com/about',faculty:'https://westoahu.hawaii.edu/scfs/about/faculty/',center:edges[20].url}
const programs={
maui:[0,'UH Maui College','AAS · Sustainable Tropical Crop Production','60–62 credits listed for the program','AG 103 · Sustainable Agriculture Systems (2024–25 catalog). Confirm current offering.','maui','ag','Ask about field hours and business electives.'],
wind:[1,'Windward CC','Certificate of Achievement · Agripharmatech, Limu Culture','30 credits including a capstone','AQUA 110 and 110L · Algae cultivation and lab','wind','wind','Check lab attendance, course sequence and capstone supervision.'],
...Object.fromEntries([['policy','SCFS 335 · Politics of Food'],['nutrition','SCFS 340 · Food Sovereignty, Nutrition & Human Well-Being'],['agro','SCFS 310 · Introduction to Agroecology']].map(([id,title])=>[id,[1,'UH West Oʻahu','BA · Social Sciences, Sustainable Community Food Systems','SCFS 490 alone requires at least 120 site hours plus 40 classroom and presentation hours',title,'ba','scfs','Confirm lower-division preparation and practicum site approval.']]))}
const sites=[
[0,'UH Maui College','Campus','Crop production and hands-on agriculture. Check individual class formats.','maui','farm research land',0],
[0,'Maui Food Bank','Community','On-site volunteering. Ask about shifts and physical tasks. School access is separate.','bank','school',7],
[1,'Kapiʻolani CC · Culinary Institute of the Pacific','Campus','The institute worked with Hawaiʻi DOE on school recipes. No learner opening established.','school','school',1],
[1,'UH West Oʻahu','Campus','Food politics, nutrition and agroecology. Fieldwork requires site planning.','scfs','policy school research land farm',6],
[1,'Windward CC','Campus','Algae cultivation with a lab. Check delivery before planning travel.','wind','limu',2],
[1,'Paepae o Heʻeia','Community','Fishpond restoration in person. RSVP required. This is distinct from limu production training.','pond','limu land',2],
[1,'Kākoʻo ʻŌiwi','Community','Heʻeia wetland restoration and kalo work. Listed SCFS site, subject to approval.','field','land farm',3],
[1,'MAʻO Organic Farms','Community','Listed farm practicum partner. Confirm placement and on-site schedule.','field','farm research',0],
[1,'UH Mānoa','Campus','Plant and soil research in Lincoln’s faculty record. Check lab openings directly.','noa','research',5],
[2,'Kauaʻi CC','Campus','Plant Biology and Tropical Agriculture certificate. No limu equivalency established.','kauai','farm research',0],
[3,'UH Hilo · Panaʻewa','Campus','Farm laboratory and apiary in Rodrique’s 2021 account. Current roles unknown.','hilo','farm research',5],
[-1,'GoFarm Hawaiʻi · AgCurious','Online','Free two-hour introduction with registration. Further training involves farms and competitive selection.','farm','farm',0],
[-2,'KUA · The Limu Hui','Community','Participants in an early gathering came from places including Kōloa, Kīpahulu, Molokaʻi and Lānaʻi. This history does not establish local intake.','limu','limu',2]]
const people=[
['Roy Yamaguchi','Cooking & institution building',1,[
['Family ties · Maui','His grandfather ran a tavern and general store on Maui.','roy'],
['1976 · New York','Studied culinary arts at the Culinary Institute of America in Hyde Park.','roy'],
['1984 → 1988','Opened 385 North in Hollywood, then the first Roy’s in Honolulu.','roy'],
['2025 · Oʻahu','As executive director at Kapiʻolani CC’s Culinary Institute of the Pacific, worked with school food staff on local recipes.','school']]],
['Noa Kekuewa Lincoln','Plant science & field education',5,[
['Education · dates unspecified','Environmental engineering BS at Yale and a Stanford PhD in biogeochemistry and social ecology.','noa'],
['2005–08 · overlapping work','Taught ethnobotany at Bishop Museum while also supervising fieldwork at Hawaiʻi CC from 2006 to 2008.','noa'],
['2013–15 → 2015','An adjunct research appointment at Canterbury led into a period of plant and soil research at UH Mānoa.','noa'],
['Research partnership','Ke Ō Mau lists Lincoln and Miles as co-directors.','center']]],
['Albie Miles','Agroecology & food policy',6,[
['Practice · dates unspecified','Worked with UC Santa Cruz’s agroecology center and the UN Food and Agriculture Organization. The sequence is unclear.','albie'],
['2013 · Berkeley','Completed a doctorate in environmental science, policy and management at UC Berkeley.','faculty'],
['Oʻahu · teaching and research','At UH West Oʻahu, connects farm biodiversity research with food systems teaching and policy.','faculty'],
['Across campuses','Shares direction of Ke Ō Mau with Lincoln.','center']]],
['Jake Rodrique','Farming, teaching & research',0,[
['Maui · early fieldwork','Helped restore a loʻi in Waiheʻe and studied agriculture at Lahainaluna.','hilo'],
['Maui → Hawaiʻi Island','Frances Hinton encouraged and funded a first semester at Maui Community College. After a Mānoa rejection, he earned a bachelor’s at UH Hilo.','hilo'],
['Back to school · as a teacher','Taught agriculture at his former high school for two years before returning to graduate study.','hilo'],
['2018–20 · work and study','Attended a vermicompost conference with Norman Arancon. Joined the farm lab’s apiary program with Lorna Tsutsumi in 2019 before finishing his master’s in 2020.','hilo']]]]
