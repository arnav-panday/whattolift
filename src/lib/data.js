export const PLAN = {
  1: { // Monday
    name: 'Push A', type: 'push', focus: 'Chest · Shoulders · Triceps · Core',
    exercises: [
      { id:'mon1', name:'Barbell Bench Press', sets:'4 × 5–8', rest:'2–3 min', start:'45 kg', avg:'60 kg', goal:'80 kg', cue:'3-second eccentric, arch slightly, drive feet into floor' },
      { id:'mon2', name:'Incline Dumbbell Press', sets:'4 × 8–12', rest:'90 sec', start:'17.5 kg DBs', avg:'25 kg DBs', goal:'30 kg DBs', cue:'30–45° incline, stretch at the bottom, squeeze at the top' },
      { id:'mon3', name:'Seated Dumbbell Shoulder Press', sets:'3 × 8–12', rest:'90 sec', start:'12.5 kg DBs', avg:'20 kg DBs', goal:'27.5 kg DBs', cue:'Neutral to pronated grip' },
      { id:'mon4', name:'Cable Lateral Raise', sets:'4 × 12–20', rest:'60 sec', start:'5 kg', avg:'7.5 kg', goal:'12.5 kg', cue:'Smooth pull, lead with the elbows' },
      { id:'mon5', name:'Cable Fly', sets:'3 × 12–15', rest:'60 sec', start:'7.5 kg/side', avg:'12.5 kg/side', goal:'17.5 kg/side', cue:'Arms slightly bent, feel the stretch, squeeze at centre' },
      { id:'mon6', name:'Rope Pushdown', sets:'3 × 10–15', rest:'60 sec', start:'25 kg', avg:'40 kg', goal:'55 kg', cue:'Lock elbows at sides, flare wrists out at bottom' },
      { id:'mon7', name:'Overhead Cable Triceps Extension', sets:'3 × 10–15', rest:'60 sec', start:'20 kg', avg:'35 kg', goal:'50 kg', cue:'Fully stretch overhead, elbows close to head' },
      { id:'mon8', name:'🎯 Ab Wheel Rollout', sets:'3 × 8–10', rest:'60 sec', start:'Knees, roll halfway', avg:'Knees, full extension', goal:'Full rollout from feet', cue:'Roll out until back flat, pull back with abs not arms.', isCore: true },
      { id:'mon9', name:'🎯 Dead Bug', sets:'3 × 10/side', rest:'60 sec', start:'Slow reps, full control', avg:'Add resistance band', goal:'Band + 2 kg ankle weights', cue:'On back, arms up, legs 90°. Extend opposite arm + leg, lower back GLUED to floor.', isCore: true },
    ]
  },
  2: { // Tuesday
    name: 'Pull A', type: 'pull', focus: 'Back · Biceps · Rear Delts · Core',
    exercises: [
      { id:'tue1', name:'Pull-Ups', sets:'3 × AMRAP', rest:'2 min', start:'BW', avg:'BW + 5 kg', goal:'BW + 15 kg', cue:'Pull elbows to hips, full range of motion' },
      { id:'tue2', name:'Lat Pulldown', sets:'4 × 8–12', rest:'90 sec', start:'40 kg', avg:'55 kg', goal:'75 kg', cue:'Control the eccentric, stretch lats at the top' },
      { id:'tue3', name:'T-Bar Row', sets:'3 × 8–12', rest:'90 sec', start:'30 kg', avg:'50 kg', goal:'80 kg', cue:'Hinge at hips, keep back straight, squeeze shoulder blades' },
      { id:'tue4', name:'Single-Arm Cable Lat Pulldown', sets:'3 × 10–15', rest:'90 sec', start:'10 kg', avg:'15 kg', goal:'25 kg', cue:'Kneeling or seated, drive elbow down to hip' },
      { id:'tue5', name:'Rear Delt Fly', sets:'4 × 12–20', rest:'60 sec', start:'5 kg', avg:'10 kg', goal:'15 kg', cue:'Sweep out, don\'t pull back. Keep tension on rear delts' },
      { id:'tue6', name:'Incline Dumbbell Curl', sets:'3 × 8–12', rest:'60 sec', start:'10 kg DBs', avg:'15 kg DBs', goal:'20 kg DBs', cue:'Bench at 45°, let arms hang behind torso, full stretch' },
      { id:'tue7', name:'Hammer Curl', sets:'3 × 10–15', rest:'60 sec', start:'10 kg DBs', avg:'15 kg DBs', goal:'22.5 kg DBs', cue:'Neutral grip, squeeze brachialis' },
      { id:'tue8', name:'🎯 Reverse Crunch', sets:'3 × 15', rest:'60 sec', start:'Bodyweight, controlled', avg:'Slow 3-sec eccentric', goal:'Add 2 kg ankle weights', cue:'Lie flat, bring knees to chest, lift hips off the ground at the top.', isCore: true },
      { id:'tue9', name:'🎯 Hollow Body Hold', sets:'3 × 20–30 sec', rest:'60 sec', start:'20 sec hold', avg:'30 sec solid hold', goal:'40 sec + arms fully extended', cue:'Arms overhead, legs straight, lower back PRESSED flat into floor.', isCore: true },
    ]
  },
  3: { // Wednesday
    name: 'Legs A', type: 'legs', focus: 'Quads · Hamstrings · Glutes · Calves',
    exercises: [
      { id:'wed1', name:'Back Squat', sets:'4 × 5–8', rest:'2–3 min', start:'40 kg', avg:'80 kg', goal:'120 kg', cue:'Hip crease below knee, brace before unracking' },
      { id:'wed2', name:'Bulgarian Split Squat', sets:'3 × 8–12', rest:'2 min', start:'10 kg DBs', avg:'20 kg DBs', goal:'30 kg DBs', cue:'Rear foot on bench, control the eccentric' },
      { id:'wed3', name:'Smith Machine Squat', sets:'3 × 10–12', rest:'90 sec', start:'40 kg', avg:'70 kg', goal:'110 kg', cue:'Heels slightly elevated if comfortable' },
      { id:'wed4', name:'Leg Extension', sets:'3 × 12–15', rest:'60 sec', start:'25 kg', avg:'45 kg', goal:'70 kg', cue:'Pause 1 sec at top, control the negative' },
      { id:'wed5', name:'Standing Calf Raise', sets:'4 × 10–15', rest:'60 sec', start:'20 kg', avg:'50 kg', goal:'90 kg', cue:'Full stretch at the bottom, pause at the top' },
      { id:'wed6', name:'🎯 Plank', sets:'3 × 30–90 sec', rest:'60 sec', start:'30 sec', avg:'60 sec', goal:'90 sec', cue:'Keep hips stable and body in a straight line.', isCore: true },
      { id:'wed7', name:'🎯 Dead Bug', sets:'3 × 10–15/side', rest:'60 sec', start:'10/side', avg:'12/side', goal:'15/side', cue:'Lower back glued to floor, extend opposite arm/leg.', isCore: true },
    ]
  },
  4: { // Thursday - REST
    name: 'Rest', type: 'rest',
    exercises: []
  },
  5: { // Friday
    name: 'Push B', type: 'push', focus: 'Chest · Shoulders · Triceps (Volume) · Core',
    exercises: [
      { id:'thu1', name:'Overhead Press', sets:'4 × 5–8', rest:'2–3 min', start:'30 kg', avg:'45 kg', goal:'60 kg', cue:'Brace core hard, bar travels in straight line' },
      { id:'thu2', name:'Incline Barbell / Smith Press', sets:'4 × 6–10', rest:'90 sec', start:'40 kg / 50 kg', avg:'55 kg / 70 kg', goal:'75 kg / 90 kg', cue:'Grip slightly narrower than flat bench, elbows at ~45°' },
      { id:'thu3', name:'Flat Dumbbell Press', sets:'3 × 8–12', rest:'90 sec', start:'20 kg DBs', avg:'27.5 kg DBs', goal:'35 kg DBs', cue:'Stretch at the bottom, drive up and squeeze' },
      { id:'thu4', name:'Cable Lateral Raise', sets:'5 × 12–20', rest:'60 sec', start:'5 kg', avg:'7.5 kg', goal:'12.5 kg', cue:'Smooth pull, lead with the elbows' },
      { id:'thu5', name:'Rear Delt Fly (Cable / DB)', sets:'4 × 12–20', rest:'60 sec', start:'5 kg', avg:'10 kg / 8–10 kg DBs', goal:'15 kg / 12.5–15 kg DBs', cue:'Squeeze rear delts, keep elbows slightly bent' },
      { id:'thu6', name:'Skull Crushers', sets:'3 × 8–12', rest:'90 sec', start:'15 kg', avg:'25 kg', goal:'35 kg', cue:'Bar to forehead or just behind, extend fully' },
      { id:'thu7', name:'Rope Pushdown', sets:'3 × 10–15', rest:'60 sec', start:'25 kg', avg:'40 kg', goal:'55 kg', cue:'Lock elbows at sides, flare wrists out at bottom' },
      { id:'thu8', name:'🎯 Hanging Knee Raise', sets:'3 × 12–15', rest:'60 sec', start:'Bent knees to chest', avg:'Legs straighter', goal:'Straight leg raises', cue:'Dead hang, pull knees to chest.', isCore: true },
      { id:'thu9', name:'🎯 Pallof Press', sets:'3 × 10/side', rest:'60 sec', start:'8–10 kg', avg:'14–16 kg', goal:'20–22 kg', cue:'Cable at chest height, press straight out and hold 2 sec.', isCore: true },
    ]
  },
  6: { // Saturday
    name: 'Pull B', type: 'pull', focus: 'Back · Biceps · Rear Delts (Volume)',
    exercises: [
      { id:'fri1', name:'T-Bar Row', sets:'4 × 6–10', rest:'2 min', start:'35 kg', avg:'55 kg', goal:'90 kg', cue:'Hinge at hips, keep back straight, squeeze shoulder blades' },
      { id:'fri2', name:'Wide-Grip Lat Pulldown', sets:'4 × 8–12', rest:'90 sec', start:'40 kg', avg:'55 kg', goal:'75 kg', cue:'Pull bar down to upper chest, retract scapula' },
      { id:'fri3', name:'Seated Cable Row', sets:'3 × 8–12', rest:'90 sec', start:'35 kg', avg:'50 kg', goal:'70 kg', cue:'Drive elbows behind you, squeeze mid-back' },
      { id:'fri4', name:'Rear Delt Fly', sets:'4 × 12–20', rest:'60 sec', start:'5 kg', avg:'10 kg', goal:'15 kg', cue:'Sweep out, don\'t pull back. Keep tension on rear delts' },
      { id:'fri5', name:'Preacher Curl', sets:'3 × 8–12', rest:'60 sec', start:'15 kg', avg:'25 kg', goal:'35 kg', cue:'Armpits snug against pad, full extension at bottom' },
      { id:'fri6', name:'Hammer Curl', sets:'3 × 10–15', rest:'60 sec', start:'10 kg DBs', avg:'15 kg DBs', goal:'22.5 kg DBs', cue:'Neutral grip, squeeze brachialis' },
      { id:'fri7', name:'Straight-Arm Pulldown', sets:'3 × 12–15', rest:'60 sec', start:'15 kg', avg:'25 kg', goal:'40 kg', cue:'Keep arms straight or slight bend, pull to hips' },
    ]
  },
  0: { // Sunday
    name: 'Legs B + Core', type: 'legs', focus: 'Hams · Glutes · Full Core Finisher',
    exercises: [
      { id:'sat1', name:'Romanian Deadlift', sets:'4 × 6–10', rest:'2 min', start:'40 kg', avg:'80 kg', goal:'120 kg', cue:'Hip hinge, soft knees, feel the hamstring stretch' },
      { id:'sat2', name:'Front Squat / Smith Squat', sets:'3 × 8–12', rest:'2 min', start:'30 kg', avg:'60 kg', goal:'90 kg', cue:'Upright torso, barbell resting on front delts' },
      { id:'sat3', name:'Lying Leg Curl', sets:'4 × 10–15', rest:'90 sec', start:'20 kg', avg:'40 kg', goal:'65 kg', cue:'Slow 3-sec eccentric, full squeeze at top' },
      { id:'sat4', name:'Walking Lunges', sets:'3 × 10–12/leg', rest:'90 sec', start:'10 kg DBs', avg:'20 kg DBs', goal:'30 kg DBs', cue:'Long stride, torso upright, front knee stable' },
      { id:'sat5', name:'Seated Calf Raise', sets:'4 × 12–20', rest:'60 sec', start:'20 kg', avg:'40 kg', goal:'70 kg', cue:'Soleus emphasis, full stretch at the bottom' },
      { id:'sat6', name:'🎯 Side Plank', sets:'3 × 30–90 sec/side', rest:'60 sec', start:'30 sec/side', avg:'60 sec/side', goal:'90 sec/side', cue:'Elbow stacked under shoulder, body in straight line.', isCore: true },
      { id:'sat7', name:'🎯 Hanging Leg Raise', sets:'3 × 8–15', rest:'60 sec', start:'8 reps', avg:'12 reps', goal:'15 reps', cue:'Dead hang, pull knees/legs to chest/bar without swinging.', isCore: true },
    ]
  }
};

export const PROGRESSION = {
  // MONDAY — Push A
  mon1: { type:'barbell_upper', increment:2.5, every:1,  unit:'kg' },
  mon2: { type:'db_compound',   increment:2.5, every:2,  unit:'kg DBs' },
  mon3: { type:'db_compound',   increment:2.5, every:2,  unit:'kg DBs' },
  mon4: { type:'cable',         increment:1.25,every:3,  unit:'kg' },
  mon5: { type:'cable',         increment:2.5, every:2,  unit:'kg/side' },
  mon6: { type:'cable',         increment:2.5, every:2,  unit:'kg' },
  mon7: { type:'cable',         increment:2.5, every:2,  unit:'kg' },
  mon8: { type:'core_bw',       increment:0,   every:0,  unit:'level' },
  mon9: { type:'core_bw',       increment:0,   every:0,  unit:'level' },
  // TUESDAY — Pull A
  tue1: { type:'barbell_lower', increment:5,   every:1,  unit:'kg' },
  tue2: { type:'bodyweight',    increment:2.5, every:2,  unit:'kg added' },
  tue3: { type:'cable',         increment:2.5, every:2,  unit:'kg' },
  tue4: { type:'db_compound',   increment:2,   every:2,  unit:'kg DB' },
  tue5: { type:'cable',         increment:2,   every:3,  unit:'kg' },
  tue6: { type:'db_isolation',  increment:1.5, every:2,  unit:'kg DBs' },
  tue7: { type:'db_isolation',  increment:1.5, every:2,  unit:'kg DBs' },
  tue8: { type:'core_bw',       increment:0,   every:0,  unit:'level' },
  tue9: { type:'core_bw',       increment:0,   every:0,  unit:'level' },
  // WEDNESDAY — Legs A
  wed1: { type:'barbell_lower', increment:5,   every:1,  unit:'kg' },
  wed2: { type:'barbell_lower', increment:2.5, every:1,  unit:'kg' },
  wed3: { type:'machine',       increment:10,  every:1,  unit:'kg' },
  wed4: { type:'machine',       increment:5,   every:2,  unit:'kg' },
  wed5: { type:'machine',       increment:5,   every:2,  unit:'kg' },
  wed6: { type:'db_compound',   increment:2,   every:2,  unit:'kg DBs' },
  wed7: { type:'machine',       increment:5,   every:2,  unit:'kg' },
  // FRIDAY — Push B
  thu1: { type:'barbell_upper', increment:2.5, every:1,  unit:'kg' },
  thu2: { type:'barbell_upper', increment:2.5, every:1,  unit:'kg' },
  thu3: { type:'db_compound',   increment:2.5, every:2,  unit:'kg DBs' },
  thu4: { type:'cable',         increment:1.25,every:3,  unit:'kg' },
  thu5: { type:'cable',         increment:2.5, every:2,  unit:'kg' },
  thu6: { type:'barbell_upper', increment:2.5, every:2,  unit:'kg' },
  thu7: { type:'cable',         increment:2.5, every:2,  unit:'kg' },
  thu8: { type:'core_bw',       increment:0,   every:0,  unit:'level' },
  thu9: { type:'core_weighted', increment:2,   every:3,  unit:'kg' },
  // SATURDAY — Pull B
  fri1: { type:'bodyweight',    increment:2.5, every:2,  unit:'kg added' },
  fri2: { type:'db_compound',   increment:2,   every:2,  unit:'kg DBs' },
  fri3: { type:'cable',         increment:2.5, every:2,  unit:'kg' },
  fri4: { type:'cable',         increment:2.5, every:2,  unit:'kg' },
  fri5: { type:'db_isolation',  increment:1,   every:3,  unit:'kg DBs' },
  fri6: { type:'db_isolation',  increment:1.5, every:2,  unit:'kg DBs' },
  fri7: { type:'cable',         increment:2,   every:2,  unit:'kg' },
  // SUNDAY — Legs B + Core
  sat1: { type:'machine',       increment:10,  every:1,  unit:'kg' },
  sat2: { type:'db_compound',   increment:2,   every:2,  unit:'kg DBs' },
  sat3: { type:'db_compound',   increment:2,   every:2,  unit:'kg DBs' },
  sat4: { type:'barbell_lower', increment:5,   every:1,  unit:'kg' },
  sat5: { type:'machine',       increment:5,   every:2,  unit:'kg' },
  sat6: { type:'core_bw',       increment:0,   every:0,  unit:'level' },
  sat7: { type:'core_weighted', increment:5,   every:3,  unit:'kg' },
  sat8: { type:'core_bw',       increment:0,   every:0,  unit:'level' },
};

export const CORE_LEVELS = {
  mon8: ['Knees, roll halfway out','Knees, full extension','Standing / feet (advanced)'],
  mon9: ['Slow controlled reps','Add resistance band','Band + ankle weights'],
  tue8: ['Controlled tempo','Slow 3-sec eccentric','Add 2 kg ankle weights'],
  tue9: ['20 sec hold','30 sec solid hold','40 sec arms extended'],
  thu8: ['Bent knees to chest','Straighter legs','Full straight-leg / toes to bar'],
  sat6: ['Bent knees, controlled','Straight legs to 90°','Toes to bar'],
  sat8: ['20 taps, hips stable','20 taps + feet narrower','20 taps + wrist weights'],
};

export const QUOTES = [
  "The body achieves what the mind believes.",
  "Every rep is a vote for the person you're becoming.",
  "Discipline is choosing between what you want now and what you want most.",
  "Show up. That's already more than most people do.",
  "Your only competition is yesterday's version of you.",
  "The iron never lies. Neither does the mirror.",
  "Progress, not perfection.",
  "Pain is temporary. The gains are permanent.",
  "You don't have to be great to start, but you have to start to be great.",
  "Make yourself proud.",
];

export function getWeekKey() {
  const now = new Date();
  const day = now.getDay();
  // Standardize week key to Monday start
  const monday = new Date(now);
  monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1));
  return `week_${monday.getFullYear()}_${monday.getMonth()}_${monday.getDate()}`;
}

export function getLastWeekKey() {
  const now = new Date();
  const day = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (day === 0 ? 6 : day - 1) - 7);
  return `week_${monday.getFullYear()}_${monday.getMonth()}_${monday.getDate()}`;
}
