// ============================================================
//  PHILIPPINE CAR ENCYCLOPEDIA — Master Data Store
// ============================================================

const DATA = {

  /* ────────────────────────────────────────────
     BRANDS
  ──────────────────────────────────────────── */
  brands: [
    {
      id: 'toyota', name: 'Toyota', icon: '🚗', country: 'Japan',
      founded: 1937, origin: 'Aichi, Japan', slogan: 'Let\'s Go Places',
      reputation: 'Most trusted and best-selling brand in the Philippines',
      desc: 'Toyota Motor Philippines is the undisputed market leader, known for exceptional build quality, outstanding resale value, and a nationwide dealer and parts network that is unmatched by any competitor.',
      history: 'Toyota Motor Corporation was founded by Kiichiro Toyoda in 1937 in Japan. Toyota Motor Philippines Corporation (TMP) was incorporated on August 3, 1988. In the Philippines, Toyota has consistently held the #1 market share position for decades, offering vehicles specifically calibrated for local conditions including flood-prone roads, rough provincial terrain, and congested urban traffic.',
      reliability: 'Toyota vehicles are renowned for lasting 200,000–500,000 km with proper maintenance. The Vios and Fortuner are particularly celebrated for their indestructibility on Philippine roads.',
      priceRange: '₱700,000 – ₱3,500,000',
      fuelEfficiency: '12–20 km/L (gasoline); 10–16 km/L (diesel)',
      pros: ['Highest resale value in PH market', 'Nationwide dealer network (300+ dealers)', 'Affordable and widely available spare parts', 'Proven long-term reliability', 'Toyota Safety Sense on newer models', 'Excellent flood resistance on body-on-frame models'],
      cons: ['Conservative styling vs Korean competitors', 'Infotainment in base variants feels dated', 'Higher initial price vs Mitsubishi or Suzuki', 'Some models lack Apple CarPlay/Android Auto in base'],
      models: ['vios', 'corolla-altis', 'fortuner', 'innova', 'hilux', 'rush', 'rav4', 'camry']
    },
    {
      id: 'honda', name: 'Honda', icon: '🚙', country: 'Japan',
      founded: 1948, origin: 'Minato, Tokyo', slogan: 'The Power of Dreams',
      reputation: 'Sporty, refined engineering with excellent build quality',
      desc: 'Honda Cars Philippines Inc. (HCPI) offers vehicles that blend performance, technology, and refinement. Honda is the choice of young professionals and performance enthusiasts who want daily practicality with driving excitement.',
      history: 'Honda Motor Co., Ltd. was founded by Soichiro Honda and Takeo Fujisawa in 1948. Honda Cars Philippines, Inc. (HCPI) was established in 1990. Honda pioneered VTEC technology which revolutionized small-engine performance and remains a cornerstone of their engineering philosophy to this day.',
      reliability: 'Honda engines are known for longevity. The VTEC system is robust and reliable when maintained properly. The Civic and City consistently rank among the most reliable cars in the Philippines.',
      priceRange: '₱630,000 – ₱2,800,000',
      fuelEfficiency: '13–22 km/L',
      pros: ['Sporty and engaging driving dynamics', 'Earth Dreams technology for fuel efficiency', 'Honda Sensing safety suite available', 'High-quality cabin materials', 'Excellent CVT performance', 'Best-in-class fuel economy (Brio, City)'],
      cons: ['Higher parts and service costs than Toyota', 'Some CVT variants feel rubber-band-ish', 'Limited pickup truck options', 'Resale slightly below Toyota'],
      models: ['brio', 'city', 'civic', 'br-v', 'cr-v', 'hr-v']
    },
    {
      id: 'mitsubishi', name: 'Mitsubishi', icon: '🏎', country: 'Japan',
      founded: 1870, origin: 'Tokyo, Japan', slogan: 'Drive Your Ambition',
      reputation: 'Best-value MPVs and capable off-road SUVs',
      desc: 'Mitsubishi Motors Philippines Corporation (MMPC) dominates the MPV and pickup segments with practical, value-packed vehicles. The Xpander is a perpetual bestseller while the Strada serves agriculture and construction.',
      history: 'Mitsubishi\'s automotive roots trace back to 1917. MMPC was incorporated on July 3, 1963 — making it one of the oldest foreign auto manufacturers in the Philippines. They pioneered the Super Select 4WD system for genuine off-road capability.',
      reliability: 'Mitsubishi vehicles are built for rugged Philippine conditions. The Strada and Montero Sport are particularly trusted for provincial and farm use.',
      priceRange: '₱580,000 – ₱2,600,000',
      fuelEfficiency: '10–18 km/L',
      pros: ['Competitive pricing across all segments', 'Xpander is segment-defining MPV', 'Strada has best payload in its class', 'Excellent ground clearance on SUVs', 'Super Select 4WD is industry-leading', 'MIVEC engines are fuel-efficient'],
      cons: ['Some infotainment systems feel dated', 'Sedan lineup (Mirage G4) is limited', 'Dealer network slightly smaller than Toyota', 'Interior plastics on lower variants are basic'],
      models: ['mirage', 'mirage-g4', 'xpander', 'montero', 'strada', 'outlander']
    },
    {
      id: 'nissan', name: 'Nissan', icon: '🚐', country: 'Japan',
      founded: 1933, origin: 'Yokohama, Japan', slogan: 'Innovation That Excites',
      reputation: 'Stylish, practical vehicles with strong truck lineup',
      desc: 'Nissan Philippines Inc. offers a balanced portfolio from affordable sedans to powerful commercial trucks. The Navara is trusted by Filipino workers while the Terra serves adventurous families.',
      history: 'Nissan Motor Co., Ltd. was founded in 1933. Nissan Philippines Inc. (NPI) operates as the official distributor. Nissan has been present in the Philippines for over 60 years and is known for introducing the e-POWER hybrid technology to the market.',
      reliability: 'Nissan trucks are particularly durable. The Navara and Terra have proven track records for long-term use in demanding environments.',
      priceRange: '₱700,000 – ₱3,000,000',
      fuelEfficiency: '10–17 km/L',
      pros: ['Strong commercial truck lineup', 'XTRONIC CVT is smooth and efficient', 'Terra has excellent family utility', 'e-POWER is unique hybrid tech', 'Good urban styling with Almera'],
      cons: ['Smaller dealer network vs Toyota', 'Parts slightly harder to source provincially', 'Sedan lineup is limited', 'Higher maintenance cost on e-POWER'],
      models: ['almera', 'navara', 'terra', 'magnite', 'leaf']
    },
    {
      id: 'suzuki', name: 'Suzuki', icon: '🚕', country: 'Japan',
      founded: 1920, origin: 'Hamamatsu, Japan', slogan: 'Way of Life!',
      reputation: 'Most affordable and fuel-efficient cars in the Philippines',
      desc: 'Suzuki Philippines Incorporated (SPH) offers some of the most economical vehicles in the PH market. The Jimny has become a cult icon for off-road enthusiasts while the Ertiga leads the budget MPV segment.',
      history: 'Suzuki Motor Corporation was founded in 1920 by Michio Suzuki. SPH distributes both cars and motorcycles, making Suzuki one of the most recognized brands among budget-conscious Filipino consumers.',
      reliability: 'Suzuki\'s simple, lightweight construction results in low running costs. The Jimny is particularly celebrated for its mechanical simplicity and ease of repair.',
      priceRange: '₱515,000 – ₱1,800,000',
      fuelEfficiency: '14–24 km/L',
      pros: ['Most affordable new cars in PH', 'Outstanding fuel economy', 'Jimny is iconic off-roader with cult following', 'Low maintenance costs', 'Compact for urban maneuverability', 'DualJet technology improves efficiency'],
      cons: ['Smaller engines struggle on steep inclines', 'Limited cargo space on compact models', 'Interior quality is basic on low variants', 'Jimny has only 4-seat capacity'],
      models: ['celerio', 'dzire', 'ertiga', 'xl7', 'swift', 'jimny', 'vitara']
    },
    {
      id: 'hyundai', name: 'Hyundai', icon: '🏠', country: 'South Korea',
      founded: 1967, origin: 'Seoul, South Korea', slogan: 'Progress for Humanity',
      reputation: 'Bold Korean design with tech-forward features',
      desc: 'Hyundai Asia Resources Inc. (HARI) offers stylish Korean vehicles at competitive prices. Hyundai\'s design language has significantly improved and is now considered among the most contemporary-looking in the PH market.',
      history: 'Hyundai Motor Company was founded in 1967 by Chung Ju-yung. HARI serves as the exclusive distributor in the Philippines, with a rapidly expanding dealer network. Hyundai has invested heavily in building perception as a premium value brand.',
      reliability: 'Modern Hyundai vehicles have significantly improved in reliability. The Tucson and Accent receive positive ownership reviews in the Philippine market.',
      priceRange: '₱750,000 – ₱3,200,000',
      fuelEfficiency: '11–18 km/L',
      pros: ['Bold, contemporary design language', 'SmartSense safety suite', 'Feature-rich at competitive pricing', 'Strong warranty coverage', 'Growing dealer network', 'Hybrid options available on Tucson'],
      cons: ['Resale value still below Japanese brands', 'Some older reliability concerns linger', 'Dealer network thinner in provincial areas', 'Accent can feel underpowered with full load'],
      models: ['accent', 'reina', 'tucson', 'creta', 'starex', 'staria']
    },
    {
      id: 'kia', name: 'Kia', icon: '🛻', country: 'South Korea',
      founded: 1944, origin: 'Seoul, South Korea', slogan: 'Movement That Inspires',
      reputation: 'Stylish design with premium MPV segment leadership',
      desc: 'Kia Philippines, managed under AC Motors (Ayala Group), offers distinctive vehicles from the ultra-compact Picanto to the luxurious Carnival. Kia\'s design has become one of the most recognizable globally.',
      history: 'Kia Corporation was founded in 1944 originally as a bicycle manufacturer. AC Motors handles Kia distribution in the Philippines. The brand\'s collaboration with designer Peter Schreyer dramatically elevated its global image.',
      reliability: 'Kia has made significant reliability strides. The Carnival and Seltos receive positive long-term reviews.',
      priceRange: '₱580,000 – ₱3,500,000',
      fuelEfficiency: '12–19 km/L',
      pros: ['Distinctive Opposites United design philosophy', 'Carnival is luxury MPV benchmark', 'Seltos has excellent value for segment', 'Drive Wise ADAS available', 'Growing AC Motors dealer network', 'Smartstream engines are efficient'],
      cons: ['Higher price vs Japanese in same segments', 'Parts availability thinner outside metro', 'Resale value still building in PH', 'Mild reputation improvement still ongoing'],
      models: ['picanto', 'soluto', 'stonic', 'seltos', 'sportage', 'carnival']
    },
    {
      id: 'ford', name: 'Ford', icon: '🚚', country: 'USA',
      founded: 1903, origin: 'Dearborn, Michigan', slogan: 'Built Ford Tough',
      reputation: 'American capability and performance trucks',
      desc: 'Ford Motor Company Philippines (FMCP) is celebrated for the Ranger pickup truck and Everest SUV — both consistently among the best-selling vehicles in their respective segments.',
      history: 'Ford Motor Company was founded by Henry Ford in 1903. Ford Philippines has offered vehicles built for the demanding Philippine environment, with a particular focus on commercial and adventure vehicles.',
      reliability: 'Ford trucks are proven workhorses. The Ranger is trusted for both commercial and recreational use across the archipelago.',
      priceRange: '₱800,000 – ₱3,800,000',
      fuelEfficiency: '9–16 km/L',
      pros: ['Ranger is segment-leading pickup truck', 'Everest has exceptional towing capacity', 'Ford Co-Pilot360 safety suite', 'EcoBoost efficiency in turbo engines', '10-speed automatic is silky smooth', 'SYNC infotainment is intuitive'],
      cons: ['Higher fuel consumption on larger engines', 'Service costs above Japanese brands', 'Territory had mixed infotainment reviews', 'Smaller sedan lineup'],
      models: ['ranger', 'everest', 'territory', 'explorer', 'bronco']
    }
  ],

  /* ────────────────────────────────────────────
     MODELS — Complete Dataset
  ──────────────────────────────────────────── */
  models: [
    // TOYOTA
    {
      id: 'vios', brand: 'toyota', brandName: 'Toyota', name: 'Vios', type: 'Sedan',
      icon: '🚗', category: 'sedan', fuelType: 'gasoline', featured: true,
      price: '₱700,000 – ₱1,050,000', priceMin: 700000,
      engine: '1.3L / 1.5L Dual VVT-i', displacement: '1,329cc / 1,496cc',
      hp: '98 / 107 hp', torque: '123 / 140 Nm',
      transmission: 'Manual 5-speed / CVT',
      fuel: '13–17 km/L (city) | 17–21 km/L (highway)',
      seats: 5, groundClearance: '152mm',
      dimensions: '4,425 × 1,730 × 1,475mm',
      safety: ['Dual SRS Airbags', 'ABS with EBD', 'Brake Assist', 'Vehicle Stability Control (high variant)', 'Rear Parking Sensors', 'Rear View Camera (high variant)'],
      desc: 'The Toyota Vios is the best-selling car in the Philippines — period. Revered for its ironclad reliability, class-leading fuel efficiency, and the lowest total cost of ownership in its segment. The Vios is the ultimate first car, rideshare workhorse, and family backup car.',
      pros: ['Best resale value in the PH market', 'Nationwide parts availability everywhere', 'Lowest running costs in its class', 'Extremely reliable engine', 'Comfortable for long city commutes'],
      cons: ['Conservative exterior styling', 'No Android Auto/Apple CarPlay on base variant', 'Trunk space is limited (326L)', 'Interior feels dated vs Korean competitors'],
      bestFor: ['Daily city commute', 'First-time car buyers', 'Rideshare / Grab operations', 'Small families', 'Value-conscious buyers'],
      useCase: 'City driving, rideshare, first car'
    },
    {
      id: 'corolla-altis', brand: 'toyota', brandName: 'Toyota', name: 'Corolla Altis', type: 'Sedan',
      icon: '🚙', category: 'sedan', fuelType: 'hybrid', featured: false,
      price: '₱1,235,000 – ₱1,730,000', priceMin: 1235000,
      engine: '1.8L Dynamic Force Gasoline / 1.8L Hybrid', displacement: '1,798cc',
      hp: '139 hp (gas) / 96 hp (hybrid system: 121 hp combined)', torque: '172 Nm',
      transmission: 'CVT / e-CVT (Hybrid)',
      fuel: '17–22 km/L (hybrid) | 13–16 km/L (gasoline)',
      seats: 5, groundClearance: '130mm',
      dimensions: '4,630 × 1,780 × 1,435mm',
      safety: ['Toyota Safety Sense 2.0', 'Pre-Collision System', 'Lane Departure Alert', 'Radar Cruise Control', 'Blind Spot Monitor', '8 Airbags'],
      desc: 'The Toyota Corolla Altis is the refined choice for executives and professionals who want a premium sedan experience with Toyota reliability. The Hybrid variant delivers exceptional fuel economy while the gasoline version provides spirited performance.',
      pros: ['Toyota Safety Sense is comprehensive', 'Hybrid achieves superb fuel economy', 'Premium cabin quality and quietness', 'Excellent long-distance comfort', 'Available in Hybrid configuration'],
      cons: ['Highest price in Toyota sedan lineup', 'Hybrid battery is an additional maintenance concern', 'Ground clearance unsuitable for flooding'],
      bestFor: ['Business/executive use', 'Highway and long trips', 'Eco-conscious professionals'],
      useCase: 'Executive use, long trips, eco-driving'
    },
    {
      id: 'fortuner', brand: 'toyota', brandName: 'Toyota', name: 'Fortuner', type: 'SUV',
      icon: '🏎', category: 'suv', fuelType: 'diesel', featured: true,
      price: '₱1,727,000 – ₱2,553,000', priceMin: 1727000,
      engine: '2.4L / 2.8L DOHC Diesel with VNT', displacement: '2,393cc / 2,755cc',
      hp: '149 / 201 hp', torque: '400 / 500 Nm',
      transmission: '6-speed Manual / 6-speed Automatic',
      fuel: '9–13 km/L (city) | 13–16 km/L (highway)',
      seats: 7, groundClearance: '279mm',
      dimensions: '4,795 × 1,855 × 1,835mm',
      safety: ['Toyota Safety Sense (top variant)', '7 SRS Airbags', 'Active Traction Control', 'Vehicle Stability Control', 'Hill-start Assist Control', 'Downhill Assist Control', 'KDSS (top variant)'],
      desc: 'The Toyota Fortuner is the undisputed king of Philippine SUVs. Its ladder-frame construction handles flooded roads and rough terrain with ease. The 2.8L variant with 500Nm of torque is a force of nature. Consistently ranked as one of the best-selling vehicles in the Philippines.',
      pros: ['Phenomenal resale value (best in class)', 'Handles deep floods and rough roads', 'Powerful 2.8L diesel with 500Nm torque', 'Premium 7-seat cabin', 'Toyota Safety Sense on top variants', 'Best ground clearance in class (279mm)'],
      cons: ['High fuel consumption (9km/L city)', 'Bouncy ride when empty (body-on-frame)', 'Expensive top variants', 'Parking difficulty due to large dimensions'],
      bestFor: ['Family SUV', 'Off-road adventures', 'Flood-prone areas', 'Long provincial trips'],
      useCase: 'Family use, off-road, flooding areas'
    },
    {
      id: 'innova', brand: 'toyota', brandName: 'Toyota', name: 'Innova', type: 'MPV',
      icon: '🚐', category: 'mpv', fuelType: 'diesel', featured: true,
      price: '₱1,137,000 – ₱1,750,000', priceMin: 1137000,
      engine: '2.8L DOHC Diesel / 2.0L Gasoline', displacement: '2,755cc / 1,998cc',
      hp: '175 hp (diesel) / 139 hp (gas)', torque: '450 Nm (diesel) / 183 Nm (gas)',
      transmission: 'Manual 6-speed / Automatic',
      fuel: '11–14 km/L (diesel) | 9–12 km/L (gasoline)',
      seats: 8, groundClearance: '183mm',
      dimensions: '4,735 × 1,830 × 1,795mm',
      safety: ['7 SRS Airbags', 'ABS with EBD', 'Hill-start Assist Control', 'Rear View Camera', 'Rear Parking Sensors'],
      desc: 'The Toyota Innova is the gold standard Philippine family MPV. The 2.8L diesel variant is a workhorse that handles provincial roads effortlessly. With 8-seat capacity and the legendary Toyota reliability, the Innova has served generations of Filipino families.',
      pros: ['8-passenger capacity', '2.8L diesel with massive torque', 'Legendary Toyota reliability', 'Proven for provincial and mountain roads', 'Good resale value'],
      cons: ['Van-like driving feel (not car-like)', 'Larger turning radius vs competitors', 'Interior design is aging in lower variants'],
      bestFor: ['Large families', 'Provincial road trips', 'School transport', 'Family business'],
      useCase: 'Family transport, long trips, provinces'
    },
    {
      id: 'hilux', brand: 'toyota', brandName: 'Toyota', name: 'Hilux', type: 'Pickup',
      icon: '🚚', category: 'pickup', fuelType: 'diesel', featured: true,
      price: '₱1,090,000 – ₱1,940,000', priceMin: 1090000,
      engine: '2.4L DOHC Diesel / 2.8L DOHC Diesel', displacement: '2,393cc / 2,755cc',
      hp: '150 / 204 hp', torque: '400 / 500 Nm',
      transmission: 'Manual 6-speed / Automatic 6-speed',
      fuel: '10–13 km/L (city) | 13–16 km/L (highway)',
      seats: 5, groundClearance: '279mm',
      dimensions: '5,330 × 1,855 × 1,815mm',
      safety: ['Dual SRS Airbags', 'ABS with EBD', 'VSC & TRC', 'Hill-start Assist', 'Downhill Assist Control'],
      desc: 'The Toyota Hilux has earned its legendary status as the world\'s most reliable pickup truck. In the Philippines, it is trusted by farmers, construction workers, and adventure seekers alike. "Built to Last" is not a tagline — it\'s a documented fact.',
      pros: ['Indestructible build quality', '4x4 capability with locking rear diff', 'Best-in-class towing (3.5 ton)', 'Excellent resale value', 'Available in multiple configurations'],
      cons: ['Hard, utilitarian ride quality', 'High fuel consumption when loaded', 'Rear is bumpy without load'],
      bestFor: ['Commercial and farm use', 'Construction sites', 'Off-road adventures', 'Mountain barangay transport'],
      useCase: 'Commercial, farming, off-road, construction'
    },
    // HONDA
    {
      id: 'brio', brand: 'honda', brandName: 'Honda', name: 'Brio', type: 'Hatchback',
      icon: '🚗', category: 'hatchback', fuelType: 'gasoline', featured: false,
      price: '₱631,000 – ₱773,000', priceMin: 631000,
      engine: '1.2L SOHC i-VTEC', displacement: '1,198cc',
      hp: '89 hp', torque: '110 Nm',
      transmission: 'Manual 5-speed / CVT',
      fuel: '15–22 km/L',
      seats: 5, groundClearance: '165mm',
      dimensions: '3,815 × 1,680 × 1,485mm',
      safety: ['Dual SRS Airbags', 'ABS with EBD', 'Rear Parking Sensors (top variant)'],
      desc: 'The Honda Brio is the perfect city car — fun to drive, easy to park, and extraordinarily fuel-efficient. The most affordable Honda in the Philippines and one of the best budget city cars available.',
      pros: ['Excellent fuel economy (22 km/L highway)', 'Very affordable purchase price', 'Easy to maneuver in tight spaces', 'Honda reliability at low cost', 'Fun i-VTEC character above 4,500 RPM'],
      cons: ['Small boot space', 'No Android Auto/Apple CarPlay', 'Limited rear legroom', 'No 3rd row option'],
      bestFor: ['Solo commuters', 'Budget buyers', 'Metro Manila city driving', 'Condo parking'],
      useCase: 'City commuting, first car, budget buyer'
    },
    {
      id: 'city', brand: 'honda', brandName: 'Honda', name: 'City', type: 'Sedan',
      icon: '🚙', category: 'sedan', fuelType: 'hybrid', featured: true,
      price: '₱873,000 – ₱1,350,000', priceMin: 873000,
      engine: '1.5L DOHC i-VTEC / 1.5L e:HEV Hybrid', displacement: '1,498cc',
      hp: '119 hp / 109 hp (hybrid)', torque: '145 Nm / 253 Nm (electric)',
      transmission: 'Manual / CVT / e-CVT (Hybrid)',
      fuel: '14–18 km/L (gasoline) | 20–26 km/L (hybrid)',
      seats: 5, groundClearance: '135mm',
      dimensions: '4,553 × 1,748 × 1,467mm',
      safety: ['Honda Sensing (top variants)', 'Collision Mitigation Braking', 'Lane Keeping Assist', 'Adaptive Cruise Control', '6 SRS Airbags'],
      desc: 'The Honda City combines Honda\'s engineering excellence with everyday practicality. The e:HEV Hybrid variant achieves up to 26 km/L — making it one of the most fuel-efficient cars available in the Philippines. Direct competitor to the Toyota Vios with a more feature-rich approach.',
      pros: ['Honda Sensing safety suite available', 'Hybrid achieves 26 km/L', 'Spacious boot (536L)', 'Modern infotainment with wireless CarPlay', 'Refined and smooth CVT'],
      cons: ['Higher price vs Vios', 'Lower resale value vs Toyota', 'Some CVT hesitation at takeoff'],
      bestFor: ['Eco-conscious professionals', 'Daily commuting', 'Small families'],
      useCase: 'Daily commute, eco-driving, professionals'
    },
    {
      id: 'civic', brand: 'honda', brandName: 'Honda', name: 'Civic', type: 'Sedan',
      icon: '🏎', category: 'sedan', fuelType: 'gasoline', featured: true,
      price: '₱1,350,000 – ₱1,948,000', priceMin: 1350000,
      engine: '1.5L VTEC Turbo', displacement: '1,498cc turbocharged',
      hp: '182 hp', torque: '240 Nm',
      transmission: 'Manual 6-speed / CVT',
      fuel: '11–15 km/L',
      seats: 5, groundClearance: '130mm',
      dimensions: '4,674 × 1,802 × 1,415mm',
      safety: ['Honda Sensing Full Suite', '8 SRS Airbags', 'Blind Spot Information', 'Rear Cross Traffic Monitor', 'Honda LaneWatch'],
      desc: 'The Honda Civic is the performance-oriented choice in the compact sedan segment. 182 turbocharged horsepower, a sporty chassis, and Honda Sensing make it the enthusiast\'s practical daily driver. The most powerful mainstream sedan available in the Philippines at its price point.',
      pros: ['182 hp turbocharged engine — fastest in class', 'Honda Sensing full ADAS suite', 'Sharp, sporty handling', 'Premium build quality throughout', 'Android Auto / Apple CarPlay wireless'],
      cons: ['Higher fuel consumption vs City', 'Expensive parts when serviced', 'Lower ground clearance — not for flooding', 'Limited rear headroom due to sporty roofline'],
      bestFor: ['Driving enthusiasts', 'Young professionals', 'Performance seekers', 'Premium sedan buyers'],
      useCase: 'Performance driving, enthusiast use'
    },
    {
      id: 'cr-v', brand: 'honda', brandName: 'Honda', name: 'CR-V', type: 'SUV',
      icon: '🚙', category: 'suv', fuelType: 'hybrid', featured: false,
      price: '₱1,798,000 – ₱2,498,000', priceMin: 1798000,
      engine: '1.5L Turbo / 2.0L e:HEV Hybrid', displacement: '1,498cc turbo / 1,993cc hybrid',
      hp: '190 hp / 204 hp (hybrid combined)', torque: '243 Nm / 335 Nm',
      transmission: 'CVT / e-CVT',
      fuel: '10–15 km/L (turbo) | 14–20 km/L (hybrid)',
      seats: 7, groundClearance: '208mm',
      dimensions: '4,619 × 1,865 × 1,689mm',
      safety: ['Honda Sensing Full Suite', '10 SRS Airbags', 'Rear Cross Traffic Monitor', 'Blind Spot Information System'],
      desc: 'The Honda CR-V is a premium 7-seat crossover with an available e:HEV Hybrid powertrain. It offers a car-like driving experience with SUV practicality — ideal for the modern Philippine family that wants capability without the body-on-frame roughness.',
      pros: ['Car-like handling vs body-on-frame SUVs', 'Hybrid variant very fuel-efficient', '10 airbags — exceptional safety', 'Premium interior materials', 'Versatile 7-seat layout'],
      cons: ['Lower ground clearance vs Fortuner/Everest', 'Expensive purchase price', 'Hybrid battery adds long-term cost consideration'],
      bestFor: ['Premium family use', 'Long trips on good roads', 'Eco-conscious families'],
      useCase: 'Family SUV, executive, eco-driving'
    },
    // MITSUBISHI
    {
      id: 'mirage-g4', brand: 'mitsubishi', brandName: 'Mitsubishi', name: 'Mirage G4', type: 'Sedan',
      icon: '🚗', category: 'sedan', fuelType: 'gasoline', featured: false,
      price: '₱640,000 – ₱828,000', priceMin: 640000,
      engine: '1.2L DOHC MIVEC', displacement: '1,193cc',
      hp: '78 hp', torque: '100 Nm',
      transmission: 'Manual 5-speed / CVT',
      fuel: '18–23 km/L',
      seats: 5, groundClearance: '160mm',
      dimensions: '4,280 × 1,669 × 1,525mm',
      safety: ['Dual SRS Airbags', 'ABS with EBD', 'Active Stability Control (top variant)'],
      desc: 'The Mitsubishi Mirage G4 delivers the best fuel economy of any sedan in the Philippines. Its lightweight MIVEC engine achieves up to 23 km/L highway — perfect for Filipino drivers who spend heavily on fuel.',
      pros: ['Best fuel economy in sedan class', 'Very affordable purchase price', 'Low running and maintenance costs', 'Practical trunk space for its size'],
      cons: ['Underpowered for highway overtaking', 'Interior quality is basic', 'Small car disadvantage in larger traffic'],
      bestFor: ['Budget city sedan', 'Fuel-economy priority buyers', 'Rideshare / Grab operations'],
      useCase: 'City driving, fuel efficiency, budget'
    },
    {
      id: 'xpander', brand: 'mitsubishi', brandName: 'Mitsubishi', name: 'Xpander', type: 'MPV',
      icon: '🚐', category: 'mpv', fuelType: 'gasoline', featured: true,
      price: '₱1,068,000 – ₱1,418,000', priceMin: 1068000,
      engine: '1.5L DOHC MIVEC', displacement: '1,499cc',
      hp: '103 hp', torque: '141 Nm',
      transmission: 'Manual 5-speed / Automatic 4-speed',
      fuel: '12–15 km/L',
      seats: 7, groundClearance: '205mm',
      dimensions: '4,475 × 1,750 × 1,730mm',
      safety: ['6 SRS Airbags', 'Active Stability Control', 'Hill-start Assist', 'Rear View Camera', 'Forward Collision Mitigation (top variant)'],
      desc: 'The Mitsubishi Xpander completely redefined the Philippine MPV market. Its crossover-inspired design, flexible 7-seat layout, and 205mm ground clearance offer an SUV-like presence without the price premium. A perpetual bestseller since its launch.',
      pros: ['SUV-inspired design stands out', '205mm ground clearance handles flooding well', 'Flexible 60/40 split 3rd row', 'Best-looking MPV in the segment', 'Active Stability Control standard'],
      cons: ['Gasoline-only in Philippines market', 'Automatic is only 4-speed (older tech)', 'Not as powerful as diesel MPVs', 'Base variant lacks some features'],
      bestFor: ['Family MPV', 'Provincial road trips', 'Families wanting SUV aesthetics', 'School runs'],
      useCase: 'Family transport, provincial trips, school'
    },
    {
      id: 'montero', brand: 'mitsubishi', brandName: 'Mitsubishi', name: 'Montero Sport', type: 'SUV',
      icon: '🏎', category: 'suv', fuelType: 'diesel', featured: true,
      price: '₱1,788,000 – ₱2,388,000', priceMin: 1788000,
      engine: '2.4L DOHC MIVEC Diesel Turbo', displacement: '2,359cc',
      hp: '181 hp', torque: '430 Nm',
      transmission: 'Manual 6-speed / Automatic 8-speed',
      fuel: '9–13 km/L (city) | 12–16 km/L (highway)',
      seats: 7, groundClearance: '218mm',
      dimensions: '4,825 × 1,900 × 1,775mm',
      safety: ['Forward Collision Mitigation', '8 SRS Airbags', 'Blind Spot Warning', 'Lane Change Assist', 'Rear Cross Traffic Alert', 'Active Yaw Control'],
      desc: 'The Mitsubishi Montero Sport is the elegant, feature-packed Mitsubishi flagship SUV. With Super Select 4WD, 430Nm of diesel torque, and a comprehensively equipped interior, it competes directly with the Toyota Fortuner and Ford Everest.',
      pros: ['Super Select 4WD — genuine off-road capability', 'Premium and elegant interior', 'Best safety tech in Mitsubishi lineup', 'Powerful 181 hp diesel', 'Forward Collision Mitigation standard'],
      cons: ['Firm suspension on city pothole roads', 'Higher price than Xpander', 'Fuel economy similar to larger SUVs'],
      bestFor: ['Premium family SUV', 'Off-road adventures', 'Prestige buyers', 'Mountain province driving'],
      useCase: 'Premium family use, off-road, prestige'
    },
    {
      id: 'strada', brand: 'mitsubishi', brandName: 'Mitsubishi', name: 'Strada', type: 'Pickup',
      icon: '🚚', category: 'pickup', fuelType: 'diesel', featured: false,
      price: '₱1,198,000 – ₱1,848,000', priceMin: 1198000,
      engine: '2.4L DOHC MIVEC Diesel Turbo', displacement: '2,359cc',
      hp: '181 hp', torque: '430 Nm',
      transmission: 'Manual 6-speed / Automatic 6-speed',
      fuel: '10–13 km/L',
      seats: 5, groundClearance: '255mm',
      dimensions: '5,265 × 1,815 × 1,795mm',
      safety: ['6 SRS Airbags', 'ABS with EBD', 'Active Stability Control', 'Hill-start Assist'],
      desc: 'The Mitsubishi Strada is a capable mid-size pickup trusted by Filipino workers, farmers, and adventure seekers. With a massive 825kg payload and 3,100kg towing capacity, the Strada means serious business.',
      pros: ['Massive 825kg payload capacity', '3,100kg towing capacity', 'Super Select 4WD on top variants', 'Rugged enough for farm/construction', 'Best payload in segment'],
      cons: ['Hard ride without load', 'Fuel consumption not class-leading', 'Infotainment is basic on lower variants'],
      bestFor: ['Commercial and farm use', 'Construction', 'Off-road adventure', 'Provincial work'],
      useCase: 'Commercial, farm, off-road, hauling'
    },
    // NISSAN
    {
      id: 'almera', brand: 'nissan', brandName: 'Nissan', name: 'Almera', type: 'Sedan',
      icon: '🚗', category: 'sedan', fuelType: 'gasoline', featured: false,
      price: '₱808,000 – ₱1,010,000', priceMin: 808000,
      engine: '1.0L HR10DET Turbo', displacement: '999cc turbocharged',
      hp: '100 hp', torque: '152 Nm',
      transmission: 'Manual 5-speed / CVT',
      fuel: '14–18 km/L',
      seats: 5, groundClearance: '155mm',
      dimensions: '4,415 × 1,700 × 1,504mm',
      safety: ['Dual SRS Airbags', 'ABS with EBD', 'Vehicle Dynamic Control', 'Intelligent Rear-View Mirror (top variant)', 'Rear View Camera'],
      desc: 'The Nissan Almera surprises with a turbocharged 1.0L engine that punches well above its displacement. Generous standard features and a comfortable ride make it a compelling Toyota Vios competitor.',
      pros: ['Turbocharged engine has excellent low-end torque', 'Standard features are comprehensive', 'Comfortable suspension tuning', 'Spacious for a compact sedan'],
      cons: ['Brand perception vs Toyota', 'Dealer network smaller provincially', 'CVT can feel sluggish from stop'],
      bestFor: ['Daily commuting', 'Budget family sedan', 'Fuel economy seekers'],
      useCase: 'City driving, daily commute, family sedan'
    },
    {
      id: 'navara', brand: 'nissan', brandName: 'Nissan', name: 'Navara', type: 'Pickup',
      icon: '🚚', category: 'pickup', fuelType: 'diesel', featured: false,
      price: '₱1,098,000 – ₱1,703,000', priceMin: 1098000,
      engine: '2.3L Twin-Turbo Diesel', displacement: '2,298cc twin-turbo',
      hp: '163 / 190 hp', torque: '403 / 450 Nm',
      transmission: 'Manual 6-speed / Automatic 7-speed',
      fuel: '10–14 km/L',
      seats: 5, groundClearance: '210mm',
      dimensions: '5,258 × 1,850 × 1,818mm',
      safety: ['Dual SRS Airbags', 'ABS with EBD', 'Electronic Stability Control', 'Hill-start Assist'],
      desc: 'The Nissan Navara differentiates itself with a multi-link rear suspension — extremely rare in a pickup — providing car-like ride comfort even on rough roads. Twin-turbo diesel offers excellent power and refinement.',
      pros: ['Multi-link rear suspension (car-like comfort)', 'Twin-turbo diesel is powerful and refined', '4WD with diff lock available', 'Comfortable for daily driving'],
      cons: ['Smaller cargo bed vs Ford Ranger', 'Dealer network smaller than Toyota/Mitsubishi', 'Higher price for comparable spec'],
      bestFor: ['Daily use pickup', 'Work and adventure', 'Comfort-focused truck buyers'],
      useCase: 'Daily driving pickup, adventure, work'
    },
    {
      id: 'terra', brand: 'nissan', brandName: 'Nissan', name: 'Terra', type: 'SUV',
      icon: '🏎', category: 'suv', fuelType: 'diesel', featured: false,
      price: '₱1,598,000 – ₱2,038,000', priceMin: 1598000,
      engine: '2.5L YD25DDTi Diesel', displacement: '2,488cc',
      hp: '187 hp', torque: '450 Nm',
      transmission: 'Manual 6-speed / Automatic 7-speed',
      fuel: '10–14 km/L',
      seats: 7, groundClearance: '218mm',
      dimensions: '4,855 × 1,850 × 1,840mm',
      safety: ['6 SRS Airbags', 'ABS with EBD', 'Vehicle Dynamic Control', 'Forward Collision Warning'],
      desc: 'Built on the Navara platform, the Nissan Terra is a body-on-frame 7-seat SUV that competes head-to-head with the Toyota Fortuner and Mitsubishi Montero Sport. The 2.5L diesel provides strong performance for its size.',
      pros: ['Strong 187 hp diesel engine', 'Off-road capable with 4WD', 'Comfortable 3-row seating', 'Good towing capacity'],
      cons: ['Dated interior vs newer rivals', 'Firm ride quality in lower variants', 'Limited availability at some dealerships'],
      bestFor: ['Family off-road SUV', 'Provincial travel', 'Adventure seekers'],
      useCase: 'Family SUV, off-road, provincial'
    },
    // SUZUKI
    {
      id: 'ertiga', brand: 'suzuki', brandName: 'Suzuki', name: 'Ertiga', type: 'MPV',
      icon: '🚐', category: 'mpv', fuelType: 'gasoline', featured: false,
      price: '₱718,000 – ₱968,000', priceMin: 718000,
      engine: '1.5L K15B', displacement: '1,462cc',
      hp: '104 hp', torque: '138 Nm',
      transmission: 'Manual 5-speed / Automatic 4-speed',
      fuel: '13–17 km/L',
      seats: 7, groundClearance: '185mm',
      dimensions: '4,395 × 1,735 × 1,690mm',
      safety: ['Dual SRS Airbags', 'ABS', 'Electronic Stability Program'],
      desc: 'The Suzuki Ertiga is the most affordable 7-seat MPV in the Philippines without compromising on practicality. Perfect for large Filipino families on a budget who need maximum people-carrying ability at the lowest cost.',
      pros: ['Most affordable 7-seater in PH', 'Decent fuel economy for its size', 'Practical and comfortable', 'Low maintenance cost'],
      cons: ['Modest performance with full load', 'Basic interior finishing', 'Automatic is older 4-speed unit'],
      bestFor: ['Budget family transport', '7-passenger daily use', 'Value-conscious families'],
      useCase: 'Budget family use, 7-passenger transport'
    },
    {
      id: 'jimny', brand: 'suzuki', brandName: 'Suzuki', name: 'Jimny', type: 'SUV',
      icon: '🏎', category: 'suv', fuelType: 'gasoline', featured: true,
      price: '₱1,045,000 – ₱1,245,000', priceMin: 1045000,
      engine: '1.5L K15B', displacement: '1,462cc',
      hp: '101 hp', torque: '130 Nm',
      transmission: 'Manual 5-speed / 4-speed Automatic',
      fuel: '13–16 km/L',
      seats: 4, groundClearance: '210mm',
      dimensions: '3,645 × 1,645 × 1,730mm',
      safety: ['Dual SRS Airbags', 'ABS', 'Electronic Stability Control', 'Hill Hold Control', 'Rear View Camera'],
      desc: 'The Suzuki Jimny is a genuine legend. A ladder-frame 4WD with live axles, 3-mode 4WD system, and 210mm ground clearance in one of the smallest SUV bodies ever made. It can go places that vehicles 3x its size cannot. An icon with a passionate cult following in the Philippines.',
      pros: ['Best compact off-roader in the world', 'Iconic retro design with timeless appeal', 'Genuine 3-mode AllGrip Pro 4WD', 'Ladder frame construction', 'Surprisingly high ground clearance (210mm)', 'Low fuel consumption for an SUV'],
      cons: ['Only 4-seat capacity', 'Limited cargo space behind rear seats', 'Noisy at highway speeds', 'Slow acceleration with 101 hp'],
      bestFor: ['Off-road adventures', 'Mountain barangay access', 'Cult car enthusiasts', 'Second weekend car'],
      useCase: 'Off-road, adventure, mountain driving'
    },
    {
      id: 'swift', brand: 'suzuki', brandName: 'Suzuki', name: 'Swift', type: 'Hatchback',
      icon: '🚗', category: 'hatchback', fuelType: 'gasoline', featured: false,
      price: '₱795,000 – ₱895,000', priceMin: 795000,
      engine: '1.2L K12C DualJet', displacement: '1,197cc',
      hp: '82 hp', torque: '107 Nm',
      transmission: 'Manual 5-speed / CVT',
      fuel: '17–22 km/L',
      seats: 5, groundClearance: '170mm',
      dimensions: '3,840 × 1,695 × 1,495mm',
      safety: ['Dual SRS Airbags', 'ABS with EBD', 'Electronic Stability Control'],
      desc: 'The Suzuki Swift is a sporty hatchback with European-inspired design and outstanding fuel economy. The DualJet engine technology delivers exceptional efficiency without sacrificing driving enjoyment.',
      pros: ['Excellent fuel economy up to 22 km/L', 'Sporty handling and steering', 'DualJet engine is modern and efficient', 'Distinctive European styling'],
      cons: ['Smaller interior than compact sedans', 'Road noise at highway speed', 'No 3rd row option'],
      bestFor: ['Urban style-conscious buyers', 'Fuel efficiency seekers', 'Young professionals', 'City driving'],
      useCase: 'City driving, fuel economy, urban style'
    },
    // HYUNDAI
    {
      id: 'accent', brand: 'hyundai', brandName: 'Hyundai', name: 'Accent', type: 'Sedan',
      icon: '🚗', category: 'sedan', fuelType: 'gasoline', featured: false,
      price: '₱758,000 – ₱1,038,000', priceMin: 758000,
      engine: '1.4L / 1.6L Gamma GDI', displacement: '1,368cc / 1,591cc',
      hp: '99 / 121 hp', torque: '132 / 157 Nm',
      transmission: 'Manual 6-speed / IVT (Intelligent Variable Transmission)',
      fuel: '13–17 km/L',
      seats: 5, groundClearance: '140mm',
      dimensions: '4,440 × 1,729 × 1,460mm',
      safety: ['6 SRS Airbags', 'ABS with EBD', 'Vehicle Stability Management', 'Hill-start Assist', 'Rear View Camera'],
      desc: 'The Hyundai Accent offers more features per peso than its Toyota Vios rival. Bold parametric design, 6 airbags standard, and Hyundai\'s comprehensive warranty make it a compelling case for Korean engineering.',
      pros: ['Stylish bold design language', 'More features at same price vs rivals', '6 airbags standard', 'Strong Hyundai warranty coverage', 'IVT is smooth and efficient'],
      cons: ['Resale value below Toyota', 'Dealer network still expanding', 'Lower ground clearance than Vios'],
      bestFor: ['Style-conscious buyers', 'Technology feature seekers', 'Value comparison buyers'],
      useCase: 'Daily commute, value-oriented sedan'
    },
    {
      id: 'tucson', brand: 'hyundai', brandName: 'Hyundai', name: 'Tucson', type: 'SUV',
      icon: '🚙', category: 'suv', fuelType: 'hybrid', featured: false,
      price: '₱1,568,000 – ₱2,188,000', priceMin: 1568000,
      engine: '2.0L MPI Gasoline / 1.6T Hybrid', displacement: '1,999cc / 1,598cc hybrid',
      hp: '155 / 227 hp (hybrid combined)', torque: '192 / 350 Nm',
      transmission: 'Intelligent CVT / 6-speed DCT Hybrid',
      fuel: '11–15 km/L (gas) | 14–18 km/L (hybrid)',
      seats: 5, groundClearance: '182mm',
      dimensions: '4,500 × 1,865 × 1,650mm',
      safety: ['Hyundai SmartSense ADAS Suite', '8 SRS Airbags', 'Lane Keeping Assist', 'Blind Spot Collision Warning', 'Forward Collision Avoidance', 'Rear Cross-Traffic Collision Avoidance'],
      desc: 'The Hyundai Tucson is a showstopper with parametric jewel surface design unlike anything else on the road. The hybrid variant makes it a genuine eco-SUV choice for Filipino families.',
      pros: ['Jaw-dropping parametric exterior design', 'Comprehensive SmartSense safety suite', 'Hybrid variant available', 'Premium interior quality', 'Excellent standard safety features'],
      cons: ['5-seat only — no 3rd row', 'Ground clearance not class-leading', 'Higher price vs equivalent spec Japanese'],
      bestFor: ['Design-conscious families', 'Urban premium SUV buyers', 'Eco-conscious drivers'],
      useCase: 'Premium family SUV, urban, eco-driving'
    },
    {
      id: 'starex', brand: 'hyundai', brandName: 'Hyundai', name: 'Starex', type: 'MPV',
      icon: '🚐', category: 'mpv', fuelType: 'diesel', featured: false,
      price: '₱1,788,000 – ₱2,688,000', priceMin: 1788000,
      engine: '2.5L CRDi Diesel', displacement: '2,497cc',
      hp: '170 hp', torque: '441 Nm',
      transmission: 'Automatic 5-speed',
      fuel: '10–14 km/L',
      seats: 9, groundClearance: '185mm',
      dimensions: '5,125 × 1,920 × 1,935mm',
      safety: ['6 SRS Airbags', 'ABS', 'ESP', 'Rear View Camera'],
      desc: 'The Hyundai Starex is the premium van choice for hotel transfers, airport services, and business use. With up to 9-seat VIP capacity and a powerful CRDi diesel, it is the people-mover of choice for professional transport businesses.',
      pros: ['9-seat VIP capacity', 'Powerful 441Nm diesel torque', 'Premium interior for passenger comfort', 'Excellent for commercial transport'],
      cons: ['Large and difficult in tight streets', 'High fuel consumption', 'Expensive initial cost'],
      bestFor: ['Hotel/resort shuttle', 'Airport transfers', 'Business transport', 'Large families'],
      useCase: 'Commercial transport, family MPV, VIP use'
    },
    // KIA
    {
      id: 'picanto', brand: 'kia', brandName: 'Kia', name: 'Picanto', type: 'Hatchback',
      icon: '🚗', category: 'hatchback', fuelType: 'gasoline', featured: false,
      price: '₱580,000 – ₱720,000', priceMin: 580000,
      engine: '1.0L / 1.2L MPI', displacement: '998cc / 1,197cc',
      hp: '67 / 84 hp', torque: '96 / 120 Nm',
      transmission: 'Manual 5-speed / AMT',
      fuel: '16–21 km/L',
      seats: 4, groundClearance: '158mm',
      dimensions: '3,595 × 1,595 × 1,490mm',
      safety: ['Dual SRS Airbags', 'ABS', 'Electronic Stability Control'],
      desc: 'The Kia Picanto is the charming entry-level city car with European DNA and Kia\'s distinctive design language. Perfect for solo urban commuters and condo dwellers who need a compact, fuel-efficient car that fits in tight parking spots.',
      pros: ['Most affordable Kia in PH', 'Excellent fuel economy', 'Distinctive Kia styling even at this size', 'Easy to park anywhere'],
      cons: ['Only 4-seat capacity', 'Very limited cargo space', 'Not suitable for highway trips with full load'],
      bestFor: ['Solo urban commuters', 'Condo parking spots', 'Budget buyers', 'Metro Manila only'],
      useCase: 'City commuting, solo driver, compact'
    },
    {
      id: 'seltos', brand: 'kia', brandName: 'Kia', name: 'Seltos', type: 'SUV',
      icon: '🚙', category: 'suv', fuelType: 'gasoline', featured: false,
      price: '₱1,185,000 – ₱1,695,000', priceMin: 1185000,
      engine: '1.5L MPI NA / 1.4L T-GDI Turbo', displacement: '1,497cc / 1,353cc turbo',
      hp: '114 / 138 hp', torque: '144 / 242 Nm',
      transmission: 'CVT / 7-speed DCT',
      fuel: '12–17 km/L',
      seats: 5, groundClearance: '190mm',
      dimensions: '4,315 × 1,800 × 1,645mm',
      safety: ['6 SRS Airbags', 'Forward Collision Avoidance', 'Lane Keeping Assist', 'Driver Attention Warning', 'Blind Spot Collision Warning'],
      desc: 'The Kia Seltos is one of the best-looking compact crossover SUVs in the Philippines. Available with a turbocharged engine and DCT, it offers sporty dynamics in an attractive package at competitive pricing.',
      pros: ['Bold tiger-nose Kia design', 'Turbo option offers sporty performance', 'Good safety feature suite', 'Practical interior space'],
      cons: ['5 seats only', 'Higher price than equivalent Suzuki/Hyundai', 'Turbo variant fuel economy suffers'],
      bestFor: ['Style-conscious urban families', 'Young professionals', 'Compact SUV enthusiasts'],
      useCase: 'Urban SUV, young professionals, style'
    },
    {
      id: 'carnival', brand: 'kia', brandName: 'Kia', name: 'Carnival', type: 'MPV',
      icon: '🚐', category: 'mpv', fuelType: 'diesel', featured: true,
      price: '₱2,590,000 – ₱3,490,000', priceMin: 2590000,
      engine: '2.2L Smartstream CRDi Diesel', displacement: '2,151cc',
      hp: '199 hp', torque: '440 Nm',
      transmission: '8-speed Automatic',
      fuel: '10–14 km/L',
      seats: 8, groundClearance: '180mm',
      dimensions: '5,115 × 1,995 × 1,740mm',
      safety: ['7 SRS Airbags', 'Forward Collision Avoidance', 'Blind Spot Collision Warning', 'Rear Cross-Traffic Collision Avoidance', 'Lane Keeping Assist', 'Driver Attention Warning'],
      desc: 'The Kia Carnival is the undisputed luxury MPV benchmark in the Philippines. With its SUV-inspired design, first and second class cabin experience, and powerful diesel engine, it has redefined what Filipino families expect from premium people-movers.',
      pros: ['Benchmark luxury MPV cabin', 'Powerful 199 hp diesel', 'SUV-inspired exterior design', 'Limousine-like 2nd-row comfort', 'Comprehensive ADAS safety features', 'Prestigious brand statement'],
      cons: ['Very expensive', 'High fuel consumption', 'Large size is challenging in tight Manila streets', 'Ground clearance not ideal for flooding'],
      bestFor: ['Executive family transport', 'Premium school run', 'Business owners', 'Luxury travel'],
      useCase: 'Premium family, executive, luxury travel'
    },
    // FORD
    {
      id: 'ranger', brand: 'ford', brandName: 'Ford', name: 'Ranger', type: 'Pickup',
      icon: '🚚', category: 'pickup', fuelType: 'diesel', featured: true,
      price: '₱1,088,000 – ₱2,188,000', priceMin: 1088000,
      engine: '2.0L Bi-Turbo EcoBlue Diesel', displacement: '1,996cc bi-turbo',
      hp: '170 / 210 hp', torque: '405 / 500 Nm',
      transmission: 'Manual 6-speed / Ford 10-speed SelectShift',
      fuel: '9–13 km/L',
      seats: 5, groundClearance: '231mm',
      dimensions: '5,363 × 1,918 × 1,871mm',
      safety: ['Ford Co-Pilot360', 'Pre-Collision Assist', 'Adaptive Cruise Control', 'Lane Centering Assist', 'Evasive Steering Assist', '8 SRS Airbags'],
      desc: 'The Ford Ranger is the most technologically advanced pickup truck in the Philippines. The 10-speed automatic, bi-turbo diesel with 500Nm, and full Ford Co-Pilot360 ADAS suite make it the definitive modern pickup. Consistently a bestseller among PH truck buyers.',
      pros: ['10-speed automatic is industry-best', 'Bi-turbo diesel with 500Nm torque', 'Ford Co-Pilot360 full ADAS', 'SYNC infotainment is highly intuitive', 'Highest payload in its class', 'Available in many configurations (XL to Wildtrak to Raptor)'],
      cons: ['Highest fuel consumption in segment', 'Top variants are expensive', 'Large size difficult in tight urban areas'],
      bestFor: ['Commercial work and hauling', 'Off-road adventure', 'Work and play versatility', 'Towing boats/trailers'],
      useCase: 'Commercial, off-road, work and play'
    },
    {
      id: 'everest', brand: 'ford', brandName: 'Ford', name: 'Everest', type: 'SUV',
      icon: '🏎', category: 'suv', fuelType: 'diesel', featured: false,
      price: '₱1,788,000 – ₱3,148,000', priceMin: 1788000,
      engine: '2.0L EcoBlue Bi-Turbo Diesel', displacement: '1,996cc bi-turbo',
      hp: '210 hp', torque: '500 Nm',
      transmission: '10-speed SelectShift Automatic',
      fuel: '9–13 km/L',
      seats: 7, groundClearance: '225mm',
      dimensions: '4,906 × 1,923 × 1,843mm',
      safety: ['Ford Co-Pilot360 Full Suite', '8 SRS Airbags', 'Terrain Management System (7 modes)', 'Trail Control', 'Wading Depth Monitoring'],
      desc: 'The Ford Everest is the premium 7-seat adventure SUV built on the Ranger platform. With the 10-speed automatic, 7-mode Terrain Management System, and Ford Co-Pilot360, it is one of the most capable and technologically advanced SUVs in the Philippines.',
      pros: ['7-mode Terrain Management System', 'Co-Pilot360 is most comprehensive in segment', '10-speed automatic — class leading', 'Trail Control for off-road precision', 'Premium interior quality', 'Excellent towing capability'],
      cons: ['Very expensive top variants', 'High fuel consumption', 'Firm ride quality in Sport mode'],
      bestFor: ['Premium family SUV', 'Off-road adventures', 'Overlanding', 'Towing boats and trailers'],
      useCase: 'Premium adventure SUV, family, towing'
    },
    {
      id: 'territory', brand: 'ford', brandName: 'Ford', name: 'Territory', type: 'SUV',
      icon: '🚙', category: 'suv', fuelType: 'hybrid', featured: false,
      price: '₱1,198,000 – ₱1,438,000', priceMin: 1198000,
      engine: '1.5L EcoBoost Hybrid', displacement: '1,498cc mild-hybrid',
      hp: '160 hp', torque: '260 Nm',
      transmission: 'CVT',
      fuel: '12–16 km/L',
      seats: 5, groundClearance: '175mm',
      dimensions: '4,586 × 1,862 × 1,659mm',
      safety: ['6 SRS Airbags', 'Pre-Collision Assist', 'Blind Spot Monitoring', 'Lane Keeping Aid', 'Rear View Camera'],
      desc: 'The Ford Territory is an affordable crossover SUV with a mild-hybrid powertrain — one of the most fuel-efficient midsize SUVs available in the Philippines. SYNC3 infotainment with wireless CarPlay is a segment standout at its price.',
      pros: ['Mild-hybrid improves fuel efficiency', 'SYNC3 with wireless CarPlay', 'Bold Ford design at accessible price', 'Practical family 5-seater', 'Pre-Collision Assist standard'],
      cons: ['FWD only — no 4WD option', 'Limited off-road capability', 'CVT can feel unresponsive', 'Mixed user reviews on SYNC3 reliability'],
      bestFor: ['Urban family crossover', 'Fuel-conscious SUV buyers', 'City families needing space'],
      useCase: 'Urban family SUV, fuel economy, daily use'
    }
  ],

  /* ────────────────────────────────────────────
     CAR PARTS
  ──────────────────────────────────────────── */
  parts: [
    {
      id: 'engine', name: 'Engine', icon: '⚙️', tagline: 'The Heart',
      shortDesc: 'Converts fuel energy into mechanical power to drive the vehicle.',
      desc: 'The internal combustion engine is the core power unit of a vehicle. It converts the chemical energy of fuel (gasoline or diesel) into mechanical energy through a series of controlled explosions inside cylinders. Modern Philippine market engines typically range from 1.0L to 3.0L displacement.',
      howItWorks: 'The four-stroke cycle: Intake stroke (air+fuel mixture enters), Compression stroke (mixture is compressed), Power stroke (spark plug ignites mixture, expanding gases push piston down), Exhaust stroke (burned gases expelled). This cycle repeats thousands of times per minute to produce continuous power.',
      problems: ['Overheating due to coolant leaks or clogged radiator', 'Oil leaks from worn gaskets or seals', 'Timing belt/chain failure causing valve damage', 'Carbon buildup from poor quality fuel', 'Misfires due to faulty spark plugs or injectors'],
      maintenance: ['Change engine oil every 5,000–10,000 km', 'Replace air filter every 15,000–20,000 km', 'Check coolant level monthly', 'Inspect timing belt every 60,000–100,000 km', 'Use recommended fuel grade', 'Warm up engine for 1–2 minutes before driving'],
      lifespan: '150,000–500,000+ km with proper maintenance',
      cost: '₱50,000 – ₱350,000 (rebuild) | ₱150,000 – ₱800,000+ (replacement)'
    },
    {
      id: 'transmission', name: 'Transmission', icon: '🔩', tagline: 'Power Transfer',
      shortDesc: 'Transfers engine power to the wheels at optimal gear ratios.',
      desc: 'The transmission manages the transfer of engine power to the wheels. By changing gear ratios, it allows the engine to operate efficiently across different speed ranges — low gears for acceleration and torque, high gears for efficient cruising.',
      howItWorks: 'In a manual transmission, the driver uses a clutch pedal to disconnect the engine from the gearbox, selects a gear, then releases the clutch to reconnect. In automatics, a torque converter or dual-clutch system handles this automatically using hydraulic pressure or electronic controls.',
      problems: ['Slipping gears during acceleration', 'Delayed or harsh gear engagement', 'Grinding or whining noise', 'Transmission fluid leak (brownish fluid under car)', 'Shuddering during gear change'],
      maintenance: ['Change ATF (Automatic Transmission Fluid) every 30,000–60,000 km', 'Never skip ATF changes — critical for longevity', 'Avoid aggressive shifting in automatics', 'Check for leaks regularly', 'Warm up before aggressive driving in cold weather'],
      lifespan: '150,000–300,000 km with proper fluid maintenance',
      cost: '₱30,000 – ₱120,000 (rebuild) | ₱80,000 – ₱250,000 (replacement)'
    },
    {
      id: 'vtec', name: 'VTEC System', icon: '⚡', tagline: 'Honda\'s Genius',
      shortDesc: 'Honda\'s Variable Valve Timing and Lift Electronic Control system.',
      desc: 'VTEC (Variable Valve Timing and Lift Electronic Control) is Honda\'s revolutionary engine technology that allows a single engine to have two completely different valve timing and lift profiles — optimized for both low-speed fuel efficiency and high-speed performance.',
      howItWorks: 'At low RPM, VTEC uses a conservative camshaft profile for fuel efficiency. When RPM exceeds a threshold (typically 5,500–6,000 RPM), oil pressure activates a locking pin that connects the rocker arms, engaging a more aggressive high-RPM camshaft profile. You feel the famous VTEC "kick" — a surge of power.',
      problems: ['VTEC solenoid failure preventing engagement', 'Low oil pressure preventing VTEC activation', 'Spool valve screen clogging from dirty oil', 'VTEC engagement at wrong RPM due to sensor issues'],
      maintenance: ['Use Honda-recommended engine oil weight', 'Change oil regularly — dirty oil clogs VTEC solenoid', 'Listen for abnormal noise during VTEC engagement', 'Check oil pressure when VTEC engagement feels wrong'],
      lifespan: 'Very long — VTEC is mechanically simple and robust',
      cost: 'VTEC solenoid: ₱3,500 – ₱12,000 | Spool valve: ₱2,500 – ₱8,000'
    },
    {
      id: 'vvti', name: 'VVT-i System', icon: '⚡', tagline: 'Toyota\'s Innovation',
      shortDesc: 'Toyota\'s Variable Valve Timing with intelligence for efficiency and power.',
      desc: 'VVT-i (Variable Valve Timing with Intelligence) is Toyota\'s continuous variable valve timing system. Unlike VTEC which has two fixed modes, VVT-i continuously adjusts intake valve timing across the entire RPM range using hydraulic actuators controlled by the ECU.',
      howItWorks: 'The ECU monitors engine speed, load, throttle position, and temperature. Based on these inputs, it commands hydraulic oil pressure to rotate the VVT-i controller on the intake camshaft by up to 40-50 degrees. This advances or retards valve timing for optimal performance, efficiency, or emissions at any operating condition.',
      problems: ['VVT-i actuator clogging from dirty oil', 'OCV (Oil Control Valve) failure', 'Timing chain stretch in high-mileage engines', 'VVT gear noise when cold'],
      maintenance: ['Regular oil changes are critical for VVT-i health', 'Use Toyota-specified engine oil', 'Address any engine noise promptly', 'Check timing chain at 100,000+ km'],
      lifespan: '200,000+ km with proper oil maintenance',
      cost: 'OCV replacement: ₱3,000 – ₱8,000 | Actuator: ₱8,000 – ₱25,000'
    },
    {
      id: 'mivec', name: 'MIVEC System', icon: '⚡', tagline: 'Mitsubishi\'s Efficiency',
      shortDesc: 'Mitsubishi\'s Innovative Valve timing Electronic Control technology.',
      desc: 'MIVEC (Mitsubishi Innovative Valve timing Electronic Control) is Mitsubishi\'s variable valve timing technology. Modern MIVEC systems can vary both intake and exhaust valve timing continuously for optimal balance between power, fuel efficiency, and emissions.',
      howItWorks: 'The MIVEC system uses hydraulically actuated camshaft phasers controlled by the ECU. At low loads, valve timing is optimized for efficiency. Under acceleration, timing shifts for maximum power output. The system also incorporates variable valve lift on some engines for further efficiency gains.',
      problems: ['MIVEC solenoid valve failure', 'Oil pressure sensor issues', 'Camshaft phaser noise at cold start', 'Timing chain guide wear'],
      maintenance: ['Use Mitsubishi-recommended oil viscosity', 'Regular oil changes prevent solenoid clogging', 'Address cold-start valve train noise early', 'Inspect timing chain at service intervals'],
      lifespan: '200,000+ km with proper maintenance',
      cost: 'Solenoid: ₱4,000 – ₱15,000 | Phaser: ₱10,000 – ₱30,000'
    },
    {
      id: 'turbo', name: 'Turbocharger', icon: '💨', tagline: 'Forced Induction',
      shortDesc: 'Forces more air into the engine for more power from less displacement.',
      desc: 'A turbocharger uses exhaust gas energy to spin a turbine that compresses incoming air. More compressed air means more oxygen, which allows more fuel to be burned, producing significantly more power from a smaller engine displacement.',
      howItWorks: 'Exhaust gases spin the turbine wheel at 100,000–250,000 RPM. This turbine is connected to a compressor wheel that forces compressed air (boost) into the engine intake. An intercooler cools this compressed air before it enters the engine. A wastegate controls boost pressure.',
      problems: ['Turbo lag at low RPM (noticeable on single-turbo setups)', 'Oil starvation causing bearing failure', 'Worn seals causing blue smoke from exhaust', 'Wastegate failure causing boost control issues', 'Intercooler hose blowoff'],
      maintenance: ['Let engine idle 2–3 minutes before shutdown after hard driving', 'Change oil regularly — turbo bearings are oil-lubricated', 'Use quality synthetic oil if turbocharged', 'Check intercooler hoses and clamps', 'Never rev turbo engine hard immediately after cold start'],
      lifespan: '100,000–200,000 km with proper maintenance',
      cost: 'Turbo rebuild: ₱15,000 – ₱45,000 | Replacement: ₱35,000 – ₱120,000'
    },
    {
      id: 'battery', name: 'Battery', icon: '🔋', tagline: 'Electrical Foundation',
      shortDesc: 'Provides electrical power to start the engine and run electronics.',
      desc: 'The 12V lead-acid battery stores electrical energy to start the engine via the starter motor and powers all electronics when the engine is off. Modern cars with numerous electrical systems place increasingly high demands on the battery.',
      howItWorks: 'Chemical energy stored in lead-acid cells is converted to electrical energy. Six 2V cells connected in series produce 12V. When the engine runs, the alternator recharges the battery. The battery also acts as a voltage buffer for the electrical system.',
      problems: ['Slow cranking especially on hot days (Philippine heat degrades batteries faster)', 'Corrosion on terminals causing high resistance', 'Sulfation from deep discharge', 'Battery warning light on dashboard', 'Electrical accessories failing intermittently'],
      maintenance: ['Check terminal connections every 6 months', 'Clean corrosion with baking soda solution', 'Test battery health annually after 2 years', 'Avoid leaving accessories on with engine off', 'Replace proactively at 3 years in Philippine climate'],
      lifespan: '2–3 years in Philippine heat and humidity (vs 4–5 years in cooler climates)',
      cost: '₱3,500 – ₱12,000 depending on brand and CCA rating'
    },
    {
      id: 'radiator', name: 'Radiator', icon: '🌡️', tagline: 'Cooling System Core',
      shortDesc: 'Dissipates heat from the engine coolant to prevent overheating.',
      desc: 'The radiator is the heart of the cooling system. It receives hot coolant from the engine and passes it through a matrix of thin tubes and fins where heat is transferred to ambient air. In the Philippine climate, an efficient cooling system is absolutely critical.',
      howItWorks: 'Hot coolant from the engine enters the radiator at the top tank. It flows through hundreds of small tubes surrounded by aluminum fins. The water pump drives flow. Fans (engine-driven or electric) pull/push air through the fins when the vehicle is stationary.',
      problems: ['Clogged radiator fins reducing airflow (insects, debris)', 'Coolant leaks from damaged tubes or hose connections', 'Corrosion buildup inside tubes reducing flow', 'Thermostat failure causing overheating or overcooling', 'Electrolytic corrosion from mixing coolant types'],
      maintenance: ['Flush and replace coolant every 2 years or 40,000 km', 'Never mix different coolant colors/types', 'Inspect hoses for cracks or softness', 'Keep fins clean from debris', 'Check coolant level monthly', 'Never open radiator cap when engine is hot'],
      lifespan: '8–15 years with proper coolant maintenance',
      cost: 'Flush and refill: ₱1,500 – ₱3,500 | Radiator replacement: ₱4,000 – ₱25,000'
    },
    {
      id: 'alternator', name: 'Alternator', icon: '🔌', tagline: 'Power Generator',
      shortDesc: 'Generates electricity to charge the battery and power all electronics.',
      desc: 'The alternator converts mechanical energy from the engine into electrical energy to charge the battery and power all vehicle electronics while the engine is running. Modern cars with multiple electronic systems require high-output alternators.',
      howItWorks: 'The engine drives the alternator via a serpentine belt. Inside, rotating electromagnetic field coils induce AC current in stationary stator windings. A built-in rectifier converts this to DC current. A voltage regulator maintains output at 13.5–14.7V regardless of engine speed.',
      problems: ['Belt squeal indicating slipping or worn alternator belt', 'Battery warning light indicating low charge output', 'Dim headlights at idle', 'Burning smell from overloaded or worn brushes', 'Electrical systems acting erratically'],
      maintenance: ['Inspect alternator belt for cracks/wear every PMS', 'Check belt tension at every service', 'Test alternator output voltage annually', 'Avoid overloading with aftermarket accessories without upgrading', 'Replace belt and tensioner together'],
      lifespan: '100,000–200,000 km',
      cost: 'Belt replacement: ₱1,500 – ₱5,000 | Alternator rebuild: ₱5,000 – ₱15,000 | New: ₱12,000 – ₱45,000'
    },
    {
      id: 'suspension', name: 'Suspension', icon: '🔧', tagline: 'Ride & Handling',
      shortDesc: 'Absorbs road shocks and maintains tire contact for stable handling.',
      desc: 'The suspension system is critical for both comfort and safety. It isolates the vehicle body from road irregularities while keeping the tires in contact with the road surface for maximum traction and control. Philippine roads demand robust suspension systems.',
      howItWorks: 'Springs (coil or leaf) store impact energy. Shock absorbers/dampers control how quickly the spring compresses and rebounds. Control arms locate the wheel in precise geometry. Bushings isolate noise and vibration. Anti-roll bars reduce body roll in corners.',
      problems: ['Bouncy or wallowing ride (worn shock absorbers)', 'Clunking over bumps (worn bushings or ball joints)', 'Uneven tire wear (misalignment or worn components)', 'Pulling to one side (worn control arm or tie rod)', 'Vehicle sitting low on one side (broken spring)'],
      maintenance: ['Inspect shock absorbers every 50,000 km', 'Replace rubber bushings every 60,000–100,000 km', 'Wheel alignment after hitting major potholes', 'Tire rotation every 10,000 km', 'Lubricate rubber boots on ball joints and tie rods', 'Check for oil leaks from shock absorbers'],
      lifespan: '60,000–150,000 km depending on road conditions (Philippine roads are tough)',
      cost: 'Shock absorbers: ₱8,000 – ₱40,000 (pair) | Full rebuild: ₱25,000 – ₱100,000'
    },
    {
      id: 'brakes', name: 'Brake System', icon: '🛑', tagline: 'Your Life Saver',
      shortDesc: 'Decelerates and stops the vehicle through friction.',
      desc: 'The braking system is the most critical safety system in any vehicle. It converts kinetic energy into heat through friction between brake pads/shoes and rotors/drums. Modern vehicles use ABS (Anti-lock Braking System) to prevent wheel lockup during emergency stops.',
      howItWorks: 'When you press the brake pedal, master cylinder pressure amplified by a booster pushes hydraulic fluid through brake lines to wheel cylinders. These press brake pads against rotating discs (front) or shoes against drums (rear). Friction converts kinetic energy to heat. ABS pulses pressure 10–15 times per second to prevent lockup.',
      problems: ['Squeaking or squealing (worn pad indicator)', 'Grinding metal-to-metal (pads fully worn)', 'Spongy or soft pedal (air in lines or fluid leak)', 'Vehicle pulling to one side when braking', 'Brake warning light (low fluid or sensor)', 'Vibration during braking (warped rotor)'],
      maintenance: ['Inspect brake pads every 20,000 km', 'Replace pads when below 2mm thickness', 'Change brake fluid every 2 years regardless of mileage', 'Inspect rotors for scoring or warping', 'Check parking brake cable adjustment', 'NEVER drive on worn brake pads'],
      lifespan: 'Pads: 30,000–60,000 km | Rotors: 60,000–100,000 km | Fluid: 2 years',
      cost: 'Brake pads: ₱1,500 – ₱8,000 | Rotors: ₱3,000 – ₱18,000 | Full brake job: ₱8,000 – ₱40,000'
    },
    {
      id: 'steering', name: 'Steering System', icon: '🎯', tagline: 'Your Direction',
      shortDesc: 'Transfers steering wheel input to the front wheels to control direction.',
      desc: 'The steering system translates driver input from the steering wheel into directional movement of the front wheels. Modern vehicles use power-assisted steering (hydraulic or electric) to reduce effort, especially at low speeds.',
      howItWorks: 'The steering wheel connects via a column and shaft to a rack-and-pinion gear (most modern cars) or recirculating ball gear (larger trucks). In hydraulic power steering, a pump creates pressure. In electric power steering (EPS), an electric motor provides assistance based on speed and steering angle sensor inputs.',
      problems: ['Heavy steering — loss of power assist', 'Excessive free play or wandering', 'Vibration through steering wheel at speed (balance/alignment)', 'Noise when turning at low speed (EPS motor or pump)', 'Pulling to one side (alignment or tire pressure issue)', 'Power steering fluid leak (hydraulic systems)'],
      maintenance: ['Check power steering fluid monthly (hydraulic)', 'Inspect for leaks around steering rack', 'Wheel alignment every 20,000 km or after impact', 'Replace power steering fluid every 40,000 km', 'Check tie rod ends and steering linkage annually'],
      lifespan: '150,000–300,000+ km for rack and pinion',
      cost: 'Alignment: ₱800 – ₱2,500 | Power steering pump: ₱8,000 – ₱30,000 | Rack: ₱20,000 – ₱80,000'
    },
    {
      id: 'fuel-system', name: 'Fuel System', icon: '⛽', tagline: 'Energy Supply',
      shortDesc: 'Stores and delivers fuel from the tank to the engine at precise quantities.',
      desc: 'The fuel system stores gasoline or diesel and delivers it to the engine at the correct pressure and quantity demanded by the ECU. Modern fuel injection systems deliver fuel directly or port-injected with exceptional precision.',
      howItWorks: 'An electric fuel pump (submerged in the tank on modern cars) draws fuel through a filter and pressurizes it (2–6 bar for port injection, 20–200 bar for direct injection). The ECU controls injector opening duration (pulse width) based on air flow, throttle position, temperature, and oxygen sensor feedback.',
      problems: ['Hard starting — weak fuel pump or clogged filter', 'Poor fuel economy — dirty injectors or faulty sensors', 'Fuel smell — evaporative emissions leak or injector seal', 'Rough idle — dirty or stuck injectors', 'Stalling — fuel pump failure'],
      maintenance: ['Use quality fuel (Shell V-Power, Caltex Techron, Seaoil)', 'Replace fuel filter every 30,000–40,000 km', 'Fuel injector cleaning every 30,000–50,000 km', 'Keep tank above ¼ full to keep pump cool', 'Avoid running tank completely empty (damages fuel pump)'],
      lifespan: 'Fuel pump: 100,000–200,000 km | Injectors: 150,000+ km',
      cost: 'Fuel filter: ₱500 – ₱2,500 | Injector cleaning: ₱2,000 – ₱8,000 | Fuel pump: ₱5,000 – ₱25,000'
    },
    {
      id: 'air-intake', name: 'Air Intake System', icon: '💨', tagline: 'Engine Breathing',
      shortDesc: 'Delivers clean, cold air to the engine for optimal combustion.',
      desc: 'The air intake system filters and delivers fresh air to the engine for combustion. Every combustion event needs a precise mixture of air and fuel. A clean, unrestricted air supply is critical for power, efficiency, and engine longevity.',
      howItWorks: 'Ambient air enters through an intake opening, passes through the air filter which removes particles and contaminants, through the mass airflow (MAF) sensor which measures volume, past the throttle body which controls quantity, through the intake manifold, and finally into individual cylinders.',
      problems: ['Clogged air filter reducing power and fuel economy', 'MAF sensor contamination causing rough idle', 'Cracked intake hoses causing unmetered air leaks', 'Throttle body carbon buildup in older engines', 'Induction noise (usually harmless — stock intake resonance)'],
      maintenance: ['Replace air filter every 15,000–20,000 km (more often if driving dusty roads)', 'Inspect air intake hoses for cracks annually', 'Clean MAF sensor carefully every 30,000 km', 'Clean throttle body every 60,000 km', 'Never run engine without air filter'],
      lifespan: 'Air filter: 15,000–20,000 km | MAF sensor: 100,000+ km',
      cost: 'Air filter: ₱350 – ₱2,500 | MAF sensor: ₱3,000 – ₱12,000 | Cold air intake: ₱5,000 – ₱25,000'
    },
    {
      id: 'ecu', name: 'ECU', icon: '💻', tagline: 'The Digital Brain',
      shortDesc: 'Electronic Control Unit — the computer managing all engine functions.',
      desc: 'The ECU (Engine Control Unit), also called ECM (Engine Control Module), is the central computer that controls all engine management functions. It processes data from dozens of sensors and makes thousands of calculations per second to optimize performance, efficiency, and emissions.',
      howItWorks: 'The ECU receives inputs from: oxygen sensors, MAF sensor, throttle position sensor, coolant temperature sensor, crankshaft/camshaft position sensors, knock sensor, and many others. It processes these against pre-programmed maps and instantly adjusts: fuel injection quantity and timing, ignition timing, idle speed, variable valve timing, turbo boost, and more.',
      problems: ['Check Engine Light (most ECU-related issues show as CEL)', 'Random misfires from faulty sensor inputs', 'Hard starting or no-start from ECU failure', 'Transmission shifting issues (TCU related)', 'Battery voltage spikes damaging ECU circuits'],
      maintenance: ['Never disconnect battery while engine is running', 'Protect from water intrusion (engine bay flooding)', 'Use quality battery and charging equipment', 'Address Check Engine Light promptly', 'Avoid cheap performance tunes from unknown sources'],
      lifespan: 'ECUs are very long-lasting — often outlive the vehicle if protected from water',
      cost: 'Diagnostic scan: ₱500 – ₱2,500 | Repair: ₱3,000 – ₱20,000 | Replacement: ₱15,000 – ₱120,000'
    },
    {
      id: 'exhaust', name: 'Exhaust System', icon: '🔥', tagline: 'Waste Management',
      shortDesc: 'Routes exhaust gases away from the engine and reduces noise and emissions.',
      desc: 'The exhaust system collects burned gases from the engine and routes them safely away from the cabin, while reducing noise and treating harmful emissions through catalytic conversion. The system also has a significant effect on engine performance.',
      howItWorks: 'Exhaust manifolds collect gases from each cylinder and route them to the catalytic converter (which oxidizes harmful HC, CO, and reduces NOx). The gases then pass through the resonator (tuning chamber) and muffler (noise reduction) before exiting through the tailpipe. Back pressure affects engine efficiency.',
      problems: ['Rust holes in muffler or pipes (Philippine rain and humidity)', 'Loose heat shields rattling over bumps', 'Failed catalytic converter (sulfur smell, CEL)', 'Broken exhaust hangers causing dragging', 'Loud exhaust from cracks or holes in manifold'],
      maintenance: ['Inspect underneath for rust annually', 'Check exhaust hangers for cracking', 'Address unusual exhaust sounds promptly', 'Avoid driving through deep water to prevent water ingestion', 'Replace catalytic converter when failed (required for emissions compliance)'],
      lifespan: 'Muffler: 5–10 years | Catalytic converter: 150,000+ km | Manifold: 200,000+ km',
      cost: 'Muffler: ₱3,500 – ₱18,000 | Catalytic converter: ₱8,000 – ₱45,000 | Full exhaust: ₱15,000 – ₱60,000'
    }
  ],

  /* ────────────────────────────────────────────
     BRAND TECHNOLOGIES
  ──────────────────────────────────────────── */
  technologies: [
    { id:'vtec-tech', brand:'honda', brandName:'Honda', name:'VTEC', icon:'⚡', category:'Engine', shortDesc:'Variable Valve Timing and Lift Electronic Control — Honda\'s signature performance tech.', desc:'VTEC electronically engages a high-performance camshaft profile at high RPM, dramatically increasing power output while maintaining fuel efficiency at low speeds. The famous VTEC "kick" at ~5,500 RPM is a Honda signature experience.', benefits:['Dual character: efficient at low RPM, powerful at high RPM','No compromise between performance and economy','Mechanically simple and highly reliable','Enables lightweight, high-revving engines'], models:['All Honda City, Civic, CR-V, Brio, BR-V'], howItWorks:'At low RPM, a conservative cam profile controls valve lift. Above the VTEC engagement threshold, oil pressure activates a locking pin that engages a high-lift, long-duration cam profile.' },
    { id:'earthdreams', brand:'honda', brandName:'Honda', name:'Earth Dreams Technology', icon:'🌍', category:'Efficiency', shortDesc:'Honda\'s comprehensive efficiency technology suite across engines, transmissions, and aerodynamics.', desc:'Earth Dreams is Honda\'s holistic approach to efficiency, combining direct injection, variable valve timing, low-friction internals, CVT optimization, and lightweight construction to maximize fuel economy without sacrificing performance.', benefits:['Significant fuel economy improvements','Lower CO2 emissions','No performance compromise','Applied across Honda\'s entire lineup'], models:['Honda City (esp. hybrid), Civic, CR-V, BR-V'], howItWorks:'Multiple simultaneous optimizations: direct fuel injection for better combustion efficiency, i-VTM4 for all-wheel torque, CVT with launch gear, and aerodynamic refinements all contribute to Earth Dreams efficiency.' },
    { id:'vvti-tech', brand:'toyota', brandName:'Toyota', name:'VVT-i', icon:'⚡', category:'Engine', shortDesc:'Variable Valve Timing with intelligence — Toyota\'s continuously variable cam phasing system.', desc:'Unlike VTEC\'s on/off approach, VVT-i continuously varies intake valve timing across the entire RPM range for optimal power, fuel economy, and emissions at every operating condition. Dual VVT-i also controls exhaust timing.', benefits:['Continuous optimization across all RPM','Better fuel efficiency than fixed timing','Improved low-end torque','Cleaner emissions across operating range'], models:['Toyota Vios, Corolla Altis, Innova, Fortuner, Hilux'], howItWorks:'The ECU controls hydraulic oil pressure to rotate the intake (and exhaust on Dual VVT-i) camshaft phaser up to 40-50 degrees of advance or retard, continuously optimizing valve timing.' },
    { id:'tss', brand:'toyota', brandName:'Toyota', name:'Toyota Safety Sense', icon:'🛡️', category:'Safety', shortDesc:'Toyota\'s comprehensive active safety suite with pre-collision, lane, and speed assistance.', desc:'Toyota Safety Sense (TSS) is a bundle of active safety systems that work together to help prevent collisions and reduce driver fatigue. Available on newer Toyota models in the Philippines including Corolla Altis, Fortuner, and newer Innova.', benefits:['Pre-Collision System can brake automatically','Lane Departure Alert prevents drifting','Radar Cruise Control reduces highway fatigue','Automatic High Beam improves night visibility'], models:['Corolla Altis, Fortuner (top variant), newer Innova'], howItWorks:'A front-facing camera and radar detect vehicles, pedestrians, and lane markings. The Pre-Collision System automatically applies brakes if the driver doesn\'t respond in time to an impending collision.' },
    { id:'super-select', brand:'mitsubishi', brandName:'Mitsubishi', name:'Super Select 4WD', icon:'🏔️', category:'Off-Road', shortDesc:'Mitsubishi\'s advanced 4-mode 4WD system for seamless on-road and off-road driving.', desc:'Super Select 4WD is Mitsubishi\'s sophisticated 4-wheel drive system offering 4 selectable modes: 2H (rear-wheel drive for fuel efficiency), 4H (full-time 4WD for all weather), 4HLc (locked 4WD for slippery surfaces), 4LLc (low range locked for serious off-road).', benefits:['Can be used in 4WD on dry tarmac (full-time mode)','Seamless 2WD to 4WD transition while moving','Low range for maximum traction off-road','Electronic rear differential lock (top variants)'], models:['Montero Sport (top variants), Strada (4WD variants)'], howItWorks:'The transfer case uses a viscous coupling and active torque split to distribute power between front and rear axles continuously in 4H mode. 4HLc and 4LLc mechanically lock the center differential for extreme traction.' },
    { id:'epower', brand:'nissan', brandName:'Nissan', name:'e-POWER', icon:'🔋', category:'Hybrid', shortDesc:'Nissan\'s unique hybrid system where only an electric motor drives the wheels.', desc:'e-POWER is fundamentally different from conventional hybrids. A gasoline engine acts purely as a generator to charge the battery. Only the electric motor drives the wheels. This delivers 100% electric drive character — linear acceleration, strong low-end torque — with no external charging needed.', benefits:['100% electric motor drive feel','Strong immediate torque response','No external charging required','Better city fuel economy than gasoline-only'], models:['Nissan Note e-POWER (limited PH availability)'], howItWorks:'The gasoline engine never directly drives the wheels. It only runs to generate electricity at its most efficient RPM. The high-output electric motor handles all propulsion, providing a completely different, smoother driving feel.' },
    { id:'ecoboost', brand:'ford', brandName:'Ford', name:'EcoBoost', icon:'💨', category:'Engine', shortDesc:'Ford\'s turbocharged direct injection technology — more power from smaller displacement.', desc:'EcoBoost combines turbocharging and direct fuel injection to deliver V6-like power from a 4-cylinder engine, or V8-like torque from a V6. Available in multiple displacements from 1.0L to 3.5L, EcoBoost delivers significant power and efficiency improvements.', benefits:['Up to 20% better fuel economy vs larger naturally-aspirated equivalents','Higher specific power output','Strong low-end torque for towing and hauling','Available across Ford\'s complete lineup'], models:['Ford Ranger (2.0L EcoBlue), Territory (1.5L), Everest (2.0L EcoBlue)'], howItWorks:'High-pressure direct injection sprays fuel directly into the combustion chamber for precise fuel metering. Twin-scroll turbocharging reduces lag and improves response. Together, these allow higher compression and more power from smaller displacement.' },
    { id:'copilot360', brand:'ford', brandName:'Ford', name:'Co-Pilot360', icon:'🛡️', category:'Safety', shortDesc:'Ford\'s most comprehensive active safety and driver assistance suite.', desc:'Ford Co-Pilot360 is the most comprehensive ADAS (Advanced Driver Assistance System) package in Ford\'s Philippine lineup, available on the Ranger and Everest. It bundles multiple active safety and convenience features into one integrated system.', benefits:['Pre-Collision Assist with Automatic Emergency Braking','Adaptive Cruise Control with Lane Centering','Blind Spot Information System (BLIS)','Rear Cross Traffic Alert with brake intervention','Evasive Steering Assist'], models:['Ford Ranger (Wildtrak and higher), Ford Everest'], howItWorks:'Multiple radar sensors (front, rear corners) and a front camera work together to monitor the vehicle\'s surroundings 360 degrees. The ECU processes this data to detect collision threats, lane departures, blind spot intrusions, and cross traffic.' },
    { id:'smartsense', brand:'hyundai', brandName:'Hyundai', name:'SmartSense', icon:'🛡️', category:'Safety', shortDesc:'Hyundai\'s integrated active safety and driver assistance technology bundle.', desc:'Hyundai SmartSense is the brand\'s comprehensive driver assistance package combining forward collision avoidance, lane keeping, blind spot monitoring, and rear cross-traffic detection. Available on Tucson and newer Hyundai models.', benefits:['Forward Collision Avoidance — car can brake automatically','Lane Keeping Assist prevents unintentional departures','Blind Spot Collision Warning','Rear Cross-Traffic Collision Avoidance'], models:['Hyundai Tucson, newer Accent variants'], howItWorks:'A front-facing camera and radar detect vehicles, pedestrians, cyclists, and lane markings. The system provides visual and audible warnings and, in critical situations, automatically applies braking to prevent or mitigate collisions.' },
    { id:'smartstream', brand:'kia', brandName:'Kia', name:'Smartstream Engines', icon:'⚡', category:'Engine', shortDesc:'Kia\'s latest generation engine architecture for maximum efficiency and performance.', desc:'Smartstream is Kia\'s next-generation powertrain technology, combining variable valve timing, Continuously Variable Valve Duration (CVVD — a world-first), direct injection, and a new combustion system to achieve simultaneous improvements in power, efficiency, and emissions.', benefits:['CVVD changes valve duration (world first — not just timing)','Significant fuel economy improvement','Better performance than previous generation','Lower CO2 emissions'], models:['Kia Seltos (1.4T and 1.5 Smartstream), Sportage, Carnival (2.2 Smartstream)'], howItWorks:'Conventional VVT systems only change when valves open/close. CVVD also controls how LONG valves stay open. At low load, shorter duration reduces pumping losses. At high load, longer duration maximizes power. This is a fundamentally different approach.' }
  ],

  /* ────────────────────────────────────────────
     BEGINNER GUIDES
  ──────────────────────────────────────────── */
  guides: [
    {
      id: 'first-car', icon: '🚗', title: 'How to Choose Your First Car',
      desc: 'A complete framework for first-time Filipino car buyers — from budget planning to test drives.',
      content: `
        <p>Buying your first car in the Philippines is a significant decision. Here's a structured approach:</p>
        <h3>1. Define Your Budget Realistically</h3>
        <p>Consider: Down payment (20-30%), Monthly amortization (max 20% of net income), Insurance (₱15,000-50,000/year), Registration (₱5,000-15,000/year), Fuel (₱6,000-15,000/month average), Preventive Maintenance (₱5,000-15,000 every 5,000-10,000 km).</p>
        <h3>2. Define Your Primary Use</h3>
        <ul class="guide-list">
          <li>City-only commute → Sedan or hatchback</li>
          <li>Family with children → MPV or midsize SUV</li>
          <li>Provincial trips or flooding area → SUV with high ground clearance</li>
          <li>Commercial/hauling needs → Pickup truck</li>
        </ul>
        <h3>3. Consider Philippine Road Conditions</h3>
        <p>Ground clearance matters enormously. Metro Manila floods regularly. Minimum 180mm for comfort; 200mm+ recommended for flood-prone areas. Body-on-frame vehicles (Fortuner, Everest) handle flooding better than unibody vehicles.</p>
        <h3>4. Factor in Total Cost of Ownership</h3>
        <p>Japanese brands (Toyota, Honda) have lower running costs due to widely available parts. The cheapest purchase price is rarely the cheapest car to own. Toyota Vios is consistently the best total cost of ownership in the Philippine market.</p>
        <h3>5. Always Test Drive</h3>
        <p>Drive on roads you'll actually use. Test the AC on maximum (Philippine heat is unforgiving). Test parking in a space similar to where you park. Check visibility around the car. Bring someone who has car experience if possible.</p>
      `
    },
    {
      id: 'body-types', icon: '🏎', title: 'Sedan vs SUV vs MPV vs Pickup vs Hatchback',
      desc: 'Understand every car body type available in the Philippines and which suits your lifestyle.',
      content: `
        <h3>Sedan</h3>
        <p>3-box design with separate trunk. Best for city commuting and small families. Generally the most fuel-efficient option. Lower ground clearance (130-160mm) — not ideal for flooding. Examples: Toyota Vios, Honda City, Hyundai Accent.</p>
        <h3>SUV (Sport Utility Vehicle)</h3>
        <p>High-riding vehicle with 4WD option. Excellent for flood-prone areas and rough roads. Higher running costs. 7-seat options available. Body-on-frame types (Fortuner) are tougher; unibody crossovers (Tucson) ride more comfortably. Examples: Toyota Fortuner, Mitsubishi Montero Sport, Ford Everest.</p>
        <h3>MPV (Multi-Purpose Vehicle)</h3>
        <p>Maximizes passenger capacity (7-9 seats). Van-like driving feel but practical for large Filipino families. Generally more economical than SUVs. Examples: Toyota Innova, Mitsubishi Xpander, Kia Carnival.</p>
        <h3>Pickup Truck</h3>
        <p>Open cargo bed for hauling. 4WD capability. High towing capacity. Rough ride when unloaded. Preferred for commercial, farm, and adventure use. Examples: Toyota Hilux, Ford Ranger, Mitsubishi Strada.</p>
        <h3>Hatchback</h3>
        <p>Compact 2-box design with rear hatch. Most affordable option. Excellent urban maneuverability. Very fuel-efficient. Limited cargo and passenger space. Best for solo commuters. Examples: Honda Brio, Suzuki Swift, Kia Picanto.</p>
      `
    },
    {
      id: 'at-vs-mt', icon: '⚙️', title: 'Automatic vs Manual Transmission',
      desc: 'Make the right transmission choice for Philippine driving conditions.',
      content: `
        <h3>Automatic Transmission (AT / CVT / DCT)</h3>
        <p>Shifts gears automatically using hydraulic or electronic systems. In Metro Manila stop-and-go traffic, automatic is dramatically less fatiguing. Modern CVTs (Continuously Variable Transmissions) are the most fuel-efficient option. Dual-clutch transmissions (DCT) offer the fastest shifts and most performance.</p>
        <p><strong>Best for:</strong> Metro Manila commuting, beginners, heavy traffic, elderly drivers.</p>
        <p><strong>Downsides:</strong> ₱30,000-80,000 price premium over manual. Higher repair costs if transmission fails.</p>
        <h3>Manual Transmission (MT)</h3>
        <p>Driver controls gear selection with clutch and stick. Lower purchase price. Lower maintenance cost. More control on mountain roads. Better fuel economy when driven skillfully. Preferred by performance enthusiasts and commercial vehicle drivers.</p>
        <p><strong>Best for:</strong> Provincial/mountain driving, budget-conscious buyers, driving enthusiasts, commercial use.</p>
        <p><strong>Downsides:</strong> Exhausting in heavy Manila traffic. Requires learning curve. Less desirable resale in some segments.</p>
        <h3>Philippine Recommendation</h3>
        <p>If you drive primarily in Metro Manila or major cities with heavy traffic: <strong>Choose automatic.</strong> If you drive mostly provincial roads or are budget-conscious: <strong>Manual is fine.</strong></p>
      `
    },
    {
      id: 'gas-vs-diesel', icon: '⛽', title: 'Gasoline vs Diesel Engines',
      desc: 'Which fuel type makes sense for your driving habits in the Philippines?',
      content: `
        <h3>Gasoline Engines</h3>
        <p>Lower initial vehicle price. Quieter and smoother. Better performance at high RPM. Lower engine maintenance cost generally. More refined for city driving. Not ideal for heavy towing. Examples: Toyota Vios, Honda City, Mitsubishi Xpander.</p>
        <h3>Diesel Engines</h3>
        <p>Better fuel economy on long highway runs (10-20% improvement). More torque for towing, hauling, and off-road. Diesel fuel is generally cheaper per liter in the Philippines. Higher initial vehicle cost (₱50,000-150,000 premium). Noisier (though modern common-rail diesel is much quieter). More expensive maintenance. Preferred for SUVs, pickups, and heavy-use vehicles. Examples: Toyota Fortuner, Ford Ranger, Mitsubishi Strada.</p>
        <h3>When to Choose Diesel</h3>
        <ul class="guide-list">
          <li>You drive 100+ km per day and/or highway regularly</li>
          <li>You need to tow or haul heavy loads</li>
          <li>You want the best hill-climbing torque</li>
          <li>You're buying an SUV or pickup truck</li>
        </ul>
        <h3>When to Choose Gasoline</h3>
        <ul class="guide-list">
          <li>Primarily city/urban driving</li>
          <li>Buying a sedan, hatchback, or compact MPV</li>
          <li>Budget-conscious on vehicle price</li>
          <li>Prioritizing smooth, quiet engine operation</li>
        </ul>
      `
    },
    {
      id: 'maintenance', icon: '🔧', title: 'Basic Vehicle Maintenance Guide',
      desc: 'Essential preventive maintenance for Filipino car owners to protect their investment.',
      content: `
        <h3>Engine Oil (Most Critical)</h3>
        <p>Change every 5,000 km (mineral) or 8,000-10,000 km (synthetic). In Philippine heat and traffic, use synthetic oil if possible. Never go past your oil change interval. This single maintenance item prevents 80% of engine problems.</p>
        <h3>Tires</h3>
        <p>Check pressure weekly when cold. Recommended PSI is on the door jamb sticker or owner's manual. Rotate every 10,000 km. Align wheels after hitting major potholes or every 20,000 km. Replace when tread depth reaches 2mm (get a tread depth gauge for ~₱200).</p>
        <h3>Coolant</h3>
        <p>Check level monthly. Flush every 2 years or 40,000 km. NEVER open the radiator cap when the engine is hot. Use coolant recommended by your car's manufacturer — never mix types.</p>
        <h3>Air Filter</h3>
        <p>Replace every 15,000-20,000 km. If you drive dusty provincial roads, replace more frequently. A clean air filter improves both fuel economy and engine protection.</p>
        <h3>Brake Fluid</h3>
        <p>Replace every 2 years regardless of mileage. Brake fluid absorbs moisture over time, lowering its boiling point. Old fluid can cause brake fade or failure in steep downhill driving.</p>
        <h3>Battery</h3>
        <p>Expect 2-3 years in Philippine climate. Test it annually after year 2. Clean terminal corrosion. Replace proactively — don't wait until you're stranded.</p>
      `
    },
    {
      id: 'dashboard-lights', icon: '🚨', title: 'Dashboard Warning Lights Explained',
      desc: 'What every dashboard light means and which ones require immediate action.',
      content: `
        <h3>🔴 RED — Stop Immediately</h3>
        <ul class="guide-list">
          <li><strong>Engine Temperature (thermometer icon):</strong> Overheating. Pull over immediately. Do not continue driving.</li>
          <li><strong>Oil Pressure (oil can icon):</strong> No oil pressure. Turn off engine immediately to prevent catastrophic damage.</li>
          <li><strong>Battery (battery icon):</strong> Charging system failure. Drive directly to the nearest shop if possible.</li>
          <li><strong>Brake System:</strong> Brake fluid low or brake system failure. Have inspected immediately.</li>
          <li><strong>Power Steering:</strong> Loss of steering assist. Can still steer but requires much more effort.</li>
        </ul>
        <h3>🟡 YELLOW — Service Soon</h3>
        <ul class="guide-list">
          <li><strong>Check Engine (engine icon):</strong> ECU has detected a fault. Get a diagnostic scan within a week.</li>
          <li><strong>TPMS (tire with exclamation):</strong> Tire pressure low. Check and inflate tires.</li>
          <li><strong>ABS:</strong> Anti-lock brake system fault. Normal braking works but ABS is disabled.</li>
          <li><strong>Traction Control / VSC:</strong> Stability system fault. Drive carefully, have checked.</li>
          <li><strong>Service Due / Maintenance:</strong> Scheduled maintenance interval reached.</li>
        </ul>
        <h3>🔵 / 🟢 — Informational</h3>
        <ul class="guide-list">
          <li><strong>High Beam (blue):</strong> High beams are on. Normal.</li>
          <li><strong>Turn Signal (green flashing):</strong> Turn signal active. Normal.</li>
          <li><strong>4WD Engaged:</strong> 4-wheel drive is active. Normal when in 4WD mode.</li>
        </ul>
      `
    }
  ],

  /* ────────────────────────────────────────────
     NEWS ITEMS
  ──────────────────────────────────────────── */
  news: [
    { id:'n1', icon:'🚙', tag:'New Model', title:'Toyota GR Corolla Makes Philippine Debut at 2025 Manila Auto Show', date:'January 22, 2025', preview:'The performance variant of the Corolla arrives in the Philippines with 296 hp and GR-Four all-wheel drive, targeting driving enthusiasts.' },
    { id:'n2', icon:'⚡', tag:'Electric Vehicles', title:'Hyundai IONIQ 6 Now Available at Dealerships Nationwide', date:'January 18, 2025', preview:'Hyundai\'s aerodynamic electric sedan arrives in PH with up to 400km range and ultra-fast 800V charging capability.' },
    { id:'n3', icon:'📊', tag:'Industry Report', title:'PH Auto Sales Hit All-Time Record: 458,000 Units in 2024', date:'January 15, 2025', preview:'CAMPI and AVID report combined sales exceeding 458,000 vehicles — the highest in Philippine automotive history.' },
    { id:'n4', icon:'🚚', tag:'New Arrival', title:'Ford Ranger Raptor R Performance Edition Launched in Philippines', date:'January 10, 2025', preview:'The highest-performance Ranger variant arrives with a 3.0L EcoBoost V6, FOX shocks, and Baja-inspired off-road hardware.' },
    { id:'n5', icon:'🇵🇭', tag:'Regulation', title:'LTO Implements New Emission Standards for 2025 Model Year Vehicles', date:'January 8, 2025', preview:'The Land Transportation Office announces stricter emission requirements aligned with Euro 4 standards for all new vehicles.' },
    { id:'n6', icon:'🔋', tag:'Hybrid', title:'Mitsubishi Outlander PHEV Philippine Launch Date Confirmed', date:'January 5, 2025', preview:'MMPC confirms Q2 2025 Philippine launch for the Outlander PHEV, bringing plug-in hybrid technology to the brand\'s SUV lineup.' }
  ],

  /* ────────────────────────────────────────────
     FAQ ITEMS
  ──────────────────────────────────────────── */
  faqs: [
    { q:'What is the best first car to buy in the Philippines?', a:'The Toyota Vios is consistently recommended for first-time buyers in the Philippines due to its unmatched resale value, nationwide parts availability, proven reliability, and affordable running costs. The Honda Brio and Mitsubishi Mirage G4 are excellent alternatives for buyers prioritizing fuel efficiency and lower purchase price.' },
    { q:'Is it worth buying a brand new car or second-hand in the Philippines?', a:'Brand new cars offer manufacturer warranty, latest safety tech, and financing options. Second-hand vehicles offer better value if properly inspected. Certified Pre-Owned (CPO) programs from Toyota, Honda, and Mitsubishi offer a good middle ground. For first-time buyers unfamiliar with car inspection, brand new or CPO is recommended.' },
    { q:'What ground clearance do I need for Metro Manila flooding?', a:'Minimum 180-190mm for light flooding. 200mm+ is recommended for flood-prone areas. Body-on-frame vehicles like the Toyota Fortuner (279mm) and Ford Everest (225mm) handle serious flooding best. Sedans with 130-155mm should avoid flooded roads entirely.' },
    { q:'Is diesel or gasoline better for Philippine roads?', a:'Diesel is better for highway, provincial driving, towing, and heavy use. Gasoline is better for pure city driving, lighter vehicles (sedans/hatchbacks), and buyers who prioritize lower initial cost and quieter operation. If you drive over 100km daily, diesel\'s fuel savings offset the higher vehicle price within 3-5 years.' },
    { q:'How often should I change my engine oil in the Philippines?', a:'Every 5,000 km for conventional mineral oil, or every 8,000-10,000 km for fully synthetic oil. In the Philippine climate (heat, dust, traffic), erring toward more frequent changes is always safer. Most manufacturers recommend 5,000 km intervals for Philippine conditions. Never exceed your oil change interval.' },
    { q:'What documents do I need to register my car with the LTO?', a:'For new vehicles: Sales Invoice, Official Receipt, Deed of Sale (if applicable), Motor Vehicle Inspection Report (MVIR), Insurance Certificate (at least CTPL/compulsory third party liability), and LTO application form. For annual renewal: Previous OR/CR, Insurance certificate, Emission test result from accredited center.' },
    { q:'Which car has the best resale value in the Philippines?', a:'Toyota consistently dominates resale value in the Philippines. The Fortuner retains approximately 70-80% of its value after 3 years. The Vios retains around 65-75%. Honda follows Toyota closely. Korean brands (Hyundai, Kia) have improved but still trail Japanese brands in resale value. Pickup trucks generally hold value well.' },
    { q:'Is it safe to drive through floodwater in my car?', a:'Exercise extreme caution. Never drive through water deeper than the bottom of your door frame. Moving water is particularly dangerous — even shallow fast-moving water can carry away a vehicle. After driving through water, test your brakes immediately by applying them gently at low speed. If water entered the air intake, the engine could hydro-lock — turn off immediately and do not restart.' }
  ]

}; // end DATA

// ── Make globally available
window.DATA = DATA;
