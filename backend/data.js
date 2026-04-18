// backend/data.js - CORRECTED AND EXPANDED
const plans = {
  chest: {
    muscleName: "Chest (Pectorals)",
    workoutPlan: [
      {
        name: "Barbell Bench Press",
        description: "The primary mass builder for the chest. Lie on a flat bench, lower the bar to mid-chest, and press forcefully back up.",
        sets: 4,
        reps: "6-10",
        visualUrl: "https://homegymreview.co.uk/wp-content/uploads/exercises/11731101-Barbell-Incline-Wide-Reverse-grip-Bench-Press_Chest_max-scaled.jpg",
      },
      {
        name: "Incline Dumbbell Press",
        description: "Emphasizes the upper chest. Set a bench to a 30-45 degree incline. Press dumbbells up from your shoulders in a slight arc.",
        sets: 3,
        reps: "8-12",
        visualUrl: "https://www.bodybuildingmealplan.com/wp-content/uploads/Dumbbell-Incline-Bench-Press-scaled.jpg",
      },
      {
        name: "Dumbbell Flyes",
        description: "Isolates the chest by stretching and contracting the pectoral muscles. Lower dumbbells in a wide arc and squeeze them back up.",
        sets: 3,
        reps: "10-15",
        visualUrl: "https://www.gymguider.com/wp-content/uploads/2018/04/incline-dumbbell-flyes-exercise.jpg",
      },
    ],
    dietPlan: {
      goal: "Muscle Gain",
      summary: "A diet high in protein and complex carbs is crucial for repairing and building chest muscle tissue.",
      meals: { breakfast: "Oatmeal with whey protein, almonds, berries.", lunch: "Grilled chicken breast, quinoa, large green salad.", dinner: "Lean steak, sweet potatoes, steamed broccoli." },
    },
  },
  biceps: {
    muscleName: "Biceps",
    workoutPlan: [
      {
        name: "Barbell Curl",
        description: "The classic mass builder for biceps. Stand and hold a barbell with an underhand grip. Curl the bar up without swinging your body.",
        sets: 4,
        reps: "8-12",
        visualUrl: "https://s3.amazonaws.com/prod.skimble/assets/1816221/image_iphone.jpg",
      },
      {
        name: "Incline Dumbbell Curl",
        description: "Excellent for stretching the long head of the bicep. Sit on an incline bench and curl the dumbbells up, rotating your palms.",
        sets: 3,
        reps: "10-15",
        visualUrl: "https://weighttraining.guide/wp-content/uploads/2017/06/seated-dumbbell-wrist-curl-resized.png",
      },
      {
        name: "Hammer Curls",
        description: "Targets the brachialis muscle (under the bicep) and forearms. Hold dumbbells with palms facing each other and curl.",
        sets: 3,
        reps: "10-12 per arm",
        visualUrl: "https://tse3.mm.bing.net/th?id=OIP.71j_ncVKCW3AbY9PC9u2rAHaH6&pid=Api&P=0&h=180",
      },
    ],
    dietPlan: {
      goal: "Muscle Gain",
      summary: "Protein is key for arm muscle growth. Time a protein-rich meal or shake after your workout.",
      meals: { breakfast: "Scrambled eggs with whole-wheat toast.", lunch: "Tuna salad sandwich on whole wheat.", dinner: "Turkey meatballs with whole-wheat pasta." },
    },
  },
  triceps: {
    muscleName: "Triceps",
    workoutPlan: [
        {
            name: "Cable Pushdowns",
            description: "A great isolation movement to warm up the elbows and target all three heads of the triceps. Keep your elbows pinned to your sides.",
            sets: 4,
            reps: "10-15",
            visualUrl: "https://www.inspireusafoundation.org/wp-content/uploads/2023/03/v-bar-tricep-pushdown-benefits.png",
        },
        {
            name: "Skull Crushers (Lying Triceps Extensions)",
            description: "Targets the long head of the triceps. Lie on a bench and lower an EZ-bar or dumbbells towards your forehead, then extend back up.",
            sets: 3,
            reps: "8-12",
            visualUrl: "https://www.inspireusafoundation.org/wp-content/uploads/2022/03/barbell-lying-skullcrusher.png",
        }
    ],
    dietPlan: {
      goal: "Muscle Gain",
      summary: "Triceps make up about 2/3 of your upper arm mass, so training them is key for bigger arms.",
      meals: { breakfast: "Greek yogurt with nuts.", lunch: "Chicken salad.", dinner: "Pork chops with apple sauce." },
    }
  },
  shoulders: {
    muscleName: "Shoulders (Deltoids)",
    workoutPlan: [
      {
        name: "Overhead Press (OHP)",
        description: "The best compound lift for overall shoulder development. Press a barbell or dumbbells from your shoulders straight overhead.",
        sets: 4,
        reps: "6-10",
        visualUrl: "https://tse4.mm.bing.net/th?id=OIP.FHe35do5Ghcfn0VtbOBnDQHaFO&pid=Api&P=0&h=180",
      },
      {
        name: "Lateral Raises",
        description: "Isolates the side (lateral) deltoids to create a wider shoulder appearance. Use light dumbbells and strict form.",
        sets: 3,
        reps: "12-15",
        visualUrl: "https://tse4.mm.bing.net/th?id=OIP.gpMpUjwPvidL-I7Wn5a-_gHaDj&pid=Api&P=0&h=180",
      },
      {
        name: "Face Pulls",
        description: "Crucial for rear deltoid and upper back health. Use a rope on a cable machine and pull towards your face, keeping elbows high.",
        sets: 3,
        reps: "15-20",
        visualUrl: "https://tse1.mm.bing.net/th?id=OIP.kjawgLv0TFZI5MJA65mdCQHaDe&pid=Api&P=0&h=180",
      },
    ],
    dietPlan: {
      goal: "Strength & Health",
      summary: "A balanced diet with anti-inflammatory foods like fatty fish can support shoulder joint health.",
      meals: { breakfast: "Greek yogurt with granola and fruit.", lunch: "Chicken and vegetable stir-fry with brown rice.", dinner: "Baked salmon with roasted asparagus." },
    },
  },
  back: {
    muscleName: "Back (Lats, Traps, Rhomboids)",
    workoutPlan: [
      {
        name: "Pull-Ups / Chin-Ups",
        description: "The ultimate bodyweight back exercise. Pull-ups (overhand grip) emphasize lats for width. Use assistance if needed.",
        sets: 4,
        reps: "As many as possible (AMRAP)",
        visualUrl: "https://tse4.mm.bing.net/th?id=OIP.Z4F9N6Z5Y402MT9Cv7ETywHaEK&pid=Api&P=0&h=180",
      },
      {
        name: "Barbell Rows",
        description: "Builds overall back thickness. Hinge at your hips, keeping your back flat. Pull the barbell up towards your lower chest.",
        sets: 4,
        reps: "8-12",
        visualUrl: "https://www.inspireusafoundation.org/wp-content/uploads/2021/06/bent-over-row.png",
      },
      {
        name: "Seated Cable Rows",
        description: "Targets the mid-back muscles for thickness. Focus on pulling with your elbows and squeezing your shoulder blades together.",
        sets: 3,
        reps: "10-12",
        visualUrl: "https://tse2.mm.bing.net/th?id=OIP._qaXTz0UCSVC05oaxz8zcgHaEy&pid=Api&P=0&h=180",
      },
    ],
    dietPlan: {
      goal: "Muscle Gain",
      summary: "A strong back requires significant calories and protein. Don't be afraid to eat to support your heavy lifts.",
      meals: { breakfast: "Oatmeal with protein powder and walnuts.", lunch: "Leftover steak with rice and broccoli.", dinner: "Pulled pork sandwiches with coleslaw." },
    },
  },
  abs: {
    muscleName: "Abs (Abdominals)",
    workoutPlan: [
      {
        name: "Hanging Knee Raises",
        description: "Targets the lower abs effectively. Hang from a pull-up bar and raise your knees up towards your chest without using momentum.",
        sets: 3,
        reps: "10-15",
        visualUrl: "https://tse2.mm.bing.net/th?id=OIP.p8huVNtWEIBDnDLr2MULfQAAAA&pid=Api&P=0&h=180",
      },
      {
        name: "Cable Crunches",
        description: "Allows you to add resistance to your ab training. Kneel and crunch your torso downwards, pulling the weight.",
        sets: 3,
        reps: "12-20",
        visualUrl: "https://images.squarespace-cdn.com/content/v1/55e406fbe4b0b03c5e7543ae/1494449872632-NDBY5ZEC1BQZWXG6ZBNM/Kneeling+Cable+Crunch",
      },
      {
        name: "Plank",
        description: "A core stability exercise that works the entire midsection. Hold a straight line from head to heels.",
        sets: 3,
        reps: "Hold for 45-60 seconds",
        visualUrl: "https://menspower.nl/wp-content/uploads/2018/02/plank.gif",
      },
    ],
    dietPlan: {
      goal: "Fat Loss & Definition",
      summary: "To see your abs, you need a low body fat percentage. This requires a calorie deficit. Focus on lean protein and vegetables.",
      meals: { breakfast: "Protein smoothie with spinach.", lunch: "Large salad with grilled shrimp and a light vinaigrette.", dinner: "Lean ground turkey with bell peppers and onions." },
    },
  },
  quads: {
    muscleName: "Quads (Quadriceps)",
    workoutPlan: [
      {
        name: "Barbell Back Squats",
        description: "The undisputed king of leg exercises. Builds overall leg mass and strength. Focus on going to at least parallel depth.",
        sets: 4,
        reps: "6-10",
        visualUrl: "https://tse2.mm.bing.net/th?id=OIP._8WuCXNh6xBiV97zFTqLrAHaET&pid=Api&P=0&h=180",
      },
      {
        name: "Leg Press",
        description: "Allows you to safely lift heavy weight to target the quads. Place feet shoulder-width apart on the platform.",
        sets: 4,
        reps: "10-15",
        visualUrl: "https://tse4.mm.bing.net/th?id=OIP.O4pcRP-2wjHWJBzfSBfWwgHaDC&pid=Api&P=0&h=180",
      },
      {
        name: "Leg Extensions",
        description: "An isolation exercise that targets the quads directly, great for a finishing 'pump'. Squeeze at the top of the movement.",
        sets: 3,
        reps: "15-20",
        visualUrl: "https://tse3.mm.bing.net/th?id=OIP.KDmIHI4qUZHp6g1mLTW_HAHaDQ&pid=Api&P=0&h=180",
      },
    ],
    dietPlan: {
      goal: "Strength & Mass Gain",
      summary: "Leg days are incredibly demanding. Fuel them with plenty of complex carbohydrates for energy and protein for recovery.",
      meals: { breakfast: "Whole-wheat pancakes with eggs.", lunch: "Large burrito bowl with chicken, rice, and beans.", dinner: "Chicken thighs with roasted potatoes." },
    },
  },
  hamstrings: {
    muscleName: "Hamstrings",
    workoutPlan: [
        {
            name: "Romanian Deadlift (RDL)",
            description: "Excellent for targeting the entire posterior chain, especially hamstrings and glutes. Keep your back straight and lower the weight by hinging at your hips.",
            sets: 4,
            reps: "8-12",
            visualUrl: "https://homegymreview.co.uk/wp-content/uploads/exercises/15321101-Barbell-Romanian-Deadlift-From-Deficit_Thighs_max-2048x1412.jpg",
        },
        {
            name: "Lying Leg Curls",
            description: "Isolates the hamstring muscles. Lie face down on the machine and curl your legs up towards your glutes.",
            sets: 3,
            reps: "10-15",
            visualUrl: "https://liftmanual.com/wp-content/uploads/2023/04/lever-lying-leg-curl.jpg",
        }
    ],
    dietPlan: {
      goal: "Strength & Injury Prevention",
      summary: "Strong hamstrings are key for athletic performance and preventing knee injuries.",
      meals: { breakfast: "Scrambled eggs and turkey sausage.", lunch: "Lentil soup.", dinner: "Salmon with a side of quinoa." },
    }
  }
};

module.exports = plans;