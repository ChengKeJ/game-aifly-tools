// First 20 MIT open-source / self-hosted games. Each entry: slug, name, category, emoji, description, licence, source.
// Own flagships (airplane shooter, kart racer) are featured separately — web builds coming soon from the Cocos projects.
const GAMES = [
  
  {slug:"apex-drift", name:"Apex Drift", cat:"Racing", emoji:"🕹️", desc:"Apex Drift is a realistic 3D drift racing game. Throw your car into hairpins, chain long slides and chase the perfect line on three maps: a mountain pass, a neon city and a sunset coast road. Modes and levels: 15 stages", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/mh3m76ny9x2us9zflygjy2s5tdmv4ban/512x384.jpg"},
  
  {slug:"mech-strike-frozen-sky", name:"Mech Strike: Frozen Sky", cat:"Shooting", emoji:"🕹️", desc:"Mech Strike: Frozen Sky is a fast third-person mech flight shooter. Your battle mech has wings, jet thrusters, twin cannons and shoulder missiles: launch over a shattered frozen sea at sunset, race between glacier walls", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/92wh9c28k3yxsw068qxpdh1md3t8vl8r/512x384.jpg"},
  
  {slug:"zombie-survival-blackout", name:"Zombie Survival: Blackout", cat:"Shooting", emoji:"🕹️", desc:"Night falls, the power is out and the city belongs to the zombies. Survive the horde, rescue the people hiding across the city and get them out by helicopter. Your hero fires automatically - you focus on moving, dodging", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/z0rtwh2scjubgdg80bnt2slalw03yv94/512x384.jpg"},
  
  {slug:"regolith", name:"REGOLITH", cat:"Shooting", emoji:"🕹️", desc:"Your ship has crashed on an unknown planet and the only way out is down. Take your astronaut through five underground worlds and find the five missing parts of the ship. Everything in the cave is made of small pixels", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/779p1tmy7fq4gbeyc7s53ey4yy6t1bbl/512x384.jpg"},
  
  {slug:"city-tow-master-3d", name:"City Tow Master 3D", cat:"3D", emoji:"🕹️", desc:"Get behind the wheel of a powerful tow truck and become the citys top recovery driver! Answer dispatch calls, race through busy streets, highways and steep hill roads, and find broken-down, crashed and illegally parked", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/wda6lkrux0i1j0x7j3o45fu014u98a6r/512x384.jpg"},
  
  {slug:"drift-city-car-driving-games", name:"Drift City Car Driving  Games", cat:"3D", emoji:"🕹️", desc:"Drift City Car Driving Games is a fast drifting game. Slide your car across race tracks, snowy highways and city roads. The longer and wider your drift, the more points and coins you earn. FEATURES - 40 levels in 4", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/1a6vy9mevmusbmab6m6hox8ccq14i2zj/512x384.jpg"},
  
  {slug:"monster-truck-stunt-cars", name:"Monster Truck Stunt cars", cat:"3D", emoji:"🕹️", desc:"# Monster Truck Stunt Cars Get ready for an exciting monster truck driving adventure! Jump behind the wheel of powerful monster trucks and perform incredible stunts across challenging tracks. Drive through massive", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/01rnyr1p3k8rx6tz0p434kr4ks02moaz/512x384.jpg"},
  
  {slug:"kart-volcano", name:"Kart Volcano", cat:"Racing", emoji:"🕹️", desc:"Race through volcanoes, deserts, forests, carnival streets and the ocean floor in Kart Volcano! Pick one of 12 drivers, customize your kart, grab item boxes, fire power-ups at your rivals and drift through every curve", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/8ztwujcxmlnukpqektsn1b0npu4rzd53/512x384.jpg"},
  
  {slug:"hover-rush", name:"Hover Rush", cat:"Racing", emoji:"🕹️", desc:"Race anti-gravity hovers over a tropical archipelago! Speed across 10 floating tracks above turquoise lagoons, jungle waterfalls, a smoking volcano, a tropical storm and a glowing sea at night. Hit boost pads, grab item", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/4fjq0kzdnxp5528bpkxeaz80yo6yacwm/512x384.jpg"},
  
  {slug:"mach-rush", name:"Mach Rush", cat:"Action", emoji:"🕹️", desc:"Fly a fighter jet through canyons, islands and seas. Dodge missiles, sink warships, and unlock 14 jets in 144 levels across 16 maps.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/xxyoatucaibl7ca8pvt9u2z5zx21qm9d/512x384.jpg"},
  
  {slug:"clutchcraft-drive-car-driving", name:"ClutchCraft Drive: Car Driving", cat:"3D", emoji:"🕹️", desc:"**STEERNOVA &ndash; Real Car Driving Simulator** Get behind the wheel and experience the thrill of realistic car driving! Explore detailed city streets, drive through challenging roads, master parking skills, and learn", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/ggi3bte1vfb9m7neiooy4aeqknr8haoh/512x384.jpg"},
  
  {slug:"last-frontier", name:"Last Frontier", cat:"Action", emoji:"🕹️", desc:"Defend your base in a 3D real-time strategy battle. Build barracks, factories and towers, train infantry, tanks, artillery and aircraft, and lead your commander into the fight. Each building pad is upgraded by running", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/2pkaqbrzvwkya6o8uxtw73aaednhhvfh/512x384.jpg"},
  
  {slug:"jelly-vortex-3d", name:"Jelly Vortex 3D", cat:"Puzzles", emoji:"🕹️", desc:"Welcome to Jelly Vortex 3D, a fun and addictive color-sorting puzzle adventure! Dive into a colorful 3D world where your goal is to sort vibrant jelly pieces and organize them by color. Use your logic, strategy, and", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/pex9kjqp1igfkttn2o96jk7gwl2h11gg/512x384.jpg"},
  
  {slug:"prado-parking-master-3d", name:"Prado Parking Master 3D", cat:"Boys", emoji:"🕹️", desc:"Get ready for an exciting 3D Prado Car Parking adventure! Drive a powerful luxury SUV through challenging parking courses, navigate tight spaces, avoid obstacles, and park your vehicle perfectly. Complete 5 challenging", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/k0xsy9r7ncw790mai4fwlo7kh4fnhyam/512x384.jpg"},
  
  {slug:"moon-dust-simulator", name:"Moon Dust Simulator", cat:"Arcade", emoji:"🕹️", desc:"Sweep the Moon clean! Start with a toothbrush, brush up colorful moon dust, pack it into capsules and deliver it to your ship for cash. Upgrade through 20 tools, from brooms and vacuums to rovers and a giant cleaning", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/8vg4m5slioj3lxy15oielve5hrirh9zu/512x384.jpg"},
  
  {slug:"moto-x3m", name:"Moto X3M", cat:"Racing", emoji:"🏍️", desc:"Master off-road circuits and perform stunts in Moto X3M. This bike racing game is playable online for free on desktop, iOS, and Android devices. Beat the clock.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/moto-x3m/big_preview/6863e1c77f624087bae1d217cdf4c240_og.jpg"},
  
  {slug:"mr-racer-car-racing", name:"MR RACER - Car Racing", cat:"Racing", emoji:"🏎️", desc:"Drive supercars through traffic in MR RACER - Car Racing. Complete missions and customize your ride in this free online game for desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/mr-racer-car-racing/big-preview/45ff957c535b47b7b3c3bc1a365201f6_og.jpg"},
  
  {slug:"epic-empire-tower-defense", name:"Epic Empire: Tower Defense", cat:"Strategy", emoji:"🏰", desc:"Defend your kingdom from waves of enemies in this tower defense game. Control heroes, build towers, and upgrade skills. Play this strategy game online for free.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/epic-empire-tower-defense/big-preview/e36d9a6a44964f5f8add3f0947fa390d_og.jpg"},
  
  {slug:"zombie-derby", name:"Zombie Derby", cat:"Racing", emoji:"🏎️", desc:"Drive through hordes of the undead in this racing game. Manage your fuel and nitro to survive. Play this game online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/zombie-derby/big-preview/2540efe567a44658975ece5322e0c70f_og.jpg"},
  
  {slug:"epic-battle-simulator-2", name:"Epic Battle Simulator 2", cat:"Strategy", emoji:"⚔️", desc:"Develop unique strategies and lead your army to victory in this simulation game. Play online for free on desktop, iOS, and Android devices with realistic physics.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/epic-battle-simulator-2/big-preview/5c1998558eb34c5aa9d63d8843542aa5_og.jpg"},
  
  {slug:"rivals-fps-online-shooter", name:"RIVALS FPS: Online Shooter", cat:"Shooting", emoji:"🎯", desc:"Experience dynamic first-person shooting in RIVALS FPS: Online Shooter. Join competitive arena battles for free online on your desktop, Android, or iOS device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/rivals-fps-online-shooter/big_preview/f09adf25db724a509d28d6427dfd4d7c_og.jpg"},
  
  {slug:"age-of-heroes", name:"Age of Heroes", cat:"Adventure", emoji:"⚔️", desc:"Build an army and defend towers across history in Age of Heroes. This tactical RPG is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/age-of-heroes/big_preview/2edf00207ba34813b41dd9b22da461c4_og.jpg"},
  
  {slug:"deadly-descent", name:"Deadly Descent", cat:"Adventure", emoji:"🏔️", desc:"Navigate your car down a mountain track filled with obstacles in this driving simulator. Play this game online for free on your desktop, Android, or iOS device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/deadly-descent/big-preview/cd3969f230d54e6abe01716483d55c8a_og.jpg"},
  
  {slug:"barry-prison-parkour-escape", name:"Barry Prison: Parkour Escape!", cat:"Adventure", emoji:"🏃", desc:"Outwit the warden and navigate obstacle courses to escape in this obby game. Play this prison adventure online for free on your desktop, Android, or iOS device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/barry-prison-parkour-escape/big-preview/4573be679daa449f83e245f8242ecb23_og.jpg"},
  
  {slug:"backgammon-multiplayer", name:"Backgammon", cat:"Board", emoji:"🎲", desc:"Master the classic game of Backgammon online for free. Use strategy to move your pieces and clear the board before your opponent on desktop, iOS, or Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/backgammon-multiplayer/big-preview/763a51507ab541d6a86327001536b609_og.jpg"},
  
  {slug:"cooking-city", name:"Cooking City", cat:"Simulation", emoji:"🍳", desc:"Master your time management skills in this cooking simulator. Prepare dishes for customers in various restaurants online for free on your desktop browser.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/cooking-city/big-preview/a613289a041d4af798d600782f703899_og.jpg"},
  
  {slug:"piece-of-cake-merge--bake", name:"Piece of Cake: Merge & Bake", cat:"Puzzle", emoji:"🍰", desc:"Restore your grandfather's café in this merge puzzle game. Combine ingredients, unlock dishes, and renovate 21 locations. Playable online and free on mobile or desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/piece-of-cake-merge--bake/big_preview/b772122937124aa6b59d6e130537c8a8_og.jpg"},
  
  {slug:"retro-ucity", name:"µCity", cat:"Retro", emoji:"🏙️", desc:"A tiny city-building simulation for the Game Boy Color. Zone districts, lay power lines and grow your city.", license:"Homebrew", source:"EmulatorJS + AntonioND", thumb:""},
  
  {slug:"retro-into-the-blue", name:"Into the Blue", cat:"Retro", emoji:"🎮", desc:"A match-three puzzle game for the Game Boy (2018). Panels rise from the bottom — line up three or more to clear them.", license:"Homebrew", source:"EmulatorJS + Jonas Fischbach", thumb:"/assets/thumbs/retro-into-the-blue.jpg"},
  
  {slug:"2048", name:"2048", cat:"Puzzle", emoji:"🔢", desc:"Slide the tiles and combine matching numbers to reach 2048. A classic number puzzle, free in your browser.", license:"MIT", source:"gabrielecirulli/2048", thumb:"/assets/thumbs/2048.jpg"},
  
  {slug:"snake", name:"Snake", cat:"Arcade", emoji:"🐍", desc:"Eat, grow, don't hit the wall or yourself. The timeless arcade snake, with arrow keys or swipe.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/snake.jpg"},
  
  {slug:"tetris", name:"Tetris Blocks", cat:"Puzzle", emoji:"🧱", desc:"Stack falling blocks, clear lines, chase a high score. Keyboard controls, no download needed.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/tetris.jpg"},
  
  {slug:"minesweeper", name:"Minesweeper", cat:"Puzzle", emoji:"💣", desc:"Clear the field without hitting a mine. Numbers tell you where the mines hide.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/minesweeper.jpg"},
  
  {slug:"memory-match", name:"Memory Match", cat:"Puzzle", emoji:"🃏", desc:"Flip cards and find all matching pairs in as few moves as you can.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/memory-match.jpg"},
  
  {slug:"breakout", name:"Breakout", cat:"Arcade", emoji:"🧱", desc:"Bounce the ball, break all the bricks. Move the paddle with mouse or arrow keys.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/breakout.jpg"},
  
  {slug:"asteroids", name:"Asteroids", cat:"Shooting", emoji:"☄️", desc:"Pilot your ship, shoot asteroids, avoid collisions. A space arcade classic.", license:"MIT", source:"attogram/games", thumb:"/assets/thumbs/asteroids.jpg"},
  
  {slug:"tic-tac-toe", name:"Tic Tac Toe", cat:"Puzzle", emoji:"❌", desc:"Three in a row wins. Play against the computer or a friend on the same screen.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/tic-tac-toe.jpg"},
  
  {slug:"flappy-bird", name:"Flappy Bird", cat:"Arcade", emoji:"🐦", desc:"Tap to flap through the pipes. Simple to learn, hard to master.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/flappy-bird.jpg"},
  
  {slug:"pong", name:"Pong", cat:"Sports", emoji:"🏓", desc:"The original video game. Bounce the ball past your opponent's paddle.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/pong.jpg"},
  
  {slug:"space-invaders", name:"Space Invaders", cat:"Shooting", emoji:"👾", desc:"Defend Earth from waves of invaders. Move, shoot, don't let them land.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/space-invaders.jpg"},
  
  {slug:"hearts", name:"Hearts Card Game", cat:"Card", emoji:"♥️", desc:"A classic trick-taking card game. Avoid hearts and the Queen of Spades.", license:"MIT", source:"attogram/games", thumb:"/assets/thumbs/hearts.jpg"},
  
  {slug:"sudoku", name:"Sudoku", cat:"Puzzle", emoji:"🔢", desc:"Fill the 9x9 grid so every row, column and box has 1-9. Daily brain training.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/sudoku.jpg"},
  
  {slug:"connect-four", name:"Connect Four", cat:"Puzzle", emoji:"🔴", desc:"Drop discs and get four in a row before your opponent does.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/connect-four.jpg"},
  
  {slug:"whack-a-mole", name:"Whack a Mole", cat:"Arcade", emoji:"🔨", desc:"Moles pop up — whack them fast. 30 seconds, how many can you get?", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/whack-a-mole.jpg"},
  
  {slug:"dino-run", name:"Dino Run", cat:"Arcade", emoji:"🦕", desc:"Jump over cacti and dodge birds in this endless runner. Space to jump.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/dino-run.jpg"},
  
  {slug:"simon", name:"Simon Says", cat:"Puzzle", emoji:"🎵", desc:"Repeat the colour and sound pattern. Each round adds one more step.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/simon.jpg"},
  
  {slug:"hangman", name:"Hangman", cat:"Word", emoji:"🔤", desc:"Guess the hidden word letter by letter before the drawing is complete.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/hangman.jpg"},
  
  {slug:"solitaire", name:"Solitaire", cat:"Card", emoji:"♠️", desc:"The classic single-player card game. Sort all cards by suit and rank.", license:"MIT", source:"attogram/games", thumb:"/assets/thumbs/solitaire.jpg"},
  
  {slug:"maze", name:"Maze Runner", cat:"Puzzle", emoji:"🌀", desc:"Find your way out of the maze. Arrow keys to move, beat the clock.", license:"MIT", source:"Self-hosted implementation", thumb:"/assets/thumbs/maze.jpg"},
  
  {slug:"zigzag-snow-mountain", name:"ZigZag Snow Mountain", cat:"Hypercasual", emoji:"⛷️", desc:"Guide your skier down the snowy mountain, zigzag between obstacles and collect coins. Tap to change direction — one wrong turn ends the run.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/s94xp6bhitgjcptd98dyph9u5m7i922m/512x384.jpg"},
  
  {slug:"hero-rescue-puzzle", name:"Hero Rescue Puzzle", cat:"Puzzle", emoji:"🦸", desc:"Pull the pins in the right order to rescue the hero, defeat enemies and grab the treasure. A physics puzzle where each pin changes the outcome.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/3596x93682lmj4cn7mrtldmfhviig7jj/512x384.jpg"},
  
  {slug:"love-balls-2d", name:"Love Balls 2D", cat:"Puzzle", emoji:"💕", desc:"Draw lines to bring the two love balls together. Simple to start, tricky to master — every level needs a new clever line.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/1l6pgl750zi41o2cktmkmr71dntshaej/512x384.jpg"},
  
  {slug:"happy-glass", name:"Happy Glass", cat:"Puzzle", emoji:"🥛", desc:"Draw a path so the water flows into the happy glass. Fill it up without spilling — physics, timing and a steady hand.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/dayksem3hjbea9vsbklh6wqi213w9121/512x384.jpg"},
  
  {slug:"pou-online", name:"Pou Online", cat:"Puzzle", emoji:"🐾", desc:"Play with Pou in this online puzzle adventure. Feed, play and solve mini-challenges with the little alien pet.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/jyeazqa0x7ym5xcq22g9mgv74s5tift1/512x384.jpg"},
  
  {slug:"zombie-bears-night-shooting", name:"Zombie Bears Night Shooting", cat:"Shooting", emoji:"🧟", desc:"Zombies are coming at night — grab your weapon and hold the line. Aim, shoot, survive wave after wave.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/a8i3hhixhynwz435k72ub0ichgummyfw/512x384.jpg"},
  
  {slug:"roof-rails-color-stack-3d", name:"Roof Rails - Color Stack 3D", cat:"Arcade", emoji:"🌈", desc:"Slide down the rails, stack colours and avoid falling off. A fast 3D arcade runner with bright, satisfying stacks.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/3zsuu4fl12ujvfaa5yett2t1rclzg9jj/512x384.jpg"},
  
  {slug:"among-us-online-edition", name:"Among Us Online Edition", cat:"Arcade", emoji:"👾", desc:"The popular social deduction game in your browser. Complete tasks, watch out for impostors, and vote wisely.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/luye5rleios737wp2o9wjq7h577gl937/512x384.jpg"},
  
  {slug:"minecraft-remake", name:"Minecraft Remake", cat:"Arcade", emoji:"⛏️", desc:"Build and explore in this browser remake of Minecraft. Mine blocks, craft and create your own world, no download needed.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/cznxajp3hzb8l7gtebaq96s0pbrfa33m/512x384.jpg"},
  
  {slug:"baldis-basics", name:"Baldi's Basics v1.4.3", cat:"Arcade", emoji:"🏫", desc:"Collect notebooks and escape Baldi's school. Solve maths problems, avoid Baldi, and don't get caught in the halls.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/iiifrxhcnzl5laslqf3eaedtevjzb2bu/512x384.jpg"},
  
  {slug:"jumper-jam", name:"Jumper Jam", cat:"Arcade", emoji:"🦘", desc:"Jump from platform to platform, go as high as you can. A quick arcade jumper — one mistimed jump and you fall.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/vz014sa1b6hbw3jquxwgn98xhzux2uhz/512x384.jpg"},
  
  {slug:"super-runcraft", name:"Super RunCraft", cat:"Arcade", emoji:"🕹️", desc:"Super RunCraft is a wonderful 3D Run Game, run through a long minecraft land to collect rows of golden coins, number of special items such as Hoveboard along your running lane and avoid the obstacles in your way. The", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/syoymgm7jw290t7mz0hpqjqmc8yqlmrd/512x384.jpg"},
  
  {slug:"skate-hooligans", name:"Skate Hooligans", cat:"Arcade", emoji:"🕹️", desc:"Cowabunga! Little hooligans are on the way! Choose your hero and arrange an amazing disorder ^_^ Collect coins, upgrade bonuses, buy cool skateboards, avoid dangerous obstacles and get scores as much as you can.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/vy07es6s71vci1su3wzcqrp7e3ym0vtw/512x384.jpg"},
  
  {slug:"12-minibattles", name:"12 MiniBattles", cat:"Arcade", emoji:"🕹️", desc:"12 MiniBattles is a fun multiplayer game where you and a friend can play against each other on a variety of games. This physics style game has different game types that you can play at random including a soccer match", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/nuiyi3o2g6fktyjda55g42v3qe5a3hbq/512x384.jpg"},
  
  {slug:"squid-game-green-light-red-light-hints", name:"Squid Game Green Light Red Light Hints", cat:"Arcade", emoji:"🕹️", desc:"Invite to Squid Game. Invite to a fair game of Red lights, eco-friendly lights. Whoever wins this game will win a great deal of prize money. Stop at the red light. Continue when the thumbs-up is on. Follow your", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/etp56l9axninm4hfoue23ndqkvbpkho2/512x384.jpg"},
  
  {slug:"hunter-assassin", name:"Hunter Assassin", cat:"Arcade", emoji:"🕹️", desc:"Control the assassin and hunt down your targets one by one. Use your surroundings and shadows to stay hidden from flashlights. Targets with automatic machine guns can be lurking around each corner. Attack them swiftly", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/l1c9pkpxysqy1cao2axakpf8mdwkv8qg/512x384.jpg"},
  
  {slug:"bitlife-life-simulator", name:"BitLife - Life Simulator", cat:"Arcade", emoji:"🕹️", desc:"How will you live your BitLife? Will you try to make all the right choices in an attempt to become a model citizen sometime before you die? You could marry the love of your life, have kids, and pick up a good education", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/sunlne8825d1006jux3b1xrl9vda49f1/512x384.jpg"},
  
  {slug:"bottle-avenger-royale", name:"Bottle Avenger Royale", cat:"Arcade", emoji:"🕹️", desc:"Welcome to Bottle Avenger Royale! In this action-packed shooting game, you play as the brave bottle avenger. You will battle zombies or enemies to survive. Keep buying guns to upgrade merges of the same level to", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/xjr31mcvx0827ppslyqbiwp8pym1qlso/512x384.jpg"},
  
  {slug:"red-ball-forever-2", name:"Red Ball Forever 2", cat:"Arcade", emoji:"🕹️", desc:"Red Ball Forever 2 is an exciting Platformer where you must race through the levels collecting special items and defeating the evil guys. The monsters has invaded the beautiful kingdom the RedBall kingdom have peaceful", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/xvgxy279mumukqpyzmvgwn8x1cw7g9cd/512x384.jpg"},
  
  {slug:"dune-surfer-3d", name:"Dune Surfer 3d", cat:"Arcade", emoji:"🕹️", desc:"It’s a ball.. it’s a stickman… it’s a dune surfer! Go from ball, to stickman, to ball, to stickman as you draw, surf and slide your way out of the dunes, dune surfer stickman dude! You’re just a poor stickman dune", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/gbql8397haa6gwa3a1h6nqopiwsr0s0g/512x384.jpg"},
  
  {slug:"mini-switcher", name:"Mini Switcher", cat:"Arcade", emoji:"🕹️", desc:"Switch the gravity to guide a small blob character to the goal, traveling around 30 levels and facing a variety of colorful enemies and obstacles with different behaviors. You can also test your ability on the speed run", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/r822rwum14259b7wacvt1acbp3e4jv4a/512x384.jpg"},
  
  {slug:"save-the-kitten", name:"Save the Kitten", cat:"Arcade", emoji:"🕹️", desc:"Angry cat Tom lured the kittens to his tower. Rescue as many kittens as you can! Run, beat them off with a trampoline and carry them to the basket of mommy kitty! Kittens really hope for your help. Who will save them if", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/t4v0qrawern26uvsty9514lwespe8e8r/512x384.jpg"},
  
  {slug:"sonic-jump-fever-2", name:"Sonic Jump Fever 2", cat:"Arcade", emoji:"🕹️", desc:"Play as Sonic the Hedgehog as you run, dash, jump and spin your way across stunning 3D environments in his first fun endless runner game. Swipe your way over and under as you race past challenging obstacles in this free", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/ccx4nhc8sickzxyip9zwuk85vgyo4bsg/512x384.jpg"},
  
  {slug:"relic-runway", name:"Relic Runway", cat:"Arcade", emoji:"🕹️", desc:"Are you ready for crazy adventures? Run as far as you can, collect coins and upgrade useful bonuses, pick up relic parts to discover ancient artifacts, break idols to unlock amazing characters, and compete with your", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/ralnzjj3b624rjg6a31vl3m7tz7p8tf0/512x384.jpg"},
  
  {slug:"paper-io-2", name:"Paper.IO 2", cat:"Arcade", emoji:"🕹️", desc:"Capture new territories and defeat enemies in the new exciting game Paper.io 2Each player starts out with a small island, make it larger by adding new areas to it, but watch out for enemies. You are safe on your own", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/1skj7a1hu68a1p31ag4ywljq4gb18oma/512x384.jpg"},
  
  {slug:"temple-quest", name:"Temple Quest", cat:"Arcade", emoji:"🕹️", desc:"You shouldn't have stolen that artifact! Now you have to run for your life in an endless maze of temple ruins! Collect golden idols, ancient coins and power-ups. Master various obstacles, upgrade power-ups and fulfill", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/wfpm0h4x8a3f63snpkqvfp3b7mhx9z25/512x384.jpg"},
  
  {slug:"brazen-ball", name:"Brazen Ball", cat:"Arcade", emoji:"🕹️", desc:"You play as a robotic ball as you roll your way through challenging obstacles like sawblades, lasers, meteor showers, trap gates, spikes, magnets, water, wind and many more. Your task is to reach the end marker in as", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/ng1cndnhqyt5r986yphveujeapfk5sca/512x384.jpg"},
  
  {slug:"super-bowmasters", name:"Super Bowmasters", cat:"Arcade", emoji:"🕹️", desc:"Test your skills and play one of the most competitive archery games ever created. Master all the places and discover their secrets. Be the best archer and dominate the rankings! Super bowmasters games is the hottest and", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/5mkmynq4be442ueej5j4l6pommnieubj/512x384.jpg"},
  
  {slug:"super-mario-and-sonic", name:"Super Mario and Sonic", cat:"Arcade", emoji:"🕹️", desc:"Join your friend Mario and Sonic in this fantastic adventure. Get the party started in this fantasy world and help your friends to complete and survive the magic adventure levels with full of dangerous. Choose the", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/9s24edtryabq95mg8ebnh5ej6z60lpwp/512x384.jpg"},
  
  {slug:"ben10-omnirush", name:"Ben10 Omnirush", cat:"Arcade", emoji:"🕹️", desc:"Play now and have fun with Ben10 Omnirush first here at kiz10.com !!! Have fun with this spectacular game of action, adventure, running and lots of fun. Accompany Ben to complete this new mission to save the world once", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/6c71auwqycmsdn0g8wl7lkf3439dw3o3/512x384.jpg"},
  
  {slug:"super-buddy-kick-2", name:"Super Buddy Kick 2", cat:"Arcade", emoji:"🕹️", desc:"The most exciting action game is back to help you relieve stress in an unconventional way. Choose from an arsenal of weapons and devices to take out the Buddyman and he’ll respawn when you’re finished. Buddyman acts as", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/5619zg9qpx36cf48dkcof8v06wl4q00w/512x384.jpg"},
  
  {slug:"super-onion-boy", name:"Super Onion Boy", cat:"Arcade", emoji:"🕹️", desc:"Super Onion Boy is a fun platform game, your mission is to save the princess from the terrible monster that imprisoned her in a magic bubble, defeat all the monsters along the way and dodge obstacles until you reach the", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/jtnau6xam3feocnkwi3xn5i4qc0l1kpk/512x384.jpg"},
  
  {slug:"worms-zone-a-slithery-snake", name:"Worms Zone a Slithery Snake", cat:"Arcade", emoji:"🕹️", desc:"Worms Zone is a game with a dynamic storyline. Start growing your worm right now. Having tried to get a real anaconda, a small worm never gets stuck in one place – he’s ready to bite everyone. However, there is a danger", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/vz6qfngm0al4ggz8f3lrvrfrqrm1q19m/512x384.jpg"},
  
  {slug:"roads-off-fury", name:"Roads Off Fury", cat:"Arcade", emoji:"🕹️", desc:"THERE'S NO ESCAPE. Take the chance to FIGHT for your life in this charged-up ENDLESS arcade, free-roaming racing game. Select your POST-APOCALYPTIC modified vehicle and drive it through the deserted ruins of the wasted", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/j7i04kr27e5fxm6k3xbzse85zwu20s0k/512x384.jpg"},
  
  {slug:"gangsters", name:"Gangsters", cat:"Arcade", emoji:"🕹️", desc:"Gangsters is a pixelated shooting mayhem in which the players takes control of a gang. The goal of the game is to defend your turf against rival gangs. The graphics are retro and pixelated but the gameplay is exciting,", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/u3dgtp4b684ecqdv0k2teqczdtw8p38k/512x384.jpg"},
  
  {slug:"super-hitmasters", name:"Super HitMasters", cat:"Arcade", emoji:"🕹️", desc:"Become a spy and catch all your enemies to complete the levels. Start with simple puzzles and then advance to some challenging levels! Collect coins and unlock tons of weapons, clothes, and characters and prepare your", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/dbw075jc1l806ljs2z1tb69gl1rtb3up/512x384.jpg"},
  
  {slug:"super-rocket-buddy", name:"Super Rocket Buddy", cat:"Arcade", emoji:"🕹️", desc:"You have a cannon loaded with Buddies, and your goal is to get to the target. Solve puzzling challenges, avoid obstacles, and use as many Buddies as you need to complete every level. The game features your favorite", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/unyq7wdvi2bfsowowi91obhn48m9kuje/512x384.jpg"},
  
  {slug:"yeti-sensation", name:"Yeti Sensation", cat:"Arcade", emoji:"🕹️", desc:"OH NOOO! Bigfoot wanted! Help embarrassed Yeti to find a way to his new home, avoid sly snowmen, dangerous traps and other obstacles, buy new boosts in the supermarket and run away as further as possible.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/ieco9m12x4vrouir7ytnupfddkucj1u2/512x384.jpg"},
  
  {slug:"subway-surfer-seoul", name:"Subway Surfer Seoul", cat:"Arcade", emoji:"🕹️", desc:"Descend into the subway and head towards a new adventure in the endless runner Subway Surfers: Seoul! Dodge obstacles, trains and more, collect coins and don\\\\\\\t let the grumpy inspector catch up with you!", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/4jerk8kzzf8685dbcx2buh5i3o5zhugu/512x384.jpg"},
  
  {slug:"fall-guyz", name:"Fall Guyz", cat:"Arcade", emoji:"🕹️", desc:"Play and have fun with this new Fall Guyz game here first on kiz10.com !!!! Now you can enjoy a new exclusive kiz10 game, a casual and entertaining adventure.In this opportunity, the fall guyz characters start an", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/epnb67gydx5b7fujbf6glepkav88egqs/512x384.jpg"},
  
  {slug:"bridge-race", name:"Bridge Race", cat:"Arcade", emoji:"🕹️", desc:"Do you want to be a champion? Try this game Bridge Race that combines collecting and racing! You need to collect your colored blocks to build the stairs to the next floor, not only to collect them quickly but also to", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/rex0qifhxf6n3jluvsgqkr84t7rp9260/512x384.jpg"},
  
  {slug:"geometry-dash-bloodbath", name:"Geometry Dash Bloodbath", cat:"Arcade", emoji:"🕹️", desc:"Welcome to Geometry dash Bloodbath game, the most harded game out there. Jump and fly your way through danger in this rhythm-based action platformer! is back with a brand new adventure, New levels, new music, new", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/vprj427n2nce955l5x81ewf1t3hohmfd/512x384.jpg"},
  
  {slug:"stack-colors", name:"Stack Colors!", cat:"Arcade", emoji:"🕹️", desc:"In the stacking colors game, transport as many bricks as possible. Each level will show you a new scene, and there is a person with a different color. Pay attention to transporting bricks of the same color, avoiding", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/um7ax218g49sfsbbyq13kb6a7ydv47wy/512x384.jpg"},
  
  {slug:"join-clash-3d", name:"Join Clash 3D", cat:"Arcade", emoji:"🕹️", desc:"Join Clash 3d is an interesting arcade game. It mix avoid, shooting, gun, collect, and monster elements. This is a very funny game with an easy method. In the beginning, you have only one soldier, you have to blow the", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/3djzlr2cyn9t88k4pguq094urdlly2f1/512x384.jpg"},
  
  {slug:"pacman-html5", name:"Pacman html5", cat:"Arcade", emoji:"🕹️", desc:"Play up to 70 unique levels of Pacman on the computer, tablet, or smartphone. Collect all small and big dots to score high and eat the fruits to score more. When you eat the big dots the enemies will decrease the speed", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/5st7c6asbp9urr7swcbr2im8b1ch0336/512x384.jpg"},
  
  {slug:"angry-birds", name:"Angry Birds", cat:"Arcade", emoji:"🕹️", desc:"Angry Birds take your chances in the Star Cup as you go head-to-head against individual opponents! Compete with your friends, come out on top, and climb the leaderboards to become the BEST Angry Birds player in the", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/l2j6sipnjw79fhhb6qw0yut18y0rusrg/512x384.jpg"},
  
  {slug:"fall-bros", name:"Fall Bros", cat:"Action", emoji:"🕹️", desc:"The ultimate Fall Guys experience for the web: Fall Bros! Play the most popular level Hex-A-Gone any time and for free! Survive the longest by not falling down. Kick your opponents off the platforms. Improve your play", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/vnvpo9h7zc6phugavlw7xni2thz4no4i/512x384.jpg"},
  
  {slug:"temple-run-2", name:"Temple Run 2", cat:"Action", emoji:"🕹️", desc:"Play Temple Run 2 Online - Run, jump, turn and slide through the endless landscape once again in this online version of the game Temple Run 2!", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/pkyyuilfrqkcdnmrxsg60j22ypk0peje/512x384.jpg"},
  
  {slug:"elastic-man", name:"Elastic Man", cat:"Action", emoji:"🕹️", desc:"Elastic Man is a funny game where you get to pinch and drag a man with a very elastic face. The man is like a balloon that will stretch when pulled. There is no goal in this game, just have fun pulling and dragging the", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/w4ytwq2s6jdvmkp8tzplxo8jphjsvuxr/512x384.jpg"},
  
  {slug:"drunken-boxing", name:"Drunken Boxing", cat:"Action", emoji:"🕹️", desc:"The Drunken battles continues with the new game. In Drunken Boxing, the Drunken Boxers come to the arena and try to knock out each other. You can make quick punches in the game, but watch out for your Energy Bar! If you", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/u7kh677sengcitk8eaib93z7gsiub9f6/512x384.jpg"},
  
  {slug:"stickman-street-fighter-3d", name:"Stickman Street Fighter 3D", cat:"Action", emoji:"🕹️", desc:"It is time to fight in kz10 !! Choose your favorite stickman and perform awesome combos to take the opponents down! Even more awesome is to be the one in the middle who kicks everyones ass. In Stickman Ultimate", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/r5tug67vf8lprllpnawokwa3p0xddr45/512x384.jpg"},
  
  {slug:"masked-forces", name:"Masked Forces", cat:"Shooting", emoji:"🕹️", desc:"If you enjoy CS:GO or CoD you’re in the right place. Masked Forces is a shooting action game which put at stake all your strategy and survival skills. You mission is to kill all your enemies, survive in a battlefield", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/yegbmgyux5zskmrg3yiulecah334hmrf/512x384.jpg"},
  
  {slug:"subway-clash-3d", name:"Subway Clash 3D", cat:"Shooting", emoji:"🕹️", desc:"You fight in an underground area of Moscow metro full of angry KGB soldiers trying to bring you down. Pick up various weapons to defend yourself and lead to the top of rank table!", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/nduhdua0yup2i0k4llj5wjplk62np2md/512x384.jpg"},
  
  {slug:"warfare-area", name:"Warfare Area", cat:"Shooting", emoji:"🕹️", desc:"It's war and enemies have captured your base. You are the last soldier from your troop in the base so only you can fight it back. Take the rifle and get ready for the battle.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/3fnk3e4rstcjsqolnpx158fe8ptp74eb/512x384.jpg"},
  
  {slug:"blocky-siege", name:"Blocky Siege", cat:"Shooting", emoji:"🕹️", desc:"Blocky Siege features cool pixel graphics and intense multiplayer battles with other players, play as special forces soldier and use three types of weapons to shoot rival players and win each round.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/udk0fqa59dkuxfajhd8hhfpxs1d1wsxu/512x384.jpg"},
  
  {slug:"winter-clash-3d", name:"Winter Clash 3D", cat:"Shooting", emoji:"🕹️", desc:"This Christmas the evil elves plan to take over the Santa’s secret place, and summon the evil Baba Yaga, also known as Pagan Idol to this world. Don’t let this happen. Take your gun and impose punishment on all who", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/ya6quof6a1n40xzz3thz9xekh349abp8/512x384.jpg"},
  
  {slug:"superbike-hero", name:"Superbike Hero", cat:"Racing", emoji:"🕹️", desc:"Compete across Europe and the Middle East as you race in the Superbike Series. Boost between opponents, hang-on around tight corners, collect coins and upgrade your superbike for the next race. Are you the Superbike", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/xadmbez57xew9kcphfpu4gaye4bt38t1/512x384.jpg"},
  
  {slug:"mad-day-special", name:"Mad Day Special", cat:"Racing", emoji:"🕹️", desc:"Battle the oncoming Alien Invasion of Earth in this epic racer to rescue your beloved pet Octopus Fluffy and escape. Mad Day is a combination of an awesome racing and alien shooting game. Upgrade your Car, Guns, Armor,", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/x1pcf3eqnaqhacegno3gkgidfsbz7us4/512x384.jpg"},
  
  {slug:"stock-car-hero", name:"Stock Car Hero", cat:"Racing", emoji:"🕹️", desc:"Compete across North America as you race in the Stock Car Series. Dodge traffic, boost around banked corners, collect coins and upgrade your car for the next race. Are you the Stock Car Hero?", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/txgllriwza6em334ggoovyr508bo2wow/512x384.jpg"},
  
  {slug:"grand-prix-hero", name:"Grand Prix Hero", cat:"Racing", emoji:"🕹️", desc:"Compete across multiple continents as you race in the Grand Prix Series. Dodge traffic, boost at high speeds, collect coins and upgrade your car for the next race. Are you the Grand Prix Hero?", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/xuwx294k0sxrwr1g8ct6vfj0dr9mxymu/512x384.jpg"},
  
  {slug:"supercars-drift-racing-cars", name:"Supercars Drift Racing Cars", cat:"Racing", emoji:"🕹️", desc:"Legends take the wheel of real cars from premium prominent epic car producers, such as Ferrari, Porsche, Lamborghini, and W Motors, among many various other worldwide brands. Drive, enhance and also carry out feats", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/k4ffna0j4dx8xjr7njii048zsn2ydw5h/512x384.jpg"},
  
  {slug:"fireboy-watergirl-island-survival-3", name:"Fireboy Watergirl Island Survival 3", cat:"Adventure", emoji:"🕹️", desc:"fireboy & Watergirl Island Survival 3 - new level ,new challenge. Fireboy and Watergirl is in a Isolated island. There are many fierce monsters,cannibals,and other agencies.Full of danger.Come and help them escape from", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/2tlcz2gaua43ul01tg2qybhv57h9b94d/512x384.jpg"},
  
  {slug:"bike-race-rush", name:"Bike Race Rush", cat:"Adventure", emoji:"🕹️", desc:"Whether you're a boy or a girl, there are plenty of FUNKY characters to satisfy and lots of cool bikes to earn! Collect coins, complete quests, pass rank and so on! Updated with the coolest features and content of the", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/4bb52narsr9s57z5y7qlch5zhupiucld/512x384.jpg"},
  
  {slug:"tiles-hop-edm-rush", name:"Tiles Hop: EDM Rush!", cat:"Hypercasual", emoji:"🕹️", desc:"Let's Hop! You can now upload your own favorite songs to play! Let's Play & enjoy the music on the go. Special gifts and music for all.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/b8v1c5kj91f5sk7bfqwl8quds6jylhsw/512x384.jpg"},
  
  {slug:"golf-king-3d", name:"Golf king 3D", cat:"Hypercasual", emoji:"🕹️", desc:"Realistic Multiplayer Golf at your fingertips! Join and Tee off now! From the creators of Mini Golf King comes a new Golf game featuring real-time 1v1 matches, realistic courses of stunning graphics, customizable", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/5jvtch06tn67htxzd4x6brzo20pmdyjb/512x384.jpg"},
  
  {slug:"moto-x3m-winter", name:"Moto X3M Winter", cat:"Sports", emoji:"🕹️", desc:"Welcome to the winter special of this awesome bike stunt game, Moto X3M 4: Winter. Drive your two-wheeler through challenging tracks full of deadly traps, ramps, explosives and obstacles and try to get to the finish", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/1gjwgvl2j0ipdd9ybezeavu04y1nqjen/512x384.jpg"},
  
  {slug:"moto-x3m-halloween", name:"Moto X3M Halloween", cat:"Sports", emoji:"🕹️", desc:"Moto X3M is a bike racing game with crazy stunts and a twist on deadly obstacles and explosive crashes. With the different levels in challenges, the extremely dangerous but no less attractive high speed, the game will", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/hlmgvewlf6122xcmkubad7s5f0ajf1fo/512x384.jpg"},
  
  {slug:"basket-random", name:"Basket Random", cat:"Sports", emoji:"🕹️", desc:"Basketball is here with its most funny and random way. In Basket Random game, try to score a basket by using only one key with different variations from each other! Changing fields, changing players and changing balls", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/anaaahgt57d5t2tddrbc1m4qq97vz1jd/512x384.jpg"},
  
  {slug:"football-io", name:"Football.io", cat:"Sports", emoji:"🕹️", desc:"Football.io is fun addictive io game.You have to compete with 3 other players and eliminate them to win the game.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/cx80i42fx1750j3bfk11laoibldijepw/512x384.jpg"},
  
  {slug:"golf-battle", name:"Golf Battle", cat:"Sports", emoji:"🕹️", desc:"The ultimate mini golf battle! Become King of the golf battle match! The perfect Golf Game for Casual Players, play online on mobile or PC!", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/w0ij1igcyt8yd96ppelksxcwulp0inye/512x384.jpg"},
  
  {slug:"retro-lunar-lancer", name:"Lunar Lancer", cat:"Retro", emoji:"🎮", desc:"A shoot 'em up for the Game Boy, made for the console's 35th anniversary (2024). Blast waves of enemies and keep your weapon charged.", license:"Homebrew", source:"EmulatorJS + Jonas Fischbach", thumb:"/assets/thumbs/retro-lunar-lancer.jpg"},
  
  {slug:"retro-retroid", name:"Retroid", cat:"Retro", emoji:"🎮", desc:"A Breakout / Arkanoid clone for the Game Boy (2016). 20 stages, power-ups, a boss battle and 8 chiptunes.", license:"Homebrew", source:"EmulatorJS + Jonas Fischbach", thumb:"/assets/thumbs/retro-retroid.jpg"},
  
  {slug:"driver-club-highway-racing", name:"Driver Club: Highway Racing", cat:"Racing", emoji:"🚗", desc:"Master high speed traffic racing on desktop. Overtake vehicles, upgrade your car, and customize your ride in this free online game. Experience realistic driving.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/driver-club-highway-racing/big-preview/037ce11afe4f4d58a0f93a6339db96b5_og.jpg"},
  
  {slug:"ragdoll-racing-extreme-downhill", name:"Ragdoll Racing: Extreme Downhill!", cat:"Racing", emoji:"🏁", desc:"Control a ragdoll stickman on dangerous tracks in this competitive racing game. Play online and for free on your desktop, Android, or iOS mobile device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/ragdoll-racing-extreme-downhill/big_preview/8f4406e66d22496ab01d67381bc6dfe3_og.jpg"},
  
  {slug:"soccer-random", name:"Soccer Random", cat:"Sports", emoji:"⚽", desc:"Experience unpredictable physics-based soccer in this fast-paced game. Play online for free on desktop, iOS, and Android. Challenge the CPU or a friend locally.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/soccer-random/big-preview/6f59ef235c1e42198225c02473d66943_og.jpg"},
  
  {slug:"basket-random-playgama", name:"Basket Random (Playgama)", cat:"Sports", emoji:"🏀", desc:"Experience chaotic basketball with unpredictable physics in this ragdoll sports game. Playable online and free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/basket-random/big_preview/796d7aa5c7c84741ae37cd1ae3da9c77_og.jpg"},
  
  {slug:"basketball-stars", name:"Basketball Stars", cat:"Sports", emoji:"⭐", desc:"Compete in 1-on-1 or 2-player basketball matches with famous athletes. Perform dunks and supershots in this free online game for desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/basketball-stars/big_preview/2e0653c710ad43e09c40d1ba5968e447_og.jpg"},
  
  {slug:"golf-orbit", name:"Golf Orbit", cat:"Sports", emoji:"⛳", desc:"Launch golf balls to incredible heights in this casual sports game. Upgrade your gear, master your shots, and play online for free on desktop and mobile devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/golf-orbit/big-preview/e7f203e28b0745d880d1c0a995e9b213_og.jpg"},
  
  {slug:"hazmob-fps-online-shooter", name:"Hazmob FPS: Online Shooter", cat:"Shooting", emoji:"🔫", desc:"Experience intense multiplayer combat in Hazmob FPS: Online Shooter. Engage in various game modes on your desktop. This first-person shooter is playable online and free.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/hazmob-fps-online-shooter/big_preview/df01c609f8c44052b837b336d0e63617_og.jpg"},
  
  {slug:"aod--art-of-defense", name:"AOD - Art Of Defense", cat:"Shooting", emoji:"🛡️", desc:"Command your squad in this post-apocalyptic tower defense game. Build tech kingdoms, upgrade towers, and lead heroes in battles. Playable online and free on desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/aod--art-of-defense/big_preview/748d6b91ce3c4a309fd6df323115b434_og.jpg"},
  
  {slug:"fruit-merge-playgama", name:"Fruit Merge: Juicy Drop Game", cat:"Arcade", emoji:"🍉", desc:"Combine identical fruits to create larger varieties in this matching puzzle. Play this game for free online on desktop, Android, and iOS devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/fruit-merge-playgama/big_preview/f88e2107d6554e668566d486ba0518a4_og.jpg"},
  
  {slug:"snake-2048-64be-1", name:"Snake 2048", cat:"Arcade", emoji:"🐍", desc:"Grow your snake by eating smaller cubes and dodging larger opponents. This game is free to play online on desktop, Android, and iOS devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/snake-2048-64be-1/big-preview/ac8a1a98a2a14b65a0a04ee3f82ef222_og.jpg"},
  
  {slug:"geometry-arrow-2", name:"Geometry Arrow 2", cat:"Arcade", emoji:"🔺", desc:"Navigate through 13 challenging cave levels in this skill game. Customize your character and dodge obstacles. Play this game online for free on desktop and mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/geometry-arrow-2/big-preview/fa9899500c7145d3a791954f399fcb3b_og.jpg"},
  
  {slug:"block-blast-master", name:"Block Blast Master", cat:"Arcade", emoji:"🧱", desc:"Test your strategy in Block Blast Master. Drag and drop blocks to form lines and clear the board. This matching game is free to play online on Android, iOS, and desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/04a40614748247acb645c57a718f9e36_og.jpg"},
  
  {slug:"mahjong-classic", name:"Mahjong Classic", cat:"Puzzle", emoji:"🀄", desc:"Enjoy Mahjong Classic online for free. This solitaire game features unique level generation and popular layouts like Turtle and Dragon. Play on desktop, iOS, or Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/mahjong-classic/big-preview/730f65084d864a9baffefa86e110b106_og.jpg"},
  
  {slug:"nuts-puzzle-sort-by-color", name:"Nuts Puzzle: Sort By Color", cat:"Puzzle", emoji:"🔩", desc:"Sort colored nuts onto matching bolts in this brain-training puzzle game. Restore your garden as you play online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/nuts-puzzle-sort-by-color/big_preview/faab3ed519024179b5a31afb72cdf675_og.jpg"},
  
  {slug:"bubble-shooter-tap--pop", name:"Bubble Shooter: Tap & Pop", cat:"Puzzle", emoji:"🫧", desc:"Test your skills in this bubble-shooter puzzle adventure. Unlock upgrades and bonuses as you pop bubbles. Play this game online for free on desktop and android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bubble-shooter-tap--pop/big-preview/c64cb16afcdf4a9b8aa6dde6b6cec88d_og.jpg"},
  
  {slug:"screw--pin-puzzle-levels", name:"Screw & Pin: Puzzle Levels", cat:"Puzzle", emoji:"🪛", desc:"Master this screw puzzle quest by strategically unlocking holes and clearing metal plates. Play this brain-training game online for free on desktop and mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/screw-pin-puzzle-levels/big_preview/da9e577e17df48d1b4494f43c34126d2_og.jpg"},
  
  {slug:"color-sort-puzzle-milk-tea-sorting", name:"Color Sort Puzzle Milk Tea Sorting", cat:"Puzzle", emoji:"🧋", desc:"Sort colored liquids into bottles in this logic puzzle game. Play this brain training challenge online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/color-sort-puzzle-milk-tea-sorting/big-preview/c194150319b84ce58ef6d3a9e5333945_og.jpg"},
  
  {slug:"master-chess", name:"Master Chess", cat:"Puzzle", emoji:"♟️", desc:"Sharpen your tactics in this classic chess game. Compete online for free against AI or players worldwide on your desktop, iOS, or Android mobile device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/master-chess/big-preview/52cdd471a5044f1e94c36787ee523746_og.jpg"},
  
  {slug:"sudoku-online", name:"Sudoku Online", cat:"Puzzle", emoji:"🔢", desc:"Challenge your logic with Sudoku Online. This free game is playable online on desktop, Android, and iOS. Master classic grids or try X-Sudoku, Windoku, and more.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/c9115ab8eaa246bb9059c21952319c4d_og.jpg"},
  
  {slug:"word-finder", name:"Word Finder", cat:"Puzzle", emoji:"🔤", desc:"Sharpen your mind with Word Finder, an immersive word search game with shifting tiles. Play this educational game online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/word-finder/big_preview/781af1adb04747a5b1fafedc05eef869_og.jpg"},
  
  {slug:"vega-mix-2-adventure", name:"Vega Mix 2: Adventure", cat:"Adventure", emoji:"🏝️", desc:"Join a quest on a mysterious island in this match-3 puzzle game. Swap pieces to clear obstacles and solve strategic challenges. Play this game online for free.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/vega-mix-2-adventure/big-preview/46f5bcaca15b411382afc96ac1c38132_og.jpg"},
  
  {slug:"hidden-object-clues-and-mysteries", name:"Hidden Object: Clues and Mysteries", cat:"Adventure", emoji:"🔍", desc:"Play Hidden Object: Clues and Mysteries online for free on Playgama. Search scenes for hidden objects. Enjoy instant browser gameplay on desktop, mobile, or tablet.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/hidden-object-clues-and-mysteries/big-preview/918efb60143240eb99d962fecc6cdaf8_og.jpg"},
  
  {slug:"good-sort-master", name:"Good Sort Master: Triple Match", cat:"Puzzle", emoji:"🧩", desc:"Organize items on shelves by matching three identical objects to clear levels. This relaxing game is free to play online on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/good-sort-master/big-preview/87153c5702e14ce994b208df2c0a5f61_og.jpg"},
  
  {slug:"diamant-match-3-sky-story", name:"Diamant: Match 3 Sky Story", cat:"Puzzle", emoji:"💎", desc:"Solve match-3 puzzles to build your own floating city. This fantasy adventure is playable online for free on desktop, Android, and iOS devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/03e557e7d56a44e4b13b9c9ac4c16bbb_og.jpg"},
  
  {slug:"2-minute-football-qb-legend", name:"2 Minute Football QB Legend", cat:"Sports", emoji:"🏈", desc:"Master football strategy by completing passes and scoring touchdowns in this competitive game. Play online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/c636ca027221477282964a767b7c2764_og.jpg"},
  
  {slug:"car-destruction-king", name:"Car Destruction King", cat:"Racing", emoji:"💥", desc:"Drive cars through obstacles, use slow motion for realistic crashes, and set records in this driving game. Play online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/car-destruction-king/big_preview/0ca8f4094cfd4826b9888ea1d094bdd7_og.jpg"},
  
  {slug:"solitaire-the-collection", name:"Solitaire The Collection", cat:"Board", emoji:"🃏", desc:"Access 33 card game variants including Klondike, Spider, and FreeCell in one place. This collection is playable online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/solitaire-the-collection/big_preview/c84b321790284d9196e415def1f52692_og.jpg"},
  
  {slug:"the-tall-man", name:"The Tall Man", cat:"Adventure", emoji:"🌲", desc:"Explore a dark forest to collect nine mysterious pages in this horror survival game. Play this tense experience online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/the-tall-man/big_preview/cad21af835d348db83f9aace4ccca043_og.jpg"},
  
  {slug:"tap-3d-wood-block-away", name:"Tap 3D Wood Block Away", cat:"Puzzle", emoji:"🧱", desc:"Rotate and tap wooden blocks to reveal 3D designs in this logic puzzle. This game is playable online for free on your desktop, Android, or iOS mobile device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/tap-3d-wood-block-away/big_preview/ecdad60b756f4006aec4d3a7d8d3c55d_og.jpg"},
  
  {slug:"epic-sword-battle-fight-in-the-ragdoll-arena", name:"Epic Sword Battle! Fight in the Ragdoll Arena!", cat:"Action", emoji:"⚔️", desc:"Engage in 3D sword duels with ragdoll physics. Control knights and gladiators in this arena game. Playable online and free on desktop, Android, and iOS devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/epic-sword-battle-fight-in-the-ragdoll-arena/big_preview/cd9b92eab74043d293dfbbba8d4bcfd2_og.jpg"},
  
  {slug:"snowball-rush", name:"Snowball Rush", cat:"Arcade", emoji:"⛄", desc:"Train your speed and roll down icy tracks in this obby game. Collect pets, skins, and characters. Play this game online for free on Android, iOS, and desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/60b71d2038854620bbe2a14e908ee513_og.jpg"},
  
  {slug:"yarn-fever-unravel-puzzle", name:"Yarn Fever! Unravel Puzzle", cat:"Puzzle", emoji:"🧶", desc:"Solve thread-sorting puzzles by organizing colorful yarns on your desktop, iOS, or Android device. This online game is free to play and offers a relaxing challenge.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/yarn-fever-unravel-puzzle/big_preview/faa68d61c5b44e64814eb14827a50d61_og.jpg"},
  
  {slug:"obby-minigames", name:"Obby: Mini-Games", cat:"Arcade", emoji:"🏃", desc:"Compete against other players in various modes like parkour, glass bridge, and falling tiles. This game is free to play online on desktop, Android, and iOS.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/obby-minigames/big_preview/b04df6b086d84f2d90034611cef8ad80_og.jpg"},
  
  {slug:"imposter-3d-online-horror", name:"Imposter 3D online horror", cat:"Action", emoji:"👾", desc:"Experience this survival horror game online for free. Save crewmates from traitors across 8 maps and 7 multiplayer modes on desktop, Android, and iOS devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/d818e2bc88364077ac62353944df8ec3_og.jpg"},
  
  {slug:"bus-escape-clear-jam", name:"Bus Escape: Clear Jam", cat:"Puzzle", emoji:"🚌", desc:"Solve parking puzzles by sorting buses and cars to clear traffic jams. This brain-training game is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bus-escape-clear-jam/big-preview/882762d1f3df4eed9bab0098ce2067d7_og.jpg"},
  
  {slug:"numicolor", name:"Numicolor", cat:"Puzzle", emoji:"🎨", desc:"Explore a creative coloring experience with Numicolor. This puzzle game is free to play online on desktop, Android, and iOS devices for stress relief and focus.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/c2baef5d652a44b2900f383c159b1a92_og.jpg"},
  
  {slug:"grow-slime", name:"Grow Slime", cat:"Simulation", emoji:"🟢", desc:"Raise cute slimes on your farm in this idle game. Collect drops, upgrade your land, and discover unique creatures. Play this game online for free on desktop and mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/grow-slime/big-preview/e50446ce287e471f87e9867e296b8309_og.jpg"},
  
  {slug:"archery-ragdoll", name:"Archery Ragdoll", cat:"Shooting", emoji:"🏹", desc:"Master archery with realistic physics and a detailed damage system. This ragdoll game is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/archery-ragdoll/big-preview/77ca7ee51b4e4cf1ada781b3d8795a1e_og.jpg"},
  
  {slug:"build-your-zombie-horde", name:"Build Your Zombie Horde", cat:"Strategy", emoji:"🧟", desc:"Summon the undead, collect resources, and upgrade your army in this strategy autobattler. Play this game for free online on your desktop, iOS, or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/build-your-zombie-horde/big-preview/36fafc3063dd437e90df9d3b1fdf6f5a_og.jpg"},
  
  {slug:"catch-the-bear", name:"Catch the Bear", cat:"Puzzle", emoji:"🐻", desc:"Solve logic puzzles by sliding blocks to match bears by color. This cozy puzzle game is free to play online on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/catch-the-bear/big-preview/59a1a074696f439ebef8d05ba5d527f2_og.jpg"},
  
  {slug:"color-pixels-coloring-by-numbers", name:"Color Pixels", cat:"Puzzle", emoji:"🎨", desc:"Transform black-and-white images into vibrant art by following numbered instructions. This relaxing color game is free to play online on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/color-pixels-coloring-by-numbers/big-preview/549956d9cbc04d79abf3be99ad2a5e26_og.jpg"},
  
  {slug:"detective-max-mystery-the-disappearance-of-mr-winters", name:"Detective Max Mystery", cat:"Puzzle", emoji:"🔍", desc:"Investigate the disappearance of Mr. Winters in this hidden-object mystery game. Collect evidence and solve puzzles online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/detective-max-mystery-the-disappearance-of-mr-winters/big-preview/f21d60d399f84a2e90112f3317c47b0f_og.jpg"},
  
  {slug:"dungeon-master-cult-and-craft", name:"Dungeon Master: Cult & Craft", cat:"Simulation", emoji:"⛏️", desc:"Manage resources, mine ore, and expand your underground cult in this 3D idle simulator. Play this game for free online on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/dungeon-master-cult-and-craft/big-preview/60c8c6082dc543e39e321467be00f33b_og.jpg"},
  
  {slug:"find-out-hidden-object", name:"Find Out: Hidden Object", cat:"Puzzle", emoji:"🔎", desc:"Explore beautiful scenes to locate missing items in this scavenger hunt puzzle. Play this hidden object game online for free on desktop, Android, and iOS devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/find-out-hidden-object/big-preview/7d83bf75c3254e38872ba1bc8a712434_og.jpg"},
  
  {slug:"gangster-island-crime-city", name:"Gangsta Island: Crime City", cat:"Adventure", emoji:"🌆", desc:"Rise from a street dweller to an underworld boss in this crime adventure. Perform heists and confront rival crews. Play this game online for free on any device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/gangster-island-crime-city/big_preview/8969fed03f85477894d478c0a911dcc6_og.jpg"},
  
  {slug:"hedgies", name:"Hedgies", cat:"Simulation", emoji:"🌾", desc:"Transform an abandoned plot into a thriving farm in this casual building game. Play this farming adventure online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/hedgies/big_preview/82348afa3e7b4db0bf915c835c40a8bd_og.jpg"},
  
  {slug:"home-design-decorate-house", name:"Home Design: Decorate House", cat:"Puzzle", emoji:"🏠", desc:"Renovate and decorate your dream mansion by solving match 3 puzzles. This creative home design game is playable online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/home-design-decorate-house/big_preview/732dcf8246c241bbb8bee665c08a5321_og.jpg"},
  
  {slug:"idle-supermarket-tycoon", name:"Idle Supermarket Tycoon", cat:"Simulation", emoji:"🛒", desc:"Build a retail empire in this idle simulation game. Manage shops, serve customers, and grow your mall. Play for free online on your desktop, Android, or iOS device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/idle-supermarket-tycoon/big-preview/c341d0a8566f49a89546970826943d3d_og.jpg"},
  
  {slug:"king-simulator", name:"King Simulator", cat:"Adventure", emoji:"👑", desc:"Explore a fantasy world and defend your village from orc attacks in this adventure game. Play online for free on your desktop, Android, or iOS device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/king-simulator/big-preview/5ef96642a1224c208555a25fb2a0e38d_og.jpg"},
  
  {slug:"knight-legend", name:"Knight Legend", cat:"Adventure", emoji:"🛡️", desc:"Embark on an epic quest in Knight Legend. Fight monsters, upgrade gear, and unlock levels in this free online game for desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/knight-legend/big-preview/acaf0e22161344b4b924d90ef0f6c5c9_og.jpg"},
  
  {slug:"millionaire-life", name:"Millionaire Life", cat:"Simulation", emoji:"💰", desc:"Experience the ultimate luxury lifestyle in this simulation game. Play Millionaire Life online for free on your desktop, iOS, or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/352a9b903c1e4ecd9161497ad961bd9f_og.jpg"},
  
  {slug:"pocket-universe", name:"Pocket Universe", cat:"Adventure", emoji:"🌍", desc:"Build and expand your own world in this adventure game. Gather resources, explore diverse biomes, and fight enemies. Play this game online for free on desktop and mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/pocket-universe/big-preview/15c74ee2f97c48e6bbea19585bf87f69_og.jpg"},
  
  {slug:"rise-of-the-dead", name:"Rise of the Dead", cat:"Shooting", emoji:"🔫", desc:"Fight off waves of zombies and complete quests in this shooting horror game. Play online for free on desktop, iOS, and Android devices to survive the apocalypse.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/rise-of-the-dead/big-preview/123a84fd979245ed93b03fe4b412cfe2_og.jpg"},
  
  {slug:"runic-curse", name:"Runic Curse", cat:"Adventure", emoji:"✨", desc:"Explore ancient ruins and master magic in Runic Curse. This action-adventure game is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/1e6e516be75648d7bbd35bab6d03eba8_og.jpg"},
  
  {slug:"wood-hexa-factory", name:"Wood Hexa Factory", cat:"Puzzle", emoji:"🧩", desc:"Sort colorful wooden hexes into trays in this factory puzzle game. Complete levels by filling boxes online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/wood-hexa-factory/big_preview/c0c048aa706a4e5b9774c0778b52dce0_og.jpg"},
  
    {slug:"wreckbox-robot-fighting", name:"Wreckbox: Robot Fighting", cat:"Action", emoji:"🤖", desc:"Enter a physics-based robot combat arena. Customize your machine with weapons and armor to battle AI opponents. Play this action battle bots game online for free on desktop, Android, and iOS.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/28952e4f19a94b3bb63a8681bc2d0ff8_og.jpg"},
  
    {slug:"vector-parkour-run", name:"Vector Parkour Run", cat:"Arcade", emoji:"🏃", desc:"Escape the Corporation in this silhouette parkour runner. Master jumps, slides, and vaults across 33 levels. Play this adventure game online for free on desktop and mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/83a5642f72fb4fb0a4f7faba84e549ff_og.jpg"},
  
    {slug:"tank-stars", name:"Tank Stars", cat:"Shooting", emoji:"💥", desc:"Master your trajectory and destroy opponents in this 2D shooting game. Access a massive arsenal on iOS, Android, and desktop. Play online and free on Playgama.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/tank-stars/big_preview/c087303e2cc8403e80f156089083ee18_og.jpg"},
  
    {slug:"true-sniper", name:"True Sniper", cat:"Shooting", emoji:"🎯", desc:"Experience a realistic tactical shooter with detailed graphics and accurate sight simulation. This game is playable online for free on desktop, Android, and iOS.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/b1c409a3d5314bd88ad23dab35ff3b65_og.jpg"},
  
    {slug:"beam-drive-car-crash-test-simulator", name:"Beam Drive Car Crash Test Simulator", cat:"Racing", emoji:"🚗", desc:"Test vehicle durability in this realistic simulation. Create custom maps, drive various cars, and experience destruction physics. Playable online and free on mobile and PC.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/beam-drive-car-crash-test-simulator/big_preview/0963372e40aa423fb5263261ccb4d95c_og.jpg"},
  
    {slug:"car-stunt-races-mega-ramps", name:"Car Stunt Races: Mega Ramps", cat:"Racing", emoji:"🏎️", desc:"Master GT car stunts and race on impossible sky tracks in this driving simulator. Play this game online for free on your desktop, Android, or iOS device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/car-stunt-races-mega-ramps/big_preview/56ea117f66894d3297cbe2119d92f10f_og.jpg"},
  
    {slug:"rocket-car-football-championship", name:"Rocket Car Football Championship", cat:"Sports", emoji:"⚽", desc:"Drive rocket-powered cars to score goals in arena matches. Compete in cups, upgrade your vehicle, and use skills. Play this sports game online for free on any device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/rocket-car-football-championship/big_preview/5305e599f9174e869d3198c017fda411_og.jpg"},
  
    {slug:"soccer-legends-2026", name:"Soccer Legends 2026", cat:"Sports", emoji:"⚽", desc:"Compete in 1v1 or 2v2 soccer matches with unique player abilities. This arcade sports game is free to play online on desktop, iOS, and Android mobile devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/soccer-legends-2026/big_preview/d916a3616e35444c8252443a4a2fe2ff_og.jpg"},
  
    {slug:"home-run-superstars", name:"Home Run Superstars!", cat:"Sports", emoji:"⚾", desc:"Step up to the plate in this arcade baseball game. Time your swings to hit the ball around the world. Play this game for free online on Android, iOS, and desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/home-run-superstars/big_preview/8ba5ccf2282a44739fdeb0b2836d0bac_og.jpg"},
  
    {slug:"8-ball-pool-club", name:"8 Ball Pool Club", cat:"Sports", emoji:"🎱", desc:"Master your shots in 8 Ball Pool Club. This billiards game features realistic physics and spin control. Play online for free on desktop, mobile, and tablet.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/8-ball-pool-club/big_preview/0e83be7fabe340ec83631dae23e9e44a_og.jpg"},
  
    {slug:"attack-hole", name:"Attack Hole", cat:"Arcade", emoji:"🕳️", desc:"Swallow weapons with a black hole before the timer runs out and defeat giant enemies. This arcade shooter is playable online for free on desktop, Android, and iOS.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/attack-hole/big-preview/27120fa9aded40b1a53caae4c2e4bf5e_og.jpg"},
  
    {slug:"fish-io-be-the-king", name:"Fish IO: Be the King", cat:"Arcade", emoji:"🐟", desc:"Compete in dynamic multiplayer battles in this IO game. Eat smaller fish to grow, avoid predators, and survive online for free on desktop, Android, and iOS.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/fish-io-be-the-king/big_preview/b522dda919544564bdcf8728e9cbdb55_og.jpg"},
  
    {slug:"age-of-tanks-warriors-td-war", name:"Age of Tanks Warriors: TD War", cat:"Strategy", emoji:"🏰", desc:"Lead your army through history in this tower defense game. Upgrade tanks and weapons to defeat opponents in online battles. Play for free on desktop and android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/age-of-tanks-warriors-td-war/big-preview/5061aadf18094454bc3abd61cef1477e_og.jpg"},
  
    {slug:"europe-at-war", name:"Europe at War", cat:"Strategy", emoji:"🗺️", desc:"Command your nation in this turn-based strategy simulation. Manage your economy, research technology, and conquer Europe. Play this game online for free on desktop and mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/europe-at-war/big-preview/0e14b6fbb75e442fac184a54238979ec_og.jpg"},
  
    {slug:"jurassic-merge-dino-evolution", name:"Jurassic Merge: Dino Evolution", cat:"Strategy", emoji:"🦕", desc:"Merge dinosaurs to evolve your army and win battles in this strategy game. Play this game online for free on your desktop, Android, or iOS mobile device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/jurassic-merge-dino-evolution/big-preview/4f78db46e97e4e1ca45925d9d07e7236_og.jpg"},
  
    {slug:"cat-cafe", name:"Cat Cafe", cat:"Simulation", emoji:"🐱", desc:"Run a cozy cafe, rescue stray cats, and serve customers in this management game. Play this tycoon experience online for free on your desktop, Android, or iOS.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/cat-cafe/big_preview/0cfd78c477f04cd6a405729c5d7ffd6c_og.jpg"},
  
    {slug:"gas-station", name:"Gas Station", cat:"Simulation", emoji:"⛽", desc:"Transform a rundown station into a thriving business empire in this idle tycoon game. Manage operations and repair cars online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/gas-station/big_preview/5f102238e733414b9f60dbe71341689c_og.jpg"},
  
    {slug:"big-magnetic-fishing", name:"Big Magnetic Fishing", cat:"Simulation", emoji:"🎣", desc:"Explore waterways and collect hidden objects in this simulation game. Play Big Magnetic Fishing online for free on your desktop, Android, or iOS device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/big-magnetic-fishing/big_preview/210498976ddc4a5faf59867cb20edfc4_og.jpg"},
  
    {slug:"blockibo-color-blocks", name:"Blockibo: Color Blocks", cat:"Puzzle", emoji:"🧩", desc:"Solve logic puzzles by moving colorful blocks and clearing paths in this browser game. Play Blockibo: Color Blocks online for free on iOS, Android, and desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/blockibo-color-blocks/big_preview/f06922a7ea184f9fa21501743310eb4f_og.jpg"},
  
    {slug:"star-shift-gravity-match", name:"Star Shift: Gravity Match", cat:"Puzzle", emoji:"💎", desc:"Master gravity in this cosmic match-3 puzzle. Swap gems to control cascades across 450 levels. Play this game for free online on desktop, Android, and iOS devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/56a5753c852a41f983f4da69ff8d03d0_og.jpg"},
  
      {slug:"snow-rider-3d", name:"Snow Rider 3D", cat:"3D", emoji:"🛷", desc:"Navigate a snowy 3D world on a sleigh in this endless arcade game. Collect gifts and dodge obstacles on your mobile or desktop. Play this game online for free.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/snow-rider-3d/big_preview/df56fa5f6507424cbaa3969f7a4c9fd6_og.jpg"},
  
      {slug:"eggy-car", name:"Eggy Car", cat:"Racing", emoji:"🥚", desc:"Drive as far as possible without dropping your egg in this physics-based challenge. Play this driving game online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/eggy-car/big-preview/a1c9ac37765a4699b4c4cd4e24222a03_og.jpg"},
  
      {slug:"drift-hunters", name:"Drift Hunters", cat:"Racing", emoji:"🏎️", desc:"Drift Hunters is a 3D drifting simulator: pick from 26 customizable cars, hit 10 tracks and hold long, stylish drifts to earn credits for tuning and upgrades.", license:"GameMonetize", source:"GameMonetize", thumb:"/assets/thumbs/drift-hunters.jpg"},
  
      {slug:"escape-road", name:"Escape Road", cat:"Racing", emoji:"🚓", desc:"Escape Road drops you into a high-speed police chase after a bank heist: weave through city traffic, dodge roadblocks and collect cash to unlock 90 cars.", license:"GameMonetize", source:"GameMonetize", thumb:"/assets/thumbs/escape-road.jpg"},
  
      {slug:"poly-track", name:"PolyTrack", cat:"Racing", emoji:"🏁", desc:"PolyTrack is a low-poly 3D time-trial racer: speed through looping tracks, beat your best lap time, and design your own custom tracks in the built-in editor.", license:"GameMonetize", source:"GameMonetize", thumb:"/assets/thumbs/poly-track.jpg"},
  
      {slug:"shell-shockers", name:"Shell Shockers", cat:"Shooting", emoji:"🥚", desc:"Shell Shockers is a fast-paced egg shooter: grab your weapon, crack rival eggs across the arena and come out on top.", license:"GameMonetize", source:"GameMonetize", thumb:"/assets/thumbs/shell-shockers.jpg"},
  
      {slug:"burger-restaurant-simulator-3d", name:"Burger Restaurant Simulator 3D", cat:"Simulation", emoji:"🍔", desc:"Manage your own restaurant, cook burgers, and expand your culinary empire in this 3D simulation game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/burger-restaurant-simulator-3d/big_preview/b4cbcd2693594ae1a4e6aa672025365c_og.jpg"},
  
      {slug:"cake-shop-simulator-bake-sell", name:"Cake Shop Simulator: Bake & Sell", cat:"Simulation", emoji:"🍰", desc:"Manage your own bakery in this management game. Bake 3D cakes, chat with customers, and haggle for prices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/cake-shop-simulator-bake-sell/big_preview/0f7d69eb526f4042b3ab890e177085ef_og.jpg"},
  
      {slug:"chicken-kingdom-egg-farm-tycoon", name:"Chicken Kingdom: Egg Farm Tycoon", cat:"Simulation", emoji:"🐔", desc:"Manage your farm in this 3D idle tycoon game. Collect eggs, cook food, and hire helpers to build your kingdom.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/f37dd90bb9f14c2093065b1005a34f9a_og.jpg"},
  
      {slug:"car-escape", name:"Car Escape", cat:"Puzzle", emoji:"🚗", desc:"Navigate through congested streets in this driving puzzle game. Assess paths, plan vehicle movements, and escape traffic.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/car-escape/big-preview/bbf927460d774a35af13c52177e6b158_og.jpg"},
  
      {slug:"escape-from-grandmas-basement--hidden-object", name:"Escape From Grandma's Basement - Hidden Object", cat:"Puzzle", emoji:"🔍", desc:"Solve puzzles and find hidden objects to escape in this time-based challenge before the five-minute timer runs out.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/escape-from-grandmas-basement--hidden-object/big-preview/87d4e7bba716451594586d2658de96cf_og.jpg"},
  
      {slug:"dancing-road", name:"Dancing Road", cat:"Music", emoji:"🎵", desc:"Guide a ball along a neon track matching colors to the beat in this rhythm runner.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/dancing-road/big_preview/6c7688b907574ca99836b611f5c12719_og.jpg"},
  
      {slug:"fly-saber", name:"Fly Saber", cat:"Music", emoji:"⚔️", desc:"Wield dual energy swords to slice blocks in this rhythm-based arcade game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/d46a9328624d49a4822342a393a82649_og.jpg"},
  
      {slug:"car-parking-3d", name:"Car Parking 3D", cat:"Racing", emoji:"🅿️", desc:"Master precision driving in Car Parking 3D. Navigate realistic environments and tricky obstacles to park perfectly.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/car-parking-3d/big-preview/793f820aa5a04707a217413aa37c25de_og.jpg"},
  
      {slug:"4-pics-1-word", name:"4 Pics 1 Word", cat:"Puzzle", emoji:"🖼️", desc:"Analyze four images to find the common hidden word in this brain training guessing game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/4-pics-1-word/big-preview/210c08de7bd646d08d2dca984a90c6d8_og.jpg"},
  
      {slug:"50-states-quiz", name:"50 States Quiz", cat:"Puzzle", emoji:"🇺🇸", desc:"Test your knowledge of the United States in this interactive trivia game about the 50 states.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/50-states-quiz/big-preview/49d15ba50bce4e49bba40497e4867efb_og.jpg"},
  
      {slug:"cozy-crossword", name:"Cozy Crossword", cat:"Puzzle", emoji:"✏️", desc:"Solve hundreds of crossword puzzles at your own pace in this relaxing word game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/cozy-crossword/big_preview/ad5494e996294997a02504afa13524c3_og.jpg"},
  
      {slug:"animal-hospital", name:"Animal Hospital", cat:"Simulation", emoji:"🐾", desc:"Identify anomalies and treat patients in this horror mystery game. Can you survive the night shift?", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/animal-hospital/big_preview/164f3268bac3487dad00604580d17370_og.jpg"},
  
      {slug:"passenger-city-taxi-game", name:"Passenger City Taxi Game", cat:"Racing", emoji:"🚕", desc:"Navigate busy streets and transport passengers in this driving simulator.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/passenger-city-taxi-game/big-preview/70963bd4947a4af28731c76b4d122cc0_og.jpg"},
  
      {slug:"animals-vs-zombies", name:"Animals vs Zombies", cat:"Simulation", emoji:"🧟", desc:"Rescue kidnapped animals from aliens in this idle game. Evolve your creatures, build a team, and explore diverse worlds.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/animals-vs-zombies/big-preview/2b579b0cb2844a0496bff95a54d274f5_og.jpg"},
  
      {slug:"black-hole-eat-the-universe", name:"Black Hole: Eat the Universe", cat:"Simulation", emoji:"🕳️", desc:"Tap to feed a black hole, devour planets, and collapse the universe for power in this idle game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/black-hole-eat-the-universe/big-preview/e5f7052f33db4e00a92a194ccd119185_og.jpg"},
  
      {slug:"cat-blasters", name:"Cat Blasters", cat:"Shooting", emoji:"🐱", desc:"Pilot your starship in this retro arcade space shooter. Battle enemies and bosses across multiple modes.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/cat-blasters/big_preview/5b3c5efc6e2947e2af9762a9430572c7_og.jpg"},
  
      {slug:"2-player-tank-combat", name:"2 Player Tank Combat", cat:"Action", emoji:"🛡️", desc:"Engage in head-to-head tank battles in this competitive two-player combat game. Outsmart your opponent to claim victory.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/2-player-tank-combat/big-preview/8c983e783c474edfade3e7c410a7dee6_og.jpg"},
  
      {slug:"army-commander", name:"Army Commander", cat:"Strategy", emoji:"🎖️", desc:"Manage your military camp in this idle strategy game. Recruit soldiers, upgrade your base, and launch operations.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/army-commander/big_preview/03e77310a2da47809a6879a3718ffef1_og.jpg"},
  
      {slug:"4-colors", name:"4 Colors", cat:"Board", emoji:"🃏", desc:"Challenge computer opponents in this card game. Match colors or numbers to empty your hand.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/4-colors/big-preview/f47945bab8724f42a0911e6909328a08_og.jpg"},
  
      {slug:"3d-mega-maze", name:"3D Mega Maze", cat:"Puzzle", emoji:"🌀", desc:"Navigate a ball through 25 complex 3D labyrinths in this puzzle game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/5b37af421a254e82a553875963af4202_og.jpg"},
  
      {slug:"cut-watermelon-8-slices", name:"Cut the Watermelon into 8 Equal Slices", cat:"Puzzle", emoji:"🍉", desc:"Drag 4 straight cuts across the watermelon and try to make 8 perfectly equal slices. One action, one minute — how even can you cut?", license:"Original", source:"AIFly Games", thumb:"/assets/thumbs/cut-watermelon-8-slices.jpg"},
  
      {slug:"mountain-taxi-challenge", name:"Mountain Taxi Challenge", cat:"Racing", emoji:"🚕", desc:"Navigate treacherous mountain roads and complete 30 unique driving missions in this arcade taxi simulator.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/mountain-taxi-challenge/big_preview/e176ee801a65483fb22008f4608f73d1_og.jpg"},
  
      {slug:"bus-parking-game", name:"Bus Parking Game", cat:"Racing", emoji:"🚌", desc:"Master precision driving in this bus parking challenge. Navigate city buses through obstacles and park perfectly.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bus-parking-game/big_preview/d1e9ddbb21464f2aafd524b88a1adf5f_og.jpg"},
  
      {slug:"farm-care-tycoon", name:"Farm Care Tycoon", cat:"Simulation", emoji:"🚜", desc:"Build your agricultural empire in this farm tycoon game. Grow crops, raise animals, and manage your shop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/farm-care-tycoon/big_preview/b0737788987b4de1bec3d8cbc1a3b5a3_og.jpg"},
  
      {slug:"bubble-word-jam", name:"Bubble Word Jam", cat:"Puzzle", emoji:"🫧", desc:"Pop bubbles and sort words into categories in this puzzle brain trainer. Merge related words to clear the board.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bubble-word-jam/big_preview/89b7456bde8b4c00a02fea5a0d4fb98b_og.jpg"},
  
      {slug:"basket-sport-stars", name:"Basket Sport Stars", cat:"Sports", emoji:"🏀", desc:"Compete in fast-paced basketball matches on colorful courts. Challenge friends in local 2-player mode.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/basket-sport-stars/big_preview/911f428fd4a14cb0bff044898fe9a120_og.jpg"},
  
      {slug:"football-2026", name:"Football 2026", cat:"Sports", emoji:"⚽", desc:"Experience deep football gameplay with advanced tactics and career mode in this sports game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/football-2026/big-preview/2237fc6b7b104ab5ba0ef43348407fac_og.jpg"},
  
      {slug:"chess-online-multiplayer", name:"Chess Online Multiplayer", cat:"Board", emoji:"♟️", desc:"Play chess online for free against the computer or real players in this classic board game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/dd9781afd09a46418fea5d992bb7edfa_og.jpg"},
  
      {slug:"screw-sort-3d", name:"Screw Sort 3D", cat:"Puzzle", emoji:"🔩", desc:"Sort screws, bolts, and nuts into boxes by color in this 3D logic puzzle.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/screw-sort-3d/big-preview/077844b3a0f24b178c7f3e8a53bcc2b9_og.jpg"},
  
      {slug:"find-match-3d", name:"Find Match 3D", cat:"Puzzle", emoji:"🔍", desc:"Clear the board by finding three identical items in a cluttered 3D scene in this matching puzzle adventure.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/find-match-3d/big-preview/b8951ea43f0c4e18af3401f015c1750c_og.jpg"},
  
      {slug:"cooking-utopia-restaurant-game", name:"Cooking Utopia", cat:"Simulation", emoji:"🍳", desc:"Master culinary skills and manage your restaurant empire in this cooking game. Prepare diverse meals for customers.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/cooking-utopia-restaurant-game/big_preview/4c75feb4d905496db429875d173e084f_og.jpg"},
  
      {slug:"supermarket-simulator-dream-store", name:"Supermarket Simulator: Dream Store", cat:"Simulation", emoji:"🛒", desc:"Build and manage your own retail empire in this supermarket simulation. Handle staff, inventory, and finances.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/supermarket-simulator-dream-store/big_preview/3beec6ad234b41eab107c53c6b32abc0_og.jpg"},
  
      {slug:"extreme-car-driving-simulator", name:"Extreme Car Driving Simulator", cat:"Racing", emoji:"🏎️", desc:"Drive and drift in an open world city with advanced physics in this sports car simulator.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/extreme-car-driving-simulator/big_preview/86f903c9f6234e62be4d6805a9429e7b_og.jpg"},
  
      {slug:"formula-car-circuit-racing", name:"Formula Car Circuit Racing", cat:"Racing", emoji:"🏁", desc:"Compete in high-speed motorsport on challenging tracks in this formula racing game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/formula-car-circuit-racing/big_preview/7d76f2668ff148e4b37f5c07e2735be3_og.jpg"},
  
      {slug:"call-of-tanks", name:"Call of Tanks", cat:"Strategy", emoji:"🎖️", desc:"Deploy tanks and upgrade your defenses in this strategy game. Destroy enemy bases by choosing the right units.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/call-of-tanks/big_preview/5102b02c78e34bd0adf96f5a6d86d5eb_og.jpg"},
  
      {slug:"one-shot-sniper-arena", name:"One Shot: Sniper Arena", cat:"Shooting", emoji:"🎯", desc:"Experience fast-paced 3D multiplayer arena combat. Eliminate opponents with precision shots.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/one-shot-sniper-arena/big_preview/4c936c222aec4ab38fc4a88be70cb0f2_og.jpg"},
  
      {slug:"kingdom-defender-tower-defense", name:"Kingdom Defender - Tower Defense", cat:"Strategy", emoji:"🏰", desc:"Defend your kingdom from hordes of enemies using towers and special abilities in this tower defense game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/kingdom-defender-tower-defense/big-preview/b4378ab74fc045d28e8a084bcf58890d_og.jpg"},
  
      {slug:"hero-defense-king", name:"Hero Defense King", cat:"Strategy", emoji:"🛡️", desc:"Defend your tower from waves of enemies by commanding heroes and using strategic upgrades.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/hero-defense-king/big-preview/376771b261254d23b4fc3cdd96153b09_og.jpg"},
  
      {slug:"traffic-rush-online", name:"Traffic Rush Online", cat:"Racing", emoji:"🚗", desc:"Navigate city streets in this 3D driving game. Change lanes, customize your car, and compete in three modes.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/traffic-rush-online/big_preview/8b5c9711e59d49f2a3bde681805443f4_og.jpg"},
  
      {slug:"bowling-stars", name:"Bowling Stars", cat:"Sports", emoji:"🎳", desc:"Compete in classic bowling matches to earn trophies and unlock superior balls.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bowling-stars/big-preview/cbb5a9163f4b49e6beed884d7b01207c_og.jpg"},
  
      {slug:"doodle-draw-fish", name:"Doodle Draw Fish", cat:"Arcade", emoji:"🐟", desc:"Sketch unique fish in this idle clicker and RPG. Build your team, upgrade your aquarium, and battle in arenas.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/doodle-draw-fish/big_preview/454a9e48edf64a699184ab846c8c3282_og.jpg"},
  
      {slug:"tennis-masters", name:"Tennis Masters", cat:"Sports", emoji:"🎾", desc:"Compete in fast-paced 1-on-1 tennis matches against the computer or a friend. Collect power-ups and funny transformations mid-match.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/tennis-masters/big_preview/579ccf1f24084553b4aebe81ffd468b2_og.jpg"},
  
      {slug:"penalty-shooter", name:"Penalty Shooter", cat:"Sports", emoji:"⚽", desc:"Take turns as penalty taker and goalkeeper in this soccer shootout. Five shots each — score more than you concede to win.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/penalty-shooter/big_preview/8c95d6c82b0d42d3856005a382b61439_og.jpg"},
  
      {slug:"pool-8-ball-mania", name:"Pool: 8 Ball Mania", cat:"Sports", emoji:"🎱", desc:"Classic eight-ball pool with realistic physics. Play against the computer or a friend and clear your group before the black ball.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/pool-8-ball-mania/big_preview/d3ea37c2217446499940c3e93fa17b1b_og.jpg"},
  
      {slug:"mahjong-puzzle-tile-match", name:"Mahjong Puzzle: Tile Match", cat:"Puzzle", emoji:"🀄", desc:"Clear the board by linking identical mahjong tiles in this brain-teasing matching puzzle.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/mahjong-puzzle-tile-match/big-preview/c4e6143f9d2d42188591a56b9ac0aea9_og.jpg"},
  
      {slug:"hidden-object-my-hotel", name:"Hidden Object: My Hotel", cat:"Puzzle", emoji:"🔍", desc:"Restore a dream hotel by finding hidden items in cluttered rooms. Spot every silhouette to bring each room back to life.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/hidden-object-my-hotel/big-preview/94eab6bba922419d904b5872c8a1fb52_og.jpg"},
  
      {slug:"monster-king-3d", name:"Monster King 3D", cat:"Action", emoji:"👹", desc:"Mine and connect eggs to build an army of monsters, then lead them into battle in this 3D action-adventure.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/monster-king-3d/big_preview/484b89a4b0b744bd892a98506985c4be_og.jpg"},
  
      {slug:"craft-and-battle", name:"Craft and Battle", cat:"Strategy", emoji:"⚔️", desc:"Lead your army, build bases and extract resources in this military strategy game. Destroy the enemy base to win.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/craft-and-battle/big_preview/b152e7d24d064364816e5464f0188784_og.jpg"},
  
      {slug:"moto-x3m-spooky-land", name:"Moto X3M Spooky Land", cat:"Racing", emoji:"🏍️", desc:"Race through haunted tracks in this Halloween bike game. Perform stunts, beat the clock and survive 32 spooky levels.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/moto-x3m-spooky-land/big-preview/8013d6d81a584e96b7c818757853da8c_og.jpg"},
  
      {slug:"crowd-rush", name:"Crowd Rush", cat:"Arcade", emoji:"🏃", desc:"Lead your crowd through sky tracks, multiply your runners through gates and defeat bosses in this puzzle runner.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/c9e866e6aca14c9ea97dd02fcce3e226_og.jpg"},
  
      {slug:"backflip-master-parkour-stunts", name:"Backflip Master: Parkour Stunts", cat:"Arcade", emoji:"🤸", desc:"Master physics-driven backflips on rooftops and cliffs. Crouch, tuck, spin and stick the landing.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/backflip-master-parkour-stunts/big_preview/60783fa9c41e413592e2bae8ada34e7b_og.jpg"},
  
      {slug:"arrow-puzzle", name:"Arrow Puzzle", cat:"Puzzle", emoji:"🏹", desc:"Clear the grid by removing arrows in the correct order in this logic puzzle. One blocked tap costs a life.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/arrow-puzzle/big-preview/6f9c8fc74f8a4dd39e6700bc24fce9ce_og.jpg"},
  
      {slug:"extreme-motorcycle-simulator", name:"Extreme Motorcycle Simulator", cat:"Racing", emoji:"🏍️", desc:"Ride with realistic motorcycle physics in an open world. Explore city and airport maps and unlock new bikes.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/extreme-motorcycle-simulator/big_preview/56c524ce34cd4ac790bdfd0379933ec9_og.jpg"},
  
      {slug:"cannon-blast", name:"Cannon Blast", cat:"Shooting", emoji:"💣", desc:"Master angles and power to trigger chain reactions in this arcade shooter. Smash jars, blocks and everything in the way.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/cannon-blast/big_preview/3e6de756e7e14e0fa1ba79aa118e89ad_og.jpg"},
  
      {slug:"boxing-stars", name:"Boxing Stars", cat:"Sports", emoji:"🥊", desc:"Rise from the underground to the championship in this boxing arena game. Mix attacks, blocks and movement to win.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/boxing-stars/big_preview/e924e27fd059432aaceb25596fa1695a_og.jpg"},
  
      {slug:"citadel-fortress-siege", name:"Citadel: Fortress Siege", cat:"Strategy", emoji:"🏰", desc:"Build and defend your stronghold in this medieval strategy game. Manage resources, command armies and conquer rival citadels.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/citadel-fortress-siege/big_preview/5b795673726e4c068551b19494098091_og.jpg"},
  
      {slug:"bridge-builder", name:"Bridge Builder", cat:"Simulation", emoji:"🌉", desc:"Test your engineering skills in this physics puzzle. Build structures strong enough to carry vehicles across the gap.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bridge-builder/big-preview/4f12f6a379db4666a4b3141c7aa23441_og.jpg"},
  
      {slug:"hole-feast", name:"Hole Feast", cat:"Arcade", emoji:"🕳️", desc:"Glide your hole across the map, swallow objects and grow in this io-style munch-fest. Outgrow every rival hole.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/a4236534bbfc4137b424b50f91f3ed5b_og.jpg"},
  
      {slug:"english-checkers-online-multiplayer", name:"English Checkers Online", cat:"Board", emoji:"⚫", desc:"Classic English checkers against the computer or real players. Capture every opponent checker — or block them completely.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/ef1c9de1c5c14afb90bf333c8dd34a4a_og.jpg"},
  
      {slug:"ludo", name:"Ludo", cat:"Board", emoji:"🎲", desc:"Classic Ludo with 3D boards and unique tokens. Roll the dice and race all four tokens home before your opponents.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/ludo/big_preview/3c3e97fe886a47dba725826f4ed32012_og.jpg"},
  
      {slug:"galaxy-clicker", name:"Galaxy Clicker", cat:"Arcade", emoji:"🪐", desc:"Explore planets and stars in this idle clicker. Earn income, merge planets and upgrade your stats.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/galaxy-clicker/big-preview/c48f3e8602634539a0376552a1d76bb9_og.jpg"},
  
      {slug:"abyss-gate-mmorpg", name:"Abyss Gate: MMORPG", cat:"Action", emoji:"⚔️", desc:"Explore dungeons, fight bosses and compete in PvP in this multiplayer action RPG. Create a hero, master weapon skills and battle through the abyss.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/abyss-gate-mmorpg/big_preview/0c2988a319ad449b8692837c21baf6ed_og.jpg"},
  
      {slug:"beast-squad", name:"Beast Squad", cat:"Action", emoji:"🦁", desc:"A 3v3 arena shooter starring cartoon animals with toy weapons. Haul crystals, score knockouts and win rounds with your squad.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/ece4f971d1744450b16750d4d3dd0fef_og.jpg"},
  
      {slug:"bottle-jump-3d", name:"Bottle Jump 3D", cat:"Arcade", emoji:"🍾", desc:"Master the bottle flip challenge in this 3D skill game. Flip your bottle through obstacle-filled rooms and land it upright.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bottle-jump-3d/big_preview/845373a9035146028a44366f2e2bbdae_og.jpg"},
  
      {slug:"arrow-escape-puzzle", name:"Arrow Escape Puzzle", cat:"Puzzle", emoji:"🏹", desc:"Solve challenging puzzles by moving arrows in the correct direction to clear the board. One wrong move and the board stays stuck.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/arrow-escape-puzzle/big_preview/9af45250296d410a9a25a4f993c84db3_og.jpg"},
  
      {slug:"bike-hill-3d", name:"Bike Hill 3D", cat:"Racing", emoji:"🚲", desc:"Race down steep 3D hills, dodge obstacles and beat other riders to the finish in this downhill biking game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/3890ffc49c08404b832b8b12a1006390_og.jpg"},
  
      {slug:"beam-crash-polygon", name:"Beam Crash Polygon", cat:"Racing", emoji:"🚗", desc:"Test car durability with soft-body physics in this driving destruction sandbox. Crash, compare and destroy.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/beam-crash-polygon/big_preview/39d42d002abe4ca997d3c99a98d9b853_og.jpg"},
  
      {slug:"attack-of-zombies", name:"Attack of Zombies", cat:"Shooting", emoji:"🧟", desc:"Survive waves of undead in this shooting game. Unlock weapons, use tactical items and fight bosses.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/attack-of-zombies/big_preview/9b31d77b48bc483ba974f4dc8dbd8685_og.jpg"},
  
      {slug:"coastfall-drone-strike", name:"Coastfall: Drone Strike", cat:"Action", emoji:"🛩️", desc:"Pilot an armed drone through twelve tactical sorties. Use night-vision, dodge missiles and protect friendly troops.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/72c6cb2a1d8a4f84811d45484372c2ca_og.jpg"},
  
      {slug:"baseball-league", name:"Baseball League", cat:"Sports", emoji:"⚾", desc:"Test your timing in this skill-based batting game. Read the pitch, swing for home runs and chase high scores.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/baseball-league/big-preview/748cefcf43d14f8bb363200ae4682a93_og.jpg"},
  
      {slug:"billiard-challenge", name:"Billiard Challenge", cat:"Sports", emoji:"🎱", desc:"Test your precision in this skill-based billiards game. Pot balls within limited attempts across varied tables.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/billiard-challenge/big_preview/64d9edc3c480476ab3902039aef973c0_og.jpg"},
  
      {slug:"booblyc-td-card-tower-defense", name:"Booblyc TD: Card Tower Defense", cat:"Strategy", emoji:"🃏", desc:"Defend your kingdom in this story-driven tower defense with a card twist. Collect cards to upgrade your units.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/53eedca0c3724bc1a95bb5495195c846_og.jpg"},
  
      {slug:"army-evolution-merge--tactics", name:"Army Evolution: Merge & Tactics", cat:"Strategy", emoji:"🪖", desc:"Build an army across eras by merging units and using tactical placement. Evolve from spears to heavy artillery.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/army-evolution-merge--tactics/big_preview/ab869467136a42bea03b506a796b2674_og.jpg"},
  
      {slug:"bimka-the-master-of-destruction", name:"Bimka: The Master of Destruction", cat:"Simulation", emoji:"💥", desc:"Experience realistic car physics and body deformation in this destruction simulator. Crash, smash and test every car.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bimka-the-master-of-destruction/big_preview/dfb688515bb247fcb9f3e9c73d3b1ee6_og.jpg"},
  
      {slug:"animal-hospital-3d", name:"Animal Hospital 3D", cat:"Simulation", emoji:"🏥", desc:"Explore a 3D physics sandbox with ragdoll characters, vehicles and building tools. No goal — just create and experiment.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/animal-hospital-3d/big_preview/f2ccef16c86141f297907262648af44a_og.jpg"},
  
      {slug:"age-arena", name:"Age Arena", cat:"Arcade", emoji:"🛡️", desc:"Compete in fast-paced 60-second arena battles where your weapons fight for you. Evolve from the Stone Age to the Robot Age.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/c825f38fb6134d4fa681af06ed324111_og.jpg"},
  
      {slug:"chess-online-playing", name:"Chess Online", cat:"Board", emoji:"♟️", desc:"Classic chess against real players, AI or a friend. Challenge opponents online or train against the computer.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/chess-online-playing/big-preview/21a2ea2e959c4c59856c90f7e4897dd4_og.jpg"},
  
      {slug:"domino-online-multiplayer", name:"Domino Online Multiplayer", cat:"Board", emoji:"🎲", desc:"Challenge opponents in classic domino matches online. Match numbers, empty your hand first and win.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/cb47eb3cea0d456f814856a5f6db7649_og.jpg"},
  
      {slug:"1-speed-click", name:"+1 Speed Click", cat:"Arcade", emoji:"⚡", desc:"Master speed-based obstacle courses in this clicker game. Tap to boost your character, win races and unlock new worlds.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/1-speed-click/big_preview/35dffbd6ff4846bcb9077c304f2b32dc_og.jpg"},
  
      {slug:"anima-saga--clicker-rpg", name:"Anima Saga: Clicker RPG", cat:"Arcade", emoji:"🐉", desc:"Embark on an idle fantasy adventure where every click helps you defeat monsters. Earn gold, recruit allies and grow stronger.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/anima-saga--clicker-rpg/big-preview/6acf30361dbd4efcaee2a5e2f00a81c7_og.jpg"},
  
      {slug:"animal-hair-salon", name:"Animal Hair Salon", cat:"Simulation", emoji:"✂️", desc:"Design, cut and colour unique hairstyles for adorable animals in this creative beauty salon game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/animal-hair-salon/big-preview/8ac649a2cf904f6091271cdecbab4055_og.jpg"},
  
      {slug:"agrario--farmers-battle", name:"Agrario: Farmers' Battle", cat:"IO", emoji:"🚜", desc:"Compete in online tractor battles to claim land. Sow your fields, steal rival territory and outmaneuver opponents to top the leaderboard.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/agrario-farmers-battle/big_preview/4f75a0829b11425587f94ea5b5b134ff_og.jpg"},
  
      {slug:"antfall-ant-swarm-idle", name:"Antfall: Ant Swarm Idle", cat:"Idle", emoji:"🐜", desc:"Grow your ant colony in this idle game. Forage for loot, upgrade your swarm and conquer the anthill board, run after run.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/36ffb04f98b241018516bf629a2187ad_og.jpg"},
  
      {slug:"ants-color-puzzle", name:"Ants: Color Puzzle", cat:"Puzzle", emoji:"🧩", desc:"Help a colony collect colorful blocks in this matching puzzle. Dispatch ant teams in the right order to clear the board.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/ants-color-puzzle/big_preview/8ae67da9b983496b9c2a744e4b3775cc_og.jpg"},
  
      {slug:"bank-heist-judgment-day", name:"Bank Heist: Judgment Day", cat:"Action", emoji:"💰", desc:"Play as a bandit in this shooting game. Rob banks, find keys, crack safes and defeat the guards standing between you and the vault.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bank-heist-judgment-day/big-preview/0d8b97b87173467fb7744b7f773151e6_og.jpg"},
  
      {slug:"block-blast-2048", name:"Block Blast 2048", cat:"Puzzle", emoji:"🧱", desc:"Merge blocks with matching numbers in this calm puzzle game. Combine tiles into larger values and chase new records at your own pace.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/block-blast-2048/big-preview/15f394ba6c12422fb69c4905e35ed8ed_og.jpg"},
  
      {slug:"bubble-pop-legend", name:"Bubble Pop Legend", cat:"Arcade", emoji:"🫧", desc:"Aim and shoot to match colorful bubbles in this casual game. Clear the board to earn coins and chase high scores.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bubble-pop-legend/big-preview/b4e3c3c1844e441190a422148a9c98ee_og.jpg"},
  
      {slug:"cake-slice-sort-3d", name:"Cake Slice Sort 3D", cat:"Puzzle", emoji:"🍰", desc:"Sort and stack colorful cake slices to complete delicious desserts in this merge puzzle game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/cake-slice-sort-3d/big_preview/60264da09f4c4f1c80786ff8ba1bfd72_og.jpg"},
  
      {slug:"car-crash-mountain-stunts-3d", name:"Car Crash: Mountain Stunts 3D", cat:"Racing", emoji:"🚗", desc:"Drive on mountain roads, perform stunts and experience vehicle damage in this 3D driving game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/car-crash-mountain-stunts-3d/big_preview/157955a181ed49c8a047331088fa6bda_og.jpg"},
  
      {slug:"case-simulator-cars", name:"Case Simulator: Cars", cat:"Simulation", emoji:"🚙", desc:"Open cases to collect over 60 unique vehicles, then compete in drift, speed and time trial races.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/8182b27328ef4f95810459f1e98b2b8f_og.jpg"},
  
      {slug:"cooking-tasty-restaurant-game", name:"Cooking Tasty: Restaurant Game", cat:"Simulation", emoji:"🍳", desc:"Master global cuisines and manage your restaurant empire in this time-management game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/cooking-tasty-restaurant-game/big_preview/c91875abbd584cfeb451cf2d1f322ca2_og.jpg"},
  
      {slug:"crossfire-citadel", name:"Crossfire Citadel", cat:"Strategy", emoji:"🏰", desc:"Defend your base from waves of enemies in this strategy game. Place turrets wisely to survive 40 levels.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/crossfire-citadel/big_preview/e74b958777e74a3fad7f85ab0c722215_og.jpg"},
  
      {slug:"dismount-ragdoll", name:"Dismount Ragdoll", cat:"Arcade", emoji:"🤸", desc:"Experience ragdoll physics by launching characters into traps to break bones and score points.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/dismount-ragdoll/big_preview/3948e5aa85da41d990f12697c44a075f_og.jpg"},
  
      {slug:"draw-crash-race", name:"Draw Crash Race", cat:"Racing", emoji:"✏️", desc:"Draw your own car and race against bots on sky tracks with realistic physics in this creative car game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/draw-crash-race/big_preview/c303eb0055174fd9976cc0a5050930c5_og.jpg"},
  
      {slug:"elemental-monsters-merge", name:"Elemental Monsters: Merge", cat:"Puzzle", emoji:"🧪", desc:"Combine fire, water, earth and air elementals to build a powerful army in this merge strategy game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/elemental-monsters-merge/big_preview/73cef2197f2741a9bb6e033b0c6a1f30_og.jpg"},
  
      {slug:"gin-rummy", name:"Gin Rummy", cat:"Board", emoji:"🃏", desc:"Challenge an opponent in this strategic card game. Create sets and runs to clear your hand first.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/gin-rummy/big-preview/a69269bce67b4b258abec91debff9bef_og.jpg"},
  
      {slug:"mystery-dumpling-go-merge-io", name:"Mystery Dumpling Go: Merge IO", cat:"IO", emoji:"🥟", desc:"Collect and merge dumplings to evolve your squad in this idle IO game. Dominate the arena with stronger dumplings.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/mystery-dumpling-go-merge-io/big_preview/8750aaf5c1994826b8156399b0907a6c_og.jpg"},
  
      {slug:"octo-market-underwater-supermarket", name:"Octo Market: Underwater Supermarket", cat:"Simulation", emoji:"🐙", desc:"Manage an underwater store with Otto the octopus. Harvest goods, hire helpers and upgrade departments.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/octo-market-underwater-supermarket/big_preview/4b7489d140b14d9b8100dd9d4e7ddfe5_og.jpg"},
  
      {slug:"piggy-heist", name:"Piggy Heist", cat:"Action", emoji:"🐷", desc:"Lead a pig gang through city districts in this survivor-like action game. Crack vaults, dodge security robots and upgrade your crew.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/4c33d5dbc0b146928f79d535f173490f_og.jpg"},
  
      {slug:"ragdoll-soccer", name:"Ragdoll Soccer", cat:"Sports", emoji:"⚽", desc:"Compete in Ragdoll Soccer, a 2D sports game with single-player and local multiplayer modes.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/ragdoll-soccer/big_preview/89eea6260df6439e81dac76423b04309_og.jpg"},
  
      {slug:"solar-smash", name:"Solar Smash", cat:"Simulation", emoji:"🪐", desc:"Harness cosmic power to create or destroy planets and moons in this physics simulator.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/solar-smash/big-preview/678db982b1364f018e7c4fac3b1f4a44_og.jpg"},
  
      {slug:"crazy-motorcycle", name:"Crazy Motorcycle", cat:"Racing", emoji:"🏍️", desc:"Race motorcycles across sky-high courses in this fast-paced driving game — time your jumps to clear the gaps between platforms.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/crazy-motorcycle/big_preview/11291362bcec4bc0bf750337150730f7_og.jpg"},
  
      {slug:"popping-candies", name:"Popping Candies", cat:"Puzzle", emoji:"🍬", desc:"Match and crush candies in this puzzle game. Clear obstacles and use special boosters to complete each level.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/popping-candies/big-preview/7546f1f72f59475487a53c82adfb7c89_og.jpg"},
  
      {slug:"idle-train-empire", name:"Idle Train Empire", cat:"Idle", emoji:"🚂", desc:"Manage your own railway station in this idle tycoon game. Purchase trains, upgrade routes and expand your business.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/idle-train-empire/big-preview/e3802898026944ec8bd00e4beea2ca24_og.jpg"},
  
      {slug:"space-strike", name:"Space Strike", cat:"Action", emoji:"🚀", desc:"Pilot your ship through intense space combat to protect planets from alien threats in this shooting arcade game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/space-strike/big-preview/2fb7fb270bac47c2b0ba87caae0b5e76_og.jpg"},
  
      {slug:"race-to-win", name:"Battle Arena Race to Win", cat:"Racing", emoji:"🏎️", desc:"Join the Red or Blue team in this car racing game. Collect and upgrade vehicles to dominate the arena.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/race-to-win/big-preview/516624caaa4b46fa9827b48cd542b960_og.jpg"},
  
      {slug:"wood-nuts-master-puzzle", name:"Wood Nuts Master", cat:"Puzzle", emoji:"🔩", desc:"Test your strategic thinking in this screw puzzle game. Fit screws and nuts to topple wooden blocks.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/wood-nuts-master-puzzle/big-preview/e4383bcbc13c490d8c846f69108c38af_og.jpg"},
  
      {slug:"online-car-destruction", name:"Online Car Destruction Simulator 3D", cat:"Simulation", emoji:"🚗", desc:"Experience realistic vehicle crashes and demolition chaos in this driving game — no strict objectives, just destruction.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/online-car-destruction/big-preview/39924242bbdd4fe0b34a807e27611dc2_og.jpg"},
  
      {slug:"nuts-bolts-wood-puzzle", name:"Nuts & Bolts", cat:"Puzzle", emoji:"🧩", desc:"Solve logical wood puzzles by unscrewing nuts and bolts in this brain training game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/nuts-bolts-wood-puzzle/big-preview/411af712644b44289f5ae0dd7d415d50_og.jpg"},
  
      {slug:"money-factory", name:"Money Factory", cat:"Idle", emoji:"💰", desc:"Manage your own money-making factory in this idle strategy game. Enhance operations and multiply your earnings.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/money-factory/big-preview/f24357772eb04a8b86ebdd29236951ff_og.jpg"},
  
      {slug:"crazy-sheep", name:"Crazy Sheep", cat:"Puzzle", emoji:"🐑", desc:"Help a clumsy sheep cross obstacles by building bridges in this skill puzzle-platformer.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/crazy-sheep/big-preview/d7dc5aa3bf55427ea8067d8468dd7595_og.jpg"},
  
      {slug:"bubble-blast", name:"Bubble Blast", cat:"Puzzle", emoji:"🫧", desc:"Pop bubbles in this classic match-3 puzzle game. Clear the board using tactical thinking and boosters.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bubble-blast/big-preview/48be0e1ca5354daa8378d69daea53114_og.jpg"},
  
      {slug:"alpha-balls", name:"Alpha Balls", cat:"Puzzle", emoji:"🔤", desc:"Challenge your vocabulary in this word puzzle game — build words from letter balls and collect coins.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/alpha-balls/big-preview/6668e3bd0fe54fa2bfa56ca4f2c69240_og.jpg"},
  
      {slug:"connect-monsters", name:"Connect Monsters", cat:"Puzzle", emoji:"👾", desc:"Challenge your mental skills in this matching puzzle game. Connect monsters to earn high scores.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/connect-monsters/big-preview/31fe085e520c443d9b3243f3c575e876_og.jpg"},
  
      {slug:"quackventure", name:"Quackventure", cat:"Arcade", emoji:"🦆", desc:"Join Quack the duck in this arcade adventure to escape a giant monster through a magical forest.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/quackventure/big_preview/346ba0bc348d48bbb0a7b27c252c425b_og.jpg"},
  
      {slug:"colors-forms", name:"Colors & Forms", cat:"Puzzle", emoji:"🎨", desc:"Test your reflexes and strategy in this puzzle game — match falling elements by moving pieces at the bottom of the tracks.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/colors-forms/big-preview/8ebee86f0a294c189e9d187758dc8a16_og.jpg"},
  
      {slug:"crazy-axe", name:"Crazy Axe", cat:"Arcade", emoji:"🪓", desc:"Master your aim and reflexes in this action-packed arcade adventure and climb the leaderboard.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/crazy-axe/big-preview/325749ef4743490d9c9109b6a5d2c456_og.jpg"},
  
      {slug:"stickman-kombat-2d", name:"Stickman Kombat 2D", cat:"Action", emoji:"🥋", desc:"Engage in intense stickman combat with precise combos and aerial strikes in this fighting game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/stickman-kombat-2d/big_preview/4b027b6071e2495aad3ac02403e35a1a_og.jpg"},
  
      {slug:"zen-solitaire", name:"Zen Solitaire", cat:"Board", emoji:"🃏", desc:"Arrange cards by suit and rank in this classic Klondike-style card game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/zen-solitaire/big_preview/25e5b3ac8ef24a369aee987ec92c7479_og.jpg"},
  
      {slug:"warfare-1942", name:"Warfare 1942", cat:"Action", emoji:"💥", desc:"Experience intense World War II combat with tanks and loyal dogs in this action shooter.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/preview/cadfda07585747878bc011e31c027403_og.jpg"},
  
      {slug:"tile-valley", name:"Tile Valley", cat:"Puzzle", emoji:"🀄", desc:"Challenge your brain with this relaxing matching puzzle game. Collect three identical tiles to clear the board.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/tile-valley/big-preview/dabea2e0c14043aeacf15adde56deb3a_og.jpg"},
  
      {slug:"ninja-dash-playgama", name:"Ninja Dash", cat:"Puzzle", emoji:"🥷", desc:"Master stealth and strategy in this cozy tactic puzzle. Plan every move and use your surroundings to eliminate foes.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/ninja-dash-playgama/big-preview/71905bbfafbd4676b31bc7a9efe82016_og.jpg"},
  
      {slug:"miner-jam-playgama", name:"Miner Jam", cat:"Puzzle", emoji:"⛏️", desc:"Strategically match colored pickaxes with ores to break boxes and advance through levels in this puzzle game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/miner-jam-playgama/big_preview/c4defa2c8bc840009dab6b4da968c129_og.jpg"},
  
      {slug:"trolley-problem", name:"Trolley Problem", cat:"Puzzle", emoji:"🚋", desc:"Face challenging ethical dilemmas in this interactive choice game and test your decision-making strategies.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/trolley-problem/big_preview/a4328006f1a640919fc6702752e97dc9_og.jpg"},
  
      {slug:"time-tanks", name:"Time of Tanks", cat:"Shooting", emoji:"🎖️", desc:"Experience dynamic tank battles in this war game. Navigate landscapes and engage enemies online.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/time-tanks/big-preview/caa541c7556141b8aaf0de932f6791e0_og.jpg"},
  
      {slug:"build-and-run-playgama", name:"Build And Run", cat:"Arcade", emoji:"🏗️", desc:"Navigate levels, construct ramps, and defeat foes in this skill game. Build platforms on the fly while racing forward.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/build-and-run-playgama/big-preview/323041a10d8b420d96efa2f2184969c8_og.jpg"},
  
      {slug:"left-4-die", name:"Left 4 Die", cat:"Shooting", emoji:"🧟", desc:"Survive a post-apocalyptic world in this intense shooting game. Face endless enemies, upgrade your gear, and complete missions.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/left-4-die/big-preview/cf00b629fdc7492bbdce4d6f6b5a9f31_og.jpg"},
  
      {slug:"gun-clone-playgama", name:"Gun Clone", cat:"Arcade", emoji:"🔫", desc:"Upgrade and duplicate weapons in this arcade runner. Defeat foes across various levels.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/gun-clone-playgama/big-preview/f0956304c54849388202c5f3370a560c_og.jpg"},
  
      {slug:"chainsaw3d-playgama", name:"Chainsaw 3D", cat:"Arcade", emoji:"🪚", desc:"Master the chainsaw to cut logs and navigate obstacles in this skill-based arcade game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/chainsaw3d-playgama/big_preview/1be40a75fbdb4e7599bf99cd028d3640_og.jpg"},
  
      {slug:"arrow-fever-playgama", name:"Arrow Fever", cat:"Action", emoji:"🏹", desc:"Master your bow and arrow to defeat foes in this action game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/arrow-fever-playgama/big_preview/207545213eec45bbb05ed85f2640a8de_og.jpg"},
  
      {slug:"merge13-playgama", name:"Merge 13", cat:"Puzzle", emoji:"🔢", desc:"Combine numbered cells to reach higher scores in this logic puzzle. Merge your way toward 13.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/merge13-playgama/big-preview/e2add2d3d424422d8ac4634df9a142d3_og.jpg"},
  
      {slug:"teamloyalty", name:"Team Loyalty", cat:"Action", emoji:"🏃", desc:"Command your army in this running game. Pass through gates to increase your unit count and defeat foes.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/teamloyalty/big-preview/340563bda1484901a94178f91b9f1d11_og.jpg"},
  
      {slug:"ninja-bambooassassin-playgama", name:"Ninja: Bamboo Assassin", cat:"Action", emoji:"🗡️", desc:"Navigate treacherous forests as a skilled ninja in this action arcade game. Master stealth and precision.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/ninja-bambooassassin-playgama/big_preview/77bb15728619403c8e1c500a89b705f4_og.jpg"},
  
      {slug:"click-click-clicker-playgama", name:"Click Click Clicker", cat:"Idle", emoji:"🖱️", desc:"Accumulate wealth by clicking buttons in this idle game. Unlock new cursors, themes, and music.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/click-click-clicker-playgama/big_preview/78514216da2d4d458f71a8bfea002aab_og.jpg"},
  
      {slug:"stairs-trivia-playgama", name:"Stairs Trivia", cat:"Puzzle", emoji:"🧠", desc:"Test your knowledge in this 3D quiz game where you build stairs to reach the peak.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/stairs-trivia-playgama/big_preview/0232838a81b4470294532cf6e85dd356_og.jpg"},
  
      {slug:"day-of-atrocity", name:"Day of Atrocity", cat:"Action", emoji:"💥", desc:"Defend your territory against endless waves of enemies in this voxel survival game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/day-of-atrocity/big-preview/1300394e06434fb0ae96981647aeeb24_og.jpg"},
  
      {slug:"blocktrianglepuzzle-playgama", name:"Block Triangle Puzzle", cat:"Puzzle", emoji:"🔺", desc:"Combine colorful triangles to form unique designs in this creative shape-matching puzzle game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/blocktrianglepuzzle-playgama/big-preview/48f3d4bc98a34124bcbddecc15e4edf1_og.jpg"},
  
      {slug:"medival-royal", name:"Medival Pixel Royale", cat:"Action", emoji:"⚔️", desc:"Experience intense combat in this pixelated medieval world. Compete in solo or multiplayer modes.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/medival-royal/big-preview/ad58ffed54404280a2d5a169b1f778ce_og.jpg"},
  
      {slug:"find-numbers", name:"Find Numbers", cat:"Puzzle", emoji:"🔍", desc:"Sharpen your focus by matching pairs of numbers, flags, and emojis in this puzzle game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/find-numbers/big-preview/254ee4601ad54c2192de592130e91649_og.jpg"},
  
      {slug:"unlock-cars", name:"Unlock Cars", cat:"Puzzle", emoji:"🚗", desc:"Guide vehicles onto busy roads in this puzzle game. Collect diamonds to unlock upgrades.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/unlock-cars/big_preview/cd231c339511451099dc7d66adf86257_og.jpg"},
  
      {slug:"defender-tanks-merge", name:"Defender: Tanks Merge", cat:"Strategy", emoji:"🛡️", desc:"Build a powerful army by merging tanks and using tactical abilities to survive enemy waves.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/defender-tanks-merge/big-preview/29ce9880b2a745c2883f9343d795c1c4_og.jpg"},
  
      {slug:"bubble-boom", name:"Bubble Boom", cat:"Puzzle", emoji:"🧩", desc:"Aim, shoot, and pop bubbles in this classic bubble shooter.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bubble-boom/big-preview/3cd68f69b073483bb828af70f4b40afd_og.jpg"},
  
      {slug:"save-noob-playgama", name:"Save the Noob", cat:"Puzzle", emoji:"🧩", desc:"Rescue Noob from threats by drawing lines to destroy enemies in this puzzle game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/save-noob-playgama/big_preview/b83e2f660e7947c1bc7f449621f897c8_og.jpg"},
  
      {slug:"zombie-space-episode-ii", name:"Zombie Space Episode II", cat:"Shooting", emoji:"🎯", desc:"Battle hordes of zombies on a space station in this shooting game. Find survivors, upgrade weapons, and play solo or with a friend. Free to play online on desktop and android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/zombie-space-episode-ii/big-preview/6ce13cbdb8d34c029fc0b7be41f117d0_og.jpg"},
  
      {slug:"stickman-miners-wars-playgama", name:"Stickman Miners Wars", cat:"Strategy", emoji:"🛡️", desc:"Lead your stickman army to victory by mining gold and attacking enemy castles. This strategy game is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/stickman-miners-wars-playgama/big-preview/71e64753044f416fb9046a5c26d773d9_og.jpg"},
  
      {slug:"popcat-merge-the-cats-playgama", name:"PopCats: Merge the cats!", cat:"Puzzle", emoji:"🧩", desc:"Combine matching cats to create bigger ones in this puzzle game.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/popcat-merge-the-cats-playgama/big-preview/776e3f5bf2c74d13bdefa1200d864b1f_og.jpg"},
  
      {slug:"geometry-arrow", name:"Geometry Arrow", cat:"Arcade", emoji:"🎮", desc:"Navigate an arrow through a cave filled with spikes and obstacles. Reach the portal in this free online game for desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/geometry-arrow/big-preview/71b2416c0d6143e0b46e1fa4898e3afd_og.jpg"},
  
      {slug:"little-big-fighters", name:"Little Big Fighters", cat:"Action", emoji:"⚔️", desc:"Enter the arena in Little Big Fighters, an action survival game. Defeat opponents and collect resources to grow stronger.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/little-big-fighters/big-preview/40327e2554f34e649b51e2d8827549c9_og.jpg"},
  
      {slug:"the-escape-series-playgama", name:"The Escape Series", cat:"Puzzle", emoji:"🧩", desc:"Test your intellect in The Escape Series. Explore environments, solve riddles, and find clues to escape. Play this mystery game online for free on mobile and desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/the-escape-series-playgama/big-preview/29528ec6375f47ccbefdb10b9d5b3640_og.jpg"},
  
      {slug:"amaze-playgama", name:"Amaze!", cat:"Puzzle", emoji:"🧩", desc:"Navigate a ball through challenging mazes to paint every square. This puzzle game is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/amaze-playgama/big_preview/c5e5cb0a22c14dffbca3df137b89546b_og.jpg"},
  
      {slug:"gun-and-roll-playgama", name:"Gun and Roll", cat:"Shooting", emoji:"🎯", desc:"Roll your object, upgrade your gun, and shoot through levels in this action game. Play this game online for free on your desktop, iOS, or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/gun-and-roll-playgama/big-preview/3d198615311a4fe8a485dd1595d6464f_og.jpg"},
  
      {slug:"robbie-draw-your-sword-playgama", name:"Robbie: Draw your Sword", cat:"Action", emoji:"⚔️", desc:"Explore this obby adventure game where you gather swords and level up your character. This free game is playable online on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/robbie-draw-your-sword-playgama/big-preview/bf3fce51e4324cbcaf8ef2d5164f39b1_og.jpg"},
  
      {slug:"daddy-escape", name:"Daddy Escape", cat:"Puzzle", emoji:"🧩", desc:"Solve mind-bending puzzles and pull pins to help Daddy escape traps. This brain-training game is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/daddy-escape/big_preview/249f5fcf5caf4e6591a4af87105c6a19_og.jpg"},
  
      {slug:"axe-run-playgama", name:"Axe Run", cat:"Arcade", emoji:"🎮", desc:"Chop through barriers, collect wood, and build a city in this adventure. Play this game online for free on your desktop, Android, or iOS mobile device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/axe-run-playgama/big-preview/b0da9f27a74343bebefe2ff2f13732d4_og.jpg"},
  
      {slug:"broomcraft-mystic-evasion", name:"Broomcraft Mystic Evasion", cat:"Action", emoji:"⚔️", desc:"Fly on a broom and battle hordes of enemies in this survival game. Collect spells, upgrade gear, and conquer bosses.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/broomcraft-mystic-evasion/big-preview/dcb0d81211f44e0bb8a17907b3239e53_og.jpg"},
  
      {slug:"cubby-soccer-league", name:"Cubby Soccer League", cat:"Sports", emoji:"⚽", desc:"Navigate the field, protect the ball, and score goals in Cubby Soccer League. This sports game is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/cubby-soccer-league/big-preview/e788bad9059144ad8d725908e4e7f9bd_og.jpg"},
  
      {slug:"build-levels-earn-money", name:"Build levels – earn money!", cat:"Arcade", emoji:"🎮", desc:"Release balls into holes to earn diamonds and buy upgrades in this card game. Play this challenge online for free on your desktop or android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/build-levels-earn-money/big-preview/068eb1fec903421cbbfbae2493de5950_og.jpg"},
  
      {slug:"nubik-in-the-monster-world", name:"Nubik in the Monster World", cat:"Shooting", emoji:"🎯", desc:"Rescue kittens and defeat monsters with an arsenal of weapons in this shooting game. Play this adventure online for free on your desktop, Android, or iOS device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/nubik-in-the-monster-world/big-preview/2141d5c95e4a40c0a9aa0a79b2da6ac0_og.jpg"},
  
      {slug:"the-cult", name:"The Cult", cat:"Strategy", emoji:"🛡️", desc:"Lead a cult of fishmen in this card adventure to summon a nameless deity. Play this fantasy game online for free on your desktop, Android, or iOS device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/the-cult/big-preview/29f9b23408d842d997a37449f67ffcbc_og.jpg"},
  
      {slug:"lucy-the-dog-rescue-playgama", name:"Lucy the Dog Rescue", cat:"Adventure", emoji:"🗺️", desc:"Search for a lost dog in a mysterious forest and an old house. This hidden-object game is playable online for free on mobile devices and desktop computers.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/lucy-the-dog-rescue-playgama/big-preview/161d3d6a6eab40c2a2fe923b73158915_og.jpg"},
  
      {slug:"who-is-this-playgama", name:"Who Is This?", cat:"Puzzle", emoji:"🧩", desc:"Solve mysteries by using strategic questioning in interactive chats. This detective game is free to play online on your desktop, iOS, or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/who-is-this-playgama/big-preview/8e47a93d6f034514875f6eadea105bfd_og.jpg"},
  
      {slug:"slope-city", name:"Slope City", cat:"Arcade", emoji:"🔵", desc:"Slope City is an incredible endless running game in the hyper casual game genre. The gameplay is simple. You have to control a ball as you slope and accelerate through a series of interconnected slopes. The ball moves and you have to have excellent reflexes to control it.", license:"GameMonetize", source:"GameMonetize", thumb:"https://img.gamemonetize.com/uiqu0yd31ywiuimr9e3x1xjfi8kqjgzq/512x384.jpg"},
  
      {slug:"geometry-dash-infinity", name:"Geometry Dash: Infinity", cat:"Arcade", emoji:"🚀", desc:"Geometry Dash: Infinity is an arcade game built around navigating a spacecraft through challenging obstacles and mazes while earning points. The pace is fast and the obstacles are demanding, testing your reaction time and agility at every turn.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/geometry-dash-infinity/big-preview/2039c0430aaa475da5f30ad66072d42d_og.jpg"},
  
      {slug:"stardust-courier", name:"Stardust Courier", cat:"Arcade", emoji:"🚀", desc:"Pilot a tiny courier rocket through the stars: collect glowing parcels, chain combos up to x5, and dodge asteroids for 60 seconds. How high can you score?", license:"Original", source:"AIFly Games", thumb:"/assets/thumbs/stardust-courier.jpg"},
  
      {slug:"halloween-stickman-2", name:"Halloween Stickman 2", cat:"Adventure", emoji:"🎃", desc:"Navigate a spooky environment in this interactive adventure. Outsmart your trickster friend in Halloween Stickman 2, playable online for free on desktop and mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/halloween-stickman-2/big-preview/f9f218fba81b4ff99476eaa8fc5b15f1_og.jpg"},
  
      {slug:"halloween-stickman", name:"Halloween Stickman", cat:"Adventure", emoji:"🎃", desc:"Experience this 2D horror adventure where your choices influence the outcome. Play this interactive game online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/halloween-stickman/big-preview/2775baf7bc38459692fb8fca4d36a39d_og.jpg"},
  
      {slug:"master-of-3-tiles", name:"Master of 3 Tiles", cat:"Puzzle", emoji:"🧩", desc:"Master of 3 Tiles is a matching puzzle game where you clear boards by grouping identical tiles. Play this game online for free on your desktop or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/master-of-3-tiles/big-preview/2eee76a4e0cb4dd89f75d4dc1a0cb63a_og.jpg"},
  
      {slug:"bag-design-3d-playgama", name:"Bag Design 3D", cat:"Simulation", emoji:"👜", desc:"Design and sell stylish bags in this creative simulation game. Choose materials and decorate your creations online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bag-design-3d-playgama/big-preview/189daae087004ce988167df5bc4d5e10_og.jpg"},
  
      {slug:"2048-numbers-connect-playgama", name:"2048 Numbers Connect", cat:"Puzzle", emoji:"🧩", desc:"Combine numbered squares on a grid to reach the target in this merge puzzle game. Play this challenge online for free on your desktop browser.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/2048-numbers-connect-playgama/big-preview/d241411102f34517aeaa10c061fea046_og.jpg"},
  
      {slug:"fisquarium-playgama", name:"Fisquarium", cat:"Idle", emoji:"🐟", desc:"Collect fish and earn money in this idle clicker game. Unlock aquatic species and upgrades in this free online game for desktop, Android, and iOS devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/fisquarium-playgama/big-preview/c6caf5abefd94ac9904854798d0447a4_og.jpg"},
  
      {slug:"juice-jam-playgama", name:"Juice Jam", cat:"Puzzle", emoji:"🧩", desc:"Mix colored springs to craft fruit juices in this matching puzzle game. Play this game for free online on your desktop, iOS, or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/juice-jam-playgama/big-preview/162349efd7b94074b95e8e83a611a0f1_og.jpg"},
  
      {slug:"nubiki-puzzle-heads-playgama", name:"Nubiki Puzzle Heads", cat:"Puzzle", emoji:"🧩", desc:"Collect characters and arrange them on shelves to advance through unique levels. This puzzle game is playable online for free on both mobile and desktop devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/nubiki-puzzle-heads-playgama/big-preview/82db3499def148baa5cfb7eebe9338c5_og.jpg"},
  
      {slug:"funky-zoombie-survival-playgama", name:"Funky Zoombie Survival", cat:"Shooting", emoji:"🧟", desc:"Navigate through zombie-infested levels and collect resources in this shooting game. Play this title online for free on your desktop, iOS, or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/funky-zoombie-survival-playgama/big-preview/6f2bf63b641e474fac059fc2805b39de_og.jpg"},
  
      {slug:"serpent-tracker-playgama", name:"Serpent Tracker", cat:"IO", emoji:"🐍", desc:"Navigate your snake to collect food and grow in this modern take on the classic snake game. Play this free online game on your desktop or mobile device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/serpent-tracker-playgama/big-preview/2422b5875745424cabb9c1125f3be32d_og.jpg"},
  
      {slug:"digit-press-playgama", name:"Digit Press", cat:"Arcade", emoji:"🎮", desc:"Boost special doors and earn rewards to enhance your skills in Digit Press. This idle game is free to play online on mobile and desktop devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/digit-press-playgama/big-preview/87439ce341b34b2b9be676be8a2a7e78_og.jpg"},
  
      {slug:"button-push-playgama", name:"Button Push!", cat:"Shooting", emoji:"🎯", desc:"Test your skills in Button Push! Swipe to move, collect upgrades, and shoot targets to earn points. This game is playable online for free on iOS, Android, and desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/button-push-playgama/big-preview/0047bd7314a448f4be67a836d3ed5d1b_og.jpg"},
  
      {slug:"wonderful-sponge-painting-playgama", name:"Wonderful Sponge Painting", cat:"Simulation", emoji:"🎨", desc:"Create unique artwork by decorating sponges to satisfy your clients. This creative business game is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/wonderful-sponge-painting-playgama/big-preview/fa5b54c8242144b0889b4d2b5b6c03e2_og.jpg"},
  
      {slug:"jetpack-rush-playgama", name:"Jetpack Rush", cat:"Arcade", emoji:"🚀", desc:"Sprint from aliens and dodge obstacles in this sci-fi running game. Play this title online for free on your desktop, Android, or iOS mobile device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/jetpack-rush-playgama/big-preview/980ae5b5599043ee859a851cbae5fe4e_og.jpg"},
  
      {slug:"bow-spin-playgama", name:"Bow Spin!", cat:"Shooting", emoji:"🎯", desc:"Test your archery skills by breaking jars with spinning bows in this shooting game. Play this online game for free on your desktop, Android, or iOS device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bow-spin-playgama/big-preview/699d13a899644bb89b4f0f2b99151f2f_og.jpg"},
  
      {slug:"jackie-playgama", name:"Jackie", cat:"Arcade", emoji:"🎮", desc:"Experience Jackie, a solo arcade shooter where you navigate obstacles and battle a final boss. This game is playable online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/jackie-playgama/big-preview/9d92626e80fc48f284eb20a23b2e6e53_og.jpg"},
  
      {slug:"age-wars-idle-playgama", name:"Age Wars Idle", cat:"Idle", emoji:"⚔️", desc:"Journey through different eras in Age Wars Idle. Collect weapons and defeat foes in this idle combat game. Play for free online on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/age-wars-idle-playgama/big-preview/61d5f986aa074277b8512e81e864d2cb_og.jpg"},
  
      {slug:"canoe-sprint-playgama", name:"Canoe Sprint", cat:"Sports", emoji:"🛶", desc:"Navigate lakes and waves in this simulation game. Collect team members to increase your speed. This game is playable online for free on iOS, Android, and desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/canoe-sprint-playgama/big-preview/3bdf6e0f6c7443aeb675a28592c22171_og.jpg"},
  
      {slug:"fruit-samurai-playgama", name:"Fruit Samurai", cat:"Puzzle", emoji:"🧩", desc:"Slice colorful fruits with precision in this puzzle game. Play Fruit Samurai online for free on your desktop, iOS, or Android device with no download required.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/fruit-samurai-playgama/big_preview/712f4d1a17854929896a11b008602a20_og.jpg"},
  
      {slug:"furry-puzzles-playgama", name:"Furry Puzzles", cat:"Puzzle", emoji:"🧩", desc:"Assemble charming images in Furry Puzzles by rearranging pieces. This matching game is playable online for free on desktop, Android, and iOS mobile devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/furry-puzzles-playgama/big_preview/c78f43f147cf48b99f869ee21ea1e646_og.jpg"},
  
  {slug:"onet-animals", name:"Onet Animals", cat:"Puzzle", emoji:"🧩", desc:"Match similar animal tiles in this relaxing puzzle game. Onet Animals is free to play online on desktop, iOS, and Android devices. Test your memory skills today.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/onet-animals/big-preview/f88d9f906002420ea4e9c161ae7dd4a0_og.jpg"},
  
      {slug:"akari", name:"Akari", cat:"Puzzle", emoji:"🧩", desc:"Solve light challenges in this 2D puzzle game. Akari is free to play online on desktop, iOS, and android devices with no downloads or registration required.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/akari/big_preview/94d40d8f973840038b35d82e26e1383a_og.jpg"},
  
      {slug:"lottery-gun-playgama", name:"Lottery Gun", cat:"Shooting", emoji:"🎯", desc:"Test your speed and skill in Lottery Gun. Collect ammo and boosts to hit targets and unlock weapons. This shooting game is free to play online on mobile and desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/lottery-gun-playgama/big-preview/7da236a252eb4cac9671180ddca5ba42_og.jpg"},
  
      {slug:"pop-rush-playgama", name:"Pop Rush", cat:"Puzzle", emoji:"🧩", desc:"Navigate through this interactive trivia game to collect balloons and avoid obstacles. Play this game online for free on your iOS, Android, or desktop device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/pop-rush-playgama/big-preview/aa71aa66d0bc48c79e8ae2f2d3eff96d_og.jpg"},
  
      {slug:"pokey-woman-playgama", name:"Pokey Woman", cat:"Arcade", emoji:"🎮", desc:"Help the character reach her boyfriend by stretching her legs in this interactive game. Play this free online game on your desktop, iOS, or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/pokey-woman-playgama/big-preview/a1ec19f1a9254c7ca3d49b18686a46fb_og.jpg"},
  
      {slug:"rope-shot-playgama", name:"Rope Shot", cat:"Shooting", emoji:"🎯", desc:"Master strategic shooting by launching ropes at doors to earn upgrades. This browser-based game is free to play online on desktop, Android, and iOS devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/rope-shot-playgama/big-preview/895c162e1f144897ac6de420b84684c7_og.jpg"},
  
      {slug:"yogaventure-playgama", name:"Yogaventure", cat:"Simulation", emoji:"🧘", desc:"Manage your own yoga studio in Yogaventure. This simulation game is free to play online on desktop, iOS, and Android devices. Expand your business and grow today.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/yogaventure-playgama/big-preview/3ca8289de96049f5b5ed00c3274b0b93_og.jpg"},
  
      {slug:"hair-shuffle-playgama", name:"Hair Shuffle", cat:"Simulation", emoji:"💇", desc:"Style the hair of twin characters in Hair Shuffle. This interactive hairdressing game is playable online for free on mobile devices and desktop computers.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/hair-shuffle-playgama/big-preview/e6e032cd1e6445cda0942e1eda4fcb75_og.jpg"},
  
      {slug:"bubble-shooter-party-playgama", name:"Bubble Shooter Party", cat:"Puzzle", emoji:"🫧", desc:"Match and pop colorful bubbles in this bubble shooter game. Earn combos and use boosters to clear levels. Play this game online for free on desktop and android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bubble-shooter-party-playgama/big_preview/9f6bb9d0baf4456b80d808d57e7df76a_og.jpg"},
  
      {slug:"balls-iawn", name:"Balls on the Lawn", cat:"Puzzle", emoji:"🧩", desc:"Sort balls across lawns to clear levels in this brain training puzzle game. It is free to play online on desktop, iOS, and Android devices with no download needed.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/balls-iawn/big-preview/7662062da9324429bb1c27352fb7869a_og.jpg"},
  
      {slug:"stickman-prison-and-love", name:"Stickman Prison and Love", cat:"Adventure", emoji:"🏃", desc:"Help Stickman escape prison in this adventure game. Make choices and use items to solve mysteries. This game is playable online for free on iOS, Android, and desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/stickman-prison-and-love/big-preview/82fb602c69324342a6211c90ee45a49d_og.jpg"},
  
      {slug:"swat-and-greens-vs-zombies", name:"SWAT and GREENS vs Zombies", cat:"Shooting", emoji:"🧟", desc:"Defend humanity from zombie waves in this strategy game. Equip unique weapons and upgrade your squad. Play this game online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/swat-and-greens-vs-zombies/big-preview/4364208977144e61bc0715d616301aa8_og.jpg"},
  
      {slug:"emerland-solitaire", name:"Emerland Solitaire", cat:"Puzzle", emoji:"🃏", desc:"Explore the magical world of Emerland in this card puzzle game. Solve levels with heroes to defeat the Dark Master. Play this game online for free on desktop and mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/emerland-solitaire/big-preview/a28ad092fa0846c2a837bfdbf4024a0d_og.jpg"},
  
      {slug:"brick-breaker-chipi-chipi-chapa-chapa", name:"Brick Breaker Chipi Chipi Chapa Chapa", cat:"Arcade", emoji:"🧱", desc:"Break bricks and collect power-ups while watching dancing cats in this skill game. Play this title online for free on your desktop, iOS, or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/brick-breaker-chipi-chipi-chapa-chapa/big-preview/03230d35380749f1a5c613af360e97a5_og.jpg"},
  
      {slug:"geek-escape-run-for-survival", name:"Geek Escape: Run for Survival", cat:"Arcade", emoji:"🏃", desc:"Control a hero racing against bullies in this arcade running game. Dodge obstacles and use items to survive. Play this game for free online on iOS, Android, and desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/geek-escape-run-for-survival/big-preview/2a9f591258334b4d975bfa46c5ca885a_og.jpg"},
  
      {slug:"ragdoll-show", name:"Ragdoll Show", cat:"Arcade", emoji:"🎮", desc:"Experience realistic physics in this casual puzzle game. Throw, break, and destroy ragdolls in a simulator playable online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/ragdoll-show/big_preview/70715990e1704fdcaaf08d46d0f0715e_og.jpg"},
  
      {slug:"mix-monsters-fun-merge", name:"Mix Monsters: Fun Merge", cat:"Puzzle", emoji:"🧩", desc:"Combine quirky characters to hatch unique monsters in this merge puzzle game. Play this title online for free on your desktop, iOS, or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/mix-monsters-fun-merge/big-preview/fa55bb9f0da6442b8fa34cb1c5cc3a1e_og.jpg"},
  
      {slug:"100-hidden-capybaras", name:"100 Hidden Capybaras", cat:"Puzzle", emoji:"🔍", desc:"Test your observation skills in this hidden object game. Find 100 adorable capybaras across beautiful locations. Play this game online for free on desktop and mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/100-hidden-capybaras/big-preview/476bbb5ac46e4db7a3187f52433ea06f_og.jpg"},
  
      {slug:"bunny-escape", name:"Bunny Escape", cat:"Adventure", emoji:"🐰", desc:"Help a bunny escape from traps by running, jumping, and attacking across various worlds. This adventure game is free to play online on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/bunny-escape/big-preview/d3155f84d7984285a6f4231e5d84fbf8_og.jpg"},
  
      {slug:"jailbreak-craft", name:"Jailbreak Craft", cat:"Adventure", emoji:"🔓", desc:"Help Stickman escape from prison using crafting skills in this 2D adventure. Play this game online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/jailbreak-craft/big-preview/aa2f5b03699b45ffae51745842ff3649_og.jpg"},
  
      {slug:"stickman-choosing-actions", name:"Stickman Choosing Actions", cat:"Adventure", emoji:"🏃", desc:"Navigate a puzzling world and solve mysteries in this adventure game. Help Stickman return home through your choices. Play this game online for free on iOS and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/stickman-choosing-actions/big-preview/a746bb1c829e4092a5c86b84bb21fedd_og.jpg"},
  
      {slug:"donutrun", name:"DonutRun", cat:"Arcade", emoji:"🍩", desc:"Navigate a dynamic character through colorful environments and challenging hurdles in this arcade adventure. Play this game online for free on desktop and mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/donutrun/big-preview/38e4fa7b3c9c40c38eb5e9eeabf06bcb_og.jpg"},
  
      {slug:"cosmo-puzzle", name:"Cosmo Puzzle", cat:"Puzzle", emoji:"🧩", desc:"Explore the Solar System with a robot in this puzzle game. Collect minerals in this free online game, accessible on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/cosmo-puzzle/big_preview/85b35cde313b4968a7bff29133acdac6_og.jpg"},
  
      {slug:"fennec-the-fox-clicker-adventure", name:"Fennec The Fox: Clicker Adventure", cat:"Idle", emoji:"🦊", desc:"Guide Fennec the Fox from the desert to the cosmos in this idle clicker. Upgrade abilities and evolve. Play this game online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/fennec-the-fox-clicker-adventure/big-preview/43953dc7d66349f1b610d122a6b29c15_og.jpg"},
  
      {slug:"choose-a-stickman", name:"Choose a Stickman", cat:"Puzzle", emoji:"🧩", desc:"Help Stickman navigate through worlds after a black hole incident in this puzzle game. Play this free online adventure on your iOS or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/choose-a-stickman/big-preview/b12514e346574486b2458430b348b34a_og.jpg"},
  
      {slug:"stickman-santa", name:"Stickman Santa", cat:"Adventure", emoji:"🎅", desc:"Help Santa recover stolen gifts from a mischievous stickman in this adventure. Play this game for free online on desktop, iOS, and Android devices without downloads.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/stickman-santa/big-preview/92a11f66450a465fafb96d47d672ff6f_og.jpg"},
  
      {slug:"accurate-shot", name:"Accurate Shot", cat:"Shooting", emoji:"🎯", desc:"Test your precision in this sniper shooting game. Hit targets and navigate obstacles in this free online game available on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/accurate-shot/big_preview/0f40e99dd7ce409cae6c5db7ed7e89a8_og.jpg"},
  
      {slug:"event-alchemy-mix-and-discover", name:"Event Alchemy: Mix and Discover", cat:"Puzzle", emoji:"🧪", desc:"Merge basic elements to create new items and solve puzzles in this strategy game. Play this interactive experience for free online on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/event-alchemy-mix-and-discover/big-preview/fab835feefe54e4dbf5d227153eada9e_og.jpg"},
  
      {slug:"merry-christmas-stickman", name:"Merry Christmas Stickman", cat:"Adventure", emoji:"🎄", desc:"Help Stickman escape prison during the holidays using a mysterious package. This adventure game is free to play online on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/merry-christmas-stickman/big-preview/7e6b8d475659445ebeb6a724ec2a0465_og.jpg"},
  
      {slug:"stickman-punishment", name:"Stickman Punishment", cat:"Adventure", emoji:"🏃", desc:"Morph into different shapes to defeat enemies in this adventure. Experience a story of betrayal and revenge for free online on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/stickman-punishment/big-preview/4ebb8ce1869c4bf9b73d5c5f0f06f538_og.jpg"},
  
      {slug:"stickman-jailbreak", name:"Stickman Jailbreak", cat:"Adventure", emoji:"🔓", desc:"Help Stickman escape prison in this interactive adventure. Make strategic choices to find the right path. Play this game online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/stickman-jailbreak/big-preview/fe01e2f6611048df8843bd63d3427a4b_og.jpg"},
  
      {slug:"cucumber-a-fun-choice", name:"Cucumber: A Fun Choice", cat:"Adventure", emoji:"🥒", desc:"Navigate Cucumber Guy through various challenges in this animated adventure. This game is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/cucumber-a-fun-choice/big-preview/4bb7375370684eebb6bcd2b503c25d2e_og.jpg"},
  
      {slug:"build-a-bridge-7054-1", name:"Create a Bridge", cat:"Puzzle", emoji:"🌉", desc:"Construct pathways to traverse platforms in this puzzle game. Test your skills online for free on desktop, iOS, and Android devices. How far can you reach?.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/build-a-bridge-7054-1/big_preview/193455b70f7c40d2b6377f79135138bc_og.jpg"},
  
      {slug:"hunter-evil-spirits", name:"Hunter Evil Spirits", cat:"Adventure", emoji:"👻", desc:"Embark on quests and battle monsters in this fantasy adventure. Hunter evil spirits is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/hunter-evil-spirits/big-preview/c9d2eb36d6614a29b025dbe24984b6e8_og.jpg"},
  
      {slug:"my-town-home-family-playhouse", name:"My Town Home: Family Playhouse", cat:"Simulation", emoji:"🏠", desc:"Explore a two-story house, cook, and garden in this interactive dollhouse game. Play for free online on your phone or computer and create your own family stories.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/my-town-home-family-playhouse/big_preview/7cfc3b9750e84aceb634888d9518f8d3_og.jpg"},
  
      {slug:"parking-master-urban-challenges-2a9f-1", name:"Parking Master: Urban Challenges", cat:"Racing", emoji:"🚗", desc:"Master your parking skills in this 3D driving simulation. Navigate complex city environments on your desktop. This game is playable online and free to enjoy.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/parking-master-urban-challenges-2a9f-1/big-preview/62e4fb06138e418cbb748d84b90206d8_og.jpg"},
  
      {slug:"crazy-bus-station", name:"Crazy Bus Station", cat:"Puzzle", emoji:"🚌", desc:"Solve parking puzzles by matching passengers to vehicles in this colorful game. Play online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/crazy-bus-station/big-preview/dcac85d3baf340ae913c960da0b108de_og.jpg"},
  
      {slug:"we-not-survive-d862-1", name:"We Not Survive", cat:"Strategy", emoji:"🧟", desc:"Defend your base from waves of undead in this survival tower defense game. Upgrade weapons and unlock skills online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/we-not-survive-d862-1/big-preview/a207d85789084064877d97d1ebc19502_og.jpg"},
  
      {slug:"makeup-fruits", name:"Makeup Fruits", cat:"Simulation", emoji:"💄", desc:"Transform fruits into beauty icons with makeup and accessories in this creative game. Play online for free on desktop, Android, and iOS devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/makeup-fruits/big-preview/519824d518354d949869afe27db87784_og.jpg"},
  
      {slug:"tsunami-race", name:"Tsunami Race", cat:"Racing", emoji:"🌊", desc:"Race against a tsunami in this multiplayer adventure. Navigate obstacles and water slides on iOS, Android, and desktop. Play this online game for free.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/tsunami-race/big-preview/a29ab0a0bcbd44fb998df559be980c15_og.jpg"},
  
      {slug:"emilys-hotel-solitaire", name:"Emily's Hotel Solitaire", cat:"Card", emoji:"🃏", desc:"Build a tropical hotel by mastering solitaire levels. This card game is free to play online on desktop, Android, and iOS devices. Decorate your resort today.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/emilys-hotel-solitaire/big-preview/678be1f9573a468bacf9d142c38b81e5_og.jpg"},
  
      {slug:"penalty-challenge-64c5-1", name:"Penalty Challenge", cat:"Sports", emoji:"⚽", desc:"Compete as a striker or goalkeeper in this sports game. Play online for free on desktop, iOS, and Android devices against AI or global players to climb rankings.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/penalty-challenge-64c5-1/big-preview/ab224b676a9f450a9d9fe5d3ec051ff1_og.jpg"},
  
      {slug:"guess-monster-voice", name:"Guess Monster Voice", cat:"Puzzle", emoji:"👾", desc:"Identify legendary creatures by their unique sounds in this educational guessing game. Play this challenge online for free on your mobile or desktop device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/guess-monster-voice/big-preview/4e7d21bfc1604902be48da2cf4a2fd7e_og.jpg"},
  
      {slug:"tile-farm-story", name:"Tile Farm Story", cat:"Puzzle", emoji:"🀄", desc:"Master mahjong-inspired matching puzzles in Tile Farm Story. Collect chips across hundreds of levels on your desktop, Android, or iOS device. Play online for free.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/tile-farm-story/big-preview/874d41e29f6646f98d3ce977a2eddbf7_og.jpg"},
  
      {slug:"angry-checkers-11c2-1", name:"Angry Checkers", cat:"Board", emoji:"♟️", desc:"Challenge opponents in this physics-based board game. Play Angry Checkers online for free on desktop, iOS, and Android devices with single and multiplayer modes.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/angry-checkers-11c2-1/big-preview/0a80138339a24a849a649de481d57c33_og.jpg"},
  
      {slug:"strategy-of-war-tanks-and-helicopters", name:"Strategy of War: Tanks and Helicopters", cat:"Strategy", emoji:"🪖", desc:"Lead forces to seize enemy strongholds in this tactical strategy game. Play online for free on desktop, iOS, and android devices with no registration required.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/strategy-of-war-tanks-and-helicopters/big-preview/32d3acf58626440eae61337d6af23f44_og.jpg"},
  
      {slug:"anime-dress-playgama", name:"Dress Up Anime Girl", cat:"Simulation", emoji:"👗", desc:"Create unique anime characters with millions of style combinations. This creative dress up game is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/anime-dress-playgama/big-preview/3f82f8b44bfb469583b5b11cbf1124db_og.jpg"},
  
      {slug:"musketeers-gunpowder-vs-steel", name:"Musketeers Gunpowder vs Steel", cat:"Strategy", emoji:"⚔️", desc:"Command soldiers and make tactical choices in this 17th-century strategy game. Experience this battle simulation online for free on iOS, Android, and desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/musketeers-gunpowder-vs-steel/big-preview/78dd34b4280e4fa291e3e558c24d23a4_og.jpg"},
  
      {slug:"find-part-in-lovestory", name:"Find Part in Love Story", cat:"Puzzle", emoji:"🔍", desc:"Solve puzzles and uncover hidden objects in this romantic adventure. Play this game online for free on your desktop, Android, or iOS device to help the couple.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/find-part-in-lovestory/big-preview/1f6574da94004f5e8a8dc96833541596_og.jpg"},
  
      {slug:"merge-combo", name:"Merge Combo", cat:"Puzzle", emoji:"🧩", desc:"Merge identical blocks to earn points and create combos in this logic puzzle. This game is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/merge-combo/big-preview/452967583665432ba4f4f18ed974375d_og.jpg"},
  
      {slug:"monster-merge-legends-alive", name:"Monster Merge: Legends Alive", cat:"Puzzle", emoji:"👹", desc:"Combine mythical creatures in this merge puzzle game. Play online for free on desktop and Android devices by dropping identical monsters to score points.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/monster-merge-legends-alive/big-preview/28aaf1a0b0c144b3bff4dcc283f06e4b_og.jpg"},
  
      {slug:"color-fall-de4d-1", name:"Color Fall", cat:"Puzzle", emoji:"🎨", desc:"Solve puzzles by sliding pins to match colors and avoid black liquid. This game is playable online for free on Android and desktop devices with no download required.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/color-fall-de4d-1/big-preview/27df35b8b24e4e0c965320f5e5827d4a_og.jpg"},
  
      {slug:"nubik-courier-open-world", name:"Nubik Courier: Open World", cat:"Racing", emoji:"🍕", desc:"Become a pizza courier in this open world driving game. Navigate city streets and switch vehicles to complete deliveries. Play online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/nubik-courier-open-world/big-preview/a833b2538843435f8f217b5509069766_og.jpg"},
  
      {slug:"hide-the-monster-choose-pose", name:"Hide the Monster: Choose Pose", cat:"Puzzle", emoji:"👻", desc:"Solve puzzles by choosing poses to hide monsters from danger. This online game is free to play on desktop, iOS, and Android devices. Test your logic and speed.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/hide-the-monster-choose-pose/big_preview/0a1fb19612b7433bb20063d32a2ba640_og.jpg"},
  
      {slug:"palkovil-the-way-home", name:"Palkovil: The Way Home", cat:"Adventure", emoji:"🎄", desc:"Explore a laboratory, solve riddles, and collect gifts to save the holiday in this adventure. Play this game online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/palkovil-the-way-home/big-preview/c6df9807dce843fc8c4ef44be506a019_og.jpg"},
  
      {slug:"monster-slayer-merge--survive", name:"Monster Slayer: Merge & Survive", cat:"Strategy", emoji:"🗡️", desc:"Merge items to craft weapons and potions to defeat enemies in this dungeon crawler. Play this fantasy game for free online on your desktop, Android, or iOS device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/monster-slayer-merge--survive/big-preview/b5eb97c3ca9f4669907d4f589c4dc7b1_og.jpg"},
  
      {slug:"fit-master-3d", name:"Fit Master 3D", cat:"Puzzle", emoji:"🍔", desc:"Arrange food items into matching boxes in this puzzle game. Fit Master 3D is playable online for free on desktop, iOS, and Android devices with no downloads.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/fit-master-3d/big-preview/4484162381c246ddb67e61114fb16797_og.jpg"},
  
      {slug:"screw-color-puzzle", name:"Screw Color Puzzle", cat:"Puzzle", emoji:"🔩", desc:"Test your skills in this puzzle game by matching screws to their corresponding colors. This free game is playable online on your desktop or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/screw-color-puzzle/big-preview/a66804b739d140a7968738e68c4ee265_og.jpg"},
  
      {slug:"rift-of-hell--demons-war-44e4-1", name:"Rift of Hell: Demons War", cat:"Shooting", emoji:"🔥", desc:"Face waves of demons in this fast-paced shooting game. Equip powerful weapons, upgrade abilities, and collect gold on desktop. Play online for free.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/rift-of-hell--demons-war-44e4-1/big-preview/c70c9569986a4614a982695e102e2469_og.jpg"},
  
      {slug:"spider-evolution", name:"Spider Evolution", cat:"Arcade", emoji:"🕷️", desc:"Evolve from a tiny spider into a powerful creature in this arcade game. Play this free online experience on your desktop computer with no downloads required.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/spider-evolution/big-preview/38f1b69f01334fe285f02253efd3ad6e_og.jpg"},
  
      {slug:"tank-fury-boss-battle-2d", name:"Tank Fury: Boss Battle 2D", cat:"Shooting", emoji:"💥", desc:"Control powerful tanks and upgrade your weapons to defeat formidable bosses. This shooting game is free to play online on your desktop, Android, or iOS device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/tank-fury-boss-battle-2d/big-preview/77917cbaf2cf43b8b9c3350d0328e1e3_og.jpg"},
  
      {slug:"arkanoid-for-painters-08c5-1", name:"Arkanoid For Painters", cat:"Arcade", emoji:"🎨", desc:"Draw barriers to control the ball and clear blocks in this creative game. Play this title for free online on your desktop, iOS, or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/arkanoid-for-painters-08c5-1/big-preview/85be99c4edcc4478afaa60a77361cd97_og.jpg"},
  
      {slug:"flag-puzzle-jam-collect-flags", name:"Flag Puzzle Jam", cat:"Puzzle", emoji:"🚩", desc:"Solve puzzles and collect national symbols in Flag Puzzle Jam. This free online game is playable on desktop, iOS, and Android devices for a relaxing experience.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/flag-puzzle-jam-collect-flags/big-preview/8ad3c03cdc444ba8a648a4fbfdf261d5_og.jpg"},
  
      {slug:"delete-part-in-lovestory", name:"Delete Part in LoveStory", cat:"Puzzle", emoji:"💔", desc:"Solve creative story puzzles by erasing parts of the image to reveal hidden solutions. This game is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/delete-part-in-lovestory/big-preview/22e5296074cc4b969fbca598ab327738_og.jpg"},
  
      {slug:"stickman-jailbreak-story-playgama", name:"Stickman: Jailbreak Story", cat:"Puzzle", emoji:"🔓", desc:"Solve puzzles and outsmart guards to escape prison in this interactive story game. Play this 2D game online for free on your desktop, iOS, or Android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/stickman-jailbreak-story-playgama/big-preview/8622059e43de449f939e1b939d3a2825_og.jpg"},
  
      {slug:"finger-soccer-tournament", name:"Finger Soccer Tournament", cat:"Sports", emoji:"⚽", desc:"Compete in a multiplayer soccer match by picking your team to outscore opponents. This game is playable online for free on desktop, Android, and iOS devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/finger-soccer-tournament/big-preview/3e81c2705f264fc7b0f9a4434e1307ae_og.jpg"},
  
      {slug:"dop-stickman-jailbreak", name:"Dop Stickman Jailbreak", cat:"Puzzle", emoji:"✏️", desc:"Solve creative puzzles and draw missing parts to help the stickman escape prison. This brain-training game is free to play online on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/dop-stickman-jailbreak/big-preview/92950847737a47ec9296291501f5c748_og.jpg"},
  
      {slug:"grukkle-onslaught", name:"Grukkle Onslaught", cat:"Strategy", emoji:"🏰", desc:"Defend the blue portal against waves of enemies in Grukkle Onslaught. This tower defense game is playable online for free on desktop and android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/grukkle-onslaught/big-preview/de73b9f57fe24c17b72ea99b2f081058_og.jpg"},
  
      {slug:"demolition-derby-derby", name:"Demolition Derby Derby", cat:"Arcade", emoji:"🧨", desc:"Decimate buildings and statues by tossing dynamite and crashing rocks in this destruction game. Play this title online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/demolition-derby-derby/big_preview/b66045b7eae04d98adeefdaa9e3e1ce5_og.jpg"},
  
      {slug:"super-merge-mania-d231-1", name:"Super Merge Mania", cat:"Puzzle", emoji:"🧩", desc:"Combine pieces strategically in this merge puzzle game. Play online for free on iOS, Android, or desktop. Race against time to score points before the glass fills.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/super-merge-mania-d231-1/big-preview/f63edd1be43249f29213f79d1c2b81cc_og.jpg"},
  
      {slug:"pigsbirds", name:"Pigs & Birds", cat:"Puzzle", emoji:"🐦", desc:"Solve puzzles by using birds and bombs to defeat pigs in this interactive game. Play this title online for free on your desktop or android device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/pigsbirds/big-preview/4554928205fe49b3a86ab932382d3377_og.jpg"},
  
      {slug:"snow-chaos", name:"Snow Chaos", cat:"Shooting", emoji:"❄️", desc:"Defend Christmas from Viking snowmen in this puzzle game. Melt defenses and grow your tree. Play this game for free online on iOS, Android, and desktop devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/snow-chaos/big-preview/13c4c61dd98b492f97136dcace7db468_og.jpg"},
  
      {slug:"geometry-fresh", name:"Geometry Fresh", cat:"Puzzle", emoji:"📐", desc:"Test your geometry skills in this educational puzzle game. Answer math questions within 60 seconds. Play this game online for free on iOS, Android, and desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/geometry-fresh/big-preview/b512c97b0d024a43941ebd58e9098614_og.jpg"},
  
      {slug:"halloween-remembers-playgama", name:"Halloween Remembers", cat:"Puzzle", emoji:"🎃", desc:"Test your memory in this puzzle game by clicking or tapping pumpkins in the correct sequence. Play this game online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/halloween-remembers-playgama/big-preview/0c1506465fdc4e9295862e15f5e442f3_og.jpg"},
  
      {slug:"hand-aimer", name:"Hand Aimer", cat:"Arcade", emoji:"🎯", desc:"Test your accuracy in this online puzzle game. Aim and shoot the ball at targets to earn points. Play for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/hand-aimer/big-preview/6e34d6a2d9424d928c3e290ae6fb301d_og.jpg"},
  
      {slug:"rat-arena", name:"Rat Arena", cat:"Action", emoji:"🐀", desc:"Battle a tough rat enemy in a challenging maze using weapons and strategy. This action-oriented survival game is playable online for free on desktop browsers.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/rat-arena/big-preview/4d762fa66db04da69913f14f63f3bb83_og.jpg"},
  
      {slug:"blob-adventures", name:"Blob Adventures", cat:"Arcade", emoji:"🟢", desc:"Test your agility and jumping skills in Blob Adventures. Navigate through hazardous levels in this side-scrolling game. Play online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/blob-adventures/big-preview/308c1a2d639f4871aa7614a8ed9cbeb7_og.jpg"},
  
      {slug:"fairy-wingerella", name:"Fairy Wingerella", cat:"Arcade", emoji:"🧚", desc:"Explore magical skies and master flight in this arcade game. Join the fairy Wingerella on her quest. Play online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/fairy-wingerella/big-preview/60f36837b9614e6b93acba6430eee832_og.jpg"},
  
      {slug:"sound-guess-playgama", name:"Sound Guess", cat:"Puzzle", emoji:"🔊", desc:"Test your auditory recognition skills in this interactive puzzle game. Identify sounds from common items and animals. Play this game online for free on desktop or mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/sound-guess-playgama/big_preview/3413372f9d1b4b9695bc423be4f115dd_og.jpg"},
  
      {slug:"tower-merge-defense", name:"Tower Merge Defense", cat:"Strategy", emoji:"🗼", desc:"Build powerful towers by linking matching colored pieces to defeat enemy waves. This strategic tower defense game is playable online for free on desktop and mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/tower-merge-defense/big-preview/90f92ab7ec5c415aa53d0e72a83d0fb1_og.jpg"},
  
      {slug:"screw-out-jam-puzzle-4850-1", name:"Screw Out Jam Puzzle", cat:"Puzzle", emoji:"🔩", desc:"Solve complex nut and bolt mazes across 1000 levels. This puzzle game is playable online for free on your desktop, Android, or iOS mobile device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/screw-out-jam-puzzle-4850-1/big-preview/1b4bf0000caa49f890af6c5b38c36e90_og.jpg"},
  
      {slug:"ragdoll-crashtest-throw-and-break", name:"Ragdoll Crash-Test", cat:"Puzzle", emoji:"🧸", desc:"Experience ragdoll physics in this destruction puzzle game. Throw and smash your stickman against objects. Play this game online for free on desktop and mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/ragdoll-crashtest-throw-and-break/big-preview/806817717e62466a83cb4377d0fa92eb_og.jpg"},
  
      {slug:"draw-or-delete-lovestory", name:"Draw or Delete LoveStory", cat:"Puzzle", emoji:"💔", desc:"Solve mysteries as a detective in Draw or Delete LoveStory. Manipulate scenes by drawing or deleting elements. Play this game online for free on desktop and mobile.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/draw-or-delete-lovestory/big-preview/ccfdc2eb1a6f4883897942c579434ad7_og.jpg"},
  
      {slug:"physics-knife", name:"Physics Knife", cat:"Arcade", emoji:"🔪", desc:"Master realistic knife handling and test your accuracy in this skill game. Physics Knife is playable online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/physics-knife/big-preview/872260d26d2e4c2ead712816ef22c106_og.jpg"},
  
      {slug:"kitty-spot-the-differences", name:"Kitty Spot The Differences", cat:"Puzzle", emoji:"🐱", desc:"Sharpen your eye for detail in this puzzle game. Play online for free on desktop, iOS, or Android. Challenge friends or a robot in single and multiplayer modes.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/kitty-spot-the-differences/big_preview/d18510e956304d5f810bee0245edf36d_og.jpg"},
  
      {slug:"tanking-tanks-playgama", name:"Tanking Tanks", cat:"Shooting", emoji:"💥", desc:"Command your tank in strategic battles against opponents on challenging terrains. This shooting game is free to play online on desktop with no downloads required.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/tanking-tanks-playgama/big-preview/161c170c36344257885afc027a104de2_og.jpg"},
  
      {slug:"ouija-voices", name:"Ouija Voices", cat:"Puzzle", emoji:"👻", desc:"Communicate with spirits using a mystical board in this supernatural puzzle game. Ouija Voices is playable online for free on desktop browsers.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/ouija-voices/big-preview/bb0aed3dbd304c8797a445af45ed553f_og.jpg"},
  
      {slug:"stickman-dorm", name:"Stickman Dorm", cat:"Puzzle", emoji:"🧩", desc:"Solve puzzles and outsmart enemies in this fast-paced escape adventure. Play Stickman Dorm online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/stickman-dorm/big_preview/200c48befe554781a39cb0f200179d0f_og.jpg"},
  
      {slug:"combat-balls", name:"Combat Balls", cat:"Strategy", emoji:"⚔️", desc:"Lead a team of combat spheres against rebels in this strategy game. Upgrade your squad and tackle missions online for free on desktop, Android, and iOS devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/combat-balls/big-preview/9cc7ea7ac4a646c3b0bea322442d7ccf_og.jpg"},
  
      {slug:"find-the-ghost-cat", name:"Find the Ghost Cat", cat:"Puzzle", emoji:"🔍", desc:"Discover invisible ghost cats in this hidden object game. Test your observation skills online for free on desktop, iOS, and android devices without downloads.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/find-the-ghost-cat/big-preview/ab3c7c1decb64843a5706f406abe72e7_og.jpg"},
  
      {slug:"split-shot-ball-adventure", name:"Split Shot: Ball Adventure", cat:"Arcade", emoji:"🎱", desc:"Navigate a cosmic field in this adventure game. Drag to collect stars and avoid spikes. Play this game online for free on desktop, iOS, and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/split-shot-ball-adventure/big-preview/ebac933403314635a1fad9e5b26ca638_og.jpg"},
  
      {slug:"merge-planets", name:"Merge Planets", cat:"Puzzle", emoji:"🪐", desc:"Merge stars and planets to expand your galaxy in this puzzle game. Play this free online game on your desktop or Android device and master your cosmic strategy.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/merge-planets/big-preview/490f56e975ae41a7807b640a6b3f707b_og.jpg"},
  
      {slug:"penguin-bonanza", name:"Penguin Bonanza", cat:"Puzzle", emoji:"🐧", desc:"Strategically combine cute penguins in this merge puzzle game. Unlock new characters and collect coins in this free online game for mobile and desktop devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/penguin-bonanza/big-preview/5230a28ad43841299d564ea0ac4c1e90_og.jpg"},
  
      {slug:"dop2-jailbreak-playgama", name:"DOP2 Jailbreak", cat:"Puzzle", emoji:"✏️", desc:"Erase parts of the picture to help the Stickman escape prison in this puzzle game. Play this logical challenge online for free on desktop, iOS, and Android.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/dop2-jailbreak-playgama/big-preview/f57c303bff274c70b48016b68afdec0e_og.jpg"},
  
      {slug:"connect-emoji-3c9c-1", name:"Connect Emoji", cat:"Puzzle", emoji:"😀", desc:"Solve logical challenges by matching emojis in this relaxing puzzle game. Play online for free on your desktop, iOS, or Android device to test your observation skills.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/connect-emoji-3c9c-1/big-preview/307ff11a5c2845758916579366c47687_og.jpg"},
  
      {slug:"car-derby-arena", name:"Car Derby Arena", cat:"Racing", emoji:"🏎️", desc:"Customize vehicles and dominate in Car Derby Arena. Adjust gravity and weather in this free online driving game, playable on desktop, Android, and iOS devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/car-derby-arena/big-preview/b912a4b485e24da89d51c4b0b07c5f8c_og.jpg"},
  
      {slug:"chupas-adventure-d7c9-1", name:"Chupa's Adventure", cat:"Adventure", emoji:"🌟", desc:"Guide Chupa the cat through enchanting worlds and solve puzzles in this adventure game. Play this title online for free on your desktop, Android, or iOS device.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/chupas-adventure-d7c9-1/big-preview/da07f59d30ae444fbf2ba0f9f780b536_og.jpg"},
  
      {slug:"memory-wars", name:"Memory Wars", cat:"Card", emoji:"🃏", desc:"Challenge opponents in Memory Wars, a tactical card game where you match cards to defeat unique enemies. Play this brain-training game online for free on mobile and desktop.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/memory-wars/big-preview/2cbc5d7914d5437a9d14a04ceb780bb9_og.jpg"},
  
      {slug:"gift-unlock", name:"Gift Unlock", cat:"Puzzle", emoji:"🎁", desc:"Solve challenging puzzles by moving boxes to clear a path for gifts. This brain-training game is playable online for free on both desktop and Android devices.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/gift-unlock/big_preview/630f67e7aa7c44a883cb02684bdc4c53_og.jpg"},
  
      {slug:"funnyballs-2048", name:"Funny Balls 2048", cat:"Puzzle", emoji:"🎲", desc:"Merge bouncing balls to increase their values in this physics-based puzzle. Play this game online for free on your desktop, iOS, or Android device in your browser.", license:"Playgama", source:"Playgama", thumb:"https://static.playgama.com/p-img/pg/funnyballs-2048/big-preview/b10ec0e0015941229800a1f09b267c0e_og.jpg"},
  
      {slug:"gravity-flip", name:"Gravity Flip", cat:"Arcade", emoji:"🔄", desc:"Flip gravity and run forever: a tiny robot sprints across two surfaces — floor and ceiling — dodging spikes and gaps while grabbing stars. One button, endless danger. How far can you get?", license:"Original", source:"AIFly Games", thumb:"/assets/thumbs/gravity-flip.jpg"},
  
      {slug:"deep-sea-catch", name:"Deep Sea Catch", cat:"Arcade", emoji:"🎣", desc:"Steer a little fishing boat, drop the hook and reel in the catch: shallow fish are worth 10, deep fish 30, but old boots, tin cans and spiky pufferfish cost a life. Chain catches within 4 seconds to build your combo up to x5. 60 seconds on the clock — how big is your haul?", license:"Original", source:"AIFly Games", thumb:"/assets/thumbs/deep-sea-catch.jpg"},
  
      {slug:"crystal-cannon", name:"Crystal Cannon", cat:"Shooting", emoji:"🔮", desc:"Aim the brass cannon on the canyon cliff and shatter the crystals drifting through the twilight sky: big slow ones are worth 10, small fast ones 30, and a rare golden crystal pays 50. Chain hits within 4 seconds to build your combo up to x5 — but dark spiky bombs cost a life. 60 seconds on the clock, how many can you break?", license:"Original", source:"AIFly Games", thumb:"/assets/thumbs/crystal-cannon.jpg"},
  
      {slug:"pancake-tower", name:"Pancake Tower", cat:"Arcade", emoji:"🥞", desc:"Stack the tallest pancake tower in the diner: a fresh pancake slides back and forth on the spatula — drop it dead-centre for a PERFECT syrup bonus, or watch the overhang get trimmed away and your tower shrink. Three splats on the counter and breakfast is over. How high can you stack?", license:"Original", source:"AIFly Games", thumb:"/assets/thumbs/pancake-tower.jpg"},
  
      {slug:"potion-mix-lab", name:"Potion Mix Lab", cat:"Puzzle", emoji:"🧪", desc:"Mix the exact potion colour your customer ordered: add red, yellow and blue drops to your flask until it matches the ORDER flask and the drop count. Serve it right for bonus time and a streak multiplier — serve it wrong and you lose 8 seconds, but the hint arrows tell you which colour to fix. How many orders can you fill before the clock runs out?", license:"Original", source:"AIFly Games", thumb:"/assets/thumbs/potion-mix-lab.jpg"}
];
