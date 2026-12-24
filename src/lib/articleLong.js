import { longA } from "./articleLongA";
import { longB } from "./articleLongB";
import { longC } from "./articleLongC";
import { longD } from "./articleLongD";

// Long-form chapters for the articles, keyed by slug. Each chapter has its own picture, body copy, a pull quote and a takeaway.
// Articles without an entry here fall back to their short sections (see app/blog/[slug]/page.js).
const first = {
  "effective-training-without-a-home-gym": {
    standfirst: "You do not need a garage full of machines to get strong, mobile and fit. A small, well-chosen set of tools, a little floor space and a plan that suits you will take you further than most gym memberships ever do.",
    faq: [
      ["Can I really get fit without gym equipment?", "Yes. Strength, balance, mobility and stamina can all be trained with bodyweight, a few resistance bands and a couple of kettlebells or dumbbells. What matters most is a sensible plan, good technique and regular sessions, not the size of your kit list."],
      ["How much space do I need at home?", "About the area of a large rug is enough for most sessions. If you can lie down with your arms overhead and turn around with your arms out, there is room to train. Many sessions take place in living rooms, spare rooms, garages and gardens."],
      ["What if I have never trained before?", "That is a perfectly good place to start. Sessions begin at a level that suits you, with exercises that can be supported, shortened or made lighter, then built up step by step as you get stronger and more confident."],
      ["Do I have to buy anything before the first session?", "No. In-person sessions arrive with everything needed. For online coaching, the plan is built around what you already have, even if that is only a chair, a towel and a little floor space."],
      ["Is training at home as effective as a gym?", "For most people, yes. The best programme is the one you will actually do, week after week. Training at home removes the travel, the waiting and the self-consciousness that stop many people, and a coach makes sure each session is challenging and safe."],
    ],
    compare: [
      ["Cost", "Monthly fee, whether or not you go", "Pay for the sessions you book"],
      ["Travel", "Drive, park and walk in", "None: the coach comes to you"],
      ["Privacy", "Shared floor, busy at peak times", "Just you, in your own space"],
      ["Equipment", "Large, but you queue and guess", "Chosen for you and brought along"],
      ["Programme", "Generic, or self-designed", "Built around your goals and joints"],
      ["Technique", "Self-taught", "Coached and corrected in real time"],
    ],
    chapters: [
      {
        h: "Less equipment than you think",
        img: "/photos/detail-kettlebell.jpg", alt: "A kettlebell and training kit laid out on the floor", caption: "A handful of tools covers almost everything: strength, mobility and conditioning.",
        stand: "The best home set-up is small, flexible and used every week.",
        points: [["Kettlebell or dumbbells", "One medium and one lighter weight covers most lifts, carries and presses."], ["Resistance bands", "Light, medium and strong loops cover pulls, presses and gentle mobility work."], ["Suspension trainer", "Anchors to a door or a sturdy beam, and scales by changing your body angle."], ["Slam ball", "A soft-shell ball for throws and power. Choose a weight you can lift overhead easily."], ["A good mat", "Thick enough to cushion knees and spine, so floor work feels comfortable."]],
        pair: [["/photos/coast-rack.jpg", "Bands pack into a bag no bigger than a lunchbox."], ["/photos/nick-medball.jpg", "A slam ball brings power work into a few square feet."]],
        paras: [
          "When people picture \"training at home\" they often imagine a spare room turned into a mini gym, with a rack, a bench and a wall of weights. It is an understandable picture, because that is how gyms advertise themselves. But the truth is much simpler. Almost every fitness quality that matters as we get older, strength, balance, mobility, stamina and the confidence to move well, can be trained with a few pieces of kit that fit in a single cupboard.",
          "The core set is short. A pair of kettlebells or dumbbells gives you something to lift, carry and press. A set of resistance bands adds smooth, adjustable tension that is kind to the joints and easy to travel with. A suspension trainer such as a TRX turns your own bodyweight into a scalable workout, because you simply change your body angle to make an exercise easier or harder. A slam ball lets you add power and a little controlled fun. And a decent mat makes floor work comfortable, which matters more than it sounds.",
          "What makes this list powerful is not any single item but the way they combine. A kettlebell swing builds the back of the body and gets your heart rate up. A banded row strengthens the muscles that hold your posture. A suspension squat lets you practise a deep, controlled movement with some support. Each tool covers a gap that another leaves open, which is why a small collection can replace a whole floor of machines.",
          "It also helps to remember that equipment is only a means to an end. The goal is to load the movements your body relies on every day: pushing, pulling, squatting, hinging, carrying and rotating. If a tool lets you do that safely and progressively, it earns its place. If it does not, it is just something else to dust. A coach's job is to choose the few tools that suit you, your history and your home, and to show you how to use them well.",
          "That is exactly how in-person sessions with Nick work. Everything needed arrives in the car, is set up in minutes and is packed away again afterwards. You never have to buy anything in advance, and you can decide later whether any of it is worth owning yourself.",
        ],
        quote: "A small set of good tools, used well and used often, beats a room full of equipment used rarely.",
        take: "Start with kettlebells or dumbbells, bands, a suspension trainer, a slam ball and a mat. That is enough for a full programme.",
      },
      {
        h: "Why variety helps",
        img: "/photos/coast-bands.jpg", alt: "Nick coaching a resistance band exercise by the sea", caption: "Different tools let the same session feel fresh from one week to the next.",
        stand: "Variety keeps you interested, and keeps your body adapting.",
        points: [["Squat", "Sitting down and standing up, the movement that keeps you independent."], ["Hinge", "Bending from the hips to lift things safely from the floor."], ["Push and pull", "Pressing away and rowing towards you, for balanced shoulders and posture."], ["Carry", "Walking with a load, which builds grip, trunk strength and stability."], ["Rotate", "Twisting with control, which protects the spine in everyday life."]],
        pair: [["/photos/client-overhead.jpg", "An overhead press with a coach watching technique."], ["/photos/partner-plank.jpg", "Partner work adds variety, and a little friendly competition."]],
        paras: [
          "Anyone who has followed the same routine for months knows how it feels. The first few weeks bring progress and a sense of purpose. Then the sessions blur together, the effort drops and, quite often, the habit fades away. Variety is the simplest remedy. Not random variety, which wastes effort, but planned variety, where the structure of the programme stays steady while the exercises, the tools and the tempo change in a sensible order.",
          "Different tools ask different things of the body. Kettlebells tend to reward rhythm and hip power. Bands make the muscles work hardest at the end of a movement, where a free weight can feel easiest. A suspension trainer challenges balance and core control because your hands or feet are not fixed to anything. A slam ball is the opposite of slow and careful: it asks you to move fast and with intent, which is valuable for staying powerful as the years pass. Rotating through these keeps joints and muscles working in a range of ways, rather than wearing the same groove into the same tissues.",
          "There is a motivational benefit too. A session that includes something new, a different carry, a fresh finisher, a slightly harder version of an old favourite, gives you a small reason to look forward to the next one. That matters, because the best programme in the world achieves nothing if you stop turning up. Many of the people Nick coaches say that what keeps them going is simply not knowing quite what the session will look like, only that it will be built for them that day.",
          "Variety also lets a coach match the exercise to the person, rather than the person to the machine. A gym machine moves in one fixed path, so you must fit it. Free tools and bands move with you. If one shoulder is stiff or a knee is complaining, a good coach can swap a movement for a gentler cousin and keep the session productive instead of cutting it short. Over months, that flexibility is what keeps people training through the ordinary bumps of life.",
          "Finally, variety supports progress that you can see. When a programme moves from a banded row to a suspension row to a heavier dumbbell row over a few weeks, you can feel each step. Those small, visible steps are what turn effort into confidence.",
        ],
        quote: "Keep the structure steady and change the details. That is how training stays interesting without becoming chaotic.",
        take: "Rotate tools and exercises on a plan, so your body keeps adapting and you keep looking forward to the next session.",
      },
      {
        h: "Space is not a barrier",
        img: "/photos/kit-garden.jpg", alt: "Training equipment set up on a lawn in a garden", caption: "A living room, a garage or a patch of lawn: sessions adapt to the space you have.",
        stand: "Roughly the area of a large rug is enough for most sessions.",
        points: [["Arm's reach", "Stretch both arms out and turn around. If nothing is hit, you have enough room."], ["Floor space", "Room to lie down fully stretched, for mat work and core exercises."], ["A wall or doorframe", "Useful for support, balance practice and anchoring bands."], ["A sturdy chair", "Perfect for sit-to-stand practice, step-ups and supported exercises."], ["Good light and grip", "Non-slip footwear or bare feet on a mat, and nothing breakable nearby."]],
        pair: [["/photos/client-window.jpg", "A sunny corner of a living room is all this session needed."], ["/photos/client-pushup-home.jpg", "Floor work fits in the space of a single rug."]],
        paras: [
          "One of the most common reasons people give for not training at home is a lack of room. They picture needing a whole spare bedroom, or a double garage. In practice, the space needed is modest. If you can lie on the floor with your arms stretched above your head and step comfortably around yourself, you can do the great majority of an effective session.",
          "A living room with the coffee table pushed aside works well. So does a spare bedroom, a conservatory, a hallway that is wide enough, or a garage once the car has moved onto the drive. Many sessions take place in gardens during the warmer months, where the fresh air and the daylight are a bonus. On mild days a patch of lawn and a mat is all it takes, and a quiet terrace or a driveway can serve equally well when the grass is wet.",
          "Good programmes are designed around the space, not the other way round. In a small room we choose movements that stay in one spot: squats, presses, rows, floor work and slow, controlled core exercises. We can use a wall for support, a doorframe to anchor a suspension trainer, or a sturdy chair to practise sit-to-stand movements that keep everyday life easy. In a larger space we can add carries, short walking lunges and brisk conditioning intervals. The session grows or shrinks to fit.",
          "Safety deserves a mention. Before a first session, a coach will look at the floor surface, the lighting and anything breakable nearby, and will suggest simple changes such as lifting a rug with a curling edge. Non-slip footwear or bare feet on a mat are usually best. These are small details, but getting them right means you can concentrate on the exercise instead of worrying about the furniture.",
          "Training at home also removes the usual friction. There is no packing a bag, no car park, no waiting for a machine and no feeling that anyone is watching. Many people find that this privacy is exactly what allows them to relax, ask honest questions and try something unfamiliar. If you can make a little room, you can make a lot of progress.",
        ],
        quote: "The space you already have is almost always enough. The plan simply has to be designed for it.",
        take: "Clear an area about the size of a large rug and a coach can build a full, safe session around it, indoors or out.",
      },
      {
        h: "What you don't need",
        img: "/photos/kit-coast.jpg", alt: "Compact training kit packed beside a coastal path", caption: "No membership, no car journey and no shopping list: the kit travels with the coach.",
        stand: "Less to buy, less to store and fewer excuses.",
        points: [["No membership", "No monthly fee for a place you rarely visit."], ["No commute", "Time you used to spend driving goes into training and recovery."], ["No expensive kit", "Nothing to buy until you know what you will actually use."], ["No audience", "Train in your own space, at your own pace, without feeling watched."], ["No guesswork", "A plan, technique coaching and progress built in from the first session."]],
        pair: [["/photos/nick-courtyard.jpg", "Everything for the session arrives with the coach."], ["/photos/client-bosu.jpg", "Balance work needs a wall, a mat and a little patience."]],
        paras: [
          "It is just as useful to know what you can safely leave out. You do not need a gym membership, with its monthly fee, its commute and the quiet guilt of paying for something you rarely use. You do not need to drive anywhere, find a parking space or plan your day around opening hours. And you do not need a garage full of expensive equipment, because most of what the fitness industry sells is far more than a person ever requires.",
          "In particular, you do not need a machine for every muscle. Machines have their place, but they also do the balancing and stabilising for you, which means the small supporting muscles that protect your joints and keep you steady on your feet are left out. Training with free tools and your own bodyweight asks those muscles to work, which is precisely why it carries over so well into real life: carrying shopping, climbing stairs, lifting a grandchild or getting up from the floor.",
          "You do not need to be fit before you begin, either. This is a surprisingly common worry. People tell themselves they will start once they have lost a little weight, or once the knee has settled, or once life is calmer. A good coach starts from where you are today. Exercises can be shortened, supported, slowed down or made lighter, then built up week by week. Beginning at a gentle level is not a failure. It is simply the sensible first step.",
          "Finally, you do not need to figure it all out alone. Much of the cost of home training, in time and in money, comes from guessing: buying the wrong gadget, following a programme that was never meant for you, or repeating an exercise with poor technique. A single session with an experienced trainer can save weeks of confusion and protect you from avoidable aches.",
          "In-person sessions arrive with all the equipment needed, and online sessions are planned around whatever you already have, even if that is nothing but a chair, a towel and a bit of floor. In both cases the aim is the same: to remove the obstacles so that the only thing left to do is the training itself.",
        ],
        quote: "The most expensive piece of equipment is the one that sits unused. Start with what you will actually do.",
        take: "Skip the membership, the commute and the shopping spree. A coach brings the kit, or plans around what you already own.",
      },
      {
        h: "Putting it together: a sample session",
        img: "/photos/client-garden-floor.jpg", alt: "A client working through a floor exercise in a garden", caption: "A typical 45-minute session: warm up, strength, balance and a short finisher.",
        stand: "Forty-five minutes is enough when every minute has a job.",
        points: [["0 to 8 minutes", "Warm-up: joint circles, gentle squats and a check-in on how you feel today."], ["8 to 28 minutes", "Strength: hinge, press, row and squat, with rests to breathe and reset."], ["28 to 35 minutes", "Balance and mobility: single-leg work, step-ups, hips and shoulders."], ["35 to 42 minutes", "Finisher: a short, brisk round to lift the heart rate safely."], ["42 to 45 minutes", "Cool-down: stretching, easy breathing and a plan for the week ahead."]],
        pair: [["/photos/client-mobility.jpg", "Mobility work is where many people feel the biggest difference."], ["/photos/nick-suspension-client.jpg", "Suspension training scales to any level, from gentle to demanding."]],
        paras: [
          "To make all of this concrete, here is how a typical 45-minute at-home session might flow. It is not a script, because every plan is adjusted to the person, but it shows how a handful of tools and a small space come together into something complete.",
          "The session opens with around eight minutes of warm-up. Gentle joint circles, a few slow squats to a chair, some arm swings and a little marching on the spot raise your temperature and rehearse the movements to come. A coach uses this time to check how you feel that day, which matters more than any written plan. Sleep, stress, stiffness and energy all change from one week to the next, and the session should respond.",
          "Next comes the main strength block, about twenty minutes. This might pair a kettlebell deadlift with a banded row, followed by a suspension squat and a dumbbell press. Each exercise is performed for a controlled number of repetitions, with rests that let you breathe and reset. Technique comes first and load second, so that every repetition is one you can be proud of.",
          "A short balance and mobility section follows, perhaps six or seven minutes. Single-leg stands, slow step-ups and a few hip and shoulder stretches keep the joints moving and sharpen the reactions that protect you from a fall. These are the quiet exercises that rarely feel dramatic and often deliver the biggest rewards in daily life.",
          "The session ends with a brief finisher and a cool-down. A few rounds of slam-ball throws or a short kettlebell carry lift the heart rate, and then everything slows down with stretching and easy breathing. You finish tired in a good way, rather than wrecked, and you know exactly what you did.",
          "Afterwards the kit is packed away and your room is yours again. Next week the same structure returns with new details, a little more challenge in the places where you are ready for it. That repeatable pattern, week after week, is what quietly builds strength, confidence and energy. If you would like to see what it could look like for you, a free 15-minute conversation is the easiest place to begin.",
        ],
        quote: "Warm up well, train the big movements, look after balance, finish strong and go home with energy to spare.",
        take: "A complete session needs only 45 minutes, a few tools and a plan that fits your day.",
      },
    ],
  },
};

export const longform = { ...first, ...longA, ...longB, ...longC, ...longD };
