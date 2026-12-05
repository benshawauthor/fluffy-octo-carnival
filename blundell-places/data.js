/* Data for "Bryan Blundell's World: the places". From Ben Shaw, The Slave Trader (Pen & Sword, 2026):
   the narrative, the Event Timeline, Appendix D (voyages 1687–1714) and Appendix E, with the family
   slaving voyages from the Slave Voyages database (slavevoyages.org) as used on the Interactive Voyages page.

   at: [longitude, latitude].  z: how far the map zooms in on this place.  approx: position is approximate.
   kind: 'port' (a place he sailed to or traded with), 'slave' (the slave trade), 'sea' (an event at sea).
   when: the years he was there.  out / home: what was carried there and what was brought away.
   Pictures: a name starting with @ is a file on Wikimedia Commons (shown with its credit);
   a plain name is a picture already on the site, in the folder given by dir (default: the voyages page).
   osm: show a close-up of the modern map (OpenStreetMap). */

const WP = n => 'https://en.wikipedia.org/wiki/' + n;
const VOY = '../blundell-voyages/';
const SLAVE_TAB = '../blundell-voyages/#slave-trade';
const LIV = '../blundell-liverpool/';

const KINDS = {
 port:{name:'Ports and trade', short:'Port'},
 slave:{name:'The slave trade', short:'Slave trade'},
 sea:{name:'Events at sea', short:'At sea'}
};

const PLACES = [
/* ---------------- Home waters ---------------- */
 {id:'liverpool', kind:'port', name:'Liverpool', sub:'Home port, 1674–1756', at:[-2.995,53.405], z:9, osm:.03,
  when:'Born here in 1674. Sailed from the Mersey on almost every voyage, 1687–1714, and traded from his counting house for forty years after.',
  out:'Salt, coal, manufactured goods, textiles and tools for the colonies; provisions from Ireland.',
  home:'Virginia tobacco, West Indies sugar and rum, Russian hemp and flax, and tar by the tens of thousands of barrels.',
  thenImg:'stnicholas', thenDir:'liv', thenCap:'The Tower and Old St Nicholas’s from Mann Island, after Richard Wright, c.1735–65.',
  then:'Liverpool was a small tidal port when Bryan sailed as a cabin boy in 1687. Ships unloaded into flat lighters in the river, and cargoes moved only when the tide allowed. Tobacco and sugar were sold “at the mast”, auctioned from the open hatches before unloading had finished. Blundell helped turn it into something else: in 1715 the world’s first commercial wet dock opened on the Pool, and he rode down to see the first ships enter it. His journals record over 120,000 barrels of tar shipped across the Atlantic in more than a hundred vessels. From 1720 he was concerned in eight or ten ships a year, and from 1721 in ships sailing to Africa.',
  nowImg:'@Liverpool Pier Head from ALbert Dock.jpg', nowCap:'The Pier Head from the Royal Albert Dock.', nowCredit:'Beverley Goodwin, CC BY 2.0',
  now:'The Pool and the Old Dock are under the city now; the dock’s remains can be visited beneath Liverpool ONE. The International Slavery Museum on the Royal Albert Dock tells the story of the trade that Liverpool came to dominate.',
  links:[['Liverpool, then and now',LIV,1],['Voyages from Liverpool',VOY,1],['International Slavery Museum','https://www.liverpoolmuseums.org.uk/international-slavery-museum']]},

 {id:'hoylake', kind:'port', name:'Hoyle Lake', sub:'The anchorage at the mouth of the Dee', at:[-3.18,53.40], z:9, osm:.04,
  when:'1690, and again and again on the way home: 1709, 1710, 1711, 1712.',
  then:'Hoyle Lake, the sheltered water off what is now Hoylake on the Wirral, was where Liverpool ships waited for wind and tide. In November 1690 the Reserve, battered by gales off Holyhead and St David’s Head, crept back here and lay for nearly a month. Homeward, Blundell often anchored here before the last run round the Rock into the Mersey. In March 1711 the dying Major Howe was carried ashore here after the great storm of that February. In 1690 it was also the mustering point for William III’s army bound for Ireland.',
  nowImg:'@Hoylake Lighthouse 1.jpg', nowCap:'The old lighthouse at Hoylake, built to guide ships into the anchorage.', nowCredit:'Rodhullandemu, CC BY-SA 4.0',
  now:'The anchorage has long since silted up. Hoylake is a seaside town, with wide sands at low tide where ships once rode at anchor.',
  links:[['Wikipedia',WP('Hoylake')]]},

 {id:'dublin', kind:'port', name:'Dublin', sub:'Beef, coal and passengers', at:[-6.25,53.345], z:9, osm:.04,
  when:'1688, 1697, 1698, 1700, 1701, 1704, 1709.',
  out:'Coal and passengers from Liverpool.', home:'Salted beef by the barrel, and provisions for the crossing.',
  then:'Dublin was the first stop on many Atlantic voyages. In 1698 the Mulberry carried coal, provisions and nearly seventy passengers across the Irish Sea before sailing on to Virginia. In 1701 the Lever rolled aboard 800 barrels of salted beef here, bound for Barbados. Not every Irish deal paid: in 1699 Blundell “cleared about £100 but left it in Ireland by selling some tobacco to some men that broke”.',
  thenImg:'@The Tholsel (1728).jpg', thenCap:'The Tholsel, Dublin’s guildhall, from Charles Brooking’s map of 1728.', thenCredit:'Public domain',
  nowImg:'@Ha\'penny Bridge over the River Liffey, Dublin - geograph.org.uk - 3974444.jpg', nowCap:'The River Liffey and the Ha’penny Bridge.', nowCredit:'Kevin Williams, CC BY-SA 2.0',
  now:'The quays where Liverpool ships loaded beef line the Liffey in the heart of the city.',
  links:[['Wikipedia',WP('Dublin')]]},

 {id:'derry', kind:'port', name:'Derry', sub:'The siege, 1689', at:[-7.32,55.0], z:8, osm:.05,
  when:'1689, and in 1702 sheltering from a gale.',
  then:'In the summer of 1689 the Reserve carried soldiers for the relief of besieged Derry, and her crew lay at anchor off the town for two months. Bryan was fourteen. Thirteen years later, in October 1702, the Lever ran into Lough Foyle for shelter from fierce north-westerly gales before fighting her way out past Inishtrahull into the Atlantic.',
  thenImg:'derry', thenCap:'The Siege of Derry, from British Battles on Land and Sea (1873).',
  nowImg:'@Cannons, Derry city walls (geograph 7092724).jpg', nowCap:'Cannon on Derry’s city walls.', nowCredit:'N Chadwick, CC BY-SA 2.0',
  now:'Derry’s walls survived the siege and still circle the old city, complete. You can walk the whole circuit.',
  links:[['Wikipedia',WP('Siege_of_Derry')]]},

 {id:'belfast', kind:'port', name:'Belfast and Carrickfergus', sub:'Provisions for the sugar islands', at:[-5.85,54.68], z:8, osm:.12,
  when:'1695, 1708, 1710, 1711, 1712.',
  out:'Coal from Liverpool.', home:'Beef, herring, butter, tongues, pork, tallow and oats for Barbados.',
  then:'Belfast Lough was the place to load Irish provisions for the West Indies. In the autumn of 1710 the Cleveland lay wind-bound in Carrickfergus Lough for nearly a month. She discharged about 120 tons of Liverpool coal, then took in 1,650 barrels of beef and herring, 1,200 firkins of butter and 160 barrels of tongues, pork, tallow and “groots”. In 1708 Blundell took on a group of Quaker passengers here, probably settlers bound for the Chesapeake.',
  nowImg:'@Carrickfergus Castle Northern Ireland.jpg', nowCap:'Carrickfergus Castle, which Blundell’s ships passed at anchor in the lough.', nowCredit:'Sarah Samoraj, CC BY-SA 3.0',
  now:'Carrickfergus Castle still guards the north shore of Belfast Lough.',
  links:[['Wikipedia',WP('Carrickfergus')]]},

 {id:'cork', kind:'port', name:'Cork and Kinsale', sub:'Salt beef, butter and a safe harbour', at:[-8.4,51.78], z:8, osm:.18,
  when:'Cork: 1710, 1712, 1714, 1718. Kinsale: 1705, 1708.',
  out:'Salt from Liverpool.', home:'Beef, pork, herring, butter and biscuit for Barbados.',
  then:'Cork was the larder of the Atlantic. On his last voyages Blundell loaded beef, pork, herring and butter here for Barbados, and once rode into the town on horseback to buy rock salt. In 1718 the Cleveland was fitted out at Cork for the voyage to Madagascar. Kinsale, along the coast, was a refuge. In January 1708, after twenty-five days at sea with the new Cleveland leaking and her pumps worked day and night, the coast of Ireland came into view and she limped into Kinsale. Blundell thought that a little longer at sea and they might not have survived.',
  thenImg:'@Veroveringen van Cork en Kinsale, 1690 In Nemen van Corck Ver Overing van Kinsalen (titel op object), RP-P-OB-82.728.jpg', thenCap:'The taking of Cork and Kinsale, 1690. Dutch print.', thenCredit:'Rijksmuseum, CC0', tall:true,
  nowImg:'@Kinsale Harbour - geograph.org.uk - 5820431.jpg', nowCap:'Kinsale harbour.', nowCredit:'David Dixon, CC BY-SA 2.0',
  now:'Kinsale is a harbour town at the mouth of the Bandon river. Charles Fort, built in the late 17th century, still overlooks the harbour the Cleveland limped into.',
  links:[['Wikipedia: Kinsale',WP('Kinsale')],['Wikipedia: Cork',WP('Cork_(city)')]]},

 {id:'stdavids', kind:'sea', name:'Storm off St David’s Head', sub:'November 1690', at:[-5.6,51.95], z:7, approx:true,
  when:'November 1690, the Reserve, outward bound for Virginia.',
  then:'Days out of Liverpool on his first voyage to Virginia, the Reserve was caught by westerly gales off Holyhead and driven toward St David’s Head. The mainsheets and main tack gave way, the foresheet blocks split, and for a time it seemed she would be driven ashore. For days she tacked north and south, sighting the Isle of Man and Holyhead again and again, before taking refuge at Hoyle Lake, barely a few miles from home. She did not clear Ireland until Christmas Day.',
  thenImg:'squall', thenCap:'Willem van de Velde the Younger, A Ship on the High Seas Caught by a Squall, c.1680.',
  nowImg:'@St David\'s Head-by-Cered.jpg', nowCap:'St David’s Head, Pembrokeshire.', nowCredit:'Cered, CC BY-SA 2.0',
  links:[]},

 {id:'london', kind:'port', name:'London', sub:'The Pool, Deptford and Greenwich', at:[-0.05,51.5], z:9, osm:.06,
  when:'1688, 1694–95, 1713, 1714.',
  home:'Sugar, cotton and ginger from Barbados.',
  then:'As a boy of thirteen Bryan came up the Thames on the Reserve in 1688 into the Pool of London, the crowded stretch between London Bridge and Limehouse, where cargoes were landed at the legal quays and Billingsgate rang with traders’ cries. Years later he brought the Cleveland to London with Barbados sugar. In May 1713 he landed at Greenwich and moored at Deptford, only to find sugar had fallen from 40d to 30d a pound. His last voyage ended at Deptford in June 1714. He “went down – by land – to Liverpool”, and never commanded a ship again.',
  thenImg:'@Robert Dodd (1748-1815) - Shipping in the Pool of London - BHC1879 - Royal Museums Greenwich.jpg', thenCap:'Robert Dodd, Shipping in the Pool of London, late 18th century.', thenCredit:'Royal Museums Greenwich, public domain',
  nowImg:'@Pool of London and Tower Bridge - geograph.org.uk - 370861.jpg', nowCap:'The Pool of London and Tower Bridge.', nowCredit:'Stephen Williams, CC BY-SA 2.0',
  now:'The Pool of London is quiet water now. Deptford and Greenwich, where the Cleveland discharged her sugar, are a short walk apart along the Thames Path.',
  links:[['Wikipedia: Pool of London',WP('Pool_of_London')]]},

 {id:'plymouth', kind:'port', name:'Plymouth', sub:'Stranded with the fleet, 1704', at:[-4.14,50.36], z:9, osm:.06,
  when:'August to October 1704.',
  then:'In August 1704 the Virginia convoy, with the Lever among it, put into Plymouth after facing down a French squadron off the Western Approaches. Northerly winds then held the fleet there for two months. While he waited, on 19 September, his wife Samuela died in Liverpool. Only one of their four children, Hannah, had survived infancy. The news would have reached him days later, and there was nothing he could do.',
  nowImg:'@Plymouth Sound from the Hoe - geograph.org.uk - 583683.jpg', nowCap:'Plymouth Sound from the Hoe.', nowCredit:'Kate Jewell, CC BY-SA 2.0',
  now:'Plymouth Sound, where the convoy lay, is still one of the great anchorages of England.',
  links:[['Wikipedia',WP('Plymouth_Sound')]]},

 {id:'convoy1704', kind:'sea', name:'The French squadron', sub:'3 August 1704', at:[-7.6,49.4], z:6, approx:true,
  when:'3 August 1704, the Lever, homeward bound in the Virginia convoy.',
  then:'Near the end of the crossing, a squadron of ten large French ships was sighted astern, bearing down under full sail. The commodore formed a line of battle from his four men-of-war and the best-armed merchantmen. Many of the merchant ships had been newly scraped, and in the morning haze they gleamed like warships. The French held off, measured their odds and turned away. One French historian later wrote of a “lucky fog” that saved them “from fifteen English men-of-war”. The fleet reached Plymouth the next day.',
  thenImg:'@Peter Monamy (1681-1749) - A Naval Engagement between an English Ship and Barbary Ships (after Willem van de Velde II) - 353049 - National Trust.jpg', thenCap:'Peter Monamy, A Naval Engagement, early 18th century.', thenCredit:'National Trust, public domain',
  links:[]},

 {id:'stmalo', kind:'port', name:'St Malo and Dinan', sub:'A prisoner of war, 1706–07', at:[-2.03,48.55], z:9, osm:.16,
  when:'November 1706 to January 1707.',
  then:'In November 1706 a French privateer took the Lever and her cargo of tobacco. Blundell and his nineteen-man crew were landed at St Malo and marched into what he called a “nasty stinking prison”. After one night they were moved inland to Dinan, a quieter Breton town. There, with credit at large, he rented quarters for all his men, paid for their beds at 4 pence a night, and supplied meat, drink and new clothes. He watched the French at worship and admitted their piety “far exceeded us”. In mid-January he left on a crowded boat of 80 tons with 540 aboard, landing at Weymouth. The capture cost him £800.',
  thenImg:'@Le Port De S.t Malo Vu devant S.t Servan en face de l\'Éperon, 1776.jpg', thenCap:'The port of St Malo. Engraving after Nicolas Ozanne, 1776.', thenCredit:'Public domain',
  nowImg:'@Dinan Port on Rance River.jpg', nowCap:'The port of Dinan on the Rance, below the old town.', nowCredit:'GrahamBould, public domain',
  now:'Dinan’s walled medieval town still stands above the river Rance, much as the prisoners of 1706 would have known it. St Malo’s walled town was rebuilt after the bombardment of 1944.',
  links:[['Wikipedia: Dinan',WP('Dinan')],['Wikipedia: Saint-Malo',WP('Saint-Malo')]]},

 {id:'capture1706', kind:'sea', name:'Taken by a privateer', sub:'November 1706', at:[-11,48.6], z:6, approx:true,
  when:'November 1706, the Lever, homeward bound from Virginia.',
  then:'The Lever sailed home in “the greatest fleet that ever went out of Virginia”: 230 ships. A storm in early November scattered it. One night the commodore changed course without the promised signal of guns and lights, and Blundell’s group of about twenty ships was left behind. Then the wind died. Out of the haze a French privateer came under full sail and took five ships in quick succession, the Lever among them, with 2,300 hogsheads of tobacco between them, worth over £50,000. No shot was fired. The calm had sealed their fate.',
  thenImg:'harbor', thenCap:'Harbor at Sunset, follower of Claude Lorrain, late 17th century.',
  links:[['St Malo and Dinan','#stmalo',2]]},

 {id:'lisbon', kind:'port', name:'Lisbon', sub:'Wine, corkwood and a bad voyage', at:[-9.14,38.70], z:8, osm:.06,
  when:'1717 (the Cleveland, after Blundell had left the sea).',
  home:'“A few pipes of wine and some corkwood.”',
  then:'In 1717 the Cleveland came home from Lisbon with “a few pipes of wine and some corkwood” and a loss of £800. “A bad voyage,” Blundell wrote. Peace had brought French and Dutch ships back to Lisbon, undercutting English prices. It was this loss that set him and his partners round the table to decide what to do with the ship. Their answer was Madagascar.',
  nowImg:'@Lisbon, Terreiro do Paço Harbour, Pombaline Lisbon, Tagus river.jpg', nowCap:'Lisbon’s waterfront on the Tagus.', nowCredit:'Eduardo (Goody), CC BY-SA 4.0',
  now:'The Lisbon the Cleveland knew was largely destroyed by the earthquake of 1755 and rebuilt around the great riverside square of Terreiro do Paço.',
  links:[['Madagascar','#madagascar',2]]},

/* ---------------- The north ---------------- */
 {id:'bergen', kind:'port', name:'Bergen', sub:'A first voyage north, 1692', at:[5.32,60.39], z:8, osm:.05,
  when:'March to May 1692. The Cleveland also crossed to Norway for timber in 1714.',
  home:'Timber.',
  then:'In the spring of 1692 the Reserve, under her new master William Webster, made a short voyage from Liverpool to Bergen in Norway and back. It was, as the book puts it, a short interlude before the greater opportunity and risk of the sugar islands. Norway mattered to Liverpool for timber, and in 1714, after Blundell retired from the sea, the Cleveland crossed there again for a cargo of it.',
  thenImg:'@Bergen Lungegården 1740.jpg', thenCap:'Bergen about 1740.', thenCredit:'Public domain', tall:true,
  nowImg:'@Bergen Bryggen 2986.jpg', nowCap:'Bryggen, the old Hanseatic wharf at Bergen.', nowCredit:'Anna Anichkova, CC BY-SA 3.0',
  now:'Bryggen, the wooden merchant wharf on Bergen’s harbour, is a World Heritage Site.',
  links:[['Wikipedia: Bryggen',WP('Bryggen')]]},

 {id:'whitesea', kind:'sea', name:'Tempest in the White Sea', sub:'September 1709', at:[41.5,66.6], z:6, approx:true,
  when:'11–12 September 1709, the Cleveland, homeward bound from Archangel.',
  then:'The day after leaving Archangel the wind backed easterly and rose. By dawn the Cleveland faced a tempest: “It was the most terrible gale I ever was in.” She lay with her lee side under water, the sea surging across her hatches. They threw overboard spars, loose timber and two guns, struck the main-topmast, and the fore-topmast snapped and went over the side. Snow began to fall. Had the wind come from any other quarter, she would have been driven onto the frozen shore at the narrow mouth of the White Sea. Two years later Christopher Bassnett reminded him from the pulpit: “God spoke to you in a Storm, and a very terrible one too.”',
  thenImg:'maparchangel', thenCap:'A New Chart for the Whale Fishery and the Archangel-Traders, Laurie and Whittle, 1796.',
  nowImg:'@White sea 04.jpg', nowCap:'The White Sea.', nowCredit:'Atiliara2012, CC BY-SA 4.0',
  links:[]},

 {id:'archangel', kind:'port', name:'Archangel', sub:'Fire and ice, 1709–1713', at:[40.54,64.55], z:8, osm:.08,
  when:'Three voyages: 1709, 1711 and 1713.',
  out:'Freight for Josiah Gartside, a Rochdale merchant.', home:'Hemp, flax, linen, yarn, oil and hides: rope, sails and leather for the fleets.',
  then:'Archangel, at the mouth of the Northern Dvina on the White Sea, was locked in ice for much of the year and burst into life each summer with its great fair. Ships waited at the Bar for pilots, then worked 30 miles upriver. On his first night there, in August 1709, Blundell woke at 1 am to a red sky. Over a hundred wooden houses burned. “Had not the factories been built of brick,” he wrote, “it had consumed all the town.” At Solombala, across the river, the Cleveland took on sixty bales of hemp, twenty of linen and rolls of hides. He found the merchants “very active and cunning and knavishly false”. On his later voyages he crossed the Bar without a pilot to beat the ice.',
  thenImg:'archangel', thenCap:'View of Archangel in 1701, from Cornelis de Bruyn’s Travels into Muscovy (1737).',
  nowImg:'@Gostiny Dvor Arkhangelsk.jpg', nowCap:'The Gostiny Dvor, the brick and stone trading houses whose walls stopped the fire in 1709.', nowCredit:'Sasha Krotov, public domain',
  now:'Arkhangelsk is a city of some 300,000 people. The stone Gostiny Dvor, built in the 1660s–80s after an earlier fire, still stands on the Dvina embankment and is now a museum.',
  links:[['Wikipedia',WP('Arkhangelsk')]]},

/* ---------------- The Atlantic ---------------- */
 {id:'leak1707', kind:'sea', name:'The longest twenty-five days', sub:'December 1707 – January 1708', at:[-30,48.5], z:5, approx:true,
  when:'December 1707 to January 1708, the Cleveland’s first crossing.',
  then:'The new Cleveland sprang a leak off Cape Henry. At first the pumps were worked every two hours, then every hour, then without pause. The leak was low and far aft, impossible to reach. The Saturday before Christmas a hard gale came near to breaking them; fifteen hogsheads of tobacco went over the side. His cousin urged him to throw out the rest. “I was not for doing that,” he wrote, “whilst we could keep her free with our pumps.” In one last storm it took four men at once to keep the water down, and the pump-leathers were wearing out. After twenty-five days Ireland came into view.',
  thenImg:'squall', thenCap:'Willem van de Velde the Younger, A Ship on the High Seas Caught by a Squall, c.1680.',
  links:[['Cork and Kinsale','#cork',2]]},

 {id:'storm1711', kind:'sea', name:'The great storm', sub:'23 February 1711', at:[-38,42], z:5, approx:true,
  when:'23 February 1711, the Cleveland, homeward from Barbados.',
  then:'On the night of 23 February the storm broke suddenly. Sails were struck, yards brought down, and the men lashed to the rigging. In the flashes of lightning the ship climbed wave after wave and plunged into the troughs. Among the passengers was Major Howe, a former officer going home from Barbados. He stayed below in Blundell’s roundhouse and “was never rightly himself afterwards”. Carried ashore at Hoyle Lake, he died eight days later, and Blundell buried him in Liverpool at his own expense.',
  thenImg:'distress', thenCap:'Ludolf Bakhuizen, Ships in Distress off a Rocky Coast, 1667.',
  links:[]},

 {id:'fire1691', kind:'sea', name:'Fire in the convoy', sub:'June 1691', at:[-62,38.5], z:5, approx:true,
  when:'June 1691, the Reserve, homeward from Virginia in a convoy of 130 ships.',
  then:'Days after leaving Cape Henry a thunderstorm tore through the convoy and a lightning strike took the mainmast of a small pink. Three days later, at 1 pm, a flyboat carrying 1,000 hogsheads of tobacco caught fire. The flames began aft and the ship smouldered through the afternoon; by evening the fire flared up and burned all night. No one could go near her. By sunrise she was gone, with no trace of wreckage or survivors. Bryan, sixteen, wished he would “never see the like again”.',
  thenImg:'fleet', thenCap:'A great fleet in sailing order: William of Orange’s fleet, November 1688. Dutch engraving.',
  links:[]},

 {id:'ice', kind:'sea', name:'Ice off the Banks', sub:'1698 and 1700', at:[-49.5,45.5], z:5, approx:true,
  when:'May 1698 (the Mulberry), June 1700, and May 1707 (the Endeavour).',
  then:'Homeward in May 1698, off the Banks of Newfoundland, the crew caught cod in icy seas. Then the fog thinned: “We came past several great islands of ice… we counted 20 islands all round us, very dangerous things they are.” Two years later ice closed in again, slabs drifting south from the Banks, some higher than the deck. Not far from here, in May 1707, a young sailor, Thomas Haddock, on his first voyage, was flung from the maintop into the sea. Blundell threw him the main-brace, but he could not grasp it.',
  nowImg:'@Newfoundland Iceberg just off Exploits Island.jpg', nowCap:'An iceberg off Newfoundland.', nowCredit:'Shawn from Airdrie, CC BY-SA 2.0',
  links:[]},

 {id:'bermuda', kind:'sea', name:'Breakers off Bermuda', sub:'January 1699', at:[-64.6,32.4], z:8, osm:.25,
  when:'January 1699, the Mulberry, outward bound for Virginia.',
  then:'Weeks of north-west winds had pushed the Mulberry far off course without anyone knowing. One clear January night, under a bright moon, Blundell saw the water had turned white. “Looking upon the lee bow, saw land, which startled us, not thinking but we had been a good way to the westward of Bermudas.” Breakers were seen ahead. He called all hands to turn the ship, and the lead found only 12 fathoms. “But blessed be the Lord we was upon the clear side of the Island.” From any other direction they might have struck the reefs before ever seeing land.',
  nowImg:'@Bermuda-Harbour and Town of St George.jpg', nowCap:'St George’s harbour, Bermuda.', nowCredit:'Aodhdubh, CC BY 2.5',
  links:[['Wikipedia',WP('Bermuda')]]},

/* ---------------- The Chesapeake ---------------- */
 {id:'capes', kind:'port', name:'Cape Henry and the James River', sub:'Landfall, and the tobacco convoys', at:[-76.2,36.95], z:9, osm:.3,
  when:'Every Virginia voyage, 1690–1708.',
  then:'Cape Henry was the first sight of Virginia: “a low, dark line where sea met sky.” Here and in the James River the tobacco fleets gathered to sail home under naval escort: 130 ships in 1691, 140 in 1697, around 160 in 1704, and 230 in 1706. In 1702, with war coming, an embargo kept every ship in the bay. Blundell posted a £2,000 bond, then waited off the Capes with his lights out. At dusk he set all sail and ran out close along the Eastern Shore, past two Royal Navy men-of-war, and reached Liverpool two weeks ahead of the fleet.',
  thenImg:'sloops', thenCap:'Sloops on the York River, Virginia, after a drawing of 1755.',
  nowImg:'@Cape Henry Lighthouses (1881 left, 1792 right).jpg', nowCap:'The old (1792) and new (1881) lighthouses at Cape Henry.', nowCredit:'PumpkinSky, CC BY-SA 3.0',
  now:'The first Cape Henry lighthouse was built in 1792, long after Blundell’s time. It still stands beside its successor at Fort Story, Virginia Beach.',
  links:[['Wikipedia',WP('Cape_Henry')]]},

 {id:'easternshore', kind:'port', name:'Virginia’s Eastern Shore', sub:'Pungoteague, Nassawadox and Hungars', at:[-75.85,37.62], z:9, osm:.12,
  when:'1691, 1697, 1698–99, 1700–01, 1704, 1707.',
  out:'English textiles, tools and manufactured goods; a few indentured servants.', home:'Tobacco: Orinoco from the lowland Eastern Shore.',
  then:'In February 1691 the Reserve worked into Chesconessex Creek, and Bryan stepped ashore in the New World for the first time. There were no towns: plantations ran down to the creeks, and shallops and canoes carried hogsheads of 400 to 800 pounds out to the ships. On his first voyage as master in 1697, with tobacco short, he and his cousin set up trading posts at Pungoteague and Nassawadox and bought 150 hogsheads at a steep 9s 6d a hundredweight, loading 250 in the end. He sold two indentured servants on arrival for £44. In 1707 he “rested amongst my old friends”, probably at Hungars, where his cousin Thomas Preeson had a plantation. The tobacco he loaded was more and more likely to have been grown by enslaved people.',
  thenImg:'virginia1670', thenCap:'Enslaved Africans working in Virginia, 1670. Artist unknown.',
  nowImg:'@St. George\'s Church, State Route 178, Pungoteague, Accomack County, VA.jpg', nowCap:'St George’s Church, Pungoteague, built in 1738.', nowCredit:'Historic American Buildings Survey, public domain',
  now:'Pungoteague is a small village on Virginia’s Eastern Shore, between the Chesapeake and the Atlantic.',
  links:[['Wikipedia',WP('Eastern_Shore_of_Virginia')]]},

 {id:'hobbshole', kind:'port', name:'Hobb’s Hole and the Rappahannock', sub:'Now Tappahannock', at:[-76.86,37.93], z:9, osm:.12,
  when:'1694, 1702–03, 1707, 1708.',
  out:'Rum from Barbados; English goods.', home:'Tobacco, 150 hogsheads and more a voyage.',
  then:'In 1694 the Amety sailed about 70 miles up the Rappahannock to Hobb’s Hole, a small river port named for its deep anchorage in midstream. Bryan, her second mate, spent three weeks ashore storing and arranging cargo while tobacco sold at “8s 4d per hogshead”. On the Lever in 1702 he sold his Barbados rum along the river and bought around 150 hogsheads. That winter he took out a licence to trade and set up a store at Mrs Heales’s tavern. The Cleveland loaded on the Rappahannock in 1707 and 1708.',
  thenImg:'sloops', thenCap:'Sloops on the York River, Virginia, after a drawing of 1755.',
  nowImg:'@Tappahannock, Virginia.JPG', nowCap:'Tappahannock, on the Rappahannock River.', nowCredit:'Mojo Hand, CC BY-SA 3.0',
  now:'Hobb’s Hole was renamed Tappahannock in 1705, from an Algonquian name. It is the county town of Essex County, Virginia.',
  links:[['Wikipedia',WP('Tappahannock,_Virginia')]]},

 {id:'wye', kind:'port', name:'Maryland: the Wye and the Choptank', sub:'Where the Cleveland capsized', at:[-76.18,38.86], z:9, osm:.12,
  when:'1705, 1706, 1707.',
  home:'Tobacco: 400 hogsheads in three weeks in 1706.',
  then:'In 1705 Blundell loaded at Choptank in Maryland. In 1706 he took a sloop up the bay to the Wye River and found tobacco plentiful and imported goods scarce, and within three weeks had 400 hogsheads. In August 1707 he had the brand-new Cleveland heaved down on her side in the Wye to check her colonial-built hull. Water poured in, the toggles gave way, and “down went the ship”. A month of repairs followed. To raise her, more than 300 people came to the riverbank, paid with a slaughtered bullock, 50 gallons of rum and barrels of beer, and by torchlight at 11 pm she came upright. The sinking showed up her “many ill places”. Blundell believed it had saved her.',
  thenImg:'philadelphia', thenCap:'The Philadelphia waterfront and shipyards, W. Birch & Son, 1800.',
  now:'The Wye is a quiet tidal river on Maryland’s Eastern Shore, among farms and creeks.',
  links:[['Wikipedia',WP('Wye_River_(Maryland)')]]},

 {id:'philadelphia', kind:'port', name:'Philadelphia', sub:'Where the Cleveland was built', at:[-75.14,39.95], z:9, osm:.05,
  when:'1706, 1707, and a brigantine ordered in 1708–09.',
  out:'English goods: £650 sold in seventeen days to pay for the build.',
  then:'In 1706 Blundell rode north from the Chesapeake to Philadelphia, a town scarcely thirty years old, its quays alive with carpenters, caulkers and rope-makers. Money was short, so he turned goods into a ship: a vessel 74 feet in the keel and 26 across the beam, at £15 12s a ton, with ironwork he would send himself. He named her the Cleveland after his partner John Cleveland. In June 1707 he found her still on the stocks, set his own men to work, and launched her ten days later. She leaked, and was hauled out again by winch and horse. In August she sailed at last: “The ship works very well.”',
  thenImg:'philadelphia', thenCap:'The Philadelphia waterfront and shipyards, W. Birch & Son, 1800.',
  nowImg:'@Philadelphia from the Delaware River.jpg', nowCap:'Philadelphia from the Delaware River.', nowCredit:'Abhiram Juvvadi, CC BY-SA 4.0',
  now:'The shipyards have gone from the Delaware waterfront. Penn’s Landing, on the old waterfront, is named for William Penn’s arrival in 1682.',
  links:[['Wikipedia',WP('Philadelphia')]]},

/* ---------------- The West Indies ---------------- */
 {id:'barbados', kind:'port', name:'Barbados', sub:'Bridgetown and Carlisle Bay', at:[-59.62,13.1], z:8, osm:.12,
  when:'As a cabin boy in 1688; as master in 1701, 1710, 1710–11, 1712, 1713 and 1714. Later, ships he invested in landed captives here.',
  out:'Irish beef, butter, cheese, herring, soap and candles.', home:'Sugar, rum, molasses, cotton, ginger and lime juice.',
  then:'Barbados was where Bryan, aged thirteen, first saw slavery: the fields of cane climbing the hills, the enslaved at work from dawn, people sold from the decks and waterfront yards. He came back many times as master. In 1701 he paid the Powder Office its tax in gunpowder, sold beef, butter, cheese, soap and candles, sold his own joiner for £33, and bought 1,450 gallons of rum. Later voyages traded Irish beef for sugar at prices he noted carefully. In 1711 every fort on the island fired a salute as he sailed from Spickles Road with planter passengers. From 1727, ships in which he invested landed hundreds of enslaved Africans here.',
  thenImg:'bridgetown', thenCap:'A Prospect of Bridge Town in Barbados, Samuel Copen, engraved by Johannes Kip, 1695.',
  nowImg:'@The Careenage, Bridgetown, Barbados.jpg', nowCap:'The Careenage, Bridgetown, about 1848.', nowCredit:'Percy William Justyne, public domain', nowLabel:'Later',
  now:'Bridgetown and its Garrison are a World Heritage Site. Barbados became independent in 1966 and a republic in 2021.',
  slave:'Ships in which the database names Bryan Blundell as an investor landed people here in 1727 (twice), 1728, 1752, 1754 and 1755.',
  links:[['The slave trade map',SLAVE_TAB,1],['Wikipedia',WP('Bridgetown')]]},

 {id:'battle1710', kind:'sea', name:'Beating off a privateer', sub:'Early 1710', at:[-55,14.3], z:6, approx:true,
  when:'Early 1710, the Cleveland, outward bound for Barbados.',
  then:'Alone after the convoy scattered, the Cleveland was followed through a night by a brigantine flying neutral colours. Blundell cleared for action. At about 2 pm the stranger opened fire, closed to musket range and clapped alongside to board, smashing one of the quarter galleries. “We plied him so well with our small arms,” Blundell wrote, “that we prevented him from entering any man.” The brigantine drew off. One of his men was killed. In Barbados he heard that the French had lost thirty dead or wounded.',
  thenImg:'@Peter Monamy (1681-1749) - A Naval Engagement between an English Ship and Barbary Ships (after Willem van de Velde II) - 353049 - National Trust.jpg', thenCap:'Peter Monamy, A Naval Engagement, early 18th century.', thenCredit:'National Trust, public domain',
  links:[['Barbados','#barbados',2]]},

 {id:'bedford', kind:'sea', name:'Chased by the Bedford', sub:'May 1710', at:[-56,24], z:5, approx:true,
  when:'May 1710, the Cleveland, homeward from Barbados.',
  then:'Near the latitude of Antigua a large ship shadowed the Cleveland through the night. Then more sails appeared, fourteen in all, and a great warship broke from them, flying English colours, fired a shot, struck them and raised the French ensign. Believing capture certain, Blundell’s men changed their clothes, ready for prison. He threw two forward guns overboard to gain speed. At pistol-shot range the French flag came down and the red ensign went up: she was the Bedford, a 60-gun English man-of-war that had lost the convoy she was meant to protect.',
  thenImg:'fleet', thenCap:'A great fleet in sailing order: William of Orange’s fleet, November 1688. Dutch engraving.',
  links:[]},

 {id:'battle1710b', kind:'sea', name:'Night fight off Barbados', sub:'November 1710', at:[-58.9,13.6], z:9, approx:true,
  when:'Late November 1710, the Cleveland, two hours from Barbados.',
  then:'At 2 am, as the moon rose and the crew sighted land, a privateer closed on their broadside. A running fight followed, then the enemy clapped aboard to board. Blundell’s men in the fighting tops fired down with muskets and grenades. A great gun struck between two of the Cleveland’s cannon and broke a man’s legs. Every brace was shot away. In the end the enemy’s cheers turned to “mumbles and groans”, and he tore free of a grappling iron and sheered off. Two of Blundell’s men died and four were wounded. The Cleveland anchored in Carlisle Bay at 9 am.',
  thenImg:'@Peter Monamy (1681-1749) - A Naval Engagement between an English Ship and Barbary Ships (after Willem van de Velde II) - 353049 - National Trust.jpg', thenCap:'Peter Monamy, A Naval Engagement, early 18th century.', thenCredit:'National Trust, public domain',
  links:[['Barbados','#barbados',2]]},

 {id:'montserrat', kind:'port', name:'Montserrat', sub:'Six months waiting for sugar', at:[-62.19,16.71], z:8, osm:.15,
  when:'December 1692 to June 1693, and briefly in 1701.',
  out:'Beef at £3 a barrel; soap and candles at up to 12 pence a pound.', home:'Sugar.',
  then:'The Reserve reached Montserrat in December 1692, with Bryan, now seventeen, her second mate. He saw “a very high island” with four or five hills, the volcanic spine that made its soils so rich. Prices were good, but sugar was scarce so early in the season, and the Reserve lay at Montserrat for six months waiting to fill her hold. When she sailed she leaked so badly that the pumps were worked twice every half-hour. He noted, too, that sailors sick for months were “put ashore with his goods and so left there”.',
  thenImg:'@Vüe du bourg et moüillage sous le vent de Monsarat - btv1b53103769p.jpg', thenCap:'The town and anchorage of Montserrat. French drawing, 17th or 18th century.', thenCredit:'Bibliothèque nationale de France, public domain',
  nowImg:'@Soufriere Hills.jpg', nowCap:'The Soufrière Hills volcano, Montserrat.', nowCredit:'Public domain',
  now:'Since 1995 eruptions of the Soufrière Hills volcano have buried the old capital, Plymouth, and left the south of the island an exclusion zone.',
  links:[['Wikipedia',WP('Montserrat')]]},

 {id:'nevis', kind:'port', name:'Nevis and St Kitts', sub:'Fever, sugar and the first slaving voyages', at:[-62.6,17.2], z:8, osm:.2,
  when:'December 1701. Later, ships he invested in landed captives here: 1722, 1724 and 1748.',
  out:'Irish beef.', home:'Four hogsheads of sugar and five of molasses, in 1701.',
  then:'The Lever reached Nevis in December 1701. Blundell paid his respects to the lieutenant-governor and took advice from Solomon Israel, a Jewish merchant, who warned him beef prices would fall. Then fever came aboard. One man died, and Blundell himself was bled and sweated in his cabin: “and bless the Lord I am better.” He sailed on Boxing Day, carrying to Virginia, as he recorded, “a passenger, one Thomas Creasey and his negroes”. Twenty years later Nevis received his first completed slaving voyage: the Martha landed 114 people here in 1722, and the Jane and Ellen 131 in 1724.',
  thenImg:'@Nevis historical map - 01.jpg', thenCap:'Map of Nevis, 1764.', thenCredit:'Library of Congress, public domain', tall:true,
  nowImg:'@Nevis Peak, Nevis - panoramio.jpg', nowCap:'Nevis Peak.', nowCredit:'David Broad, CC BY 3.0',
  now:'Nevis and St Kitts became an independent federation in 1983.',
  slave:'The Martha (1722) and the Jane and Ellen (1724) landed people at Nevis; the Duke of Cumberland landed 197 at St Kitts in 1748.',
  links:[['The slave trade map',SLAVE_TAB,1],['Wikipedia',WP('Nevis')]]},

 {id:'jamaica', kind:'slave', name:'Jamaica', sub:'Kingston', at:[-76.8,17.97], z:7, osm:.15,
  when:'1733, 1750, 1753, 1755 (his ships; he did not sail there himself).',
  then:'Blundell never traded at Jamaica as a mariner, but his ships later did. In 1733 the Jonathan took forty enslaved Africans aboard in Jamaica and landed thirty-nine in the Lower James River, in Virginia, where he had long traded with planters such as Robert “King” Carter. In the 1750s the family ship Duke of Cumberland landed captives at Jamaica three times. In 1753 she left the Gold Coast with 429 people; only 350 survived to be landed at Kingston.',
  thenImg:'@View of Port Royal and Kingston Harbours, Jamaica Wellcome L0063043.jpg', thenCap:'Port Royal and Kingston harbours, Jamaica.', thenCredit:'Wellcome Collection, CC BY 4.0',
  slave:'Database voyages naming Bryan Blundell that landed people in Jamaica: 1750, 1753, 1755. The Jonathan (1733) carried people from Jamaica to Virginia.',
  links:[['The slave trade map',SLAVE_TAB,1],['Wikipedia',WP('Kingston,_Jamaica')]]},

/* ---------------- Africa ---------------- */
 {id:'gambia', kind:'slave', name:'The Gambia', sub:'James Island fort', at:[-16.36,13.32], z:6.5, osm:.15,
  when:'1752 (his ship Elizabeth).',
  then:'The River Gambia was one of the places on the West African coast where Blundell invested in slaving voyages. Britain held a fort on James Island, in the river mouth, from the 1660s. In 1752 the Elizabeth, in which the database names Blundell as an investor, took 150 people aboard in the Gambia; 130 survived to be landed in Virginia. Five voyages of the wider family are recorded from the Gambia.',
  thenImg:'@Sketch of James Island, Gambia.png', thenCap:'James Island fort in the River Gambia, from Francis Moore’s Travels into the Inland Parts of Africa, 1738.', thenCredit:'Public domain',
  nowImg:'@Kunta Kinteh Island seen from Albadar beach.jpg', nowCap:'Kunta Kinteh Island (James Island) from the shore at Albreda.', nowCredit:'Kenneth Aitchison, CC BY-SA 4.0',
  now:'James Island was renamed Kunta Kinteh Island in 2011. With the nearby sites of the slave trade it is a UNESCO World Heritage Site.',
  slave:'Recorded voyage: Elizabeth, 1752. 150 embarked, 130 landed in Virginia.',
  links:[['The slave trade map',SLAVE_TAB,1],['UNESCO',"https://whc.unesco.org/en/list/761/"]]},

 {id:'sierraleone', kind:'slave', name:'Sierra Leone', sub:'Bunce Island', at:[-13.04,8.57], z:6.5, osm:.12,
  when:'1721 (probably), 1727, 1728.',
  then:'The Martha, Blundell’s first completed slaving voyage, reached the African coast, likely Sierra Leone, on the last day of September 1721. Captain Thomas Lady bought 142 men, women and children one by one; twenty-eight died on the crossing to Nevis. The Good Intention twice took people from the Sierra Leone estuary for Blundell and his partners: 226 in 1727 and 189 in 1728, landing 204 and 170 in Barbados. Bunce Island, in the estuary, was among the most important British slave-trading posts in West Africa, where captives were held, branded and recorded before being taken out to the ships.',
  thenImg:'@Bunce Island north-west.JPG', thenCap:'Bunce Island, about 1727.', thenCredit:'Public domain',
  nowImg:'@Bunce Island 1805.jpg', nowCap:'Bunce Island, from a watercolour by Joseph Corry, 1805.', nowCredit:'Public domain', nowLabel:'Later',
  now:'The ruins of the fort on Bunce Island still stand in the Sierra Leone River. They are protected as a national monument.',
  slave:'Recorded voyages: Martha, 1721–22 (port not recorded; the book suggests Sierra Leone); Good Intention, 1727 and 1728.',
  links:[['The slave trade map',SLAVE_TAB,1],['Wikipedia',WP('Bunce_Island')]]},

 {id:'goldcoast', kind:'slave', name:'The Gold Coast', sub:'Cape Coast Castle and the forts', at:[-1.24,5.10], z:6.5, osm:.08,
  when:'1727, 1750, 1753; a member of the Company of Merchants Trading to Africa from 1750.',
  then:'Cape Coast Castle, on the coast of present-day Ghana, was the largest British fortification in West Africa and headquarters of the Royal African Company. Captives were held in its dungeons before being taken out to the ships. The Tarleton carried 273 people from the Gold Coast for Blundell in 1727, and the Duke of Cumberland 210 in 1750 and 429 in 1753. In 1750 Parliament created the Company of Merchants Trading to Africa, which oversaw the forts along the coast. Blundell, his sons and his grandson were among its members: in the book’s words, “a deliberate, intergenerational commitment to the infrastructure of enslavement”.',
  thenImg:'@2 views of "Cape Corse, or Coast Castle, by Mr. Smith, 1727"; East and Northwest views of Cape Coast Castle, Gold Coast, West Africa LCCN2007677175.jpg', thenCap:'Two views of Cape Coast Castle, after drawings by William Smith, 1727.', thenCredit:'Library of Congress, public domain',
  nowImg:'@Castle, Cape Coast (P1100223).jpg', nowCap:'Cape Coast Castle today.', nowCredit:'Matti Blume, CC BY-SA 4.0',
  now:'Cape Coast Castle is a museum and, with the other forts and castles of the coast, a UNESCO World Heritage Site. Visitors pass through the “Door of No Return”.',
  slave:'Recorded voyages: Tarleton, 1727; Duke of Cumberland, 1750 and 1753.',
  links:[['The slave trade map',SLAVE_TAB,1],['Wikipedia',WP('Cape_Coast_Castle')]]},

 {id:'bonny', kind:'slave', name:'Bonny and the Bight of Biafra', sub:'The family’s main source of captives', at:[7.17,4.43], z:6.5, osm:.15,
  when:'1752, 1754, 1755 (twice); the family’s voyages continued to 1807.',
  then:'In Blundell’s last years his ships turned to Bonny, in the delta of the Niger. In 1752 the Duke of Cumberland took 459 people from Bonny; the Elizabeth took 251 in 1754, of whom 36 died before arrival in Barbados. Bonny and the wider Bight of Biafra became the principal source of enslaved people for the family’s later voyages, under his sons and grandsons: 46 family voyages are recorded from Bonny alone.',
  thenImg:'@Mouths in the Niger Delta 1874.png', thenCap:'The mouths of the Niger delta, with Bonny, Edward Weller, 1870s.', thenCredit:'Public domain', tall:true,
  nowImg:'@Finima, Bonny Island.jpg', nowCap:'Finima, Bonny Island.', nowCredit:'Andikan Efiok Eduok, CC BY-SA 4.0',
  now:'Bonny Island, in Rivers State, Nigeria, is now a centre of the oil and gas industry.',
  slave:'Recorded voyages naming Bryan Blundell: Duke of Cumberland, 1752 and 1755; Elizabeth, 1754 and 1755.',
  links:[['The slave trade map',SLAVE_TAB,1],['Wikipedia',WP('Bonny_Island')]]},

 {id:'madagascar', kind:'slave', name:'Madagascar', sub:'The loss of the Cleveland, 1718', at:[46.5,-20], z:5, approx:true, osm:0,
  when:'June 1718 to 1719 (the Cleveland, under Robert Gardner).',
  out:'A cargo worth more than £1,400, probably beads, firearms, textiles and iron bars.',
  then:'After the bad Lisbon voyage, Blundell and his partners “consulted and determined her to go to the Madagascar for slaves”, buying an East India Company licence for £25. His Cleveland, ten voyages old, was refitted at Cork with twenty guns and fifty men and sailed in June 1718. She rounded the Cape of Good Hope and reached Madagascar in October, called to take on wood and water, and set out for the slaving port. She never arrived. Blundell wrote: “Believe all the men was lost, for never heard more of ship or men… And at last I did not lose by her, being fully insured.” The ship and her crew were lost; no captives had been taken aboard.',
  thenImg:'@Isle de Madagascar, autrement dicte isle St Laurens, par le Sr de Flacourt, 1656. A présent nommée isle Dauphine - btv1b550002299.jpg', thenCap:'Madagascar, from Étienne de Flacourt’s map of 1656.', thenCredit:'Bibliothèque nationale de France, public domain', tall:true,
  slave:'Not in the Trans-Atlantic database: the ship was lost before any captives were embarked.',
  links:[['The slave trade map',SLAVE_TAB,1],['Lisbon','#lisbon',2]]}
];
