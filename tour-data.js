const tours = {
  mnemba: { title:'Mnemba Island', kicker:'MARINE EXPERIENCE', intro:'Dolphins, snorkeling and a secluded sandbank escape.', heading:'Crystal-clear water and island magic.', overview:'Meet playful dolphins responsibly, snorkel colorful reefs and relax beside white sand in the clearest waters of northeast Zanzibar.', duration:'3–4 hours', style:'Private or shared', image:'assets/mnemba-island.webp' },
  prison: { title:'Prison Island', kicker:'HISTORY & WILDLIFE', intro:'Boat across the bay to meet giant tortoises.', heading:'A short journey into island history.', overview:'Combine a scenic boat transfer with a visit to historic Prison Island and time to meet Aldabra giant tortoises.', duration:'3–4 hours', style:'Private or shared', image:'assets/prison-detail.webp' },
  pungume: { title:'Pungume Island', kicker:'BLUE SAFARI', intro:'A full day of reefs, seafood and sandbanks.', heading:'Zanzibar at its most peaceful.', overview:'Cruise to a secluded island, snorkel coral gardens and enjoy a beach lunch on a tranquil sandbank.', duration:'5–6 hours', style:'Private', image:'assets/pungume-island.webp' },
  safari: { title:'Safari Blue', kicker:'CLASSIC DHOW TRIP', intro:'Sail, swim and feast on a traditional island day.', heading:'The Zanzibar classic.', overview:'Spend the day on a traditional dhow with snorkeling stops, lagoon swimming and fresh island lunch.', duration:'Full day', style:'Private or shared', image:'assets/safari-blue.jpg' },
  stone: { title:'Stone Town', kicker:'HERITAGE WALK', intro:'History, markets and culture with a local guide.', heading:'The story of Zanzibar unfolds on foot.', overview:'Discover historic alleys, colorful markets, iconic architecture and daily life in the UNESCO-listed old town.', duration:'2–3 hours', style:'Private or shared', image:'assets/stone-detail.webp' },
  spice: { title:'Spice Farm', kicker:'CULTURAL EXPERIENCE', intro:'Follow the scents of Zanzibar.', heading:'Taste and smell the island.', overview:'Explore a working spice farm, learn how cloves and cinnamon grow, and enjoy fresh local tasting.', duration:'2–4 hours', style:'Private or shared', image:'assets/spice-detail.webp' },
  southern: { title:'Southern Gems', kicker:'ISLAND DISCOVERY', intro:'Caves, local sights and a relaxed southern route.', heading:'Discover Zanzibar beyond the beach.', overview:'Explore a curated southern route featuring natural scenery, coastal stops and local stories.', duration:'Full day', style:'Private or shared', image:'assets/southern-gems.webp' },
  sunset: { title:'Sunset Dhow Cruise', kicker:'GOLDEN HOUR', intro:'Sail the coast as the sky turns gold.', heading:'End the day on the Indian Ocean.', overview:'Board a traditional dhow for a peaceful sunset cruise with ocean views and evening island light.', duration:'2–3 hours', style:'Private or shared', image:'assets/sunset-dhow.webp' }
};

const id = new URLSearchParams(location.search).get('id') || 'mnemba';
const tour = tours[id] || tours.mnemba;
const hero = document.querySelector('#detailHero');
hero.style.setProperty('--detail-image', `url('${tour.image}')`);
document.querySelector('#detailKicker').textContent = tour.kicker;
document.querySelector('#detailTitle').textContent = tour.title;
document.querySelector('#detailIntro').textContent = tour.intro;
document.querySelector('#detailHeading').textContent = tour.heading;
document.querySelector('#detailOverview').textContent = tour.overview;
document.querySelector('#detailDuration').textContent = tour.duration;
document.querySelector('#detailStyle').textContent = tour.style;
document.querySelector('#detailWhatsApp').href = `https://wa.me/255682772420?text=Hi%20Mazuri%20Tours%2C%20I%27m%20interested%20in%20${encodeURIComponent(tour.title)}.`;
document.title = `${tour.title} | YOTE MAZURI TOURS`;
