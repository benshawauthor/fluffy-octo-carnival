/* Data for "Bryan Blundell's Atlantic". Sources: Ben Shaw, The Slave Trader (Pen & Sword, 2026),
   Appendix D (voyages 1687–1714), Appendix E (family slaving voyages), chapters 17–18.
   Coordinates are [longitude, latitude]. Waypoints (W) are sea points used only to bend routes round land. */

const P = {
  liverpool:[-3.00,53.41,'Liverpool'], hoylake:[-3.18,53.40,'Hoyle Lake'], dublin:[-6.25,53.35,'Dublin'],
  belfast:[-5.93,54.60,'Belfast'], cork:[-8.30,51.82,'Cork'], derry:[-7.32,55.00,'Derry'],
  london:[0.00,51.48,'London'], plymouth:[-4.14,50.37,'Plymouth'], beaumaris:[-4.09,53.26,'Beaumaris'],
  bergen:[5.32,60.39,'Bergen'], archangel:[40.54,64.54,'Archangel'], stmalo:[-2.00,48.65,'St Malo'],
  dinan:[-2.05,48.45,'Dinan'], lisbon:[-9.14,38.71,'Lisbon'],
  barbados:[-59.62,13.10,'Barbados'], montserrat:[-62.19,16.71,'Montserrat'], nevis:[-62.60,17.15,'Nevis'],
  jamaica:[-76.80,17.97,'Jamaica'], rappahannock:[-76.86,37.93,'Rappahannock'], potomac:[-77.17,38.45,'Potomac'],
  pungoteague:[-75.82,37.63,'Pungoteague'], philadelphia:[-75.14,39.95,'Philadelphia'],
  jamesriver:[-76.60,37.10,'Lower James River'], sierraleone:[-13.23,8.48,'Sierra Leone'],
  westafrica:[-11.5,7.0,'West African coast'], madagascar:[44.2,-22.0,'Madagascar'],
  congo:[12.30,-6.00,'Congo River'], demerara:[-58.16,6.80,'Demerara']
};
const W = {
  irish:[-4.7,53.55], nchan:[-5.4,54.9], ni:[-8.6,55.95], ni2:[-9.5,56.3], minch:[-6.3,57.9], cwrath:[-4.6,59.0],
  ccl:[-9.9,51.15], stg:[-5.6,52.2], lands:[-6.2,49.9], chan:[-2.0,50.25], dover:[1.45,51.0], thames:[0.95,51.48],
  a1:[-22,54.5], a2:[-42,47.5], a3:[-62,39.5], capes:[-75.6,36.95], bay:[-76.15,37.6],
  h1:[-68,38.2], h2:[-50,43.5], h3:[-28,51.5], h4:[-14,55.2],
  s1:[-14,45], s2:[-23,32], s3:[-40,19], s4:[-55,14.2],
  b1:[-58,19], b2:[-52,31], b3:[-38,43], b4:[-20,49.5], l1:[-9,49.2],
  lee1:[-64.5,21], lee2:[-70,30],
  nor1:[-2.5,60.3], nor2:[4.5,63.3], nor3:[13.5,68.9], ncape:[25.8,71.6], nor4:[34,70.4], wsea:[40.8,67.3], wsea2:[39.2,65.3],
  brit:[-5.6,48.6], bisc:[-3.8,49.4],
  af1:[-15,39], af2:[-19.5,26], af3:[-18.8,15.5], mp1:[-28,11.5], mp2:[-48,14.6],
  sa1:[-21,25], sa2:[-21,2], sa3:[-12,-22], sa4:[6,-35.5], cape:[19.5,-36.4], ind1:[32,-33], ind2:[40,-27.5],
  del1:[-74.9,38.75], del2:[-75.4,39.4],
  ja1:[-74.3,19.7], ja2:[-74.2,30.5], cg1:[-5,-3], cg2:[-30,2]
};

/* Reusable stretches of sea */
const OUT_VA = ['ni','a1','a2','a3','capes','bay'];
const OUT_VA_S = ['ccl','s1','a2','a3','capes','bay'];
const HOME_VA = ['bay','capes','h1','h2','h3','h4','ni','nchan'];
const OUT_BB = ['ccl','s1','s2','s3','s4'];
const HOME_BB = ['b1','b2','b3','b4','h4','ni','nchan'];
const HOME_BB_LON = ['b1','b2','b3','b4','l1','lands','chan','dover','thames'];
const LON_OUT = ['thames','dover','chan','lands','stg','irish'];
const NORTH = ['nchan','minch','cwrath','nor1','nor2','nor3','ncape','nor4','wsea','wsea2'];
const NORTH_HOME = ['wsea2','wsea','nor4','ncape','nor3','nor2','nor1','cwrath','minch','nchan'];

const VOYAGES = [
 {id:'v1', y:1687, y2:1688, ship:'Reserve', role:'Cabin boy', master:'Christopher Moore',
  route:'Liverpool – Dublin – Barbados – London', out:'30 November 1687', home:'15 August 1688', pay:'£0',
  path:['liverpool','irish','dublin','ccl',...OUT_BB.slice(1),'barbados',...HOME_BB_LON,'london'], stop:['dublin','barbados','london'],
  img:'bridgetown', cap:'A Prospect of Bridge Town in Barbados, Samuel Copen, engraved by Johannes Kip, 1695.',
  text:'Bryan’s first voyage, aged twelve. In Carlisle Bay he saw sugar fields climbing the hills and, for the first time, the enslaved people who worked them. His first journal entry records the Reserve setting sail for home from “Spickles”, near Bridgetown.'},
 {id:'v2', y:1688, ship:'Reserve', role:'Cabin boy', master:'Thomas Riding', route:'London – Dublin',
  out:'16–21 November 1688', home:'', pay:'£0', path:['london',...LON_OUT,'dublin'], stop:['london','dublin'],
  text:'A short passage home to the Irish Sea in the month William of Orange landed in England.'},
 {id:'v3', y:1689, ship:'Reserve', role:'Cabin boy', master:'Thomas Riding', route:'Dublin – Liverpool – Derry – Liverpool',
  out:'about June 1689', home:'about August 1689', pay:'£40', path:['dublin','irish','liverpool','nchan','derry','nchan','liverpool'], stop:['dublin','derry'],
  img:'derry', cap:'The Siege of Derry, from British Battles on Land and Sea (1873).',
  text:'The Reserve carried soldiers for the relief of besieged Derry and lay at anchor off the town for two months. For a boy of fourteen it was a first taste of war at sea.'},
 {id:'v4', y:1690, y2:1691, ship:'Reserve', role:'Cabin boy', master:'Christopher Moore', route:'Liverpool – Virginia – Liverpool',
  out:'6 November 1690 – 8 February 1691', home:'20 June – 30 August 1691', pay:'£18',
  path:['liverpool',...OUT_VA,'potomac',...HOME_VA,'liverpool'], stop:['potomac'],
  text:'His first crossing to the Chesapeake. The tobacco fleet that left Virginia for home numbered 130 ships, sailing together in convoy for protection from French privateers.'},
 {id:'v5', y:1692, ship:'Reserve', role:'Cabin boy', master:'William Webster', route:'Liverpool – Norway – Liverpool',
  out:'15 March 1692', home:'29 May 1692', pay:'Unknown', path:['liverpool','nchan','minch','cwrath','nor1','bergen','nor1','cwrath','minch','nchan','liverpool'], stop:['bergen'],
  text:'A short run to Bergen under a new master, William Webster, after the Reserve had lain idle in Liverpool through the winter.'},
 {id:'v6', y:1692, y2:1693, ship:'Reserve', role:'Second mate', master:'William Webster', route:'Liverpool – Montserrat – Liverpool',
  out:'14 October – 16 December 1692', home:'16 August 1693', pay:'£50',
  path:['liverpool','nchan','ni','s1','s2','s3','s4','montserrat',...HOME_BB,'liverpool'], stop:['montserrat'],
  img:'squall', cap:'Willem van de Velde the Younger, A Ship on the High Seas Caught by a Squall, c.1680.',
  text:'Now second mate at seventeen, earning 35 shillings a month. Two days out, off the Calf of Man, a storm tore the mainsail. After two months of open sea they sighted Désirade, and the next morning Montserrat, “a very high island” with four or five hills.'},
 {id:'v7', y:1694, ship:'Amety', role:'Second mate', master:'Lewis Jenkins', route:'London – Liverpool',
  out:'8 January – 18 February 1694', home:'10 May – 27 June 1694', pay:'£60', path:['liverpool','irish','stg','lands','chan','dover','thames','london'], stop:['london'],
  text:'Coastal trading between London and Liverpool aboard the Amety.'},
 {id:'v8', y:1694, y2:1695, ship:'Amety', role:'Second mate', master:'Lewis Jenkins', route:'Liverpool – London – Virginia – Liverpool',
  out:'27 November 1694 – 8 February 1695', home:'17 June – 31 July 1695', pay:'£60 including portage',
  path:['liverpool','irish','stg','lands','chan','dover','thames','london','thames','dover','chan','lands','s1','a2','a3','capes','bay','rappahannock',...HOME_VA,'liverpool'], stop:['london','rappahannock'],
  img:'sloops', cap:'Sloops on the York River, Virginia.',
  text:'Inside Cape Henry the Amety worked up the western shore of Chesapeake Bay to Hobb’s Hole, some 70 miles up the Rappahannock, where Bryan spent three weeks ashore gathering tobacco.'},
 {id:'v9', y:1695, y2:1696, ship:'Amety', role:'Second mate', master:'Lewis Jenkins', route:'Liverpool – Belfast – Virginia – Liverpool',
  out:'5 December 1695 – 4 April 1696', home:'10 July – 13 November 1696', pay:'£130',
  path:['liverpool','beaumaris','irish','belfast','nchan',...OUT_VA,'potomac',...HOME_VA,'liverpool'], stop:['beaumaris','belfast','potomac'],
  text:'Gales drove them into Beaumaris, where they lay eight weeks. They reached the Potomac in April; at Nanjemoy Bryan split the cargo and rode inland to trade. Home in a convoy of seventy.'},
 {id:'v10', y:1697, ship:'Mulberry', role:'Master', master:'Bryan Blundell', route:'Liverpool – Virginia – Dublin – Liverpool',
  out:'26 January – 1 April 1697', home:'7 May – 3 July 1697', pay:'£144, plus £44 for two servants',
  path:['liverpool','nchan',...OUT_VA,'pungoteague','capes','h1','h2','h3','h4','ccl','dublin','irish','liverpool'], stop:['pungoteague','dublin'],
  text:'His first command, aged 22, in a ship owned by his uncle William Preeson, then Mayor. With tobacco scarce, he and his cousin set up trading posts at Pungoteague and Nassawadox on Virginia’s Eastern Shore. He sold two indentured servants on arrival.'},
 {id:'v11', y:1697, y2:1698, ship:'Mulberry', role:'Master', master:'Bryan Blundell', route:'Liverpool – Virginia (Pungoteague) – Liverpool',
  out:'9 November 1697 – 8 January 1698', home:'12 May – 17 June 1698', pay:'£340',
  path:['liverpool','hoylake','nchan',...OUT_VA,'pungoteague','capes','h1','h2','h3','h4','ni','nchan','liverpool'], stop:['hoylake','pungoteague'],
  text:'Gales off the Welsh coast forced the Mulberry back to Hoylake before she could get away. His most profitable voyage yet.'},
 {id:'v12', y:1698, y2:1699, ship:'Mulberry', role:'Master', master:'Bryan Blundell', route:'Liverpool – Dublin – Virginia (Pungoteague) – Liverpool',
  out:'13 October 1698 – 18 January 1699', home:'8 April – 30 May 1699', pay:'£100',
  path:['liverpool','irish','dublin','ccl','s1','s2',[-50,29],'a3','capes','pungoteague','capes','h1','h2','h3','h4','ni','nchan','liverpool'], stop:['dublin','pungoteague'],
  text:'“We lost our cook’s boy overboard in the latitude of 31° 18′ N,” he wrote a week before Christmas. Three indentured servants were aboard. He made £100 “but left it in Ireland by selling some tobacco to some men that broke”.'},
 {id:'v13', y:1699, y2:1700, ship:'Mulberry', role:'Master', master:'Bryan Blundell', route:'Liverpool – Virginia – Liverpool',
  out:'9 November 1699 – 8 January 1700', home:'12 April – 3 June 1700', pay:'£80–£90',
  path:['liverpool','irish','stg','ccl',...OUT_VA_S.slice(1),'potomac',...HOME_VA,'liverpool'], stop:['potomac'],
  text:'A gale drove the Mulberry into Milford Haven before she had cleared the Irish Sea. He also took a quarter share in the Lever, which cost him £400 and returned only £217.'},
 {id:'v14', y:1700, y2:1701, ship:'Mulberry', role:'Master', master:'Bryan Blundell', route:'Liverpool – Dublin – Virginia (Pungoteague) – Liverpool',
  out:'22 November 1700 – 18 February 1701', home:'11 May – 16 July 1701', pay:'£100',
  path:['liverpool','irish','dublin','ccl',...OUT_VA_S.slice(1),'pungoteague','capes','h1','h2','h3','h4','ni','nchan','liverpool'], stop:['dublin','pungoteague'],
  text:'The last of his five voyages in the Mulberry.'},
 {id:'v15', y:1701, y2:1702, ship:'Lever', role:'Master and part owner', master:'Bryan Blundell', route:'Liverpool – Dublin – Barbados – Nevis – Montserrat – Virginia – Liverpool',
  out:'24 September 1701; Barbados 3 December, Montserrat 15 December, Virginia 14 January 1702', home:'12 June – 12 July 1702', pay:'£350',
  path:['liverpool','irish','dublin','ccl',...OUT_BB.slice(1),'barbados','nevis','montserrat','lee1','lee2','capes','bay','rappahannock',...HOME_VA,'liverpool'], stop:['dublin','barbados','nevis','montserrat','rappahannock'],
  img:'virginia1670', cap:'Enslaved Africans working in Virginia, 1670. Artist unknown.', grave:true,
  text:'On 26 December 1701 he wrote: “We carried a passenger, one Thomas Creasey and his negroes, with us to Virginia.” It is the first record of Blundell carrying enslaved people aboard his own ship.'},
 {id:'v16', y:1702, y2:1703, ship:'Lever', role:'Master and part owner', master:'Bryan Blundell', route:'Liverpool – Virginia – Liverpool',
  out:'5 October – 15 November 1702', home:'26 March – 26 May 1703', pay:'Not recorded',
  path:['liverpool','nchan',...OUT_VA,'rappahannock',...HOME_VA,'liverpool'], stop:['rappahannock'],
  text:'War with France had begun again. Merchant ships now needed bonds and convoy clearance before they could sail, and French privateers waited on every route.'},
 {id:'v17', y:1703, y2:1704, ship:'Lever', role:'Master and part owner', master:'Bryan Blundell', route:'Liverpool – Virginia (Pungoteague) – Plymouth – Liverpool',
  out:'autumn 1703', home:'June – about September 1704', pay:'Not recorded',
  path:['liverpool','nchan',...OUT_VA,'pungoteague','capes','h1','h2','b4','l1','plymouth','lands','stg','irish','liverpool'], stop:['pungoteague','plymouth'],
  text:'The convoy home ran to around 160 merchant ships under four men-of-war, which captured a French warship bound for Canada. His first wife, Samuela, died while he was at sea.'},
 {id:'v18', y:1705, ship:'Lever', role:'Master and part owner', master:'Bryan Blundell', route:'Liverpool – Virginia – Liverpool',
  out:'January 1705', home:'August – October 1705', pay:'Not recorded',
  path:['liverpool','nchan',...OUT_VA,'jamesriver',...HOME_VA,'liverpool'], stop:['jamesriver'],
  text:'North about Ireland to the Chesapeake in six weeks. He loaded at Choptank in Maryland, waited in the freshwater reaches of the James River for escorts, and sailed home with a fleet of ninety.'},
 {id:'v19', y:1706, y2:1707, ship:'Lever', role:'Master and part owner', master:'Bryan Blundell', route:'Liverpool – Virginia – St Malo (France) – Liverpool',
  out:'January – 20 February 1706', home:'September – 14 November 1706; home 24 January 1707', pay:'£860 loss',
  path:['liverpool','nchan',...OUT_VA,'rappahannock','bay','capes','h1','h2','b3','b4','l1','brit','stmalo','dinan'], stop:['rappahannock','philadelphia','stmalo','dinan'],
  img:'@Le_Port_De_S.t_Malo_Vu_devant_S.t_Servan_en_face_de_l%27%C3%89peron,_1776.jpg', alt:'fleet', cap:'The port of Saint-Malo, where Blundell and his crew were landed as prisoners. Engraving after Nicolas Ozanne, 1776.', credit:'Wikimedia Commons, public domain',
  text:'He rode north to Philadelphia to order a new ship, then sailed home in “the greatest fleet that ever went out of Virginia”, 230 sail. When the fleet lay becalmed, a French privateer took five ships without a shot, the Lever among them. Bryan and his nineteen men were landed at St Malo, then held at Dinan.'},
 {id:'v20', y:1707, ship:'Endeavour', role:'Part owner and passenger', master:'Edward Tarleton', route:'Liverpool – Virginia',
  out:'31 March – 6 June 1707', home:'', pay:'£0',
  path:['liverpool','nchan',...OUT_VA,'potomac','del1','del2','philadelphia'], stop:['potomac','philadelphia'],
  text:'He sailed as a passenger to collect his new ship. On the crossing a young sailor, Thomas Haddock, on his first voyage, was sent aloft in a gale and swept to his death.'},
 {id:'v21', y:1707, y2:1708, ship:'Cleveland', role:'Owner and master', master:'Bryan Blundell', route:'Philadelphia – Virginia – Liverpool',
  out:'', home:'8 December 1707 – 20 March 1708', pay:'£350',
  path:['philadelphia','del2','del1','capes','bay','rappahannock',...HOME_VA,'liverpool'], stop:['philadelphia','rappahannock'],
  img:'philadelphia', cap:'The Philadelphia waterfront and shipyards, W. Birch & Son, 1800.',
  text:'Built in a Philadelphia yard, the Cleveland capsized in the river before she ever sailed. Blundell hired ten carpenters to right and patch her, and came to think the accident providential. This was her first Atlantic crossing.'},
 {id:'v22', y:1708, y2:1709, ship:'Cleveland', role:'Owner and master', master:'Bryan Blundell', route:'Liverpool – Belfast – Virginia – Liverpool',
  out:'7 September – 2 December 1708', home:'13 February – 17 April 1709', pay:'Unknown',
  path:['liverpool','belfast','nchan',...OUT_VA,'rappahannock',...HOME_VA,'liverpool'], stop:['belfast','rappahannock'],
  text:'Quaker passengers joined at Belfast, bound for the Chesapeake. On 3 December 1708 a young apprentice, Frank Ward, “missed his hold and tumbled overboard”.'},
 {id:'v23', y:1709, ship:'Cleveland', role:'Owner and master', master:'Bryan Blundell', route:'Liverpool – Archangel – Liverpool',
  out:'17 July – 17 August 1709', home:'9 September – 21 October 1709', pay:'£950',
  path:['liverpool',...NORTH,'archangel',...NORTH_HOME,'liverpool'], stop:['archangel'],
  img:'archangel', cap:'View of Archangel in 1701, from Cornelis de Bruyn’s Travels into Muscovy (1737).',
  text:'North about Scotland, past the North Cape with a London fleet of 62 ships, and across the White Sea to the bar of the Dvina. At Archangel he watched a great fire: “Had not the factories been built of brick, it had consumed all the town.”'},
 {id:'v24', y:1709, y2:1710, ship:'Cleveland', role:'Owner and master', master:'Bryan Blundell', route:'Liverpool – Dublin – Barbados – Liverpool',
  out:'16 December 1709 – 9 February 1710', home:'23 April – 13 June 1710', pay:'£2,400',
  path:['liverpool','irish','dublin','stg','cork','ccl','s1','s2','s3','s4','barbados',...HOME_BB,'liverpool'], stop:['dublin','cork','barbados'],
  text:'Storm-bound at Milford Haven over Christmas, then a convoy from Cork that scattered after five days. Near Barbados the Cleveland fought off a French privateer. His best return of all.'},
 {id:'v25', y:1710, y2:1711, ship:'Cleveland', role:'Owner and master', master:'Bryan Blundell', route:'Liverpool – Dublin – Barbados – Liverpool',
  out:'23 September – 25 November 1710', home:'31 January – 13 July 1711', pay:'£1,870',
  path:['liverpool','irish','dublin','ccl',...OUT_BB.slice(1),'barbados',...HOME_BB,'liverpool'], stop:['dublin','barbados'],
  text:'A second battle with a French privateer.'},
 {id:'v26', y:1711, ship:'Cleveland', role:'Owner and master', master:'Bryan Blundell', route:'Liverpool – Archangel – Liverpool',
  out:'13 July – 3 September 1711', home:'23 September – 17 October 1711', pay:'£714 after wages',
  path:['liverpool',...NORTH,'archangel',...NORTH_HOME,'liverpool'], stop:['archangel'], img:'sermon', cap:'Title page of Bassnett’s sermon, The Seaman’s Character and Calling (1712), dedicated to Blundell.',
  text:'Two months after his return, on 13 December 1711, Christopher Bassnett preached The Seaman’s Character and Calling to Blundell and the Cleveland’s crew at the Key Street meeting house.'},
 {id:'v27', y:1712, ship:'Cleveland', role:'Owner and master', master:'Bryan Blundell', route:'Liverpool – Belfast – Barbados – Liverpool',
  out:'17 January – 29 February 1712', home:'29 May – end of July 1712', pay:'£1,777 after wages',
  path:['liverpool','belfast','nchan','ni','s1','s2','s3','s4','barbados',...HOME_BB,'liverpool'], stop:['belfast','barbados'],
  text:'“We made a clear ship and loaded all our guns, but saw not a sail.” A cargo of beef, pork, herrings and butter for the island.'},
 {id:'v28', y:1712, y2:1713, ship:'Cleveland', role:'Owner and master', master:'Bryan Blundell', route:'Liverpool – Cork – Barbados – London',
  out:'25 November 1712 – 27 January 1713', home:'3 April – 18 May 1713', pay:'£1,259 after wages and fitting out',
  path:['liverpool','irish','stg','cork','ccl',...OUT_BB.slice(1),'barbados',...HOME_BB_LON,'london'], stop:['cork','barbados','london'],
  text:'He outsailed French and English ships alike up the Channel, landed at Greenwich on 17 May and was in London by seven in the morning.'},
 {id:'v29', y:1713, ship:'Cleveland', role:'Owner and master', master:'Bryan Blundell', route:'London – Archangel – Liverpool',
  out:'27 June – 30 July 1713', home:'2 September – 5 October 1713', pay:'£497',
  path:['london','thames',[2.5,53.5],[3.5,57.5],'nor1','nor2','nor3','ncape','nor4','wsea','wsea2','archangel',...NORTH_HOME,'liverpool'], stop:['london','archangel'],
  img:'maparchangel', cap:'A New Chart for the Whale Fishery and the Archangel-Traders, Laurie and Whittle, 1796.',
  text:'His third and last voyage to Archangel, against foul winds. Peter the Great’s new city of St Petersburg was already drawing the trade away.'},
 {id:'v30', y:1714, ship:'Cleveland', role:'Owner and master', master:'Bryan Blundell', route:'Liverpool – Cork – Barbados – London',
  out:'16 January – 17 March 1714', home:'8 May – 23 June 1714', pay:'Not recorded',
  path:['liverpool','irish','stg','cork','ccl',...OUT_BB.slice(1),'barbados',...HOME_BB_LON,'london'], stop:['cork','barbados','london'],
  img:'harbor', cap:'Harbor at Sunset, follower of Claude Lorrain, late 17th century.',
  text:'His last voyage as master. “This ends Blundell’s seafaring journey.” He retired from the sea that summer, aged 39, and took over the tar trade of William Clayton.'}
];

/* Bryan Blundell's own recorded slaving voyages (chapters 17–18). n: embarked, d: died, l: landed */
const SLAVING = [
 {id:'s1', y:1718, ship:'Cleveland', title:'The Cleveland to Madagascar', owners:'Blundell and partners (he sold his quarter share to Mr Ogden but stayed exposed)',
  master:'Robert Gardner', route:'Liverpool – Cork – Cape of Good Hope – Madagascar',
  path:['liverpool','irish','stg','cork','ccl','sa1','sa2','sa3','sa4','cape','ind1','ind2','madagascar'], lost:true,
  img:'distress', cap:'Ludolf Bakhuizen, Ships in Distress off a Rocky Coast, 1667.',
  text:'After a losing voyage to Lisbon, Blundell and his partners “consulted and determined her to go to the Madagascar for slaves”, buying an East India Company licence for £25. She sailed in June 1718 with fifty men and twenty guns, rounded the Cape and reached Madagascar in October. Then nothing. She never arrived at the slaving port. “Believe all the men was lost… And at last I did not lose by her, being fully insured.”'},
 {id:'s2', y:1721, y2:1722, ship:'Martha', title:'The Martha', owners:'Bryan Blundell, Robert Armitage and Owen Pritchard', master:'Thomas Lady',
  route:'Liverpool – West Africa (probably Sierra Leone) – Nevis – Liverpool', n:142, d:28, l:114,
  path:['liverpool','nchan','ni','af1','af2','af3','sierraleone','mp1','mp2','nevis',...HOME_BB,'liverpool'],
  img:'slaveship', cap:'On Board a Slave-Ship, engraving by Joseph Swain, c.1835.',
  text:'Sailed 17 May 1721 and reached the African coast on the last day of September. Captain Lady took 142 men, women and children aboard. Twenty-eight died on the crossing, nearly one in five. The 114 who survived were sold in Nevis. The ship was home on 26 April 1722. It was Blundell’s first completed slaving voyage.'},
 {id:'s3', y:1723, y2:1724, ship:'Jane and Ellen', title:'The Jane and Ellen', owners:'Bryan Blundell, William Cleveland, John Morton and Ralph Williamson',
  route:'Liverpool – West African coast – Nevis', n:153, d:22, l:131,
  path:['liverpool','nchan','ni','af1','af2','af3','westafrica','mp1','mp2','nevis'], vague:true,
  text:'Left Liverpool in July 1723 and reached Nevis in early April 1724. Of the 153 people embarked in West Africa, 131 survived to be sold.'},
 {id:'s4', y:1726, y2:1728, ship:'Good Intention', title:'The Good Intention (two voyages)', owners:'Bryan Blundell and partners',
  route:'Ports not given in the book', approx:'more than 400 people carried; close to 1 in 10 died at sea', path:null,
  text:'Despite her name, the Good Intention made two slaving voyages between 1726 and 1728.'},
 {id:'s5', y:1726, ship:'Tarleton Gally', title:'The Tarleton Gally', owners:'Bryan Blundell, Robert Armitage and Foster Cunliffe',
  route:'Ports not given in the book', approx:'more than 200 people carried; mortality near 15 per cent', path:null,
  text:'Jointly owned with two of Liverpool’s leading merchants. Year and ports to be confirmed from the voyage records.'},
 {id:'s6', y:1733, ship:'Jonathan', title:'The Jonathan', owners:'Linked to Blundell in the Intra-American Slave Trade Database',
  route:'Jamaica – Lower James River, Virginia', n:40, d:1, l:39,
  path:['jamaica','ja1','ja2','capes','jamesriver'],
  text:'Forty enslaved Africans were taken aboard in Jamaica; thirty-nine were landed in Virginia, where Blundell had long traded with planters such as Robert “King” Carter.'}
];
/* Appendix E totals */
const BRYAN_TOTAL = {voyages:15, years:'1722–1756', n:3419, l:2888, d:531, pct:16};
const EARLY_SIX = {voyages:6, n:1033, l:904, d:129};

/* Appendix E. Recorded slaving voyages of Bryan Blundell and his direct descendants */
const FAMILY = [
 ['Bryan Blundell','1674–1756','',1722,1756,15,3419,2888,531,'Records incomplete 1729–1749'],
 ['William Blundell','1714–1766','Son',1745,1762,26,8307,6681,1626,''],
 ['Jonathan Blundell','1717–1800','Son',1745,1780,79,23343,18667,4676,'Treasurer of the Blue Coat School'],
 ['Bryan Blundell Jnr','1720–1799','Son',1756,1776,57,14500,11466,3034,''],
 ['Richard Blundell','1721–c.1761','Son',1748,1761,21,5347,4270,1077,'Treasurer of the Blue Coat School'],
 ['Elizabeth Blundell (Crosbie)','1715–1771','Daughter',1760,1760,2,564,416,148,''],
 ['Henry Blundell','1755–1832','Grandson',1784,1784,1,597,480,117,'Mayor of Liverpool 1791–92'],
 ['William Crosbie','1744–1821','Grandson',1767,1780,12,3736,3037,699,'Mayor of Liverpool 1779–80'],
 ['John Crosbie','1746–1808','Grandson',1768,1768,1,331,270,61,''],
 ['Samuel Shaw','1718–1781','Grandson',1745,1780,76,18033,14700,3333,'Married Ann, daughter of Christopher Bassnett'],
 ['Christopher Shaw','1751–1821','Great-grandson',1775,1788,8,1929,1443,486,''],
 ['John Shaw','c.1751–1829','Great-grandson',1774,1808,53,15039,13364,1675,'Mayor of Liverpool 1794–95 and 1800–01']
];
const FAMILY_TOTAL = {voyages:185, n:50153, l:41736, d:8417};

/* Places named in the family's recorded voyages (from the Bluecoat's Echoes and Origins map) */
const FPLACES = {
 africa:[['Saint-Louis',-16.5,16.0],['Gambia',-16.6,13.4],['Sierra Leone estuary',-13.2,8.5],['Iles Plantain',-12.95,7.9],['Sherbro',-12.6,7.45],['Windward Coast',-8.0,4.9],['Gold Coast',-1.2,5.1],['Bonny',7.17,4.43],['Calabar',8.32,4.95],['Cameroons',9.5,3.9],['São Tomé',6.6,0.3],['Mayumba',10.65,-3.43],['Loango',11.85,-4.65],['Malembo',12.15,-5.33]],
 americas:[['Havana',-82.36,23.13],['Kingston',-76.8,17.97],['Monte Cristi',-71.65,19.85],['Puerto Rico',-66.1,18.47],['St Kitts',-62.72,17.3],['Nevis',-62.6,17.15],['Antigua',-61.85,17.12],['Montserrat',-62.19,16.71],['Guadeloupe',-61.55,16.25],['Dominica',-61.37,15.41],['St Vincent',-61.2,13.16],['Barbados',-59.62,13.1],['Grenada',-61.75,12.06],['Rappahannock',-76.86,37.93],['Hampton',-76.35,37.02],['Maryland',-76.5,38.6]],
 other:[['St Helena',-5.7,-15.95]]
};
const FAMILY_VOYAGES = [
 {id:'f1', y:1807, ship:'Nicholson', title:'The Nicholson, 1807', owners:'John Shaw, great-grandson',
  route:'Liverpool – Congo – Demerara', n:279, path:['liverpool','nchan','ni','af1','af2','af3',[-14,2],'cg1','congo','cg2','mp1',[-52,9],'demerara'],
  text:'John Shaw’s last slaving voyage left Liverpool on 1 June 1807, weeks after Parliament passed the Abolition Act. It carried 279 enslaved people from the Congo to Demerara.'},
 {id:'f2', y:1773, ship:'Blundell', title:'The Blundell, 1773', owners:'The Blundell family', route:'Wrecked off the coast of Africa', n:443, path:null,
  text:'The family’s most notorious ship carried over 2,000 Africans across its voyages before she was wrecked off the coast of Africa in 1773. Four hundred and forty-three captives died.'}
];

/* Guided story. liv:true adds a link to the Liverpool page */
const STORY = [
 {t:'mar', sel:null, focus:'liverpool', img:'stnicholas', cap:'St Nicholas, the riverside church where he was baptised and, in 1756, buried.', h:'A boy by the river, 1674', p:'Bryan Blundell was born on 30 December 1674 into a family of Liverpool mariners and merchants, and baptised at St Nicholas, the church by the river. Liverpool was a small port, just beginning to trade with the West Indies.', liv:true},
 {t:'mar', sel:'v1', h:'Cabin boy, 1687–88', p:'At twelve he went to sea in the Reserve. In Barbados he saw the sugar plantations and the enslaved people who worked them. He would see them again and again for the rest of his career.'},
 {t:'mar', sel:'v3', h:'War at sea, 1689', p:'The Reserve carried soldiers to the relief of Derry. War with France would shape his whole career: convoys, bonds, privateers and prisons.'},
 {t:'mar', sel:'v6', h:'Second mate, 1692', p:'At seventeen he was second mate, fighting a storm off the Isle of Man on the way to Montserrat.'},
 {t:'mar', sel:'v10', h:'First command, 1697', p:'At twenty-two he took command of the Mulberry, trading Liverpool goods for Chesapeake tobacco. Five voyages in five years taught him the business as well as the sea.'},
 {t:'mar', sel:'v15', h:'The Lever, 1701', p:'As master and part owner of the Lever, he carried a planter “and his negroes” from the Leeward Islands to Virginia. It is the first record of enslaved people aboard his own ship.'},
 {t:'mar', sel:'v19', h:'Captured, 1706', p:'Becalmed on the way home, the Lever was taken by a French privateer. Blundell and his crew were imprisoned at St Malo, then Dinan. He had already ordered a new ship in Philadelphia.'},
 {t:'mar', sel:'v21', h:'The Cleveland, 1707–08', p:'His own ship, built on the Delaware. She would make ten prosperous voyages under him.'},
 {t:'mar', sel:'v23', h:'Archangel, 1709', p:'The Cleveland went north to Russia as well as west to the Americas, and he watched a great fire sweep through Archangel.'},
 {t:'mar', sel:null, focus:'liverpool', img:'sermon', cap:'Title page of The Seaman’s Character and Calling (1712).', h:'The sermon, 1711', p:'At the Key Street meeting house, Christopher Bassnett preached to Blundell and his crew. He warned that the Guinea trade carried “considerable difficulties” and that those in it must treat the enslaved “with humanity”.', liv:true},
 {t:'mar', sel:'v30', h:'Ashore, 1714', p:'After his last voyage as master he settled in Liverpool as merchant, shipowner and treasurer of the Blue Coat School. In 1715 the town’s first dock opened at the foot of the town.', liv:true},
 {t:'sla', sel:'s1', h:'“Consulted and determined”, 1718', p:'After a losing voyage, he and his partners sent the Cleveland to Madagascar for enslaved people. She was lost with all her crew. He was fully insured.'},
 {t:'sla', sel:'s2', h:'The Martha, 1721', p:'His first completed slaving voyage: 142 people taken from West Africa, 28 dead on the crossing, 114 sold in Nevis. Between 1722 and 1756 his name appears on fifteen recorded slaving voyages.'},
 {t:'sla', sel:'f1', h:'A family trade, 1722–1808', p:'His sons, daughter, grandsons and great-grandsons carried the trade on. Their recorded voyages embarked 50,153 people; 8,417 died at sea. The last sailed weeks after abolition in 1807.'},
 {t:'mar', sel:null, focus:'liverpool', img:'stnicholas', cap:'St Nicholas, where he was buried in January 1756.', h:'Remembering', p:'Blundell died on 27 January 1756 and was buried at St Nicholas, the church where he had been baptised. A few minutes’ walk away, the International Slavery Museum now tells the story of the people his ships carried.', liv:true}
];
