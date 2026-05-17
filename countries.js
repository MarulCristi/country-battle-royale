// World countries data organized by continents
// Each continent maintains its own list of countries with their characteristics
const worldCountries = {
    // AMERICAS
    "United States": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/us.png",
        capital: "Washington D.C.",
        strengths: ["military supremacy", "economic dominance", "fast food empire", "hollywood propaganda", "tech giants", "gun culture", "space race", "aircraft carriers", "dollar hegemony", "burger diplomacy"],
        specialty: "Rules by burgers, bombs, and box office",
        attacks: ["🍔 Burger Bombardment", "💵 Dollar Domination", "🎬 Hollywood Hypnosis", "🚁 Apache Strike", "🍕 Pizza Delivery Drone", "🏈 Football Tackle", "🗽 Liberty Laser", "💻 Silicon Valley Hack", "🛸 Space Force Beam", "🌭 Hot Dog Artillery", "🎪 Electoral Circus", "⚾ Baseball Fastball"]
    },
    "Canada": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/ca.png",
        capital: "Ottawa",
        strengths: ["apologizing", "maple syrup monopoly", "hockey violence", "winter survival", "beaver engineering", "healthcare system", "politeness weapon", "Tim Hortons addiction", "French confusion", "moose encounters"],
        specialty: "Kills you kindly with frozen pucks and syrup",
        attacks: ["🍁 Maple Syrup Flood", "🏒 Hockey Slap Shot", "❄️ Arctic Blast", "🦫 Beaver Dam Block", "☕ Double-Double OD", "🦌 Moose Stampede", "😊 Aggressive Apology", "🏥 Wait List Stall", "🥞 Poutine Overload", "🇫🇷 Bilingual Confusion", "🌲 Lumber Drop", "⛸️ Ice Rink Slip"]
    },
    "Mexico": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/mx.png",
        capital: "Mexico City",
        strengths: ["taco supremacy", "cartel logistics", "ancient ruins", "mariachi loudness", "tequila production", "dia de muertos", "beach resorts", "spicy tolerance", "wall experience", "lucha libre"],
        specialty: "Spicy chaos delivered with a smile and a skeleton",
        attacks: ["🌮 Taco Storm", "🌶️ Chili Inferno", "💀 Skeleton Army", "🎺 Mariachi Earbleed", "🍹 Tequila Burn", "🏖️ Tourist Trap", "🤼 Lucha Libre Slam", "🏛️ Pyramid Collapse", "🌵 Cactus Field", "🎉 Piñata Explosion", "🦅 Aztec Eagle Dive", "🚧 Border Wall Jump"]
    },
    "Brazil": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/br.png",
        capital: "Brasília",
        strengths: ["football obsession", "carnival chaos", "amazon rainforest", "samba rhythm", "favela maze", "beach culture", "jiu-jitsu mastery", "barbecue excess", "corruption creativity", "giant jesus"],
        specialty: "Dances through danger with football tricks",
        attacks: ["⚽ Football Fury", "🎭 Carnival Confusion", "🌳 Amazon Jungle Trap", "💃 Samba Hypnosis", "🥩 Churrasco Smoke", "🏖️ Copacabana Sand Blast", "🤼 BJJ Submission", "🗿 Christ Blessing/Curse", "🦜 Parrot Screech", "🎊 Festival Overload", "🏚️ Favela Maze", "☕ Coffee Export Cut"]
    },
    "Argentina": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/ar.png",
        capital: "Buenos Aires",
        strengths: ["Messi worship", "beef consumption", "tango aggression", "economic collapse experience", "wine production", "italian spanish confusion", "glacier tourism", "mate addiction", "pope bragging rights"],
        specialty: "Dribbles through crises with Messi grace",
        attacks: ["⚽ Messi Magic", "🥩 Beef Avalanche", "💃 Tango Trip", "💸 Peso Collapse", "🍷 Malbec Intoxication", "⛰️ Andes Avalanche", "🧉 Mate Energy", "⚽ World Cup Flex", "🎺 Tango Music Stun", "🏔️ Patagonia Wind", "🐧 Penguin Swarm", "👴 Pope Blessing"]
    },
    "Chile": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/cl.png",
        capital: "Santiago",
        strengths: ["weird geography", "earthquake immunity", "copper mining", "wine export", "desert dryness", "penguin protection", "long thin memes", "andes mountains"],
        specialty: "Survives by being too narrow to hit",
        attacks: ["🌋 Volcanic Eruption", "⛏️ Copper Avalanche", "🍷 Wine Flood", "🏜️ Atacama Dryness", "🐧 Antarctic Penguin", "🌊 Pacific Tsunami", "⛰️ Andes Crush", "🌍 Earthquake Shake", "🏔️ Glacier Slide", "🎿 Ski Slope Speed", "🍇 Vineyard Tangle", "📏 Geography Confusion"]
    },
    "Colombia": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/co.png",
        capital: "Bogotá",
        strengths: ["coffee quality", "cartel history", "emerald mining", "salsa dancing", "biodiversity", "double coastlines", "cumbia rhythm", "narcos tourism"],
        specialty: "Caffeinated chaos with emerald shine",
        attacks: ["☕ Coffee Overdose", "💎 Emerald Blinding", "💃 Salsa Spin", "🌿 Jungle Ambush", "🎶 Cumbia Confusion", "🌊 Double Coast Attack", "🦜 Parrot Swarm", "⚽ Bicycle Kick", "🏔️ Andean Altitude", "🌸 Flower Export", "📺 Narcos Flashback", "🚁 Helicopter Money Drop"]
    },
    "Peru": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/pe.png",
        capital: "Lima",
        strengths: ["Machu Picchu tourism", "guinea pig cuisine", "pisco rivalry", "llama transportation", "pan flute annoying", "ceviche mastery", "inca heritage"],
        specialty: "Ancient empire vibes with questionable meat",
        attacks: ["🏛️ Machu Picchu Collapse", "🐹 Guinea Pig Swarm", "🍹 Pisco Sour", "🦙 Llama Spit", "🎺 Pan Flute Echo", "🐟 Ceviche Poison", "👑 Inca Gold Curse", "⛰️ Mountain Sickness", "🌊 Amazon Source Flood", "🎭 Mask Dance Trance", "🧵 Textile Weave Trap", "☀️ Sun Worship Beam"]
    },
    "Venezuela": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/ve.png",
        capital: "Caracas",
        strengths: ["oil curse", "inflation records", "beauty pageants", "arepa obsession", "waterfall height", "baseball talent", "economic collapse speedrun"],
        specialty: "Hyperinflation as a battle tactic",
        attacks: ["💸 Hyperinflation Wave", "🛢️ Oil Spill", "👑 Beauty Queen Dazzle", "🌮 Arepa Artillery", "🌊 Angel Falls Drop", "⚾ Baseball Pitch", "📉 Economic Collapse", "🎭 Telenovela Drama", "🏖️ Caribbean Breeze", "🦜 Parrot Propaganda", "⛽ Gas Station Queue", "💵 Worthless Currency Flood"]
    },
    "Cuba": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/cu.png",
        capital: "Havana",
        strengths: ["revolution nostalgia", "cigar quality", "vintage cars", "rum production", "baseball dominance", "healthcare exports", "salsa heritage", "embargo survival"],
        specialty: "Survives sanctions with cigars and classic cars",
        attacks: ["🚗 Classic Car Ram", "🚬 Cigar Smoke Screen", "🍹 Mojito Intoxication", "⚾ Baseball Domination", "💃 Salsa Distraction", "🩺 Doctor Export", "☭ Revolution Echo", "🏖️ Beach Defection", "🎺 Buena Vista Social", "📻 Radio Propaganda", "🌴 Palm Tree Drop", "⚡ Embargo Resilience"]
    },

    // ASIA + AUSTRALIA
    "China": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/cn.png",
        capital: "Beijing",
        strengths: ["massive population", "economic powerhouse", "great wall defense", "manufacturing dominance", "panda diplomacy", "cheap knockoffs", "social credit system", "mahjong mastery", "pollution immunity", "construction speed records", "firewall expertise", "dumpling warfare"],
        specialty: "The Middle Kingdom steamrolls opponents with sheer numbers",
        attacks: ["🏭 Industrial Smog Cloud", "🐉 Dragon Breath", "🧱 Great Wall Slam", "💰 Economic Warfare", "🐼 Panda Cuteness Overload", "📱 Smartphone Explosion", "🥟 Dumpling Artillery", "🚄 High-Speed Rail Ram", "🧧 Social Envelope Bribery", "🎯 Social Credit Deduction", "🔥 Firewall Block", "🏗️ Instant City Construction"]
    },
    "India": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/in.png",
        capital: "New Delhi",
        strengths: ["1.4 billion people", "spicy food", "IT call centers", "bollywood dance moves", "cricket obsession", "yoga flexibility", "monsoon survival", "sacred cow protection", "jugaad innovation", "traffic chaos immunity", "arranged marriage efficiency", "multilingual confusion"],
        specialty: "Overwhelms enemies with population and curry powder",
        attacks: ["🌶️ Spice Storm", "💃 Bollywood Confusion", "🕉️ Spiritual Energy Blast", "☎️ Tech Support Overload", "🏏 Cricket Bat Smash", "🧘 Yoga Pretzel Trap", "🌧️ Monsoon Flood", "🛺 Rickshaw Rampage", "🎭 Cultural Overwhelm", "💍 Marriage Pressure Attack", "🗣️ Language Switching Dizzy"]
    },
    "Japan": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/jp.png",
        capital: "Tokyo",
        strengths: ["anime power", "robot technology", "earthquake resistance", "sushi precision", "vending machine obsession", "work-life imbalance", "kawaii culture", "pachinko addiction", "punctuality perfection", "miniaturization mastery", "seasonal allergies", "ramen dedication"],
        specialty: "Strikes with kawaii cuteness and deadly efficiency",
        attacks: ["🗾 Earthquake Tremor", "🤖 Mecha Assault", "🍣 Sushi Shuriken", "⚡ Lightning Strike", "🎌 Anime Transformation", "🕹️ Pachinko Ball Barrage", "🍜 Ramen Noodle Whip", "⏰ Punctuality Pressure", "🌸 Cherry Blossom Blizzard", "📱 Emoji Overload", "🎮 Gaming Console Bash", "🏪 Vending Machine Avalanche"]
    },
    "South Korea": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/kr.png",
        capital: "Seoul",
        strengths: ["K-pop addiction", "gaming skills", "plastic surgery", "kimchi breath", "internet speed", "competitive education", "beauty standards", "starcraft mastery", "drama obsession", "smartphone dominance", "late-night culture", "delivery everything"],
        specialty: "Conquers through irresistible pop culture and esports rage",
        attacks: ["🎵 K-Pop Mind Control", "🎮 Gaming Rage Quit", "💄 Beauty Standards Attack", "🌶️ Kimchi Gas Cloud", "📶 Internet Speed Overwhelm", "📚 Study Pressure Crush", "📺 K-Drama Emotional Manipulation", "⭐ StarCraft APM Spam", "🛵 Delivery Motorcycle Swarm", "📱 Samsung Explosion", "🍖 Korean BBQ Smoke", "🛒 Online Shopping Addiction"]
    },
    "Indonesia": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/id.png",
        capital: "Jakarta",
        strengths: ["17,000 islands", "volcanic activity", "traffic jams", "spice monopoly", "island hopping", "tsunami experience", "batik patterns", "instant noodle consumption", "palm oil everywhere", "diversity chaos", "flood adaptation", "motorcycle taxis"],
        specialty: "Drowns opponents in island chaos and volcanic fury",
        attacks: ["🌋 Volcanic Eruption", "🏝️ Island Bombardment", "🚗 Traffic Jam Trap", "🌶️ Spice Storm", "🌊 Tsunami Wave", "🎨 Batik Pattern Hypnosis", "🍜 Instant Noodle Flood", "🌴 Palm Oil Slick", "🏍️ Ojek Motorcycle Swarm", "🌧️ Monsoon Deluge", "🕌 Call to Prayer Echo", "🐒 Orangutan Swing Attack"]
    },
    "Australia": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/au.png",
        capital: "Canberra",
        strengths: ["everything deadly", "desert survival", "cricket dominance", "beer culture", "accent confusion", "kangaroo boxing", "vegemite torture", "great barrier reef", "bushfire seasons", "upside down jokes"],
        specialty: "Even the wildlife wants you dead mate",
        attacks: ["🦘 Kangaroo Kick", "🕷️ Spider Ambush", "🐍 Snake Bite", "🦈 Shark Attack", "🔥 Bushfire Inferno", "🏏 Cricket Ball Bouncer", "🍺 Beer Bottle Smash", "🌊 Rip Current Drag", "☀️ Outback Heat Death", "🦎 Crocodile Roll", "🪃 Boomerang Return", "🥫 Vegemite Taste Test"]
    },
    "Thailand": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/th.png",
        capital: "Bangkok",
        strengths: ["muay thai kicks", "street food", "ladyboy surprises", "elephant trampling", "massage therapy", "tuk-tuk chaos", "temple abundance", "smile diplomacy", "tom yum soup", "beach paradise", "red bull origins", "spicy tolerance"],
        specialty: "Smiles while delivering devastating muay thai combos",
        attacks: ["🥊 Muay Thai Combo", "🐘 Elephant Charge", "🍜 Street Food Poisoning", "😊 Deadly Smile", "💆 Massage Pressure Points", "🛺 Tuk-Tuk Rampage", "⛩️ Temple Bell Stun", "🍲 Tom Yum Burn", "🏖️ Tourist Trap", "⚡ Red Bull Energy Surge", "🌺 Flower Garland Strangle", "🌶️ Spice Tolerance Test"]
    },
    "Vietnam": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/vn.png",
        capital: "Hanoi",
        strengths: ["tunnel warfare", "pho addiction", "motorbike swarms", "rice field tactics", "coffee culture", "bamboo flexibility", "monsoon mastery", "noodle soup variety", "american war experience", "french colonial memories", "conical hat defense", "street crossing skills"],
        specialty: "Emerges from underground tunnels when you least expect it",
        attacks: ["🕳️ Tunnel Ambush", "🍜 Pho Steam Attack", "🏍️ Motorbike Swarm", "🌾 Rice Field Camouflage", "☕ Coffee Addiction Withdrawal", "🎋 Bamboo Forest Maze", "🌧️ Monsoon Guerrilla Strike", "👒 Conical Hat Spin", "🥖 Baguette Boomerang", "🛣️ Street Crossing Chaos", "🌸 Lotus Petal Storm", "🐍 Snake Wine Poison"]
    },
    "Philippines": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/ph.png",
        capital: "Manila",
        strengths: ["typhoon survival", "jeepney chaos", "karaoke torture", "island hopping", "overseas worker remittances", "basketball obsession", "rice meals", "colonial confusion", "catholic devotion", "traffic nightmare", "celebrity politics", "extended family networks"],
        specialty: "Survives everything nature throws and sings about it",
        attacks: ["🌪️ Typhoon Fury", "🚐 Jeepney Ram", "🎤 Karaoke Torture", "🏖️ Island Storm", "💰 OFW Remittance Dependency", "🏀 Basketball Court Takeover", "🍚 Rice Meal Overwhelm", "⛪ Catholic Guilt Trip", "📺 Celebrity Politics Confusion", "🚗 Traffic Apocalypse", "👪 Extended Family Pressure", "🥥 Coconut Oil Slick"]
    },
    "Malaysia": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w320/my.png",
        capital: "Kuala Lumpur",
        strengths: ["twin towers", "palm oil everywhere", "racial harmony", "food court wars", "durian obsession", "shopping mall culture", "truly asia marketing", "f1 racing", "islamic banking", "jungle survival", "mamak stall culture", "air asia everywhere"],
        specialty: "Truly Asia means truly confusing for enemies",
        attacks: ["🏢 Twin Tower Slam", "🌴 Palm Oil Slick", "🍛 Food Court Chaos", "🌍 Cultural Harmony", "🍈 Durian Smell Bomb", "🛍️ Shopping Mall Maze", "🏎️ F1 Speed Burst", "🏦 Islamic Banking Confusion", "🌿 Jungle Vine Trap", "☕ Mamak Stall Gathering", "✈️ Budget Airline Swarm", "🎭 Multicultural Identity Crisis"]
    },
    "Singapore": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w320/sg.png",
        capital: "Singapore",
        strengths: ["expensive everything", "chewing gum ban", "perfect efficiency", "tiny but rich", "hawker center mastery", "caning punishment", "garden city obsession", "merlion pride", "air conditioning addiction", "kiasu mentality", "english-mandarin switching", "shopping paradise"],
        specialty: "Small nation, big wallet, bigger attitude",
        attacks: ["💰 Money Tsunami", "🚫 Regulation Bombardment", "❄️ AC Freeze Ray", "🦁 Lion City Roar", "🍜 Hawker Center Food Coma", "🌿 Garden City Overgrowth", "📏 Efficiency Stress", "🏪 Shopping Mall Trap", "🗣️ Singlish Confusion", "🚗 COE Price Shock", "⚡ Kiasu Competition", "🌡️ Humidity Horror"]
    },
    "Pakistan": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w320/pk.png",
        capital: "Islamabad",
        strengths: ["nuclear weapons", "cricket obsession", "mountain hideouts", "curry competition", "chai addiction", "military coups", "kashmir dispute", "truck art", "hospitality culture", "kite flying", "biryani mastery"],
        specialty: "Plays cricket while threatening nuclear war",
        attacks: ["☢️ Nuclear Threat", "🏏 Cricket Ball Barrage", "⛰️ Mountain Avalanche", "🌶️ Curry Burn", "🍵 Chai Dependency", "🚁 Military Helicopter Strike", "🪁 Kite String Slice", "🍚 Biryani Spice Bomb", "🚚 Truck Art Dazzle", "🤝 Hospitality Overwhelm", "🗺️ Kashmir Argument", "🕌 Call to Prayer Amplify"]
    },
    "Bangladesh": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w320/bd.png",
        capital: "Dhaka",
        strengths: ["flooding expertise", "textile sweatshops", "rickshaw traffic", "river deltas", "monsoon mastery", "overpopulation experience", "bengali fish curry", "cricket passion", "jute production", "cyclone survival", "river navigation", "garment export dominance"],
        specialty: "Drowns problems in monsoon floods and cheap clothing",
        attacks: ["🌊 Monsoon Flood", "👕 Textile Avalanche", "🚲 Rickshaw Stampede", "🐅 Bengal Tiger Pounce", "🌀 Cyclone Spin", "🐟 Fish Curry Flood", "🏏 Cricket Fever", "🌾 Jute Fiber Bind", "🚣 River Boat Ram", "👔 Garment Factory Overwhelm", "🌧️ Perpetual Rain Dance", "🏠 Flood Adaptation Flexibility"]
    },
    "New Zealand": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/nz.png",
        capital: "Wellington",
        strengths: ["sheep ratio", "hobbit tourism", "rugby brutality", "accent similarity", "earthquake architecture", "kiwi bird protection", "lord of the rings royalties", "dairy exports"],
        specialty: "Confused for Australia but greener and with hobbits",
        attacks: ["🐑 Sheep Stampede", "🏉 Rugby Tackle", "🌋 Volcanic Surprise", "🥝 Kiwi Bird Peck", "🎬 Film Location Fee", "🏔️ Mountain Avalanche", "🌊 Earthquake Liquefaction", "🧙 Wizard Staff Strike", "🥛 Dairy Export Flood", "🎭 Haka War Dance", "🌿 Green Landscape Blind", "⛰️ Fiordland Maze"]
    },
    "Taiwan": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w320/tw.png",
        capital: "Taipei",
        strengths: ["semiconductor supremacy", "bubble tea economics", "night market agility", "typhoon adaptation", "high-speed rail", "IT manufacturing", "island defenses"],
        specialty: "Makes half the world's chips while dodging geopolitics",
        attacks: ["💻 Chip Supply Chain Choke", "🧋 Bubble Tea Stickiness", "🚄 HSR Sonic Burst", "🛡️ Strait Defense Grid", "🌪️ Typhoon Redirect", "🏮 Night Market Swarm", "🎮 Console Contract Flex"]
    },
    "Saudi Arabia": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w320/sa.png",
        capital: "Riyadh",
        strengths: ["oil money", "desert heat", "pilgrimage crowds", "modern city building", "mecca control", "camel racing", "date cultivation", "sand dune mobility", "air conditioning mastery", "gold souk abundance", "falcon hunting", "pearl diving history"],
        specialty: "Swimming in oil money while building cities in the desert",
        attacks: ["💰 Money Rain", "🏜️ Desert Mirage", "🕋 Pilgrimage Stampede", "🏙️ Mega City Crush", "🐪 Camel Caravan Charge", "🍯 Date Syrup Trap", "🌊 Sand Dune Tsunami", "❄️ AC Freeze Desert", "🏺 Gold Souk Dazzle", "🦅 Falcon Dive Bomb", "🦪 Pearl Dive Depth", "⛽ Oil Gusher Explosion"]
    },
    "Israel": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w320/il.png",
        capital: "Jerusalem",
        strengths: ["tech startup hub", "desert agriculture", "military efficiency", "historical arguments", "hummus wars", "kibbutz communalism", "dead sea floating", "archaeological digging", "water technology", "diamond cutting", "intelligence networks", "wall construction"],
        specialty: "Turns deserts green and conflicts complicated",
        attacks: ["💻 Tech Disruption", "🌵 Desert Bloom", "🚁 Precision Strike", "📜 Historical Claim", "🧄 Hummus Superiority", "🏘️ Kibbutz Collective Work", "🌊 Dead Sea Salt Sting", "⛏️ Archaeological Evidence", "💧 Water Innovation", "💎 Diamond Cutting Precision", "🕵️ Intelligence Gathering", "🧱 Wall Building Speed"]
    },
    "Palestine": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w320/ps.png",
        capital: "Ramallah (de facto)",
        strengths: ["resilience", "stone throwing accuracy", "market resilience", "ancient terraces", "international sympathy", "olive cultivation", "checkpoint patience"],
        specialty: "Turns survival mode into an entire meta",
        attacks: ["🕊️ Diplomatic Pressure", "🫒 Olive Branch Barrage", "🧱 Stone Volley", "🕌 Call to Prayer Resonance", "🏘️ Alleyway Ambush", "🛍️ Market Crowd Confusion", "📢 Chanted Momentum"]
    },

    // AFRICA
    "Nigeria": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/ng.png",
        capital: "Abuja",
        strengths: ["population power", "nollywood production", "prince email scams", "oil wealth", "afrobeats domination", "generator dependence", "jollof rice wars", "hustle culture", "religious diversity", "pidgin english"],
        specialty: "Scams you while dancing to afrobeats",
        attacks: ["📧 Prince Email Scam", "🎬 Nollywood Drama", "🎵 Afrobeat Blast", "🍚 Jollof Rice Superiority", "⚡ Generator Exhaust", "🛢️ Oil Export Cut", "💃 Azonto Dance Distraction", "🙏 Mega Church Prosperity", "📱 Multiple SIM Strategy", "🚗 Go-Slow Traffic", "🌶️ Pepper Soup Burn", "💰 Lagos Hustle"]
    },
    "Egypt": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/eg.png",
        capital: "Cairo",
        strengths: ["pyramid tourism", "ancient civilization", "nile control", "hieroglyphic confusion", "mummy curses", "suez canal leverage", "sphinx riddles", "pharaoh nostalgia", "desert expertise"],
        specialty: "5000 years of history and still arguing about it",
        attacks: ["🏛️ Pyramid Crush", "🧟 Mummy Curse", "🌊 Nile Flood Control", "📜 Hieroglyphic Confusion", "🐫 Camel Spit", "🚢 Canal Blockage", "🗿 Sphinx Riddle Trap", "☀️ Desert Sun Burn", "👑 Pharaoh's Wrath", "🏺 Ancient Treasure Curse", "🐍 Cobra Strike", "⛵ Felucca Ram"]
    },
    "South Africa": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/za.png",
        capital: "Pretoria/Cape Town/Bloemfontein",
        strengths: ["three capitals", "rainbow nation", "apartheid history", "wildlife safaris", "diamond mining", "rugby dominance", "wine production", "load shedding experience", "11 languages", "vuvuzela noise"],
        specialty: "Most organized chaos on the continent",
        attacks: ["💎 Diamond Storm", "🦁 Big Five Stampede", "🏉 Rugby Scrum", "⚡ Load Shedding Blackout", "🍷 Wine Superiority", "📯 Vuvuzela Deafening", "🗣️ Language Confusion Attack", "🌊 Two Oceans Collision", "⛰️ Table Mountain Drop", "🚗 Taxi Association Strike", "🔥 Braai Smoke Cloud", "🦈 Shark Cage Break"]
    },
    "Kenya": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/ke.png",
        capital: "Nairobi",
        strengths: ["marathon running", "safari tourism", "mobile money innovation", "tea exports", "wildlife conservation", "tech hub emergence", "great rift valley", "maasai jumping"],
        specialty: "Runs faster than your economy grows",
        attacks: ["🏃 Marathon Endurance", "🦁 Safari Stampede", "📱 M-Pesa Transaction", "🍵 Tea Export Flood", "🦒 Giraffe Height Advantage", "🌋 Rift Valley Split", "⚡ Mobile Tech Innovation", "🛡️ Maasai Jump Attack", "🐘 Elephant Charge", "🏔️ Mount Kenya Freeze", "🦓 Zebra Confusion", "🌿 Savanna Ambush"]
    },
    "Ethiopia": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/et.png",
        capital: "Addis Ababa",
        strengths: ["coffee origin", "never colonized", "ancient christianity", "long distance running", "13-month calendar", "injera bread", "Ark of Covenant claims", "highland fortress"],
        specialty: "Original hipster: uncolonized before it was cool",
        attacks: ["☕ Coffee Origin Power", "👑 Independence Pride", "📅 Calendar Confusion", "🏃 Running Dominance", "🍞 Injera Roll Trap", "⛪ Ancient Church Blessing", "📦 Ark Mystery", "⛰️ Highland Defense", "🦁 Lion of Judah", "✝️ Orthodox Chant", "🌾 Teff Grain Storm", "🕰️ Time Zone Shift"]
    },
    "Ghana": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/gh.png",
        capital: "Accra",
        strengths: ["democracy stability", "cocoa production", "highlife music", "kente cloth", "jollof rice claims", "friendly people", "colonial forts", "gold coast legacy"],
        specialty: "Stable democracy and better jollof (allegedly)",
        attacks: ["🍫 Cocoa Bomb", "🎵 Highlife Rhythm", "🍚 Jollof Supremacy Claim", "👘 Kente Cloth Wrap", "💰 Gold Export", "🏰 Fort Defense", "😊 Extreme Friendliness", "⚽ Football Passion", "🥁 Drum Circle Stun", "🌴 Coconut Drop", "📻 Azonto Dance Off", "🦅 Eagle Flight"]
    },
    "Morocco": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/ma.png",
        capital: "Rabat",
        strengths: ["tagine cuisine", "sahara desert", "medina mazes", "argan oil", "french arabic bilingual", "mint tea ceremony", "carpet bazaars", "atlas mountains", "couscous friday"],
        specialty: "Gets you lost in the medina then sells you a carpet",
        attacks: ["🍲 Tagine Steam", "🏜️ Sahara Sandstorm", "🧭 Medina Maze", "🥤 Mint Tea Burn", "🧴 Argan Oil Slick", "🧶 Carpet Trap", "⛰️ Atlas Avalanche", "🐪 Camel Caravan", "🕌 Call to Prayer", "🥖 Baguette Heritage", "🌶️ Harissa Heat", "🎨 Mosaic Dazzle"]
    },
    "Algeria": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/dz.png",
        capital: "Algiers",
        strengths: ["largest african country", "gas exports", "french resistance", "sahara desert dominance", "couscous mastery", "rai music", "roman ruins"],
        specialty: "Biggest by size, quietest by choice",
        attacks: ["🏜️ Desert Expansion", "⚽ Football Passion", "🔥 Gas Pipeline Control", "🍛 Couscous Overload", "🎵 Rai Music Blast", "🏛️ Roman Ruin Drop", "🌊 Mediterranean Breeze", "🕌 Ottoman Heritage", "⛰️ Kabyle Mountain Defense", "📜 Independence War Memory", "🥖 French Influence", "🔥 Sahara Heat"]
    },

    // EUROPE
    "United Kingdom": {
        continent: ["europe","asia_australia"],
        flag: "https://flagcdn.com/w160/gb.png",
        capital: "London",
        strengths: ["colonization experience", "tea obsession", "queue culture", "royal family drama", "brexit confusion", "football hooliganism", "weather complaints", "empire nostalgia", "sarcasm mastery"],
        specialty: "Colonized half the world, now complains about rain",
        attacks: ["☕ Tea Dependency", "👑 Royal Drama Wave", "⚽ Hooligan Stampede", "🌧️ Perpetual Drizzle", "🗺️ Empire Nostalgia", "🚪 Brexit Confusion", "📰 Tabloid Scandal", "🎩 Passive Aggression", "🚇 Tube Delay", "🍺 Pub Fight", "🥧 Pie Missile", "📻 BBC Propaganda"]
    },
    "France": {
        continent: ["europe","asia_australia"],
        flag: "https://flagcdn.com/w160/fr.png",
        capital: "Paris",
        strengths: ["revolution tradition", "wine expertise", "cheese variety", "fashion dominance", "surrender memes", "baguette weapons", "nuclear power", "arrogance levels", "protest culture"],
        specialty: "Strikes and surrenders with style",
        attacks: ["🥖 Baguette Blade", "🍷 Wine Intoxication", "🧀 Cheese Smell Bomb", "🗼 Eiffel Tower Drop", "🚩 Revolution Call", "🎨 Art Criticism", "☢️ Nuclear Warning", "🚬 Cigarette Smoke", "🥐 Croissant Crumbs", "⚽ World Cup Flex", "🪧 Protest Blockade", "👃 Perfume Cloud"]
    },
    "Germany": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/de.png",
        capital: "Berlin",
        strengths: ["engineering precision", "beer purity", "autobahn speed", "efficiency obsession", "ww2 guilt", "recycling extremism", "sausage variety", "industrial power", "punctuality", "awkward history"],
        specialty: "Over-engineers everything including apologies",
        attacks: ["🍺 Beer Stein Smash", "🚗 Autobahn Speed", "⚙️ Engineering Precision", "🌭 Bratwurst Barrage", "♻️ Recycling Enforcement", "⏰ Punctuality Pressure", "🏭 Industrial Output", "📜 Bureaucracy Trap", "⚽ Football Dominance", "🎵 Techno Bass Drop", "🧱 Berlin Wall Memory", "🥨 Pretzel Knot"]
    },
    "Italy": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/it.png",
        capital: "Rome",
        strengths: ["pasta varieties", "pizza perfection", "ancient rome", "fashion sense", "mafia connections", "hand gestures", "opera loudness", "political chaos", "football diving"],
        specialty: "Invented half your culture, ruins the other half",
        attacks: ["🍝 Pasta Whip", "🍕 Pizza Cutter", "🏛️ Colosseum Collapse", "👔 Fashion Police", "🤌 Hand Gesture Confusion", "🎭 Opera Screech", "⚽ Dramatic Dive", "🍷 Wine Superiority", "🛵 Vespa Swarm", "☕ Espresso Shot", "🏺 Ancient Ruin Drop", "💼 Mafia Offer"]
    },
    "Spain": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/es.png",
        capital: "Madrid",
        strengths: ["siesta culture", "tapas sharing", "flamenco passion", "bull running", "paella arguments", "conquistador history", "late night dining", "football excellence", "fiesta mentality"],
        specialty: "Parties until 6am, sleeps until noon, conquers after coffee",
        attacks: ["💃 Flamenco Stomp", "🐂 Bull Run", "🥘 Paella Defense", "🍷 Sangria Splash", "😴 Siesta Slowdown", "⚽ Tiki-Taka Confusion", "🏖️ Beach Invasion", "🎉 Fiesta Overload", "🎸 Guitar Strum Stun", "🦑 Octopus Tentacle", "👑 Royal Legacy", "🌞 Eternal Summer"]
    },
    "Russia": {
        continent: ["europe", "asia_australia"],
        flag: "https://flagcdn.com/w320/ru.png",
        capital: "Moscow",
        strengths: ["vast land mass", "cold endurance", "resource reserves", "railway logistics", "space heritage", "engineering depth", "chess analytics", "ice operation drills", "long range planning", "energy leverage", "winter adaptation", "heavy industry"],
        specialty: "Absorbs pressure with size and winter stamina, then counters with reach",
        attacks: ["❄️ Arctic Chill Surge", "🚂 Transcontinental Supply Push", "♟️ Grandmaster Gambit", "🛰️ Orbital Recon Pass", "🛢️ Energy Flow Redirect", "🪆 Matryoshka Feint", "🛡️ Ice Fortress Formation", "📡 Signal Jamming Field", "⚙️ Heavy Industry Barrage", "🌨️ Blinding Snow Squall", "🧊 Permafrost Immobilize", "🚧 Logistics Corridor Block"]
    },
    "Poland": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/pl.png",
        capital: "Warsaw",
        strengths: ["invasion experience", "resilience", "pierogi power", "catholic devotion", "solidarity movement", "vodka tolerance", "winged hussar nostalgia"],
        specialty: "Historically sandwiched, currently thriving",
        attacks: ["🥟 Pierogi Barrage", "🍺 Vodka Shot", "⛪ Catholic Guilt", "🦅 White Eagle Dive", "⚔️ Winged Hussar Charge", "🚜 Farming Strength", "🏰 Castle Defense", "📜 Partition Memory", "💪 Solidarity Strike", "🎵 Chopin Melody", "🌨️ Winter Resilience", "🔥 Uprising Spirit"]
    },
    "Netherlands": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/nl.png",
        capital: "Amsterdam",
        strengths: ["below sea level", "bicycle culture", "tulip exports", "liberal policies", "cheese wheels", "windmill power", "direct honesty", "water management", "tall genes"],
        specialty: "Built a country where it shouldn't exist",
        attacks: ["🚲 Bicycle Swarm", "🌷 Tulip Pollen", "🧀 Cheese Wheel", "💨 Windmill Spin", "🌊 Dike Burst", "🍃 Liberal Policy Shock", "📏 Height Intimidation", "☕ Coffee Shop Haze", "⚽ Total Football", "🎨 Van Gogh Vision", "🛶 Canal Navigation", "👞 Wooden Clog Kick"]
    },
    "Greece": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/gr.png",
        capital: "Athens",
        strengths: ["ancient philosophy", "debt crisis", "island abundance", "olive oil", "mythology references", "ouzo drinking", "shipping industry", "tourism dependence", "democracy origins"],
        specialty: "Invented democracy, currently arguing about it",
        attacks: ["🏛️ Parthenon Collapse", "📜 Philosophy Debate", "🫒 Olive Oil Slick", "🍷 Ouzo Burn", "🏝️ Island Confusion", "💸 Debt Bomb", "🚢 Shipping Fleet", "⚡ Zeus Lightning", "🎭 Tragedy Mask", "🥗 Greek Salad Toss", "🎵 Sirtaki Dance", "🔱 Trident Strike"]
    },
    "Sweden": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/se.png",
        capital: "Stockholm",
        strengths: ["ikea assembly", "meatball exports", "viking heritage", "neutrality", "welfare state", "blonde stereotypes", "fika culture", "winter darkness", "nobel prizes"],
        specialty: "Assembles victory with an allen key",
        attacks: ["🪑 IKEA Assembly Confusion", "🍝 Meatball Cannon", "⚔️ Viking Raid", "❄️ Polar Night Depression", "☕ Fika Break Delay", "🏆 Nobel Prize Flex", "🎵 ABBA Music Blast", "🦌 Moose Charge", "🌲 Forest Ambush", "♻️ Sustainability Lecture", "🛡️ Neutrality Shield", "👱 Blonde Distraction"]
    },
    "Norway": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/no.png",
        capital: "Oslo",
        strengths: ["oil wealth", "fjord geography", "winter sports", "viking legacy", "salmon exports", "expensive everything", "trolls", "northern lights", "hydroelectric power"],
        specialty: "Too rich to care about your problems",
        attacks: ["🛢️ Oil Fund Strike", "⛰️ Fjord Maze", "⛷️ Ski Jump Attack", "🐟 Salmon Slap", "💰 Price Shock", "👹 Troll Emergence", "🌌 Aurora Confusion", "⛵ Viking Longship", "❄️ Blizzard Blast", "⚡ Hydro Power Surge", "🧀 Brown Cheese Weapon", "🎿 Cross-Country Endurance"]
    },
    "Turkey": {
        continent: ["europe", "asia_australia"],
        flag: "https://flagcdn.com/w320/tr.png",
        capital: "Ankara",
        strengths: ["ottoman nostalgia", "bridge between worlds", "kebab obsession", "earthquake zones", "european union rejection", "bosphorus control", "turkish delight", "carpet bazaars", "hammam culture", "coffee house tradition", "tulip origins", "döner dominance"],
        specialty: "Can't decide if it's European or Asian (identity crisis)",
        attacks: ["🍖 Kebab Skewer", "🌉 Bridge Collapse", "👑 Ottoman Slap", "🌍 Earthquake Fault", "🍬 Turkish Delight Sugar Rush", "🛶 Bosphorus Current", "☕ Turkish Coffee Grounds", "🧸 Carpet Bazaar Maze", "🛁 Hammam Steam Burn", "🌷 Tulip Petal Storm", "🥙 Döner Spin Attack", "🕌 Blue Mosque Echo"]
    },
"Jamaica": {
  continent: "americas",
  flag: "https://flagcdn.com/w160/jm.png",
  capital: "Kingston",
  strengths: ["reggae power", "sprint dominance", "ganja culture", "jerk chicken", "bobsled surprise", "beach vibes", "rum production", "patois confusion", "olympic track records", "irie mentality"],
  specialty: "Runs faster than bullets while vibing to reggae",
  attacks: ["🎵 Reggae Bass Drop", "⚡ Usain Bolt Speed", "🌿 Ganja Smoke Cloud", "🔥 Jerk Spice Burn", "🛷 Cool Runnings Ram", "🍹 Rum Punch", "🏖️ Beach Chill Paralysis", "🗣️ Patois Confusion", "🥇 Sprint Gold Flex", "🎶 Dancehall Rhythm Attack", "🌴 Coconut Drop", "😎 Irie Wave"]
},

"Costa Rica": {
  continent: "americas",
  flag: "https://flagcdn.com/w160/cr.png",
  capital: "San José",
  strengths: ["no army", "pura vida lifestyle", "eco tourism", "sloth slowness", "coffee quality", "biodiversity", "volcano surfing", "beach paradise", "retirement haven", "zip line addiction"],
  specialty: "Disarmed and dangerous with pure life vibes",
  attacks: ["🦥 Sloth Slow Motion", "☕ Coffee Addiction", "🌋 Volcano Eruption", "🌴 Rainforest Tangle", "🏄 Wave Wipeout", "🦜 Parrot Screech", "🌺 Flower Power", "😌 Pura Vida Chill", "🏖️ Beach Relaxation Trap", "🦎 Lizard Ambush", "🌊 Rip Current", "☮️ Peaceful Resistance"]
},

"Uruguay": {
  continent: "americas",
  flag: "https://flagcdn.com/w160/uy.png",
  capital: "Montevideo",
  strengths: ["weed legalization", "beef consumption", "world cup nostalgia", "mate obsession", "tango rivalry", "beach resorts", "progressive policies", "small but proud", "football legends"],
  specialty: "Smaller than Argentina but won more World Cups",
  attacks: ["🌿 Legal Cannabis Cloud", "🥩 Beef Export", "⚽ Suarez Bite", "🧉 Mate Circle Trap", "🏆 World Cup History Flex", "🏖️ Punta del Este Luxury", "💃 Tango Rivalry", "🐄 Cattle Stampede", "📜 Progressive Policy Lecture", "⚡ Small Nation Pride", "🌊 Rio de la Plata Wave", "🎭 Carnival Chaos"]
},

"Bolivia": {
  continent: "americas",
  flag: "https://flagcdn.com/w160/bo.png",
  capital: "La Paz/Sucre",
  strengths: ["altitude advantage", "two capitals", "salt flats", "llama herding", "coca leaves", "lithium reserves", "landlocked complaints", "indigenous majority", "cholita wrestling"],
  specialty: "Breathless at 4000 meters, still fighting",
  attacks: ["⛰️ Altitude Sickness", "🦙 Llama Spit Barrage", "🧂 Salt Flat Blind", "🌿 Coca Leaf Energy", "💪 Cholita Wrestling Slam", "🔋 Lithium Monopoly", "🌊 Ocean Access Complaint", "🎭 Indigenous Pride", "❄️ Andes Freeze", "🎺 Pan Flute Echo", "🏔️ Mountain Fortress", "⚡ Two Capital Confusion"]
},

"Ecuador": {
  continent: "americas",
  flag: "https://flagcdn.com/w160/ec.png",
  capital: "Quito",
  strengths: ["equator line", "galapagos islands", "banana exports", "volcano abundance", "biodiversity", "chocolate origins", "panama hat confusion", "shrimp farming", "altitude capital"],
  specialty: "Perfectly balanced on the center of the world",
  attacks: ["🌍 Equator Split", "🐢 Galapagos Turtle Crush", "🍌 Banana Slip", "🌋 Volcano Chain Reaction", "🦎 Iguana Swarm", "🍫 Chocolate Melt", "🎩 Panama Hat Deception", "🦐 Shrimp Artillery", "⛰️ High Altitude Pressure", "🦅 Condor Dive", "🌺 Orchid Poison", "🏔️ Cotopaxi Eruption"]
},

// EUROPE (Additional)
"Portugal": {
  continent: "europe",
  flag: "https://flagcdn.com/w160/pt.png",
  capital: "Lisbon",
  strengths: ["exploration history", "port wine", "fado sadness", "cristiano ronaldo", "cork monopoly", "bacalhau obsession", "colonial nostalgia", "azulejo tiles", "surfing waves"],
  specialty: "Discovered half the world, still sad about it",
  attacks: ["🍷 Port Wine Flood", "⚽ CR7 Bicycle Kick", "🎵 Fado Depression Wave", "🐟 Codfish Slap", "🚢 Caravel Ram", "🌊 Big Wave Surf", "🎨 Tile Pattern Hypnosis", "🥐 Pastel de Nata Burn", "🗺️ Empire Nostalgia", "🌅 Golden Hour Blind", "🏖️ Algarve Beach Trap", "🔔 Church Bell Stun"]
},

"Belgium": {
  continent: "europe",
  flag: "https://flagcdn.com/w160/be.png",
  capital: "Brussels",
  strengths: ["chocolate mastery", "beer varieties", "waffle weapons", "EU headquarters", "language division", "surrealism", "diamond trade", "fries origin", "comic books"],
  specialty: "Three languages, zero unity, excellent beer",
  attacks: ["🍫 Chocolate Melt", "🍺 Beer Flood", "🧇 Waffle Iron Press", "🏛️ EU Bureaucracy", "🗣️ Language Confusion", "💎 Diamond Cutting Precision", "🍟 Fries (Not French) Artillery", "📚 Comic Panel Trap", "🎨 Surrealist Confusion", "🚲 Cycling Swarm", "⚽ Red Devils Strike", "🕊️ Manneken Pis Stream"]
},

"Switzerland": {
  continent: "europe",
  flag: "https://flagcdn.com/w160/ch.png",
  capital: "Bern",
  strengths: ["neutrality shield", "bank secrecy", "chocolate quality", "watch precision", "mountain fortresses", "expensive everything", "cheese fondue", "multilingual chaos", "punctual trains"],
  specialty: "Neutral but keeps everyone's money",
  attacks: ["💰 Bank Account Freeze", "🍫 Swiss Chocolate Superiority", "⌚ Precision Strike", "⛰️ Alpine Avalanche", "🧀 Fondue Burn", "🚂 On-Time Train Ram", "🔪 Swiss Army Knife", "🏔️ Mountain Fortress Defense", "💵 Currency Stability Flex", "⛷️ Ski Slope Speed", "🔔 Cowbell Deafening", "🗳️ Direct Democracy Debate"]
},

"Austria": {
  continent: "europe",
  flag: "https://flagcdn.com/w160/at.png",
  capital: "Vienna",
  strengths: ["classical music", "schnitzel size", "alpine skiing", "hitler birthplace awkwardness", "coffee house culture", "wiener waltz", "sound of music tourism", "hapsburg nostalgia"],
  specialty: "Mozart, mountains, and uncomfortable history",
  attacks: ["🎵 Mozart Overture", "🥩 Schnitzel Slam", "⛷️ Alpine Ski Strike", "☕ Coffee House Debate", "💃 Waltz Spin", "🏔️ Tyrolean Yodel", "🎶 Sound of Music", "👑 Imperial Glory", "🍰 Sachertorte Sugar Rush", "🎻 Vienna Philharmonic", "🏰 Schönbrunn Opulence", "❄️ Alpine Freeze"]
},

"Denmark": {
  continent: "europe",
  flag: "https://flagcdn.com/w160/dk.png",
  capital: "Copenhagen",
  strengths: ["happiness index", "lego monopoly", "viking heritage", "bicycle infrastructure", "hygge culture", "pastry exports", "flat geography", "wind power", "bacon production"],
  specialty: "Happiest people who complain about everything",
  attacks: ["🧱 LEGO Brick Minefield", "🚲 Bike Lane Swarm", "⚔️ Viking Raid Memory", "🥐 Danish Pastry Explosion", "☕ Hygge Cozy Trap", "💨 Wind Turbine Spin", "🥓 Bacon Grease Slick", "😊 Passive Aggressive Happiness", "🏰 Hamlet Castle Gloom", "🌊 Baltic Sea Chill", "🎨 Danish Design Minimalism", "📚 Fairy Tale Confusion"]
},

"Finland": {
  continent: "europe",
  flag: "https://flagcdn.com/w160/fi.png",
  capital: "Helsinki",
  strengths: ["sauna obsession", "winter darkness", "nokia nostalgia", "education system", "social awkwardness", "sisu determination", "reindeer herding", "santa clause HQ", "metal music per capita"],
  specialty: "Introverted until the sauna gets hot",
  attacks: ["🧖 Sauna Heat Blast", "❄️ Polar Night Depression", "📱 Nokia 3310 Throw", "🦌 Reindeer Stampede", "🎅 Santa Judgment", "🎸 Death Metal Scream", "💪 Sisu Resilience", "🌲 Forest Hermit Mode", "🏒 Ice Hockey Check", "🍺 Vodka Ice Shot", "😶 Awkward Silence", "🔥 Midsummer Bonfire"]

},

"Ireland": {
  continent: "europe",
  flag: "https://flagcdn.com/w160/ie.png",
  capital: "Dublin",
  strengths: ["guinness rivers", "potato history", "tech tax haven", "literary tradition", "friendly drunkenness", "rain immunity", "riverdance legs", "leprechaun myths", "rebel songs"],
  specialty: "Talks your ear off in the friendliest way possible",
  attacks: ["🍺 Guinness Flood", "🥔 Potato Famine Memory", "💻 Tax Haven Shelter", "📚 Joyce Confusion", "☘️ Lucky Charm", "🌧️ Perpetual Rain", "💃 Riverdance Stomp", "🎵 Rebel Song Rally", "🌈 Leprechaun Gold Trick", "⚽ Rugby Tackle", "🎻 Fiddle Frenzy", "🏰 Castle Siege"]
},

"Czech Republic": {
  continent: "europe",
  flag: "https://flagcdn.com/w160/cz.png",
  capital: "Prague",
  strengths: ["beer consumption records", "prague tourism", "defenestration tradition", "hockey skills", "glass making", "castle abundance", "pivotal location"],
  specialty: "Throws people out of windows historically",
  attacks: ["🍺 Beer Per Capita Strike", "🏰 Prague Castle Defense", "🪟 Defenestration Throw", "🏒 Hockey Slap Shot", "🔮 Crystal Glass Shatter", "🎭 Kafka Existential Crisis", "🌉 Charles Bridge Collapse", "⚡ Velvet Revolution", "🎪 Puppet Show Distraction", "🍖 Pork Knee Slam", "🎨 Art Nouveau Dazzle", "🔔 Astronomical Clock Confusion"]
},

"Romania": {
  continent: "europe",
  flag: "https://flagcdn.com/w160/ro.png",
  capital: "Bucharest",
  strengths: ["dracula tourism", "vampire myths", "gymnast flexibility", "corruption experience", "latin island", "carpathian mountains", "communist architecture", "balkan chaos"],
  specialty: "Vampires, gymnasts, and beautiful chaos",
  attacks: ["🧛 Dracula Bite", "🏔️ Transylvania Fog", "🤸 Gymnast Flip", "🏛️ Communist Block Drop", "🌲 Carpathian Forest Trap", "💃 Balkan Dance Off", "🍷 Blood Wine", "🏰 Bran Castle Haunt", "💸 Corruption Scheme", "📜 Latin Confusion", "🐺 Wolf Pack", "🎭 Medieval Festival"]
},

"Hungary": {
  continent: "europe",
  flag: "https://flagcdn.com/w160/hu.png",
  capital: "Budapest",
  strengths: ["goulash superiority", "thermal baths", "rubik's cube", "language isolation", "paprika obsession", "danube division", "communist nostalgia", "ruin bars"],
  specialty: "Language nobody understands, food everyone wants",
  attacks: ["🍲 Goulash Scalding", "🧊 Rubik's Cube Confusion", "♨️ Thermal Bath Boil", "🌶️ Paprika Cloud", "🌉 Chain Bridge Collapse", "🗣️ Impossible Language", "🍷 Tokaji Wine", "🏛️ Parliament Magnificence", "💃 Csárdás Dance", "🎪 Ruin Bar Chaos", "⚡ Magyar Pride", "🦅 Turul Bird Strike"]
},

// AFRICA (Additional)
"Tunisia": {
  continent: "africa",
  flag: "https://flagcdn.com/w160/tn.png",
  capital: "Tunis",
  strengths: ["star wars filming", "couscous claims", "carthage ruins", "beach resorts", "arab spring origin", "medina mazes", "brik pastry", "olive oil", "jasmine revolution"],
  specialty: "Where Star Wars met ancient history",
  attacks: ["🎬 Tatooine Sandstorm", "🍛 Couscous Avalanche", "🏛️ Carthage Elephant Charge", "🥟 Brik Egg Explosion", "🏖️ Mediterranean Heat", "🕌 Medina Maze", "🫒 Olive Oil Slick", "🌺 Jasmine Revolution", "🏺 Ancient Ruins Collapse", "🏜️ Sahara Wind", "🎭 Berber Tradition", "🌊 Coastal Invasion"]
},

"Senegal": {
  continent: "africa",
  flag: "https://flagcdn.com/w160/sn.png",
  capital: "Dakar",
  strengths: ["teranga hospitality", "wrestling tradition", "peanut farming", "dakar rally", "wolof language", "french influence", "baobab trees", "thieboudienne dish"],
  specialty: "Friendliest nation until the wrestling match",
  attacks: ["🤼 Senegalese Wrestling Slam", "🥜 Peanut Barrage", "🏁 Rally Car Ram", "🌳 Baobab Tree Drop", "🍚 Thiéboudienne Rice Bowl", "🗣️ Wolof Confusion", "😊 Overwhelming Hospitality", "🏖️ Dakar Beach", "🥁 Sabar Drum Stun", "⚽ Football Passion", "🎨 Colorful Fabric Wrap", "🌴 Palm Tree Strike"]
},

"Tanzania": {
  continent: "africa",
  flag: "https://flagcdn.com/w160/tz.png",
  capital: "Dodoma",
  strengths: ["kilimanjaro height", "serengeti wildlife", "zanzibar spices", "swahili language", "safari tourism", "great migration", "coastal beauty", "olduvai gorge"],
  specialty: "Where humanity began, wildlife still rules",
  attacks: ["🏔️ Kilimanjaro Altitude", "🦁 Serengeti Stampede", "🌶️ Zanzibar Spice Storm", "🐘 Great Migration Crush", "🗣️ Swahili Phrase Confusion", "🏖️ Beach Paradise Trap", "🦴 Origin of Humanity Flex", "🦒 Giraffe Height Advantage", "🌍 Ngorongoro Crater", "⛵ Dhow Sail Ram", "🥥 Coconut Drop", "🎵 Taarab Music Trance"]
},

"Uganda": {
  continent: "africa",
  flag: "https://flagcdn.com/w160/ug.png",
  capital: "Kampala",
  strengths: ["mountain gorillas", "nile source", "idi amin history", "pearl of africa", "matoke obsession", "rolex rolls", "friendly people", "biodiversity"],
  specialty: "Gorillas in the mist, chaos in the history",
  attacks: ["🦍 Gorilla Charge", "🌊 Nile Source Flood", "👑 Idi Amin Chaos", "🍌 Matoke Mash", "🌯 Rolex Roll", "🦜 Bird Diversity Swarm", "⛰️ Rwenzori Mountain Freeze", "😊 Extreme Friendliness", "☕ Coffee Bean Barrage", "🎵 Kampala Night Noise", "🏞️ Lake Victoria Wave", "🌴 Tropical Heat"]
},

"Cameroon": {
  continent: "africa",
  flag: "https://flagcdn.com/w160/cm.png",
  capital: "Yaoundé",
  strengths: ["africa in miniature", "linguistic diversity", "football talent", "mount cameroon volcano", "ndole dish", "colonial confusion", "rainforest biodiversity"],
  specialty: "All of Africa's geography in one confused package",
  attacks: ["⚽ Indomitable Lions Strike", "🌋 Mount Cameroon Eruption", "🗣️ 250 Language Confusion", "🌿 Rainforest Tangle", "🍲 Ndolé Stew Burn", "🏖️ Beach to Desert Shift", "🎭 Cultural Overload", "🇫🇷🇬🇧 Colonial Language War", "🦍 Gorilla Defense", "🌍 Geographic Diversity Dizzy", "🥁 Makossa Rhythm", "🌴 Tropical Ambush"]
},

// ASIA (Additional)
"Myanmar": {
    continent: ["europe","asia_australia"],
  flag: "https://flagcdn.com/w160/mm.png",
  capital: "Naypyidaw",
  strengths: ["golden pagodas", "military coups", "thanaka makeup", "rohingya crisis", "jade mining", "teak forests", "isolation experience", "longyi fashion"],
  specialty: "Beautiful temples, complicated everything else",
  attacks: ["⛩️ Pagoda Gold Blind", "💎 Jade Stone Strike", "🌳 Teak Forest Trap", "👗 Longyi Wrap", "😔 Isolation Loneliness", "🎭 Thanaka Mask", "🏔️ Mountain Border Defense", "🍜 Mohinga Soup Spill", "⚡ Military Coup Chaos", "🦚 Peacock Dance Distraction", "🛶 Irrawaddy River Current", "🔔 Temple Bell Echo"]
},

"Nepal": {
  continent: "asia_australia",
  flag: "https://flagcdn.com/w160/np.png",
  capital: "Kathmandu",
  strengths: ["everest height", "sherpa strength", "buddha birthplace", "flag uniqueness", "earthquake experience", "yeti myths", "gurkha warriors", "dal bhat power"],
  specialty: "Roof of the world with the nicest people",
  attacks: ["🏔️ Everest Avalanche", "💪 Sherpa Endurance", "🙏 Buddha Meditation Calm", "🚩 Non-Rectangle Flag Confusion", "🌍 Earthquake Tremor", "👹 Yeti Appearance", "⚔️ Gurkha Blade Strike", "🍛 Dal Bhat Twice a Day", "🔔 Temple Bell Resonance", "❄️ Himalayan Freeze", "🐐 Mountain Goat Climb", "🧘 Yoga Flexibility"]
},

"Sri Lanka": {
  continent: "asia_australia",
  flag: "https://flagcdn.com/w160/lk.png",
  capital: "Sri Jayawardenepura Kotte",
  strengths: ["tea quality", "cricket passion", "civil war recovery", "island beauty", "spicy food", "buddhist temples", "elephant orphanages", "gem mining", "longest capital name"],
  specialty: "Tear-drop island with capital nobody can spell",
  attacks: ["🍵 Ceylon Tea Scald", "🏏 Cricket Ball Yorker", "🌶️ Spicy Curry Burn", "🐘 Elephant Stampede", "💎 Sapphire Strike", "🏝️ Island Isolation", "⛩️ Temple Bell Ring", "🌊 Tsunami Memory", "🥥 Coconut Artillery", "🎭 Traditional Dance Spin", "📛 Capital Name Confusion", "🌴 Tropical Storm"]
},

"Mongolia": {
  continent: "asia_australia",
  flag: "https://flagcdn.com/w160/mn.png",
  capital: "Ulaanbaatar",
  strengths: ["genghis khan legacy", "horseback archery", "throat singing", "nomadic lifestyle", "extreme temperatures", "gobi desert", "wrestling tradition", "landlocked isolation", "cashmere goats"],
  specialty: "Conquered the world once, now just cold and empty",
  attacks: ["🏹 Mounted Archer Barrage", "🎵 Throat Singing Vibration", "🐎 Horse Stampede", "❄️ Winter Freeze (-40°C)", "🏜️ Gobi Desert Wind", "🤼 Wrestling Takedown", "👑 Khan Legacy", "🐐 Cashmere Goat Swarm", "⛺ Ger Mobility", "🥩 Mutton Feast", "🏔️ Steppe Vastness", "⚡ Nomadic Speed"]
},

"Cambodia": {
  continent: "asia_australia",
  flag: "https://flagcdn.com/w160/kh.png",
  capital: "Phnom Penh",
  strengths: ["angkor wat tourism", "khmer rouge trauma", "mekong river", "landmine problems", "temple abundance", "apsara dancing", "amok curry", "tonle sap lake"],
  specialty: "Ancient glory, recent tragedy, surprising resilience",
  attacks: ["⛩️ Angkor Wat Collapse", "🌊 Mekong Flood", "💣 Landmine Field", "💃 Apsara Dance Hypnosis", "🍛 Fish Amok Poison", "🏞️ Tonle Sap Reverse Flow", "📜 Khmer Empire Memory", "🎭 Shadow Puppet Show", "🌴 Jungle Temple Trap", "🐊 Crocodile Farm", "🏺 Ancient Curse", "🌸 Lotus Bloom Blinding"]
},

"Kazakhstan": {
  continent: "asia_australia",
  flag: "https://flagcdn.com/w160/kz.png",
  capital: "Astana",
  strengths: ["borat embarrassment", "oil wealth", "steppe vastness", "soviet history", "baikonur cosmodrome", "horse meat", "eagle hunting", "ninth largest country"],
  specialty: "Very nice! Great success! (please stop with the jokes)",
  attacks: ["🎬 Borat Reference Shame", "🛢️ Oil Export Control", "🏜️ Steppe Emptiness", "🚀 Space Launch", "🦅 Eagle Hunter Strike", "🐴 Horse Meat Disgust", "❄️ Continental Climate Extreme", "⚡ Soviet Legacy", "🏗️ Futuristic Capital Rise", "💪 Wrestling Dominance", "🎵 Dombra Music", "⛰️ Mountain Border Defense"]
},

"Uzbekistan": {
  continent: "asia_australia",
  flag: "https://flagcdn.com/w160/uz.png",
  capital: "Tashkent",
  strengths: ["silk road history", "plov obsession", "samarkand beauty", "double landlocked", "cotton fields", "soviet architecture", "central asian hub"],
  specialty: "Silk Road's greatest hits, now with less silk",
  attacks: ["🍚 Plov Overload", "🏛️ Samarkand Tilework Dazzle", "🗺️ Double Landlocked Isolation", "☁️ Cotton Cloud", "🐪 Silk Road Caravan", "🕌 Registan Square Awe", "⚡ Soviet Block Drop", "🍉 Melon Festival", "🎨 Ceramic Art Strike", "🏜️ Desert Heat", "🎵 Shashmaqam Music", "💎 Bukhara Gems"]
},

"Iraq": {
  continent: "asia_australia",
  flag: "https://flagcdn.com/w160/iq.png",
  capital: "Baghdad",
  strengths: ["mesopotamian heritage", "oil reserves", "war experience", "tigris euphrates rivers", "babylon ruins", "invasion fatigue", "kebab mastery", "kurdish mountains"],
  specialty: "Cradle of civilization, modern complication",
  attacks: ["🏛️ Babylon Legacy", "🛢️ Oil Field Control", "💣 War-Hardened Defense", "🌊 Tigris Flood", "🍖 Kebab Skewer", "🏔️ Kurdish Mountain Guerrilla", "📜 Ancient Script Confusion", "☀️ Desert Heat Exhaustion", "🕌 Mosque Call Echo", "💰 Dinar Instability", "🏺 Artifact Smuggling", "⚡ Militia Chaos"]
},

"Iran": {
  continent: "asia_australia",
  flag: "https://flagcdn.com/w160/ir.png",
  capital: "Tehran",
  strengths: ["persian heritage", "nuclear ambitions", "carpet weaving", "sanctions survival", "pomegranate obsession", "poetry tradition", "oil reserves", "revolutionary guards", "ancient persia nostalgia"],
  specialty: "5000 years of civilization, 40 years of revolution",
  attacks: ["☢️ Nuclear Threat Ambiguity", "🧶 Carpet Trap", "🍇 Pomegranate Seed Storm", "🛢️ Oil Embargo Resistance", "📜 Poetry Recitation Stun", "👑 Persian Empire Nostalgia", "🕌 Revolutionary Fervor", "⛰️ Mountain Fortress", "🔥 Saffron Spice Cloud", "🗡️ Ancient Sword Strike", "🎭 Ta'zieh Drama", "💰 Sanctions Dodging"]
},

"Afghanistan": {
  continent: "asia_australia",
  flag: "https://flagcdn.com/w160/af.png",
  capital: "Kabul",
  strengths: ["graveyard of empires", "mountainous terrain", "opium production", "carpet making", "eternal conflict", "tribal loyalty", "soviet defeat", "american withdrawal"],
  specialty: "Where superpowers come to lose",
  attacks: ["⛰️ Hindu Kush Maze", "💣 IED Surprise", "🌸 Poppy Field Cloud", "🧶 War Rug Memory", "⚔️ Tribal Ambush", "❄️ Mountain Winter", "🏜️ Desert Hideout", "💪 Empire Graveyard Curse", "🐐 Goat Path Confusion", "🕌 Minaret Echo", "🔫 AK-47 Rattle", "🗻 Cave Network"]
},

// MIDDLE EAST (Additional)
"Lebanon": {
  continent: "asia_australia",
  flag: "https://flagcdn.com/w160/lb.png",
  capital: "Beirut",
  strengths: ["sectarian complexity", "hummus wars", "cedar tree pride", "financial collapse", "party resilience", "french influence", "phoenician heritage", "eternal crisis management"],
  specialty: "Partying through apocalypse since forever",
  attacks: ["🍋 Hummus Superiority Claim", "🌲 Cedar Tree Pride", "💸 Currency Collapse", "💃 Party Resilience", "🎭 Sectarian Confusion", "🏛️ Phoenician Alphabet", "🍷 Arak Intoxication", "🏖️ Mediterranean Beauty", "🔥 Beirut Explosion Memory", "🗣️ Trilingual Switching", "🍢 Shawarma Roll", "⚡ Power Cut Darkness"]
},

"Jordan": {
  continent: "asia_australia",
  flag: "https://flagcdn.com/w160/jo.png",
  capital: "Amman",
  strengths: ["petra tourism", "refugee hosting", "desert castles", "dead sea floating", "mansaf dish", "bedouin hospitality", "indiana jones location", "stability island"],
  specialty: "Stable, hospitable, and carved into rocks",
  attacks: ["🏛️ Petra Stone Collapse", "🌊 Dead Sea Salt Sting", "🏜️ Wadi Rum Sandstorm", "🍖 Mansaf Feast Coma", "🐪 Bedouin Hospitality Overwhelm", "🏰 Desert Castle Defense", "🎬 Film Location Fee", "⛰️ Canyon Trap", "🕌 Roman Ruins Drop", "☀️ Desert Sun Intensity", "🏺 Archaeological Site", "🌹 Rose City Dazzle"]
},

"Yemen": {
  continent: "asia_australia",
  flag: "https://flagcdn.com/w160/ye.png",
  capital: "Sana'a",
  strengths: ["coffee origins", "skyscraper mud buildings", "khat chewing", "civil war experience", "incense route history", "mountainous terrain", "socotra biodiversity"],
  specialty: "Invented coffee, now can't catch a break",
  attacks: ["☕ Mocha Coffee Origins", "🏢 Mud Skyscraper Collapse", "🌿 Khat Stimulation", "⛰️ Mountain Guerrilla Warfare", "💣 Civil War Chaos", "🏺 Ancient Incense Route", "🌴 Socotra Dragon Blood Tree", "🏜️ Empty Quarter Desert", "🗡️ Jambiya Dagger Strike", "🕌 Old City Architecture", "🌊 Red Sea Access", "🔥 Spice Market Heat"]
},

    // AMERICAS (Additional)
    "Guatemala": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/gt.png",
        capital: "Guatemala City",
        strengths: ["mayan ruins", "volcano abundance", "coffee quality", "textile patterns", "jade mining", "eternal spring weather", "chicken bus culture", "antigua charm"],
        specialty: "Colorful chaos on volcanic soil",
        attacks: ["🌋 Volcanic Ring Eruption", "☕ Coffee Bean Barrage", "🚌 Chicken Bus Rampage", "🎨 Textile Pattern Hypnosis", "💎 Jade Stone Strike", "🏛️ Tikal Temple Collapse", "🌺 Eternal Spring Pollen", "🎭 Indigenous Market Maze", "🌶️ Pepián Spice Burn", "🦜 Quetzal Bird Dive", "🎪 Semana Santa Procession", "⛰️ Highland Fog"]
    },
    "Panama": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/pa.png",
        capital: "Panama City",
        strengths: ["canal control", "tax haven", "bridge between continents", "dollar usage", "mola textiles", "banking secrecy", "tropical biodiversity", "hat confusion"],
        specialty: "Controls global shipping, named after a hat it doesn't make",
        attacks: ["🚢 Canal Blockage", "💰 Tax Haven Shelter", "🌉 Continental Bridge Toll", "💵 USD Adoption Flex", "🎨 Mola Art Dazzle", "🏦 Banking Privacy Shield", "🌴 Jungle Disease Swarm", "🎩 Panama Hat Irony", "🐒 Monkey Ambush", "🌊 Two Ocean Strategy", "🏙️ Skyline Wealth Display", "🦥 Sloth Delay Tactic"]
    },
    "Nicaragua": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/ni.png",
        capital: "Managua",
        strengths: ["lake abundance", "volcano surfing", "revolution nostalgia", "baseball passion", "rum production", "granada beauty", "eternal president", "cigar quality"],
        specialty: "Beautiful beaches, complicated politics",
        attacks: ["🌋 Volcano Board Slide", "🏖️ Lake Nicaragua Wave", "⚾ Baseball Pitch Fury", "🍹 Flor de Caña Rum Burn", "🚬 Cigar Smoke Screen", "🏛️ Colonial Architecture Collapse", "💃 Palo de Mayo Dance", "🦅 Sandinista Eagle", "🌴 Caribbean Coast Ambush", "🎭 Political Drama", "☕ Coffee Export Cut", "🏝️ Corn Island Isolation"]
    },
    "Honduras": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/hn.png",
        capital: "Tegucigalpa",
        strengths: ["mayan ruins", "bay islands diving", "coffee beans", "banana republic history", "caribbean culture", "copan unesco site", "coral reef"],
        specialty: "Original banana republic, now just complicated",
        attacks: ["🏛️ Copán Ruins Collapse", "🍌 Banana Republic Trauma", "🌊 Roatán Reef Sting", "☕ Coffee Mountain Slide", "🐠 Caribbean Dive Depth", "🦜 Macaw Screech", "⚽ Football Passion War", "🌴 Garifuna Drum Beat", "🏝️ Bay Island Trap", "🌧️ Hurricane Season", "🎭 Lempira Pride", "🦈 Shark Encounter"]
    },
    "El Salvador": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/sv.png",
        capital: "San Salvador",
        strengths: ["pupusa mastery", "bitcoin adoption", "surfing waves", "smallest country pride", "gang violence experience", "volcano views", "dense population"],
        specialty: "Smallest Central American country, biggest crypto experiment",
        attacks: ["🫓 Pupusa Grease Slick", "₿ Bitcoin Volatility", "🏄 La Libertad Wave", "🌋 Izalco Volcano Eruption", "⚽ Football Frenzy", "👥 Population Density Crush", "🌊 Pacific Surf Power", "🎨 Mural Art Blinding", "☕ Coffee Cherry Bomb", "🏖️ Black Sand Burn", "⚡ Colonial Trauma", "🦎 Iguana Swarm"]
    },
    "Paraguay": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/py.png",
        capital: "Asunción",
        strengths: ["landlocked isolation", "guaraní language survival", "yerba mate addiction", "chipa bread", "triple alliance war trauma", "cheap electricity", "contraband capital"],
        specialty: "Landlocked, bilingual, and nobody remembers it exists",
        attacks: ["🧉 Yerba Mate Dependency", "🗣️ Guaraní Language Confusion", "⚡ Itaipu Dam Power Surge", "🍞 Chipa Bread Throw", "💰 Contraband Smuggling", "🌊 Paraguay River Flood", "🎸 Harp Music Trance", "⚽ Football Underdog Strike", "🌴 Chaco Desert Heat", "🦎 Armadillo Roll", "📜 War Memory", "🚂 Landlocked Disadvantage"]
    },
    "Guyana": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/gy.png",
        capital: "Georgetown",
        strengths: ["oil discovery wealth", "kaieteur falls height", "rainforest coverage", "cricket caribbean style", "rum quality", "venezuelan border dispute", "multicultural chaos"],
        specialty: "South America's Caribbean soul with sudden oil money",
        attacks: ["🛢️ New Oil Boom", "🌊 Kaieteur Falls Drop", "🌳 Rainforest Tangle", "🏏 Caribbean Cricket", "🍹 El Dorado Rum", "🗺️ Border Dispute Argument", "🎭 Multicultural Confusion", "🦎 Caiman Ambush", "🌴 Tropical Storm", "💎 Gold Rush", "🎵 Chutney Soca Rhythm", "🚤 River Navigation"]
    },
    "Suriname": {
        continent: "americas",
        flag: "https://flagcdn.com/w160/sr.png",
        capital: "Paramaribo",
        strengths: ["dutch language oddity", "multicultural fusion", "rainforest majority", "small population", "gold mining", "maroon culture", "javanese surinamese food"],
        specialty: "Dutch-speaking South American rainforest with Indonesian food",
        attacks: ["🗣️ Dutch in South America Confusion", "🌳 98% Rainforest Defense", "💎 Gold Mine Collapse", "🍛 Javanese Roti Overload", "🎭 Five Continents Culture Mix", "🚣 Maroon River Guerrilla", "🦜 Tropical Bird Swarm", "☀️ Equatorial Heat", "🏛️ Colonial Architecture", "🌴 Jungle Isolation", "🎵 Kaseko Music Blast", "🥥 Coconut Artillery"]
    },

    // EUROPE (Additional)
    "Croatia": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/hr.png",
        capital: "Zagreb",
        strengths: ["game of thrones tourism", "island abundance", "soccer prowess", "necktie invention", "war recovery", "adriatic beauty", "plitvice lakes", "tesla claiming"],
        specialty: "1000 islands, one checkerboard obsession",
        attacks: ["🏝️ 1000 Island Confusion", "⚽ World Cup Bronze", "🎬 Game of Thrones Set Fee", "👔 Necktie Origin Flex", "🌊 Adriatic Coast Beauty", "💦 Plitvice Waterfall Flood", "⚡ Tesla Nationality Dispute", "🏛️ Roman Ruins Drop", "🍷 Dalmatian Wine", "🎵 Klapa Harmony Stun", "🦎 Istrian Truffle", "🏰 Dubrovnik Wall Defense"]
    },
    "Serbia": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/rs.png",
        capital: "Belgrade",
        strengths: ["rakija potency", "turbo folk music", "basketball dominance", "war experience", "tesla pride", "kafana culture", "balkan chaos", "fortress resilience"],
        specialty: "Balkans' most complicated relationship status",
        attacks: ["🍺 Rakija Burnout", "🎵 Turbo Folk Assault", "🏀 Basketball Giant Dunk", "⚡ Tesla Serbian Pride", "🏰 Belgrade Fortress Defense", "💃 Kolo Dance Spin", "🍖 Ćevapi Grease", "🎭 Balkan Drama", "⚽ Red Star Passion", "🎪 Guča Trumpet Deafening", "📜 Kosovo Argument", "🌊 Danube Strategy"]
    },
    "Bulgaria": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/bg.png",
        capital: "Sofia",
        strengths: ["yogurt invention", "rose oil", "cyrillic alphabet", "black sea coast", "communist monuments", "head shaking confusion", "rakia strength", "thracian gold"],
        specialty: "Nods for no, shakes for yes, confuses everyone",
        attacks: ["🥛 Yogurt Culture Bomb", "🌹 Rose Oil Overwhelming Scent", "🗣️ Cyrillic Script Confusion", "↕️ Head Gesture Opposite Day", "🍺 Rakia Double Strength", "🏖️ Black Sea Wave", "🏛️ Communist Monument Drop", "👑 Thracian Treasure Curse", "🎵 Chalga Music Attack", "⛰️ Balkan Mountain Defense", "🧄 Shopska Salad", "🎭 Folk Dance Whirl"]
    },
    "Slovakia": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/sk.png",
        capital: "Bratislava",
        strengths: ["castle abundance", "czech divorce", "tatra mountains", "hockey skills", "halušky dumplings", "vienna proximity", "small but efficient"],
        specialty: "The other half of Czechoslovakia, now thriving alone",
        attacks: ["🏰 Castle Bombardment", "⛰️ High Tatra Avalanche", "🏒 Hockey Slap Shot", "🥟 Bryndzové Halušky Dump", "📜 Velvet Divorce Memory", "🍺 Zlatý Bažant Beer", "🎿 Ski Slope Rush", "🏛️ Bratislava Castle View", "🎵 Folk Music Charm", "🌲 Forest Hermit Mode", "⚡ Small Nation Efficiency", "🦅 Double Cross Symbol"]
    },
    "Slovenia": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/si.png",
        capital: "Ljubljana",
        strengths: ["cave systems", "alps to adriatic", "bee keeping pride", "small population efficiency", "lake bled beauty", "wine quality", "dragon city"],
        specialty: "Tiny, beautiful, and mostly underground",
        attacks: ["🐉 Ljubljana Dragon", "🕳️ Postojna Cave Trap", "🏔️ Julian Alps Crush", "🏞️ Lake Bled Freeze", "🐝 Carniolan Bee Swarm", "🍷 Slovenian Wine Superiority", "🏰 Predjama Castle Defense", "🎿 Ski Jump Excellence", "🌲 Forest Coverage Ambush", "🎵 Slavic Choir", "⚡ Hidden Gem Status", "🌊 Adriatic Access"]
    },
    "Lithuania": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/lt.png",
        capital: "Vilnius",
        strengths: ["basketball religion", "baltic pride", "soviet occupation memory", "beer culture", "cepelinai dumplings", "hill of crosses", "laser technology"],
        specialty: "Basketball fanatics who survived everyone's occupation",
        attacks: ["🏀 Basketball Religion Dominance", "🍺 Lithuanian Beer Flood", "🥟 Cepelinai Zeppelin Dump", "✝️ Hill of Crosses Guilt", "💪 Baltic Chain Memory", "🏛️ Gediminas Tower", "⚡ Laser Tech Strike", "🌲 Forest Partisan", "📜 Grand Duchy Pride", "🎵 Sutartinės Harmony", "❄️ Baltic Winter", "🦴 Soviet Trauma"]
    },
    "Latvia": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/lv.png",
        capital: "Riga",
        strengths: ["art nouveau architecture", "midsummer solstice", "baltic sea access", "singing revolution", "russian minority tension", "rye bread obsession", "sauna culture"],
        specialty: "Art Nouveau capital with complicated neighbors",
        attacks: ["🏛️ Art Nouveau Collapse", "🎵 Singing Revolution Echo", "🌊 Baltic Sea Storm", "🌞 Midsummer Fire Dance", "🍞 Black Bread Density", "🧖 Sauna Steam", "🌲 Forest Coverage", "📜 Latvian Language Pride", "⚡ Soviet Legacy Trauma", "🎭 Folk Costume Display", "❄️ Winter Darkness", "🏰 Riga Old Town Maze"]
    },
    "Estonia": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/ee.png",
        capital: "Tallinn",
        strengths: ["e-governance", "digital nomad heaven", "skype origins", "singing revolution", "sauna obsession", "nordic wannabe", "baltic tiger", "medieval old town"],
        specialty: "Most digital country, least social people",
        attacks: ["💻 E-Government Hack", "📱 Skype Call Spam", "🎵 Singing Revolution Choir", "🧖 Sauna Logic Requirement", "❄️ Nordic Coldness", "🏰 Tallinn Medieval Wall", "🌲 Forest Digital Hermit", "⚡ Startup Speed", "🍺 Craft Beer Flood", "📜 E-Residency Confusion", "🎭 Reserved Demeanor", "🌊 Baltic Port Power"]
    },
    "Albania": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/al.png",
        capital: "Tirana",
        strengths: ["bunker abundance", "sworn virgin tradition", "blood feuds", "riviera beaches", "mother teresa", "ottoman heritage", "eagle obsession", "hoxha paranoia legacy"],
        specialty: "750,000 bunkers and counting",
        attacks: ["🏰 Bunker Maze Defense", "🦅 Double Eagle Strike", "🏖️ Albanian Riviera Beauty", "👤 Sworn Virgin Warrior", "⚔️ Blood Feud Vendetta", "🕌 Ottoman Legacy", "☕ Turkish Coffee", "⛰️ Mountain Fortress", "🎭 Skanderbeg Pride", "💰 Pyramid Scheme Trauma", "🌊 Adriatic Coast", "🎵 Iso-Polyphony Confusion"]
    },
    "North Macedonia": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/mk.png",
        capital: "Skopje",
        strengths: ["name dispute trauma", "alexander the great claiming", "statue obsession", "balkan bridge", "ajvar sauce", "mother teresa birthplace", "yogurt quality"],
        specialty: "Changed name to join NATO, still arguing about it",
        attacks: ["📛 Name Dispute Argument", "👑 Alexander Claiming", "🗿 Statue Bombardment", "🫑 Ajvar Pepper Sauce Burn", "🏛️ Skopje 2014 Kitsch", "📜 Historical Claim War", "🍷 Wine Tradition", "⛰️ Balkan Mountain Pass", "🎭 Mother Teresa Flex", "🎵 Macedonian Folk Dance", "☕ Turbo Coffee", "🌉 Stone Bridge Defense"]
    },
    "Bosnia and Herzegovina": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/ba.png",
        capital: "Sarajevo",
        strengths: ["sevdalinka sadness", "bosnian coffee ritual", "war experience", "ethnic complexity", "ćevapi perfection", "ottoman heritage", "assassination history", "three presidents"],
        specialty: "Three presidents, one country, infinite complications",
        attacks: ["☕ Bosnian Coffee Ritual Delay", "🍖 Ćevapi Grease Bomb", "🎵 Sevdalinka Depression", "💣 Assassination Historical Echo", "🕌 Ottoman Bridge Defense", "⛰️ Siege Sarajevo Memory", "🎭 Three President Confusion", "🏔️ Dinaric Alps Fortress", "📜 Ethnic Complexity Debate", "🌉 Mostar Bridge Jump", "❄️ Winter Olympic Pride", "🍲 Bosanski Lonac Stew"]
    },
    "Moldova": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/md.png",
        capital: "Chișinău",
        strengths: ["wine cellars", "poorest in europe", "transnistria frozen conflict", "romania connection debate", "sunflower fields", "folk music", "soviet nostalgia"],
        specialty: "Europe's poorest, but the wine cellars are massive",
        attacks: ["🍷 Underground Wine Cave", "💸 Poverty Weapon", "🏴 Transnistria Frozen War", "🌻 Sunflower Field Maze", "🎵 Hora Dance Circle", "📜 Romanian Language Debate", "🚜 Agricultural Dependency", "⚡ Soviet Legacy Nostalgia", "🏛️ Chișinău Ruins", "🍇 Moldovan Wine Export", "❄️ Winter Energy Crisis", "🎭 Minority Tension"]
    },
    "Iceland": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/is.png",
        capital: "Reykjavík",
        strengths: ["volcano abundance", "fermented shark", "elf belief", "geothermal power", "bjork", "naming committee", "strongest men", "expensive everything"],
        specialty: "Believes in elves, eats rotten shark, somehow functional",
        attacks: ["🌋 Volcanic Eruption Spam", "🦈 Hákarl Smell Weapon", "🧚 Elf Crossing Delay", "♨️ Geothermal Scalding", "🎵 Björk Scream", "💪 World's Strongest Man", "💰 Price Shock Attack", "❄️ Glacier Crush", "🌊 Geyser Burst", "📛 Unpronounceable Name", "🐴 Icelandic Horse Kick", "🌌 Northern Lights Blind"]
    },
    "Luxembourg": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/lu.png",
        capital: "Luxembourg",
        strengths: ["richest per capita", "tax haven supreme", "triple language mandate", "tiny but powerful", "castle abundance", "eu headquarters", "steel history"],
        specialty: "Smaller than Rhode Island, richer than everyone",
        attacks: ["💰 GDP Per Capita Flex", "🏦 Tax Haven Shield", "🗣️ Trilingual Confusion", "🏰 Castle Defense Network", "🇪🇺 EU Institution Power", "💎 Banking Secrecy", "⚙️ Steel Industry Legacy", "🚗 Expensive Parking", "🍷 Moselle Wine", "🌉 Bridge City Maze", "💼 Financial Sector Dominance", "📏 Micro-Nation Efficiency"]
    },
    "Malta": {
        continent: "europe",
        flag: "https://flagcdn.com/w160/mt.png",
        capital: "Valletta",
        strengths: ["fortress island", "knights legacy", "eu tax haven", "english arabic bilingual", "game of thrones location", "dense population", "british influence", "pastizzi addiction"],
        specialty: "Knights, temples, and now cryptocurrency bros",
        attacks: ["🏰 Knights of Malta Defense", "🥟 Pastizzi Grease Bomb", "🎬 Film Location Fee", "🏝️ Island Fortress", "💰 Crypto Tax Haven", "🗣️ Maltese-English Switch", "☀️ Mediterranean Sun Burn", "🚢 Siege Expertise", "🏛️ Megalithic Temple Crush", "⛪ Catholic Island Power", "🌊 Boat Migration Crisis", "🎭 British Colonial Accent"]
    },
    "Cyprus": {
        continent: ["europe", "asia_australia"],
        flag: "https://flagcdn.com/w160/cy.png",
        capital: "Nicosia",
        strengths: ["divided capital", "halloumi cheese", "british bases", "beach tourism", "aphrodite birthplace", "turkish occupation", "wine tradition", "tax benefits"],
        specialty: "Last divided capital in Europe, both sides claim same goddess",
        attacks: ["🧀 Halloumi Grill Burn", "🏖️ Tourist Beach Trap", "🗺️ Green Line Division", "💃 Aphrodite Charm", "🍷 Commandaria Wine Ancient", "🇬🇧 British Base Presence", "🇹🇷 Turkish Occupation Tension", "☀️ Eternal Summer Heat", "🏛️ Ancient Ruins Drop", "⛪ Orthodox Church Bell", "💰 Tax Haven Status", "🎭 Dual Identity Crisis"]
    },

    // AFRICA (Additional)
    "Libya": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/ly.png",
        capital: "Tripoli",
        strengths: ["oil wealth chaos", "desert vastness", "gaddafi legacy", "civil war expertise", "roman ruins", "two governments", "mediterranean coast", "tribal dynamics"],
        specialty: "Two governments, infinite militias, ancient ruins",
        attacks: ["🛢️ Oil Facility Chaos", "🏜️ Sahara Emptiness", "👑 Gaddafi Echo", "💣 Militia Fragmentation", "🏛️ Leptis Magna Collapse", "⚔️ Two Government Confusion", "🌊 Mediterranean Crossing Crisis", "🐪 Desert Tribal Raid", "🕌 Ottoman Architecture", "💰 Frozen Assets", "📜 Berber Heritage", "⚡ Revolution Fatigue"]
    },
    "Sudan": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/sd.png",
        capital: "Khartoum",
        strengths: ["nile dominance", "pyramid abundance", "south split trauma", "arabic influence", "darfur conflict", "nubian heritage", "desert gold"],
        specialty: "More pyramids than Egypt, less tourism",
        attacks: ["🏛️ Nubian Pyramid Storm", "🌊 Two Nile Convergence", "💔 South Sudan Split Pain", "🏜️ Desert Sandstorm", "💎 Gold Mining Dust", "🐪 Camel Caravan", "📜 Ancient Kingdom Pride", "⚔️ Darfur Trauma", "☀️ Sahara Heat Extreme", "🕌 Sufi Whirling", "🌴 Blue Nile Flood", "🎭 Nubian Wrestling"]
    },
    "Zimbabwe": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/zw.png",
        capital: "Harare",
        strengths: ["inflation world records", "victoria falls", "great zimbabwe ruins", "wildlife abundance", "tobacco farming", "mugabe legacy", "trillion dollar notes"],
        specialty: "Hyperinflation so bad the currency became a meme",
        attacks: ["💸 Trillion Dollar Note Worthlessness", "🌊 Victoria Falls Drop", "🏛️ Great Zimbabwe Mystery", "🐘 Elephant Stampede", "🚬 Tobacco Smoke", "📉 Economic Collapse Speed", "💎 Diamond Blood", "🦁 Wildlife Safari Attack", "⚡ Mugabe Ghost", "🌾 Land Reform Chaos", "🎭 Shona Sculpture", "🏞️ Mana Pools Isolation"]
    },
    "Mozambique": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/mz.png",
        capital: "Maputo",
        strengths: ["ak47 on flag", "portuguese language", "cashew nuts", "civil war recovery", "beach coastline", "peri-peri chicken", "island paradise"],
        specialty: "Only flag with a gun on it, coincidence?",
        attacks: ["🔫 AK-47 Flag Symbol", "🌶️ Peri-Peri Burn", "🥜 Cashew Nut Barrage", "🏖️ Bazaruto Beach Isolation", "🇵🇹 Portuguese Confusion in Africa", "🌊 Cyclone Devastation", "🦐 Prawn Export", "⚽ Football Passion", "🎵 Marrabenta Music", "🏝️ Quirimbas Archipelago", "💣 Civil War Memory", "🌴 Coconut Palm Drop"]
    },
    "Angola": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/ao.png",
        capital: "Luanda",
        strengths: ["oil diamonds", "portuguese language", "civil war length record", "expensive capital", "kuduro music", "giant sable", "kizomba dance"],
        specialty: "Oil rich, infrastructure poor, most expensive city somehow",
        attacks: ["💎 Blood Diamond Storm", "🛢️ Oil Rig Dominance", "💰 Luanda Cost of Living", "💃 Kizomba Dance Seduction", "🎵 Kuduro Bass Drop", "🦌 Giant Sable Charge", "⚔️ 27-Year Civil War Fatigue", "🇵🇹 Lusophone Pride", "🌊 Atlantic Coast Defense", "🏗️ Chinese Construction Speed", "📜 MPLA Legacy", "🍺 Cuca Beer Flood"]
    },
    "Namibia": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/na.png",
        capital: "Windhoek",
        strengths: ["skeleton coast", "sossusvlei dunes", "german influence", "wildlife conservation", "empty vastness", "diamond coast", "desert elephants"],
        specialty: "More sand dunes and German than expected in Africa",
        attacks: ["🏜️ Namib Desert Ancient", "🦴 Skeleton Coast Shipwreck", "💎 Diamond Restricted Area", "🐘 Desert Elephant Adapt", "🇩🇪 German Language Legacy", "🦁 Etosha Wildlife", "🌵 Welwitschia Ancient Plant", "☀️ Eternal Sunshine", "🏔️ Sand Dune Height Record", "🎭 Himba Tribe Pride", "🍺 Windhoek Lager", "⚡ Independence Recent"]
    },
    "Botswana": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/bw.png",
        capital: "Gaborone",
        strengths: ["diamond wealth", "okavango delta", "stability", "elephant abundance", "kalahari desert", "good governance", "beef exports"],
        specialty: "Africa's success story nobody talks about",
        attacks: ["💎 Diamond Prosperity", "🌊 Okavango Inland Delta Flood", "🐘 Largest Elephant Population", "🏜️ Kalahari Thirst", "🥩 Beef Export Quality", "⚖️ Good Governance Flex", "🦁 Wildlife Tourism", "🌳 Baobab Tree Wisdom", "🎭 San Bushmen Heritage", "💰 Pula Currency Stability", "☀️ Desert Heat", "🏞️ Chobe National Park"]
    },

    "Rwanda": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/rw.png",
        capital: "Kigali",
        strengths: ["genocide recovery", "cleanest streets", "gorilla tourism", "plastic bag ban", "tech hub ambitions", "reconciliation model", "hilly terrain"],
        specialty: "Rose from genocide to Africa's cleanest, most organized nation",
        attacks: ["🦍 Mountain Gorilla Charge", "🧹 Cleanliness Enforcement", "♻️ Plastic Ban Strictness", "⛰️ Land of 1000 Hills", "📱 Tech Hub Innovation", "🕊️ Reconciliation Lecture", "☕ Coffee Bean Export", "🎭 Intore Dance Warrior", "💼 Business Friendly Pressure", "🌍 Kinyarwanda Unity", "🏞️ Volcanoes National Park", "⚖️ Zero Tolerance Justice"]
    },
    "Zambia": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/zm.png",
        capital: "Lusaka",
        strengths: ["victoria falls share", "copper mining", "wildlife parks", "peaceful democracy", "nshima obsession", "landlocked struggles"],
        specialty: "Shares Victoria Falls but gets less credit",
        attacks: ["🌊 Victoria Falls Mist", "⛏️ Copper Wire Tangle", "🐘 South Luangwa Safari", "🍚 Nshima Starch Bomb", "⚡ Kariba Dam Power", "🦁 Walking Safari Danger", "🎭 72 Tribes Unity", "🏞️ Zambezi River Hippo", "☀️ Hot Season Intensity", "💰 Copper Price Dependency", "🇬🇧 British English Legacy", "🎵 Kalindula Music"]
    },
    "Madagascar": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/mg.png",
        capital: "Antananarivo",
        strengths: ["unique biodiversity", "lemur monopoly", "vanilla production", "island isolation", "baobab avenue", "french influence", "endemic species"],
        specialty: "Evolution's playground, forgot about everything else",
        attacks: ["🐒 Lemur Leap Attack", "🌳 Baobab Tree Drop", "🍦 Vanilla Extract Monopoly", "🦎 Chameleon Color Shift", "🏝️ Island Isolation Defense", "🇫🇷 Malagasy-French Mix", "🌺 Biodiversity Overwhelm", "🦟 Malaria Mosquito Swarm", "🌊 Cyclone Season Fury", "🍚 Rice Paddy Flood", "🎭 Zebu Cattle Stampede", "🏔️ Highland Terraces"]
    },
    "Malawi": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/mw.png",
        capital: "Lilongwe",
        strengths: ["lake malawi", "warm heart of africa", "tobacco farming", "peaceful population", "cichlid fish diversity"],
        specialty: "The warm heart that nobody remembers exists",
        attacks: ["🌊 Lake Malawi Wave", "🐟 Cichlid Fish Swarm", "🚬 Tobacco Leaf Cloud", "😊 Excessive Friendliness", "⛰️ Mulanje Massif Climb", "🍵 Chambo Fish Fry", "🎭 Gule Wamkulu Dance", "☀️ Shire Valley Heat", "🌴 Lakeside Resort Trap", "💰 Economic Struggle Reality", "🦛 Hippo Lake Danger", "🎵 Gospel Music Marathon"]
    },
    "Somalia": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/so.png",
        capital: "Mogadishu",
        strengths: ["piracy reputation", "longest coastline", "camel herding", "civil war endurance", "diaspora strength", "failed state experience"],
        specialty: "I'm the captain now",
        attacks: ["🏴‍☠️ Pirate Hijacking", "🐪 Camel Milk Splash", "🌊 Indian Ocean Coast Control", "💣 Mogadishu Mile", "🎭 Somali Diaspora Network", "🏜️ Desert Nomad Survival", "⚔️ Clan Warfare", "🍖 Goat Meat Toughness", "📻 BBC Somali Service", "🦈 Shark Infested Waters", "💰 Remittance Economy", "🎵 Somali Poetry Battle"]
    },
    "Eritrea": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/er.png",
        capital: "Asmara",
        strengths: ["north korea of africa", "mandatory military service", "italian architecture", "coffee ceremony", "red sea coast", "isolation expertise"],
        specialty: "Hermit kingdom vibes with Italian espresso bars",
        attacks: ["☕ Coffee Ceremony Duration", "🏛️ Art Deco Architecture Preservation", "⚔️ Endless National Service", "🏜️ Danakil Depression Heat", "🌊 Red Sea Coast Defense", "🇮🇹 Italian Colonial Legacy", "🚫 Isolation Shield", "🎭 Tigrinya Pride", "📵 Internet Restriction", "🐪 Desert Survival Expertise", "⛪ Ancient Christianity", "🌋 Erta Ale Lava Lake"]
    },
    "Djibouti": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/dj.png",
        capital: "Djibouti",
        strengths: ["military base rental", "strategic location", "hottest country", "lake assal salt", "foreign army hosting"],
        specialty: "Rents land to every military, profits from geography",
        attacks: ["🔥 Hottest Place on Earth", "🧂 Lake Assal Salt Burn", "🏜️ Desert Desolation", "🌊 Gulf of Aden Control", "🏴 Multi-National Military Presence", "💰 Base Rental Income", "🐪 Camel Race", "🌋 Volcanic Landscape", "🎭 Somali-Afar Mix", "☀️ 50°C Summer Days", "🚢 Port of Djibouti Fees", "🏖️ Beach with No Tourism"]
    },
    "Chad": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/td.png",
        capital: "N'Djamena",
        strengths: ["lake chad shrinking", "sahara desert", "landlocked isolation", "french military presence", "conflict endurance"],
        specialty: "Named after a meme before memes existed",
        attacks: ["🏜️ Sahara Sand Sea", "💧 Lake Chad Evaporation", "🐪 Desert Nomad Raid", "🇫🇷 French Military Base", "⚔️ Rebel Group Rotation", "☀️ Extreme Heat Endurance", "🎭 200+ Ethnic Groups", "💰 Oil Revenue Curse", "🏞️ Tibesti Mountains", "🦁 Zakouma Wildlife", "📉 Poverty Extremes", "🌾 Subsistence Farming"]
    },
    "Niger": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/ne.png",
        capital: "Niamey",
        strengths: ["uranium mining", "sahara desert", "highest birth rate", "dinosaur fossils", "sahel survival"],
        specialty: "Pronounced nee-ZHAIR, constantly correcting people",
        attacks: ["☢️ Uranium Dust Cloud", "🏜️ Sahara Expansion", "👶 Population Growth Explosion", "🦕 Dinosaur Fossil Throw", "🐪 Tuareg Desert Mastery", "☀️ Agadez Desert Heat", "🌾 Sahel Drought", "💰 French Mining Exploitation", "🎭 Hausa-Fulani Culture", "⚔️ Jihadist Insurgency", "🐊 Niger River Croc", "🔥 Hottest Average Temperature"]
    },
    "Mali": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/ml.png",
        capital: "Bamako",
        strengths: ["timbuktu legend", "gold empire history", "djembe drums", "sahara desert", "dogon cliff dwellings", "manuscript preservation"],
        specialty: "Once the richest empire, now just hot and complicated",
        attacks: ["🏛️ Timbuktu Manuscript Wisdom", "🥁 Djembe Drum Thunder", "💰 Mansa Musa Gold Flex", "🏜️ Sahara Desert Expansion", "⛰️ Dogon Cliff Defense", "🎭 Bambara Mask Ritual", "🌊 Niger River Flood", "⚔️ Tuareg Rebellion", "☀️ Sahelian Heat", "🕌 Great Mosque of Djenné", "🎵 Malian Music Heritage", "💎 Gold Mining Dust"]
    },
    "Burkina Faso": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/bf.png",
        capital: "Ouagadougou",
        strengths: ["thomas sankara legacy", "film festival", "cotton production", "revolutionary history", "land of honest men"],
        specialty: "Revolutionary hero worship and cotton fields",
        attacks: ["👑 Sankara Ghost Inspiration", "🎬 FESPACO Film Festival", "🌾 Cotton Export Flood", "🏍️ Motorcycle Taxi Swarm", "⚔️ Coup Tradition", "🥁 Mossi Kingdom Drums", "🏜️ Sahel Desertification", "💪 Land of Upright People Pride", "🎭 Burkinabé Hospitality", "☀️ Extreme Dry Season", "⚡ Frequent Power Cuts", "🌍 Landlocked Disadvantage"]
    },
    "Liberia": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/lr.png",
        capital: "Monrovia",
        strengths: ["american colony history", "english speaking", "civil war recovery", "rubber plantations", "freed slave settlement"],
        specialty: "Founded by freed American slaves, flag looks familiar",
        attacks: ["🇺🇸 Mini-America Flag Confusion", "🌳 Rubber Tree Plantation", "⚔️ Civil War Trauma", "🗣️ Liberian English Pidgin", "🏖️ Atlantic Coast Defense", "⚽ George Weah Presidency", "💎 Blood Diamond Legacy", "🎭 Freed Slave Heritage", "🌧️ Monsoon Rain Season", "🦠 Ebola Outbreak Memory", "🏴‍☠️ Maritime Registry", "🥁 West African Rhythm"]
    },
    "Sierra Leone": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/sl.png",
        capital: "Freetown",
        strengths: ["blood diamonds", "civil war amputation", "freetown name irony", "natural harbor", "british english", "diamond mining"],
        specialty: "Blood Diamond movie made sure you know one thing about us",
        attacks: ["💎 Blood Diamond Curse", "✋ RUF Amputation Trauma", "🏖️ Beautiful Beach Irony", "🗣️ Krio Language Mix", "⚔️ Civil War Memory", "🌧️ Peninsula Rain", "🎭 Freetown Ironic Name", "🦠 Ebola Epicenter", "🏛️ Cotton Tree Symbol", "💰 Diamond Smuggling", "🎵 Palm Wine Music", "🌊 Natural Harbor Strategy"]
    },
    "Guinea": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/gn.png",
        capital: "Conakry",
        strengths: ["bauxite mining", "djembe origin", "french colonization", "sekou toure dictatorship", "fouta djallon highlands"],
        specialty: "Bauxite rich, everything else poor",
        attacks: ["⛏️ Bauxite Mining Dust", "🥁 Djembe Drum Origin", "🇫🇷 French Colonial Legacy", "👑 Sékou Touré Dictatorship", "⛰️ Fouta Djallon Highlands", "🌧️ Conakry Rainfall", "💰 Mineral Wealth Curse", "🎭 Malinké Culture", "⚔️ Military Coup Cycle", "🏞️ Niger River Source", "🦠 Ebola Border Crisis", "🌾 Subsistence Agriculture"]
    },
    "Ivory Coast": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/ci.png",
        capital: "Yamoussoukro",
        strengths: ["cocoa production leader", "economic powerhouse", "largest basilica", "french influence", "football talent", "political capital confusion"],
        specialty: "World's chocolate comes from here, can't afford chocolate",
        attacks: ["🍫 Cocoa Monopoly", "⛪ Basilica Size Flex", "⚽ Drogba Football Magic", "🇫🇷 French West Africa Hub", "🏙️ Abidjan vs Yamoussoukro", "💰 Economic Engine", "⚔️ Civil War Division", "🎭 Ivorian Joie de Vivre", "🌴 Plantation Economy", "🏖️ Grand-Bassam Beach", "🎵 Coupé-Décalé Dance", "💎 Diamond Trading"]
    },
    "Mauritania": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/mr.png",
        capital: "Nouakchott",
        strengths: ["sahara desert dominance", "slavery last to abolish", "atlantic coast", "arab-african bridge", "iron ore mining"],
        specialty: "Last country to abolish slavery, in 1981",
        attacks: ["🏜️ 90% Desert Coverage", "🐪 Saharan Nomad Life", "⛓️ Slavery Legacy Shame", "🌊 Atlantic Fish Fight", "⛏️ Iron Ore Export", "🎭 Moorish Culture", "☀️ Nouakchott Sand Dunes", "🇫🇷 French-Arabic Mix", "🏖️ Banc d'Arguin Park", "💰 Mineral Wealth", "🦈 Shark Fishing", "🌍 Land of 1 Million Poets"]
    },
    "Gambia": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/gm.png",
        capital: "Banjul",
        strengths: ["smallest african country", "smiling coast", "surrounded by senegal", "british colonial english", "river gambia"],
        specialty: "Surrounded by one country, somehow still independent",
        attacks: ["📏 Smallest Mainland Size", "🌊 Gambia River Control", "😊 Smiling Coast Reputation", "🇸🇳 Senegal Surrounded Awkward", "🇬🇧 British English Legacy", "🥜 Peanut Export Dependency", "🏖️ Beach Tourism", "🎭 Kankurang Mask Ritual", "🦜 Birdwatching Paradise", "⚽ Football Passion", "🎵 Mbalax Music", "🛶 River Transport Life"]
    },
    "Gabon": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/ga.png",
        capital: "Libreville",
        strengths: ["oil wealth", "rainforest coverage", "low population", "french elite influence", "stable dictatorship", "gorilla tourism"],
        specialty: "Rich from oil, covered in rainforest, politically stable dictatorship",
        attacks: ["🛢️ Oil Revenue Wealth", "🌳 85% Rainforest Coverage", "🦍 Gorilla Conservation", "🇫🇷 Elite French Education", "👑 Bongo Dynasty Decades", "💰 Upper Middle Income", "🏖️ Atlantic Coast Beauty", "🎭 Fang Culture", "⚽ Aubameyang Football", "🌍 Low Population Density", "💎 Manganese Mining", "🏞️ Loango National Park"]
    },
    "Republic of Congo": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/cg.png",
        capital: "Brazzaville",
        strengths: ["not the other congo", "oil production", "pygmy communities", "rumba music", "sassou nguesso longevity"],
        specialty: "The other Congo, always explaining it's not that Congo",
        attacks: ["🗺️ Not DRC Confusion", "🛢️ Oil Export Revenue", "🎵 Congolese Rumba Origin", "🇫🇷 French Colonial Ties", "👑 Sassou Nguesso Forever", "🌳 Congo Basin Rainforest", "🦍 Lowland Gorilla Habitat", "💰 Brazzaville Capital", "🎭 Pygmy Forest Culture", "⚔️ Civil War History", "🌊 Congo River Border", "🏖️ Pointe-Noire Port"]
    },
    "Democratic Republic of Congo": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/cd.png",
        capital: "Kinshasa",
        strengths: ["mineral wealth curse", "largest country area", "congo river", "mobutu legacy", "rumba music", "m23 rebels", "coltan mining"],
        specialty: "Richest in resources, poorest in development",
        attacks: ["💎 Mineral Curse Reality", "🌊 Congo River Might", "💻 Coltan Smartphone Dependency", "🎵 Soukous Music Dance", "👑 Mobutu Sese Seko Ghost", "⚔️ Endless Rebel Groups", "🦍 Mountain Gorilla Tourism", "🌳 Rainforest Carbon Sink", "💰 Resource Wealth Paradox", "🇧🇪 Belgian Colonial Trauma", "🏙️ Kinshasa Mega City", "🦠 Ebola Outbreak Source"]
    },
    "Equatorial Guinea": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/gq.png",
        capital: "Malabo",
        strengths: ["oil wealth dictatorship", "spanish speaking", "obiang dynasty", "island capital", "richest per capita"],
        specialty: "Africa's only Spanish speaking country, ruled by same guy since 1979",
        attacks: ["🛢️ Oil Dictatorship Wealth", "🇪🇸 Spanish Language Anomaly", "👑 Obiang 40+ Years Rule", "🏝️ Bioko Island Capital", "💰 GDP Per Capita Illusion", "⚽ Equatorial Guinea Football Team", "🎭 Fang Ethnic Dominance", "🌳 Rainforest Coverage", "🦍 Gorilla Sanctuary", "💎 Extreme Inequality", "🏰 Malabo Colonial Architecture", "⚡ Corruption Reputation"]
    },
    "Central African Republic": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/cf.png",
        capital: "Bangui",
        strengths: ["geographic center", "diamond mining", "permanent crisis", "bokassa emperor madness", "french intervention dependency"],
        specialty: "Perpetually in crisis, diamonds everywhere somehow",
        attacks: ["💎 Blood Diamond Fields", "👑 Bokassa Cannibal Emperor", "⚔️ Endless Civil War", "🇫🇷 French Military Dependency", "🏜️ Landlocked Isolation", "🦍 Dzanga-Sangha Gorillas", "💰 Mineral Wealth Unused", "🎭 Sango Language Pride", "🌳 Rainforest Rebels", "📉 Lowest HDI Ranking", "🏴‍☠️ Militia Fragmentation", "🌍 Geographic Center Africa"]
    },
    "Sao Tome and Principe": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/st.png",
        capital: "São Tomé",
        strengths: ["chocolate island", "smallest african country", "portuguese language", "stable democracy", "pristine beaches"],
        specialty: "Tiny chocolate islands nobody can find on a map",
        attacks: ["🍫 Cocoa Bean Paradise", "🏝️ Island Isolation", "🇵🇹 Portuguese Colonial Legacy", "📏 Second Smallest Country", "🏖️ Pristine Beach Defense", "🌴 Tropical Biodiversity", "💰 Oil Discovery Dreams", "🎭 Creole Culture", "🐠 Marine Tourism", "⚖️ Democratic Stability", "🌺 Jungle Covered Volcanoes", "☕ Coffee Plantation Heritage"]
    },
    "Comoros": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/km.png",
        capital: "Moroni",
        strengths: ["coup capital of world", "ylang-ylang perfume", "volcanic islands", "arab-african mix", "french influence"],
        specialty: "World record for most coups, still somehow functional",
        attacks: ["⚔️ Coup Record Holder", "🌺 Ylang-Ylang Perfume Industry", "🌋 Active Volcano Karthala", "🏝️ Four Island Federation (Minus One)", "🇫🇷 Mayotte Dispute", "🎭 Swahili-Arab Culture", "💰 Vanilla and Cloves", "🌊 Cyclone Season Fury", "🕌 Islamic Republic", "🦜 Livingstone Fruit Bat", "💸 Remittance Economy", "📉 Poverty Despite Beauty"]
    },
    "Seychelles": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/sc.png",
        capital: "Victoria",
        strengths: ["luxury tourism", "tax haven", "granite islands", "coco de mer", "smallest african country population"],
        specialty: "Paradise islands where oligarchs hide money",
        attacks: ["🏝️ Luxury Resort Exclusive", "💰 Tax Haven Privacy", "🥥 Coco de Mer World's Largest Seed", "🏖️ Anse Source d'Argent Beauty", "🐢 Giant Tortoise Army", "🎭 Creole Culture Mix", "💎 Granite Island Fortress", "🏴‍☠️ Pirate History", "🌊 Marine Park Protection", "✈️ Tourism Dependency", "🇬🇧 British Commonwealth", "📏 Smallest African Population"]
    },
    "Mauritius": {
        continent: "africa",
        flag: "https://flagcdn.com/w160/mu.png",
        capital: "Port Louis",
        strengths: ["dodo extinction", "multicultural harmony", "tax haven finance", "sugar cane fields", "mark twain quote"],
        specialty: "Killed the dodo, now everything is dodo-themed merchandise",
        attacks: ["🦤 Dodo Extinction Guilt", "🏝️ Paradise Created From Heaven", "💰 Offshore Finance Hub", "🌾 Sugar Cane Dominance", "🎭 Hindu-Muslim-Christian-Buddhist Mix", "🏖️ Beach Resort Exclusive", "🇬🇧 British Colonial Legacy", "🗣️ Mauritian Creole Mix", "⚽ Sega Dance Rhythm", "💎 Financial Services Economy", "🌺 Tropical Cyclone Ready", "🍛 Curry Capital Africa"]
    },

    // ASIA (Additional)
    "Bhutan": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/bt.png",
        capital: "Thimphu",
        strengths: ["gross national happiness", "carbon negative", "thunder dragon", "himalayan kingdom", "no traffic lights", "tourism restrictions"],
        specialty: "Measures happiness instead of GDP, actually seems happy",
        attacks: ["😊 Happiness Superiority", "🌳 Carbon Negative Flex", "🐉 Thunder Dragon Roar", "⛰️ Himalayan Fortress", "🚦 No Traffic Light Confusion", "🎭 Traditional Dress Mandatory", "💰 High Tourism Fees", "🏔️ Paro Airport Danger", "🕉️ Buddhist Kingdom Peace", "🌲 Forest Coverage 72%", "👑 Dragon King Wisdom", "🏹 Archery National Sport"]
    },
    "Maldives": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/mv.png",
        capital: "Malé",
        strengths: ["lowest country elevation", "luxury resort monopoly", "drowning slowly", "honeymoon destination", "coral reefs", "islamic strictness"],
        specialty: "Paradise islands actively sinking beneath waves",
        attacks: ["🌊 Sea Level Rise Panic", "🏝️ Resort Island Exclusivity", "🐠 Coral Reef Bleaching", "💰 Luxury Tourism Prices", "🕌 Islamic Republic Strictness", "📏 Lowest Country Elevation", "✈️ Water Plane Landings", "🌅 Honeymoon Capital", "🦈 Shark Point Diving", "🏖️ White Sand Private Islands", "💎 Aqua Villa Luxury", "⚠️ Climate Change Victim"]
    },
    "Brunei": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/bn.png",
        capital: "Bandar Seri Begawan",
        strengths: ["oil wealth sultanate", "sharia law", "no income tax", "sultan's car collection", "tiny but rich"],
        specialty: "Sultan has 500 cars, citizens pay no taxes, can't drink alcohol",
        attacks: ["👑 Sultan's Wealth Display", "🛢️ Oil Money Rivers", "💰 Zero Income Tax", "🚗 Car Collection Thousands", "⚖️ Sharia Law Enforcement", "🕌 Islamic Sultanate", "🏰 Istana Nurul Iman Palace", "🚫 Alcohol Ban", "💎 Luxury Everything", "🌴 Borneo Rainforest", "📏 Smallest Wealthy Nation", "🎭 Malay Islamic Monarchy"]
    },
    "Timor-Leste": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/tl.png",
        capital: "Dili",
        strengths: ["youngest nation", "independence struggle", "coffee mountains", "oil gas disputes", "portuguese language", "catholic majority"],
        specialty: "21st century's first new nation, still figuring things out",
        attacks: ["🆕 Youngest Country Card", "⚔️ Independence War Trauma", "☕ Mountain Coffee Quality", "🛢️ Oil Maritime Dispute", "🇵🇹 Portuguese Language Island", "⛪ Catholic SE Asia Anomaly", "🏔️ Mountainous Terrain Defense", "🏖️ Pristine Beach Isolation", "💰 Oil Revenue Dependency", "🎭 Timorese Cultural Pride", "🇦🇺 Australian Relationship", "📉 Development Challenges"]
    },
    "Laos": {
        continent: "asia_australia",
        flag: "https://flagcdn.com/w160/la.png",
        capital: "Vientiane",
        strengths: ["most bombed country", "landlocked sea", "mekong river", "slow pace life", "sticky rice obsession", "unexploded ordnance"],
        specialty: "Most heavily bombed place in history, still chill about it",
        attacks: ["💣 UXO Minefield Legacy", "🌊 Landlocked Disadvantage", "🍚 Sticky Rice Addiction", "🐘 Elephant Sanctuary", "⏰ Slow Life Pace Delay", "🏔️ Karst Limestone Mountains", "🌉 Mekong River Flow", "🇫🇷 French Colonial Architecture", "🍺 Beerlao Beverage", "🎭 Hmong Hill Tribes", "⚠️ Secret War History", "🕉️ Buddhist Temple Calm"]
    },
"Ukraine": {
    continent: "europe",
    flag: "https://flagcdn.com/w160/ua.png",
    capital: "Kyiv",
    strengths: ["sunflower fields", "borscht wars", "corruption olympics", "revolution expertise", "strongest army reputation", "soviet nostalgia", "chernobyl tourism", "cossack heritage", "breadbasket claims"],
    specialty: "Europe's breadbasket fighting for survival",
    attacks: ["🌻 Sunflower Field Endless", "🍲 Borscht Superiority War", "⚔️ Revolution Every Decade", "💪 Underdog Resilience", "☢️ Chernobyl Radiation Zone", "🥟 Varenyky Dump", "🎺 Cossack Dance Kick", "🌾 Grain Export Blockade", "🇷🇺 Neighbor Trauma", "💙💛 National Pride Wave", "🏰 Kyiv Fortress", "🍺 Horilka Strength"]
},

"Belarus": {
    continent: "europe",
    flag: "https://flagcdn.com/w160/by.png",
    capital: "Minsk",
    strengths: ["last dictatorship in europe", "soviet nostalgia maximum", "potato obsession", "lukashenko forever", "tractor factory pride", "clean streets dictatorship"],
    specialty: "Europe's last dictatorship, spotlessly clean",
    attacks: ["👨‍🌾 Last Dictator Standing", "🥔 Potato Republic Spam", "🚜 Tractor Factory Pride", "🧹 Authoritarian Cleanliness", "☭ Soviet Nostalgia Max", "🏛️ KGB Still Active", "🌲 Białowieża Forest Trap", "💪 Strongman Cult", "🎭 Suppressed Opposition", "🍺 Vodka Strength", "⚡ State Control Everything", "🏭 Soviet Architecture Intact"]
},

"North Korea": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/kp.png",
    capital: "Pyongyang",
    strengths: ["supreme leader worship", "nuclear threats", "military parades", "propaganda mastery", "isolation expertise", "kim dynasty", "fake city displays", "juche ideology"],
    specialty: "Hermit kingdom with nukes and haircut regulations",
    attacks: ["☢️ Nuclear Button Threat", "🚀 Missile Test Spam", "👑 Kim Dynasty Worship", "📺 Propaganda Overload", "🎭 Fake Village Display", "💇 Approved Haircut List", "🏃 Defection Prevention", "🎪 Mass Games Synchronization", "⚡ Juche Self-Reliance", "🚫 Internet Blackout", "🎖️ Military Parade Endless", "🍚 Famine Survival"]
},

"South Sudan": {
    continent: "africa",
    flag: "https://flagcdn.com/w160/ss.png",
    capital: "Juba",
    strengths: ["newest country", "oil wealth curse", "immediate civil war", "tallest people average", "nile source disputes", "unity failure"],
    specialty: "Newest country, immediately descended into chaos",
    attacks: ["🆕 World's Newest Nation", "🛢️ Oil Curse Instant", "⚔️ Civil War Day One", "📏 Tallest People Average", "🌊 Nile Source Control", "💔 Independence Regret", "🏃 Dinka Warriors", "🐊 Sudd Swamp Trap", "💰 Corruption Speed Record", "🎭 Failed Unity Attempt", "🌾 Famine Cycles", "⚡ Perpetual Crisis"]
},

"Haiti": {
    continent: "americas",
    flag: "https://flagcdn.com/w160/ht.png",
    capital: "Port-au-Prince",
    strengths: ["first black republic", "voodoo religion", "earthquake survival", "gang control", "french debt trauma", "revolution pride", "deforestation complete"],
    specialty: "First free black nation, cursed by debt and disasters",
    attacks: ["⚔️ Slave Revolt Victory", "🎭 Voodoo Ritual Curse", "🌍 Earthquake Devastation", "🏴‍☠️ Gang Territory Control", "💸 French Debt Eternal", "🌳 Complete Deforestation", "💔 Assassination Tradition", "🏚️ Infrastructure Collapse", "🎨 Tap-Tap Art Buses", "🔥 Tire Fire Protests", "🌊 Hurricane Magnet", "📉 Western Hemisphere Poorest"]
},

"Dominican Republic": {
    continent: "americas",
    flag: "https://flagcdn.com/w160/do.png",
    capital: "Santo Domingo",
    strengths: ["baseball exports", "merengue music", "resort tourism", "sharing island awkwardly", "beach paradise", "haitian border tension", "plantain obsession"],
    specialty: "Shares island with Haiti, pretends it doesn't",
    attacks: ["⚾ MLB Player Factory", "💃 Merengue Dance Attack", "🏖️ Resort Exclusivity", "🍌 Plantain Everything", "🇭🇹 Border Wall Building", "🎵 Bachata Rhythm Trap", "🏝️ Punta Cana Tourism", "💎 Larimar Stone Exclusive", "🌴 Caribbean Breeze", "🎭 Columbus Landing Site", "⚽ Baseball Over Football", "🍹 Mamajuana Potion"]
},

"Trinidad and Tobago": {
    continent: "americas",
    flag: "https://flagcdn.com/w160/tt.png",
    capital: "Port of Spain",
    strengths: ["carnival mastery", "oil wealth", "steel pan invention", "calypso soca music", "doubles street food", "cricket obsession", "limbo dance"],
    specialty: "Invented steel drums and parties harder than anyone",
    attacks: ["🎭 Carnival Exhaustion", "🥁 Steel Pan Thunder", "🛢️ Oil Money Flash", "🎵 Soca Bass Drop", "🏏 Cricket Dominance", "🌶️ Doubles Overload", "💃 Limbo Challenge", "🍹 Rum Punch Power", "🎪 Mas Band Chaos", "🏝️ Twin Island Confusion", "🔥 Curry Roti Heat", "⚡ Trini Liming Culture"]
},

"Barbados": {
    continent: "americas",
    flag: "https://flagcdn.com/w160/bb.png",
    capital: "Bridgetown",
    strengths: ["rihanna bragging rights", "british politeness", "rum production excellence", "cricket dominance", "recently ditched queen", "tax haven lite"],
    specialty: "Rihanna's homeland, recently fired the Queen",
    attacks: ["🎤 Rihanna Global Domination", "🍹 Mount Gay Rum Ancient", "🏏 Cricket Field Mastery", "👑 Monarchy Rejection Recent", "☕ British Afternoon Tea", "🏖️ Platinum Beach Quality", "🎭 Bajan Accent Confusion", "💰 Offshore Banking Lite", "🌊 Flying Fish National", "⚡ Republic Status New", "🎵 Crop Over Festival", "📚 Education Excellence"]
},

"Bahamas": {
    continent: "americas",
    flag: "https://flagcdn.com/w160/bs.png",
    capital: "Nassau",
    strengths: ["tax haven supreme", "700 islands", "pirate history", "junkanoo festival", "swimming pigs", "oligarch hideout", "cruise ship dependency"],
    specialty: "700 islands for hiding money and swimming pigs",
    attacks: ["💰 Tax Haven Paradise", "🏝️ 700 Island Confusion", "🏴‍☠️ Pirate Legacy", "🐷 Swimming Pig Tourism", "🎭 Junkanoo Rhythm", "🚢 Cruise Ship Invasion", "💎 Oligarch Villa Network", "🏖️ Exuma Beach Perfection", "🌊 Hurricane Alley", "🍹 Bahama Mama Cocktail", "⛵ Yacht Registration", "🎨 Straw Market Hustle"]
},

"Belize": {
    continent: "americas",
    flag: "https://flagcdn.com/w160/bz.png",
    capital: "Belmopan",
    strengths: ["barrier reef second largest", "english speaking oddity", "mayan ruins abundance", "jungle coverage", "blue hole diving", "creole culture", "low population density"],
    specialty: "Central America's English-speaking jungle mystery",
    attacks: ["🏝️ Barrier Reef Defense", "🗣️ English Caribbean Confusion", "🏛️ Mayan Ruin Maze", "🌳 Jungle Territory", "🕳️ Blue Hole Depth", "🎭 Creole Kriol Mix", "🐆 Jaguar Preserve", "🌊 Caye Caulker Chill", "🦜 Toucan National Bird", "🍺 Belikin Beer", "🏖️ Ambergris Caye", "⚡ Hurricane Resilience"]
},

// ASIA (Additional Missing Countries)
"Turkmenistan": {
    continent: ["europe","asia_australia"],
    flag: "https://flagcdn.com/w160/tm.png",
    capital: "Ashgabat",
    strengths: ["marble city obsession", "dictator personality cult", "gas reserves massive", "desert emptiness", "horse worship", "door to hell fire pit"],
    specialty: "Whitest marble city run by most eccentric dictator",
    attacks: ["🏛️ Marble City Blinding", "👨‍💼 Golden Statue Everywhere", "🐎 Horse Worship Mandatory", "🔥 Door to Hell Gas Fire", "💰 Gas Reserve Leverage", "🏜️ Karakum Desert Void", "📵 Internet Blackout", "🎪 Cult of Personality", "🏗️ Vanity Projects Endless", "⚡ Authoritarian Control", "🎭 Fake Tourist Sites", "💎 Ashgabat Expensive"]
},

"Kyrgyzstan": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/kg.png",
    capital: "Bishkek",
    strengths: ["revolution frequency", "horse games", "nomadic heritage", "mountain fortress", "issyk kul lake", "kumis fermented milk", "political instability record"],
    specialty: "Revolution every few years, spectacular mountains always",
    attacks: ["⚔️ Revolution Frequency Record", "🐎 Horse Game Violence", "⛰️ Tian Shan Mountain Fortress", "🏞️ Issyk-Kul Lake Salt", "🥛 Kumis Fermented Mare Milk", "🎪 Political Chaos Cycle", "🎭 Nomad Heritage Pride", "🌄 Silk Road Legacy", "💪 Kok-Boru Rugby Brutality", "🏔️ Peak Lenin Climbing", "⚡ Corruption Endemic", "🦅 Eagle Hunting Tradition"]
},

"Tajikistan": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/tj.png",
    capital: "Dushanbe",
    strengths: ["93% mountains", "civil war recovery", "pamir highway", "persian language", "remittance economy", "rahmon forever president"],
    specialty: "Mostly vertical country with eternal president",
    attacks: ["⛰️ 93% Mountain Coverage", "🛣️ Pamir Highway Danger", "💸 Remittance Dependency", "👨‍💼 Rahmon Eternal Rule", "🎭 Persian Cultural Pride", "⚔️ Civil War Trauma", "🌄 Roof of World Title", "💎 Aluminum Exports", "🏔️ Pamirs Isolation", "⚡ Hydropower Potential", "🇦🇫 Afghan Border Tension", "🎪 Nowruz Celebration"]
},

"Armenia": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/am.png",
    capital: "Yerevan",
    strengths: ["genocide recognition obsession", "oldest christian nation", "brandy pride", "diaspora bigger than population", "ararat mountain claim", "ancient history flex"],
    specialty: "First Christian nation, still arguing about recognition",
    attacks: ["📜 Genocide Recognition Campaign", "✝️ First Christian Nation Flex", "🍷 Armenian Brandy Churchill Approved", "🗻 Mount Ararat Stolen View", "🎭 Diaspora Lobby Power", "⚔️ Karabakh Conflict Pain", "🏛️ Ancient Kingdom Pride", "🌋 Ararat National Symbol", "💪 Chess Grandmaster Factory", "🎵 Duduk Melancholy", "⚡ Soviet Legacy", "🍇 Wine Origin Claims"]
},

"Azerbaijan": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/az.png",
    capital: "Baku",
    strengths: ["oil fire land", "flame towers", "aliyev dynasty", "carpet weaving", "eurovision hosting", "nagorno karabakh victory", "mud volcanoes"],
    specialty: "Land of fire with flame-shaped skyscrapers and oil money",
    attacks: ["🔥 Eternal Flame Natural Gas", "🏢 Flame Towers Symbolism", "🛢️ Oil Wealth Display", "👑 Aliyev Family Dynasty", "🎭 Carpet Weaving Heritage", "🎵 Eurovision Investment", "⚔️ Karabakh War Victory", "🌋 Mud Volcano Eruption", "💰 Petrodollar Power", "🏙️ Baku Boulevard Glitz", "⚡ Caspian Sea Control", "🎪 Formula 1 Track"]
},

"Georgia": {
    continent: ["europe","asia_australia"],
    flag: "https://flagcdn.com/w160/ge.png",
    capital: "Tbilisi",
    strengths: ["wine invention claim", "stalin birthplace shame", "polyphonic singing", "russia occupation trauma", "khachapuri cheese bread", "ancient alphabet", "mountain fortress"],
    specialty: "Invented wine, produced Stalin, still recovering from both",
    attacks: ["🍷 Wine Origin 8000 Years", "👨‍💼 Stalin Birthplace Awkward", "🎵 Polyphonic Singing UNESCO", "🇷🇺 Russian Occupation 20%", "🧀 Khachapuri Heart Attack", "📜 Unique Alphabet Pride", "⛰️ Caucasus Mountain Defense", "⛪ Ancient Church Architecture", "🎭 Tamada Toast Master", "💪 Wrestling Tradition", "⚡ Rose Revolution Memory", "🏔️ Kazbek Mountain Fortress"]
},

"Oman": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/om.png",
    capital: "Muscat",
    strengths: ["frankincense trade", "wadis and deserts", "renaissance sultan legacy", "neutrality policy", "dishdasha elegance", "diverse geography"],
    specialty: "Gulf's Switzerland with better mountains and frankincense",
    attacks: ["🌳 Frankincense Monopoly Ancient", "🏜️ Desert Wadi Maze", "👑 Sultan Qaboos Renaissance", "🎭 Omani Neutrality Shield", "👔 Dishdasha Traditional Pride", "⛰️ Jebel Akhdar Green Mountain", "🏖️ Musandam Fjords", "🐪 Desert Fortress", "💎 Geographical Diversity", "⚡ Tribal Unity", "🏰 Ancient Forts Network", "🌊 Strategic Strait Control"]
},

"Qatar": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/qa.png",
    capital: "Doha",
    strengths: ["richest per capita", "world cup controversy", "al jazeera propaganda", "tiny peninsula", "gas wealth extreme", "expat majority", "no income tax"],
    specialty: "Smallest richest country that bought a World Cup",
    attacks: ["💰 Highest GDP Per Capita", "⚽ World Cup Bribery Allegations", "📺 Al Jazeera Influence", "🛢️ Natural Gas Dominance", "🏗️ Instant City Construction", "👔 Kafala System Control", "❄️ AC Desert Cooling", "✈️ Qatar Airways Everywhere", "🏙️ Doha Skyline Glitter", "⚡ No Tax Paradise", "🎭 Expat Majority Nation", "🏟️ Sports Washing Investment"]
},

"Kuwait": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/kw.png",
    capital: "Kuwait City",
    strengths: ["iraq invasion trauma", "oil wealth original", "liberation gratitude", "parliamentary monarchy", "extreme summer heat", "richest citizen benefits"],
    specialty: "Got invaded, liberated, now spoils citizens with oil money",
    attacks: ["⚔️ Iraqi Invasion Memory", "🛢️ Oil Wealth OG", "🇺🇸 Liberation Gratitude Forever", "👑 Parliamentary Monarchy Balance", "🔥 50°C Summer Norm", "💰 Citizen Welfare Extreme", "🏙️ Kuwait Towers Symbol", "💎 Wealth Distribution Model", "🏜️ Desert Micro-Nation", "📜 Constitutional Monarchy", "⚡ Kuwaiti Dinar Strength", "🏖️ Failaka Island Heritage"]
},

"United Arab Emirates": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/ae.png",
    capital: "Abu Dhabi",
    strengths: ["tallest building", "artificial islands", "oil to tourism pivot", "expat majority extreme", "dubai excess", "falcon obsession", "future city dreams"],
    specialty: "Built Manhattan in the desert in 30 years",
    attacks: ["🏢 Burj Khalifa Height Flex", "🏝️ Palm Islands Artificial", "💰 Oil Money Diversification", "👥 90% Expat Population", "🎭 Dubai Excess Everything", "🦅 Falcon Status Symbol", "🚗 Supercar Playground", "❄️ Indoor Skiing Desert", "✈️ Emirates Luxury", "🏗️ Instant City Magic", "⚡ Future Vision 2050", "🛍️ Shopping Mall Megacity"]
},

"Bahrain": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/bh.png",
    capital: "Manama",
    strengths: ["f1 racing", "banking center", "saudi causeway", "pearl diving history", "shia majority sunni rule", "island nation tiny"],
    specialty: "Tiny island banking center with sectarian tension",
    attacks: ["🏎️ F1 Grand Prix Night Race", "🏦 Banking Center Regional", "🌉 Saudi Causeway Connection", "🦪 Pearl Diving Heritage Lost", "⚖️ Sectarian Tension Hidden", "💎 Oil Running Out", "🏝️ 33 Island Nation", "🎭 Liberal Gulf Exception", "💰 Finance Hub GCC", "⚡ Protests Suppressed", "🏙️ Manama Souq Historic", "🌊 Reclaimed Land Expansion"]
},

// OCEANIA (Additional)
"Papua New Guinea": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/pg.png",
    capital: "Port Moresby",
    strengths: ["800 languages", "tribal diversity extreme", "bird of paradise", "kokoda track", "dangerous reputation", "untouched rainforest", "cargo cults"],
    specialty: "800 languages, zero mutual understanding, beautiful chaos",
    attacks: ["🗣️ 800 Language Confusion", "🎭 Tribal Diversity Extreme", "🦜 Bird of Paradise Display", "⛰️ Kokoda Track Ordeal", "🔪 Port Moresby Danger", "🌳 Highland Fortress Jungle", "✈️ Cargo Cult Rituals", "🏝️ Island Nation Fragmented", "💎 Resource Curse Reality", "⚡ Infrastructure Void", "🎪 Sing-Sing Festival", "🏔️ Impenetrable Interior"]
},

"Fiji": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/fj.png",
    capital: "Suva",
    strengths: ["bula friendliness", "coup tradition", "indian fijian tension", "rugby sevens dominance", "resort islands", "kava ceremony"],
    specialty: "Friendliest coups and best rugby sevens",
    attacks: ["😊 Bula Overwhelming Friendliness", "⚔️ Coup Frequency Record", "🎭 Ethnic Tension Indo-Fijian", "🏉 Rugby Sevens Gold Standard", "🏝️ Resort Island Network", "🍵 Kava Ceremony Mandatory", "🌊 Island Paradise Reality", "💪 Warriors Rugby Reputation", "🎶 Meke Dance Performance", "⚡ Cyclone Season Brutal", "🌴 Tropical Storm Resilience", "🦈 Shark Diving Capital"]
},

"Solomon Islands": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/sb.png",
    capital: "Honiara",
    strengths: ["ww2 shipwrecks", "china switch controversy", "melanesian culture", "logging deforestation", "guadalcanal history", "scattered islands"],
    specialty: "WWII graveyard now playing China-Taiwan politics",
    attacks: ["⚓ WWII Shipwreck Diving", "🇨🇳 China Switch Drama", "🌳 Logging Destruction Rapid", "⚔️ Guadalcanal Battle Memory", "🎭 Melanesian Kastom", "🏝️ 900 Island Scatter", "💰 Foreign Aid Dependency", "🌊 Climate Sinking Threat", "⚡ Tension Province Issues", "🎪 Traditional Shell Money", "🦜 Endemic Species", "🏔️ Volcanic Island Chain"]
},

"Vanuatu": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/vu.png",
    capital: "Port Vila",
    strengths: ["happiest country claims", "land diving origin", "volcano boarding", "tax haven lite", "kastom culture", "cyclone resilience"],
    specialty: "Invented bungee jumping and claims happiest people title",
    attacks: ["😊 Happiness Index Leader", "🪂 Land Diving Original", "🌋 Yasur Volcano Active", "💰 Offshore Finance Center", "🎭 Kastom Law Traditional", "🌀 Cyclone Pam Survival", "🏝️ 80 Island Nation", "🎶 String Band Music", "💎 Citizenship By Investment", "⚡ Ni-Vanuatu Pride", "🌊 Underwater Post Office", "🏔️ Volcano Tourism Extreme"]
},

"Samoa": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/ws.png",
    capital: "Apia",
    strengths: ["fa'a samoa culture", "rugby size advantage", "timezone skip day", "robert louis stevenson grave", "traditional tatau", "matai chiefly system"],
    specialty: "First to see sunrise, biggest rugby players per capita",
    attacks: ["🏉 Rugby Size Intimidation", "🎭 Fa'a Samoa Way Strict", "⏰ International Date Line Skip", "👑 Matai Chiefly System", "💪 Polynesian Warrior Size", "🎨 Traditional Tatau Pain", "🌅 First Sunrise Daily", "🌊 Pacific Islands Pride", "⚡ Independence Strong", "🏝️ Savai'i Volcanic", "🎶 Siva Dance Traditional", "🥥 Coconut Everything"]
},

"Tonga": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/to.png",
    capital: "Nuku'alofa",
    strengths: ["only pacific monarchy", "never colonized", "enormous king", "rugby export factory", "underwater volcano", "friendly islands"],
    specialty: "Pacific's only kingdom, never colonized, exports rugby players",
    attacks: ["👑 Pacific Monarchy Only", "💪 Never Colonized Pride", "🏉 Rugby Player Export", "🦴 Extremely Large Royalty", "🌋 Underwater Volcano Eruption 2022", "😊 Friendly Islands Hospitality", "🏝️ 170 Island Kingdom", "⚡ Traditional Hierarchy Strong", "🎭 Tongan Culture Preserved", "🌊 Tsunami Vulnerable", "🎶 Tongan Choir Harmony", "💰 Remittance Economy"]
},

"Kiribati": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/ki.png",
    capital: "Tarawa",
    strengths: ["first sunrise country", "climate change victim poster child", "scattered across ocean", "international date line splits it", "drowning slowly"],
    specialty: "First and last to see New Year, actively sinking",
    attacks: ["🌅 First Sunrise Nation", "🌊 Climate Change Drowning", "🗺️ Most Scattered Nation", "⏰ Date Line Confusion", "🏝️ 33 Atolls Fragmentation", "📉 Highest Vulnerability", "🎭 I-Kiribati Resilience", "💰 Fishing Rights Income", "⚡ Migration Planning", "🌴 Coconut Crab Giant", "🦈 Phoenix Islands Protected", "📏 Flattest Country"]
},

"Tuvalu": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/tv.png",
    capital: "Funafuti",
    strengths: ["smallest economy", ".tv domain money", "fourth smallest country", "climate refugee future", "nine islands", "un membership"],
    specialty: "Funds government by selling .tv domain, slowly sinking",
    attacks: ["💻 .TV Domain Wealth", "🌊 Sinking Island Panic", "📏 Fourth Smallest Nation", "🏝️ Nine Island Vulnerability", "⚡ 11,000 Population Tiny", "🎭 Polynesian Culture Last", "🌅 Climate Refugee Inevitable", "💰 Remittance Dependent", "🌴 Atoll Life Fragile", "🦈 Funafuti Lagoon", "⚖️ UN Voice Loud", "🌍 Zero Elevation"]
},

"Nauru": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/nr.png",
    capital: "No official capital",
    strengths: ["smallest island country", "phosphate curse", "australian detention center", "obesity rates highest", "no capital city", "environmental disaster"],
    specialty: "Smallest island nation, mined itself into oblivion",
    attacks: ["📏 Smallest Island Country", "⛏️ Phosphate Mining Wasteland", "🏴‍☠️ Australian Refugee Prison", "🍔 Highest Obesity World", "🏙️ No Capital City Exists", "📉 Economic Collapse Complete", "🌳 Environmental Ruin Total", "💰 Richest to Poorest Speed", "🎭 8 Square Miles Total", "⚡ One Road Circles Island", "🌊 Climate Vulnerable Extreme", "🦴 Bird Poop Economy Dead"]
},

"Palau": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/pw.png",
    capital: "Ngerulmud",
    strengths: ["jellyfish lake", "smallest capital", "pristine marine sanctuary", "compact of free association usa", "ww2 battles", "japanese influence"],
    specialty: "Pristine paradise with stingless jellyfish and US protection",
    attacks: ["🪼 Jellyfish Lake Unique", "🏙️ Smallest Capital 400 People", "🌊 Marine Sanctuary Pristine", "🇺🇸 US Military Protection", "⚔️ WWII Battlefield", "🎭 Japanese Cultural Mix", "🏝️ Rock Island Beauty", "🦈 Shark Sanctuary World's First", "💰 Tourism Dependent", "⚡ China-Taiwan Tension", "🌴 500 Islands Nation", "🎪 Matrilineal Society"]
},

"Marshall Islands": {
    continent: "asia_australia",
    flag: "https://flagcdn.com/w160/mh.png",
    capital: "Majuro",
    strengths: ["nuclear testing victim", "bikini atoll radiation", "sea level rise threat", "us military lease", "stick charts navigation", "scattered atolls"],
    specialty: "USA nuked it 67 times, still trusts USA for defense",
    attacks: ["☢️ Nuclear Testing Victim 67 Times", "👙 Bikini Atoll Radiation", "🌊 Sea Level Rise Extreme", "🇺🇸 US Military Compact", "🗺️ Stick Chart Navigation Ancient", "🏝️ 1,200 Island Scatter", "💰 Compact Payments Dependent", "⚡ Climate Migration Planning", "🎭 Marshallese Resilience", "🦈 Atolls Ring Shape", "📉 Economic Struggle", "🌴 Copra Production Dead"]
},

"Andorra": {
    continent: "europe",
flag: "https://flagcdn.com/w160/ad.png",
capital: "Andorra la Vella",
strengths: ["tax haven expertise", "shopping mall density", "pyrenees hideout", "no army budget", "dual co-princes confusion", "ski resort obsession", "neutrality since forever", "tiny size memes", "cigarette smuggling legacy", "bank secrecy lite"],
specialty: "Squeezed between France and Spain like a tax-free sandwich",
attacks: ["💰 Tax Haven Freeze", "🏔️ Pyrenees Avalanche", "🛍️ Duty-Free Overload", "❄️ Ski Slope Ram", "👑 Dual Prince Confusion", "🏦 Bank Vault Lockdown", "🚬 Smuggling Route Trap", "📏 Micro-Nation Shrink Ray", "🌲 Forest Ambush", "⚡ Neutral Stance Shield", "🎿 Chairlift Drop", "🗺️ Border Hop Chaos"]
},
"Liechtenstein": {
continent: "europe",
flag: "https://flagcdn.com/w160/li.png",
capital: "Vaduz",
strengths: ["postage stamp economy", "denture manufacturing hub", "no airport vibes", "swiss army rental", "royal family closeness", "low crime boredom", "foundation haven", "vineyard micro-wines", "crown prince memes", "neutrality pro"],
specialty: "So small, you can rent the whole country for a party",
attacks: ["📮 Stamp Collection Barrage", "🏰 Vaduz Castle Defense", "💰 Foundation Tax Dodge", "🍷 Micro-Wine Intoxication", "🦷 Denture Factory Strike", "📏 World's Smallest Army", "🇨🇭 Swiss Alliance Call", "👑 Prince Personal Attack", "🌳 Alpine Forest Trap", "🚫 No Airport Isolation", "⚡ Neutrality Aura", "🎉 Country Rental Fee"]
},
"Monaco": {
continent: "europe",
flag: "https://flagcdn.com/w160/mc.png",
capital: "Monaco",
strengths: ["casino dominance", "yacht parking lot", "formula 1 chaos", "tax exile paradise", "grimaldi drama", "high roller density", "no income tax flex", "heliport addiction", "royalty scandals", "tiny but flashy"],
specialty: "Where billionaires pretend to live to avoid taxes",
attacks: ["🎰 Casino Bankruptcy Spin", "🏎️ F1 Hairpin Crash", "💰 Zero Tax Tsunami", "🛥️ Yacht Armada Ram", "👑 Grimaldi Curse", "🚁 Heliport Drop", "🤑 High Roller Dazzle", "🏙️ Skyscraper Squeeze", "🌊 Mediterranean Bluff", "📸 Paparazzi Flash", "⚡ Scandal Exposure", "🍾 Champagne Shower"]
},
"Montenegro": {
continent: "europe",
flag: "https://flagcdn.com/w160/me.png",
capital: "Podgorica",
strengths: ["adriatic beauty", "mafia haven rumors", "euro adoption without EU", "mountainous hideouts", "serbian confusion", "tourism boom", "bay of kotor fjords", "independence recent", "corruption creativity"],
specialty: "Balkans' Montenegro: beautiful coasts, shady dealings",
attacks: ["🏔️ Mountain Guerrilla", "🏖️ Adriatic Wave", "💶 Unofficial Euro Crash", "🛥️ Yacht Smuggling", "⚔️ Independence Flex", "🌊 Bay of Kotor Trap", "🎭 Balkan Drama", "🏰 Medieval Fortress", "💰 Corruption Scheme", "🌲 Durmitor National Park", "⚽ Football Passion", "🍷 Vranac Wine Burn"]
},
"San Marino": {
continent: "europe",
flag: "https://flagcdn.com/w160/sm.png",
capital: "San Marino",
strengths: ["oldest republic claim", "surrounded by Italy", "no debt flex", "crossbow competitions", "stamp and coin collecting", "tourism dependency", "neutrality eternal", "mount titano perch", "low taxes lure"],
specialty: "World's oldest republic, still dodging Italian taxes",
attacks: ["🏹 Crossbow Tournament Shot", "🗻 Mount Titano Drop", "📜 Oldest Republic Pride", "🇮🇹 Italian Encirclement", "💰 Zero Debt Economy", "📮 Philately Stampede", "⚡ Neutrality Since 301 AD", "🏰 Three Towers Defense", "🍷 Local Wine Spill", "🎭 Medieval Pageantry", "📏 Tiny Territory Shrink", "🛡️ No Army Chill"]
},
"Vatican City": {
continent: "europe",
flag: "https://flagcdn.com/w160/va.png",
capital: "Vatican City",
strengths: ["pope power", "swiss guard fashion", "art hoarders", "smallest country supreme", "confession expertise", "tourist pilgrim trap", "no birth rate", "secret archives", "exorcism pros"],
specialty: "God's tiny headquarters with infinite influence",
attacks: ["🙏 Papal Blessing/Curse", "⚔️ Swiss Guard Halberd", "🎨 Michelangelo Masterpiece Drop", "🗝️ Secret Archive Reveal", "⛪ Basilica Overwhelm", "💒 Confession Guilt Trip", "📜 Encyclical Decree", "🕊️ Holy Dove Swarm", "⚡ Exorcism Ritual", "🏛️ Sistine Chapel Awe", "🌍 Global Influence Network", "🚫 No Army Holy War"]
},
"Kosovo": {
continent: "europe",
flag: "https://flagcdn.com/w160/xk.png",
capital: "Pristina",
strengths: ["independence disputed", "albanian pride", "nato protection", "youthful population", "bill clinton statue", "serbian tension", "eagle obsession", "reconstruction boom"],
specialty: "Europe's youngest nation, still arguing about recognition",
attacks: ["🦅 Double Eagle Pride", "⚔️ Independence Declaration", "🇺🇸 Clinton Statue Flex", "🎭 Albanian-Serbian Drama", "🏗️ Reconstruction Speed", "🗺️ Recognition Campaign", "⚡ Youth Revolution Energy", "🏔️ Shar Mountains Defense", "🎵 Rakia Burn", "📜 Constitution Debate", "🌉 Mitrovica Bridge Divide", "💪 NATO Backup Call"]
},
// AFRICA (Missing)
"Benin": {
continent: "africa",
flag: "https://flagcdn.com/w160/bj.png",
capital: "Porto-Novo",
strengths: ["voodoo birthplace", "bronze art legacy", "cotton export", "dahomey amazon warriors", "french colonial vibes", "lake villages", "political stability relative"],
specialty: "Voodoo central with warrior queen history",
attacks: ["🎭 Voodoo Doll Curse", "⚔️ Amazon Warrior Charge", "🌿 Cotton Field Tangle", "🏛️ Royal Palace Collapse", "🌊 Lake Nokoué Flood", "🇫🇷 French Influence Confusion", "🎨 Benin Bronze Theft", "🕌 Mosque Echo", "🌴 Palm Oil Slick", "🐍 Python Temple Strike", "⚡ Political Turnover", "🏞️ Pendjari Wildlife"]
},
"Burundi": {
continent: "africa",
flag: "https://flagcdn.com/w160/bi.png",
capital: "Gitega",
strengths: ["coffee quality", "drum rituals", "lake tanganyika", "overpopulation pressure", "ethnic tension history", "hilly terrain", "tea production"],
specialty: "Tiny, crowded, with killer coffee and drums",
attacks: ["🥁 Royal Drum Thunder", "☕ Coffee Bean Assault", "🌊 Lake Tanganyika Wave", "⛰️ Hill Country Maze", "👥 Population Density Crush", "🍵 Tea Export Flood", "⚔️ Ethnic Reconciliation Flex", "🌳 Kibira Forest Ambush", "🎭 Intore Dance Warrior", "💰 Economic Struggle Reality", "🦛 Hippo Charge", "📜 Independence Memory"]
},
"Cabo Verde": {
continent: "africa",
flag: "https://flagcdn.com/w160/cv.png",
capital: "Praia",
strengths: ["island archipelago", "morna music sadness", "volcanic soil wines", "creole culture", "drought expertise", "tourism beaches", "emigration economy"],
specialty: "Desert islands with soulful music and emigration pros",
attacks: ["🌋 Fogo Volcano Eruption", "🎵 Morna Melancholy Wave", "🏝️ Island Hop Isolation", "🍷 Volcanic Wine Intoxication", "🌊 Atlantic Drought Curse", "🏖️ Sal Beach Trap", "🎭 Creole Fusion Confusion", "✈️ Diaspora Remittance", "🦈 Shark Infested Waters", "☀️ Eternal Sunshine Burn", "🌴 Palm Tree Drop", "⚡ Political Stability Flex"]
},
"Eswatini": {
continent: "africa",
flag: "https://flagcdn.com/w160/sz.png",
capital: "Mbabane",
strengths: ["absolute monarchy last", "reed dance festival", "sugarcane sweet", "hiv rates unfortunate", "swazi traditions", "small size compact", "wildlife reserves"],
specialty: "Africa's last absolute king with dance parties",
attacks: ["👑 Absolute Monarchy Decree", "💃 Umhlanga Reed Dance", "🌾 Sugarcane Sticky Trap", "🏞️ Hlane Wildlife Stampede", "🎭 Swazi Cultural Pride", "⚡ HIV Awareness Campaign", "⛰️ Malolotja Mountains", "🍯 Sugar Export Overload", "🦁 Lion King Vibes", "📜 Constitution Ignore", "🌴 Tropical Heat", "🎪 Incwala Ceremony"]
},
"Guinea-Bissau": {
continent: "africa",
flag: "https://flagcdn.com/w160/gw.png",
capital: "Bissau",
strengths: ["cashew nut monopoly", "coup capital", "bijagos islands", "portuguese creole", "drug transit hub", "carnival celebrations", "political instability pro"],
specialty: "Cashew kings with frequent government reboots",
attacks: ["🥜 Cashew Nut Barrage", "⚔️ Coup Cycle Chaos", "🏝️ Bijagos Archipelago Maze", "🇵🇹 Creole Language Mix", "🎉 Carnival Overload", "💊 Drug Route Interception", "🌊 Atlantic Coast Defense", "🎭 Gumbe Music Blast", "🌳 Rainforest Ambush", "⚡ Instability Energy", "🦐 Seafood Export", "🏞️ River Navigation"]
},
"Lesotho": {
continent: "africa",
flag: "https://flagcdn.com/w160/ls.png",
capital: "Maseru",
strengths: ["surrounded by south africa", "highest lowest point", "pony trekking", "water export to SA", "basotho blankets", "hiv challenges", "mountain kingdom"],
specialty: "Kingdom in the sky, fully enclosed like a matryoshka",
attacks: ["⛰️ Drakensberg Altitude Sickness", "🐴 Pony Trek Stampede", "🌊 Water Dam Export Cut", "🧣 Basotho Blanket Wrap", "🇿🇦 Encirclement Confusion", "⚡ HIV Resilience Campaign", "🏔️ Mountain Kingdom Defense", "🎭 Mokorotlo Hat Spin", "🌾 Highland Crop Failure", "💧 Katse Dam Flood", "🦅 Eagle Dive", "📜 Independence Holdout"]
},
"Togo": {
continent: "africa",
flag: "https://flagcdn.com/w160/tg.png",
capital: "Lomé",
strengths: ["phosphate mining", "voodoo markets", "longest ruling family", "beach capital", "coffee cocoa", "political repression", "lake togo"],
specialty: "Slim country with voodoo vibes and eternal presidents",
attacks: ["🎭 Voodoo Market Curse", "⛏️ Phosphate Dust Cloud", "👑 Gnassingbé Dynasty Forever", "🏖️ Lomé Beach Party Trap", "☕ Cocoa Bean Overdose", "🌊 Lake Togo Flood", "⚔️ Political Protest Crush", "🌴 Tropical Heatwave", "🎵 Highlife Music Blast", "💰 Remittance Dependency", "🏞️ Fazao Malfakassa Park", "⚡ Narrow Geography Squeeze"]
},
// AMERICAS (Missing)
"Antigua and Barbuda": {
continent: "americas",
flag: "https://flagcdn.com/w160/ag.png",
capital: "St. John's",
strengths: ["beach per capita record", "cricket obsession", "yacht regattas", "tourism dependency", "british commonwealth", "hurricane magnet", "small island vibes"],
specialty: "365 beaches, one for each day of vacation",
attacks: ["🏖️ Beach Sand Storm", "🏏 Cricket Bouncer", "🛥️ Sailing Regatta Ram", "🌪️ Hurricane Season Fury", "🍹 Rum Punch Intoxication", "🇬🇧 Commonwealth Legacy", "🌊 Caribbean Wave", "🎭 Carnival Overload", "🐢 Turtle Beach Swarm", "☀️ Eternal Sunshine Burn", "🏝️ Island Hop Isolation", "⚡ Tourism Economy Flex"]
},
"Dominica": {
continent: "americas",
flag: "https://flagcdn.com/w160/dm.png",
capital: "Roseau",
strengths: ["nature island", "boiling lake", "hurricane resilience", "creole culture", "whale watching", "volcanic hot springs", "citizenship sales"],
specialty: "Not the Dominican Republic, but with more volcanoes",
attacks: ["🌋 Morne Trois Pitons Eruption", "♨️ Boiling Lake Scald", "🌪️ Hurricane Maria Memory", "🏞️ Rainforest Tangle", "🐋 Whale Watching Pod", "🎭 Creole Festival Chaos", "💰 Passport Investment Scheme", "🌊 Emerald Pool Drown", "🦜 Sisserou Parrot Screech", "☀️ Tropical Storm", "🏝️ Nature Island Defense", "⚡ Citizenship by Investment"]
},
"Grenada": {
continent: "americas",
flag: "https://flagcdn.com/w160/gd.png",
capital: "St. George's",
strengths: ["spice island nutmeg", "us invasion history", "beach resorts", "chocolate factories", "carnival spice mas", "underwater sculpture park", "hilly terrain"],
specialty: "Spice up your life with invasion flashbacks",
attacks: ["🌰 Nutmeg Spice Cloud", "⚔️ US Invasion Trauma", "🏖️ Grand Anse Beach Trap", "🍫 Chocolate Melt Attack", "🎭 Spicemas Carnival Chaos", "🌊 Underwater Statue Haunt", "⛰️ Volcanic Hill Maze", "🍹 Rum Distillery Burn", "🦜 Grenadian Dove Call", "☀️ Caribbean Heat", "🏝️ Carriacou Sister Island", "⚡ Revolution Memory"]
},
"Saint Kitts and Nevis": {
continent: "americas",
flag: "https://flagcdn.com/w160/kn.png",
capital: "Basseterre",
strengths: ["smallest western hemisphere", "citizenship by investment", "brimstone hill fortress", "sugar train tourism", "cricket legends", "volcanic beaches", "two island federation"],
specialty: "Tiny twin islands selling passports to the rich",
attacks: ["📏 Smallest Nation Shrink", "💰 Golden Passport Scheme", "🏰 Brimstone Hill Cannon", "🚂 Sugar Train Ram", "🏏 Cricket Legend Bowl", "🌋 Nevis Peak Eruption", "🏝️ Two Island Divide", "🍹 Kittitian Rum Punch", "🦜 Tropical Bird Swarm", "🌊 Frigate Bay Wave", "🎭 Carnival Trot", "⚡ Federation Tension"]
},
"Saint Lucia": {
continent: "americas",
flag: "https://flagcdn.com/w160/lc.png",
capital: "Castries",
strengths: ["pitons mountains", "drive-in volcano", "nobel laureates per capita", "jazz festival", "beach resorts", "banana legacy", "creole cuisine"],
specialty: "Volcanic pits with Nobel bragging rights",
attacks: ["⛰️ Pitons Twin Peaks Crush", "♨️ Sulphur Springs Boil", "🏆 Nobel Per Capita Flex", "🎺 Jazz Festival Blast", "🏖️ Rodney Bay Trap", "🍌 Banana Republic Memory", "🍲 Creole Pepperpot Burn", "🌊 Caribbean Sea Surge", "🦜 St Lucian Parrot", "☀️ Honeymoon Capital", "🎭 La Rose Festival", "⚡ Independence Pride"]
},
"Saint Vincent and the Grenadines": {
continent: "americas",
flag: "https://flagcdn.com/w160/vc.png",
capital: "Kingstown",
strengths: ["grenadines island chain", "yachting paradise", "pirates of caribbean filming", "volcanic eruptions recent", "banana breadfruit", "sailing regattas", "small population chill"],
specialty: "Chain of islands with pirate movie creds",
attacks: ["🏝️ Grenadines Hop Maze", "🛥️ Yachting Elite Ram", "🏴‍☠️ Pirates Filming Curse", "🌋 La Soufrière Eruption", "🍌 Breadfruit Bombardment", "⛵ Sailing Wind Gust", "🌊 Tobago Cays Isolation", "🍹 Hairoun Beer Flood", "🦜 Vincy Parrot Screech", "☀️ Tropical Paradise Trap", "🎭 Vincy Mas Carnival", "⚡ Volcanic Ash Cloud"]
},
// ASIA_AUSTRALIA (Missing)
"Syria": {
continent: "asia_australia",
flag: "https://flagcdn.com/w160/sy.png",
capital: "Damascus",
strengths: ["oldest city claim", "civil war endurance", "ancient ruins abundance", "arabic soap operas", "pistachio nuts", "refugee export", "assad dynasty"],
specialty: "Ancient history buried under modern rubble",
attacks: ["🏛️ Damascus Oldest City Pride", "⚔️ Civil War Fatigue", "🏺 Palmyra Ruins Collapse", "📺 Soap Opera Drama Wave", "🥜 Pistachio Shell Barrage", "💔 Refugee Crisis Overwhelm", "👑 Assad Eternal Rule", "⛰️ Qasioun Mountain Defense", "🌹 Damascus Rose Scent", "⚡ Proxy War Chaos", "🕌 Umayyad Mosque Echo", "📜 Aramaic Legacy"]
},
"Micronesia": {
continent: "asia_australia",
flag: "https://flagcdn.com/w160/fm.png",
capital: "Palikir",
strengths: ["scattered islands extreme", "us compact money", "nan madol ruins", "yap stone money", "chuuk lagoon wrecks", "small population", "climate vulnerability"],
specialty: "1,000 islands spread like confetti across the Pacific",
attacks: ["🏝️ Atoll Scatter Confusion", "💰 US Compact Funds Cut", "🏛️ Nan Madol Stone Collapse", "🪙 Yap Giant Coin Roll", "⚓ Chuuk Lagoon Shipwreck", "🌊 Rising Sea Level Drown", "🎭 Micronesian Culture Mix", "🦈 Shark Sanctuary Bite", "🌴 Coconut Crab Pinch", "☀️ Equatorial Heat", "✈️ Remote Access Denial", "⚡ Federated States Loose"]
}


};

// Legacy alias for backward compatibility
// Support countries with `continent` as a string or an array of strings
const asianCountries = {};
Object.keys(worldCountries).forEach(country => {
    const cont = worldCountries[country].continent;
    const isAsian = Array.isArray(cont) ? cont.includes("asia_australia") : cont === "asia_australia";
    if (isAsian) {
        asianCountries[country] = worldCountries[country];
    }
});

// Get countries by continent
function getCountriesByContinent(continent) {
    if (continent === "all") {
        return worldCountries;
    }
    const filtered = {};
    Object.keys(worldCountries).forEach(country => {
        const cont = worldCountries[country].continent;
        if (Array.isArray(cont)) {
            if (cont.includes(continent)) filtered[country] = worldCountries[country];
        } else if (cont === continent) {
            filtered[country] = worldCountries[country];
        }
    });
    return filtered;
}

// Get current continent setting
function getCurrentContinent() {
    return localStorage.getItem('selectedContinent') || 'asia_australia';
}

// Set current continent
function setCurrentContinent(continent) {
    localStorage.setItem('selectedContinent', continent);
}

// Initialize or load battle data from localStorage with continent support
let battleData = {
    continents: {
        americas: { countries: {}, totalBattles: 0, eliminatedCountries: [] },
        asia_australia: { countries: {}, totalBattles: 0, eliminatedCountries: [] },
        africa: { countries: {}, totalBattles: 0, eliminatedCountries: [] },
        europe: { countries: {}, totalBattles: 0, eliminatedCountries: [] },
        all: { countries: {}, totalBattles: 0, eliminatedCountries: [] }
    },
    selectedContinent: 'asia_australia',
    lastUpdated: new Date().toISOString()
};

// Initialize country data with continent support
function initializeCountryData() {
    // Load existing data from localStorage
    const savedData = localStorage.getItem('asianBattleRoyaleData');
    if (savedData) {
        const parsed = JSON.parse(savedData);
        
        // Migrate old data structure to new continent-based structure
        if (parsed.countries && !parsed.continents) {
            // Old format - migrate to asia_australia continent
            battleData.continents.asia_australia = {
                countries: parsed.countries || {},
                totalBattles: parsed.totalBattles || 0,
                eliminatedCountries: parsed.eliminatedCountries || []
            };
            battleData.selectedContinent = 'asia_australia';
        } else if (parsed.continents) {
            // New format
            battleData = parsed;
        }
    }
    
    // Ensure selected continent exists
    if (!battleData.selectedContinent) {
        battleData.selectedContinent = getCurrentContinent();
    }

    // Initialize all continents
    ['americas', 'asia_australia', 'africa', 'europe', 'all'].forEach(continent => {
        if (!battleData.continents[continent]) {
            battleData.continents[continent] = {
                countries: {},
                totalBattles: 0,
                eliminatedCountries: []
            };
        }
        
        const continentCountries = getCountriesByContinent(continent);
        Object.keys(continentCountries).forEach(country => {
            if (!battleData.continents[continent].countries[country]) {
                battleData.continents[continent].countries[country] = {
                    wins: 0,
                    losses: 0,
                    winPercentage: 50,
                    battlesPlayed: 0,
                    lastBattle: null,
                    eliminated: false
                };
            }
        });
        
        // Remove countries that no longer exist in the definition
        const currentCountryNames = Object.keys(continentCountries);
        Object.keys(battleData.continents[continent].countries).forEach(savedCountry => {
            if (!currentCountryNames.includes(savedCountry)) {
                delete battleData.continents[continent].countries[savedCountry];
                // Also remove from eliminated list if present
                const elimIdx = battleData.continents[continent].eliminatedCountries?.indexOf(savedCountry);
                if (elimIdx !== undefined && elimIdx !== -1) {
                    battleData.continents[continent].eliminatedCountries.splice(elimIdx, 1);
                }
            }
        });
    });
    
    saveData();
}

// Save data to localStorage
function saveData() {
    battleData.lastUpdated = new Date().toISOString();
    localStorage.setItem('asianBattleRoyaleData', JSON.stringify(battleData));
}

// Alias for saveData
function saveBattleData() {
    saveData();
}

// Get current continent data
function getCurrentContinentData() {
    const continent = getCurrentContinent();
    return battleData.continents[continent];
}

// Calculate win percentage based on wins and losses
function calculateWinPercentage(country1, country2) {
    const continentData = getCurrentContinentData();
    const country1Data = continentData.countries[country1];
    const country2Data = continentData.countries[country2];
    const w1 = country1Data.wins || 0;
    const w2 = country2Data.wins || 0;
    
    if (w1 === w2) {
        return { country1: 50, country2: 50 };
    }
    const winDiff = Math.abs(w1 - w2);
    let shift = winDiff * 3;
    let p1 = 50 + (w1 > w2 ? shift : -shift);
    if (p1 < 0) p1 = 0; 
    if (p1 > 100) p1 = 100;
    const p2 = 100 - p1;
    return { country1: parseFloat(p1.toFixed(1)), country2: parseFloat(p2.toFixed(1)) };
}

// Generate sarcastic AI commentary
function generateCommentary(country1, country2, winner, percentages, battleRandom) {
    const countries = getCountriesByContinent(getCurrentContinent());
    const winnerInfo = countries[winner];
    const loser = winner === country1 ? country2 : country1;
    const loserInfo = countries[loser];
    
    const sarcasticOpeners = [
        "Well, well, well... arena eyes locked in.",
        "Breaking: the crowd expected fire and still showed up.",
        "POV: you pressed Start and chaos said 'bet'.",
        "Hold onto your instant noodles, gamers—",
        "Certified brainrot intro loading...",
        "Plot twist loading… maybe.",
        "Algorithm scanned this matchup and whispered: 'spicy'.",
        "Bombardiro crocodilo.",
        "Alert: drama meter warming up fast.",
        "If you predicted this, you get a cookie.",
        "Somewhere, a spreadsheet just nodded knowingly.",
        "The prophecy hummed: 'soon'.",
        "This is what happens when you let the AI cook.",
        "Spectator chat scrolling at unsafe speed.",
        "If you blinked, momentum almost shifted.",
        "Tension building like a budget sequel.",
        "Narrator voice: 'Everyone felt that one.'",
        "This intro brought to you by the letter 'W'.",
        "If this was a movie, it'd already be greenlit for a sequel.",
        "Twist potential detected in the upper atmosphere.",
        "Welcome to the 'expected outcome' speedrun (or is it?).",
        "AI: 'Simulated 10k times. Still entertaining.'",
        "If you bet on this, you're investing in inevitability.",
        "Shock value pending authorization...",
        "This battle brought to you by the word 'clash'.",
        "If you wanted drama, you're in the right lobby.",
        "Hype train accelerating—no brakes installed.",
        "Humidity: rising. Stakes: higher.",
        "If this was chess, it's mid–game fireworks.",
        "The only thing more certain is taxes."
    ];
    
    const winnerComments = [
        `${winner} unleashes ${winnerInfo.attacks[Math.floor(Math.random() * winnerInfo.attacks.length)]} for a clean W.`,
        `${winner} just speed-ran the lobby because ${winnerInfo.specialty.toLowerCase()}.`,
        `W for ${winner}: their ${winnerInfo.strengths[Math.floor(Math.random() * winnerInfo.strengths.length)]} diffed the matchup.`,
        `${winner} said "combo time" and that ${winnerInfo.strengths[Math.floor(Math.random() * winnerInfo.strengths.length)]} landed hard.`,
        `${winner} farming highlight reels with ${winnerInfo.attacks[Math.floor(Math.random() * winnerInfo.attacks.length)]}.`,
        `${winner} = main character energy. ${loser} = side quest today.`,
        `${winner} pressed one button: ${winnerInfo.attacks[Math.floor(Math.random() * winnerInfo.attacks.length)]}. Frame perfect.`
    ];
    
    const loserComments = [
        `${loser} tried using ${loserInfo.strengths[Math.floor(Math.random() * loserInfo.strengths.length)]}. Patch notes said: not enough.`,
        `${loser} loaded in with hope and a dream. Server denied both.`,
        `${loser} looked at their ${loserInfo.specialty.toLowerCase()} and still queued. Respect the courage.`,
        `${loser} softly mutters "skill issue" at the mirror.`,
        `${loser} picked the ${loserInfo.strengths[0]} strat. RNG replied: nah.`
    ];
    
    const randomRollComments = [
        `RNG rolled ${battleRandom}%. Needed ${winner === country1 ? '≤' + percentages.country1 : '>' + percentages.country1}%. Math said: proceed.`,
        `${battleRandom}% roll just speed-ran diplomacy.`,
        `Dice engine spat out ${battleRandom}%. Lore rewritten instantly.`,
        `${battleRandom}% appeared. Chat collectively typed 'based'.`,
        `A humble ${battleRandom}% decided the timeline. Butterfly effect unlocked.`
    ];
    
    const commentary = [
        sarcasticOpeners[Math.floor(Math.random() * sarcasticOpeners.length)],
        winnerComments[Math.floor(Math.random() * winnerComments.length)],
        randomRollComments[Math.floor(Math.random() * randomRollComments.length)],
        loserComments[Math.floor(Math.random() * loserComments.length)]
    ].join(' ');
    
    return commentary;
}

// Export functions and objects
window.worldCountries = worldCountries;
window.asianCountries = asianCountries;
window.getCountriesByContinent = getCountriesByContinent;
window.getCurrentContinent = getCurrentContinent;
window.setCurrentContinent = setCurrentContinent;
window.getCurrentContinentData = getCurrentContinentData;
window.battleData = battleData;
window.initializeCountryData = initializeCountryData;
window.calculateWinPercentage = calculateWinPercentage;
window.generateCommentary = generateCommentary;
window.saveData = saveData;
window.saveBattleData = saveBattleData;
