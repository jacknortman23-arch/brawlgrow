// Grow a Hero: Season 1 stories.
// One intro per hero (always readable) and one chapter per stage: 0 Egg, 1 Baby, 2 Kid, 3 Teen, 4 Adult, 5 final form.
// A chapter unlocks when the hero reaches that stage. Chapter 5 is the ending.
window.HERO_STORIES = {
  duo: {
    intro: "High above the clouds there is a throne built for whoever wins the most. It has sat empty for a thousand seasons. Then, one morning, a golden egg appeared on the pedestal in front of it, already wearing a crown.",
    ch: [
      { t: "The Crowned Egg", x: "Gold crown, ruby stripes, a pedestal of its own. It acts like it already owns the place. The royal guards argue about whether you are allowed to bow to an egg. Nobody argues about the glow: it gets a little brighter every time YAWOOZEE and cozzlo win anything, anywhere." },
      { t: "Heir to Everything", x: "Out tumbles a tiny dragon with a crown three sizes too big and a pacifier he refuses to give up. He drags around a shield painted with all six mode icons. He has no idea what they mean yet, but he bites anyone who touches it." },
      { t: "Cape Season", x: "Little gold wings sprout, and a royal blue cape arrives that drags behind him on the floor. King spends every afternoon jumping off the throne steps trying to fly. He mostly lands on his face. He still makes everyone call him Your Majesty." },
      { t: "The First Roar", x: "He grows into a suit of gold armor that is still a little too big, spreads his wings wide enough to block out the sun, and lets out his first real roar. Every window in the castle cracks. From that day on he challenges anything that moves, including the weather." },
      { t: "Armored Sky", x: "Now a full winged beast, armor finally fitting, he flies patrols over all six modes. Enemy teams look up when his shadow passes. The other heroes stand a little straighter when he lands beside them, even if they pretend they don't." },
      { t: "UNDISPUTED", x: "Horns, gold claws, and the six-mode emblem burned into his chest, one mark for every kind of win the duo ever earned. He lands on the empty throne and, for the first time in a thousand seasons, it fits. There are no challengers left. The crown stops being decoration and becomes a fact. The sky has one king. The end." }
    ]
  },
  gemGrab: {
    intro: "Deep in the Gem Mine, crystals only grow where good plays happen. One crystal grew so fast it started humming, then it grew a shell.",
    ch: [
      { t: "The Humming Crystal", x: "A purple egg wrapped in a pink ribbon, with pink gems sprouting out of the shell like it is already being greedy. Miners swear it pulls loose gems across the floor toward itself. It hums louder near the middle of the map." },
      { t: "Amethyst Starling", x: "Out hatches a small horned purple creature that is more crystal than animal. It stuffs every shiny thing it finds into its cheeks and counts gems in its sleep. It panics every time it gets to nine." },
      { t: "The Fuzzy Phase", x: "Prizm grows a ridiculous coat of purple fur with crystals poking out of it. It is trying very hard to look scary. It mostly looks like a very angry rug. It starts sleeping in the exact center of the mine and growls at anyone who comes close." },
      { t: "Mine-Cart Skater", x: "A purple hoodie, a board, and the mine-cart rails as a skate park. Prizm refuses to wear a helmet because the crystals get in the way. He learns that carrying ten gems and doing kickflips do not mix. He goes back for the gems every time." },
      { t: "The Champion", x: "Armor, a cape, and a new rule: stop running from the countdown. Prizm becomes the one the whole team protects, the gem carrier who plants his feet and holds. When the countdown starts, he doesn't flinch." },
      { t: "CRYSTAL WARLORD", x: "Purple armor, a golden crown, a fur cape that sweeps the floor of the mine. The crystals grow up around him into a throne, and the gems stop needing to be grabbed: they come to him. He never panics at nine again. The mine has a ruler. The end." }
    ]
  },
  brawlBall: {
    intro: "Every stadium has a story about a ball that would not stop rolling toward the goal. This one ended up wrapped in a scarf at the back of a locker room.",
    ch: [
      { t: "The Kit Egg", x: "A soccer-ball egg in a blue supporter's scarf with a little captain's badge pinned to it. When nobody is watching, it rolls toward the goal on its own. The groundskeeper moves it back every night. Every morning it is on the goal line again." },
      { t: "Bundled Up", x: "A tiny baby wrapped head to toe in blue and white like a fan at a winter match, spiky dark hair sticking out the top and a soccer headband pulled over it. He can't walk yet. He can kick fine." },
      { t: "The Mascot", x: "A striped kit two sizes too big. Striker becomes the team mascot and juggles at halftime until the whole crowd chants. The players pat his head on the way back out. Nobody on the team takes him seriously. Yet." },
      { t: "Tracksuit Era", x: "A tracksuit he never takes off and a ball tucked under his arm everywhere, including dinner. He practices finishing until it is too dark to see the net, then sleeps on the bench so he can start again at sunrise." },
      { t: "The Captain", x: "The armband is his now. Before every kickoff he crouches over the ball like he is telling it a secret. Teammates stop shooting and start passing to him, because he always seems to know exactly where the ball wants to go." },
      { t: "GOLDEN BOOT", x: "Number 10 on his back and a cape that snaps behind him on the run. The players who laughed at the mascot now wear his number in the stands. He scores the goal that ends the match, lifts the Golden Boot, and then walks over and hands the match ball to the kid mascot on the sideline. The end." }
    ]
  },
  bounty: {
    intro: "The oldest wanted poster in Bounty shows a creature from the deep wearing a cowboy hat. Nobody believed it was real. They should have.",
    ch: [
      { t: "The Sheriff's Egg", x: "A golden egg wearing a sheriff's star and a blue bandana, sitting on a pile of desert rocks a thousand miles from the nearest ocean. Nobody knows how it got there. Sometimes, late at night, you can hear waves coming from inside it." },
      { t: "Three Eyes", x: "A baby sea monster hatches in a tiny cowboy outfit with three eyes: one for each enemy, and one for the stars. He talks in clicks and bubbles. He can already track every bounty star on the map." },
      { t: "Fins in the Saddle", x: "Little blue fins poke out of his vest, and the desert kids notice. He sits on the fence alone a lot, hat pulled low. He figures out he will never look like them. He keeps wearing the hat anyway." },
      { t: "Two-Gun", x: "Two pistols and quick-draw practice on tin cans at sunset. He takes his first bounty, and nobody can figure out how something with fins got the drop on them. His tail swishes when he is nervous. He is getting less nervous." },
      { t: "Low and Steady", x: "He crouches low with the sun at his back and nobody sees him until their star is gone. Outlaws start telling each other the same warning: you can't outrun something that came from the bottom of the ocean." },
      { t: "MOST WANTED", x: "Gold-trimmed hat, long black duster, blue tail curling in the dust. His face is on every wanted poster in the territory, not because he is the outlaw, but because every outlaw wants to take him down and none of them can. He sits at the top of the board forever: the sea monster who became the law of the desert. The end." }
    ]
  },
  knockout: {
    intro: "The Knockout dojo teaches one rule: be the last one standing. One student learned it before he was even born.",
    ch: [
      { t: "The Target Egg", x: "A red egg with a crosshair belt and little white clouds puffing from its sides like it is about to vanish. Students swear it moves when you look away. Sensei puts it in the middle of the training floor and tells everyone not to turn their backs." },
      { t: "One Eye Open", x: "A baby ninja with one eye always open, always aiming. He crawls without making a sound. His first word is gotcha." },
      { t: "The Eyepatch", x: "He starts wearing an eyepatch to train his aim with one eye. Sensei's training costumes were sold out, so he ends up looking like a plush pirate. The other students laugh. He tags every one of them in sparring anyway." },
      { t: "Blindfolded", x: "Now he trains with a blindfold on, crouched low, listening for footsteps on the dojo floor. He learns that he doesn't need to see you to hit you." },
      { t: "Arms Crossed", x: "He stops running. He just stands in the middle of the map with his arms crossed while the circle closes. Somehow, when it finishes closing, he is always inside it and everyone else is not." },
      { t: "NO SCOPE", x: "Red and white, hair wild and spiked, robes shredded from a hundred final rounds. He throws his scope away because he doesn't need to aim anymore. Every round ends the same way: one ninja standing in the smoke. Sensei retires and leaves him the dojo. The end." }
    ]
  },
  hotZone: {
    intro: "Hot Zone isn't won by the strongest. It is won by whoever refuses to leave the circle. Zoner was born refusing.",
    ch: [
      { t: "The Flame Egg", x: "A red and orange egg with a ring around its middle and a tiny flag planted on it. It is always warm. Snow melts in a perfect circle around it, and nothing can get it to move out of that circle." },
      { t: "Winter Baby", x: "Zoner's parents wrapped him in a puffy winter suit and goggles, hoping it would stop him from setting the crib on fire. It did not. He still steams when he sneezes." },
      { t: "Beanie and Goggles", x: "A beanie, goggles, and a box of chalk. He draws circles everywhere he goes, sits in the middle, and won't leave until he is ready. Teachers call it a phase. It is not a phase." },
      { t: "The Lighter", x: "Streetwear and a lighter he flicks when he's bored. Then he figures out the fire inside him is way better than any lighter. He starts holding the circle at the park against kids twice his size." },
      { t: "Pyro Operative", x: "A flame cape and a blaster, and a new attitude: the zone is his apartment and everyone else is trespassing. He doesn't capture zones anymore. He moves in." },
      { t: "IN THE ZONE", x: "His head is pure fire now, on top of heavy armor with a cannon on each arm. When he steps into a zone, the whole thing catches fire and nobody even tries to contest it. Zoner and the circle are the same thing now. The end." }
    ]
  },
  heist: {
    intro: "In a vault under the biggest bank in town, a security robot was built to guard the gold. It had other plans.",
    ch: [
      { t: "The Safe Egg", x: "A purple egg with a vault lock on the front and gold bars stacked around it. Nobody knows the combination, including the egg. Every so often the dial spins on its own." },
      { t: "Beanie Bot", x: "A tiny robot with one glowing eye and a knit beanie. The very first thing it does is unlock its own crib. The second thing it does is unlock the nursery." },
      { t: "Bandit Bot", x: "A bandit mask and the same beanie. Stash practices cracking piggy banks around the house. He returns them. Mostly. Some come back a little lighter." },
      { t: "Cash in Hand", x: "Holding a stack of cash and learning heist math: hit the safe, grab what you can carry, get out, don't get greedy. He gets greedy. He gets away with it anyway." },
      { t: "The Count", x: "Crouched in the vault counting stacks, one eye on the money and one sensor on the door. The bank finally figures out that its own security robot has been the one robbing it. By then it's too late." },
      { t: "BIG BANK", x: "A crown, a thick gold chain, a fur coat, and a world-famous painting tucked under his arm because it was in the way. The robot built to guard the vault now owns the whole bank. Gold everywhere. The alarms play his theme song. The end." }
    ]
  }
};
