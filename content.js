/* ===========================================================================
   content.js — everything Jack studies lives in this one file.

   TO ADD A NEW PACKET: copy one TOPIC block, change the id/title/sections,
   then add matching cards to FLASHCARDS and questions to QUESTIONS using the
   same `topic` id. Nothing else needs to change. See README.md.
   =========================================================================== */

const TOPICS = [
  /* ---------------------------------------------------------------- */
  {
    id: "inertia",
    title: "Inertia & Newton's First Law",
    blurb: "Why things keep doing what they're already doing.",
    sections: [
      {
        heading: "What inertia is",
        body: [
          "Inertia is the tendency of an object to resist changes in its state of motion. An object that is sitting still resists being moved. An object that is moving resists being stopped, sped up, slowed down, or turned.",
          "Newton's idea was the opposite of what people had believed for about 2000 years before him. The older thinking said that rest was the natural state of things: a moving object would eventually stop on its own, and a force was necessary to keep an object moving. Newton said objects have no natural tendency to come to rest at all."
        ],
        terms: [
          { term: "Inertia", def: "The tendency of an object to resist changes in its state of motion." },
          { term: "State of motion", def: "Whether an object is at rest or moving, how fast, and in which direction." }
        ]
      },
      {
        heading: "Newton's first law of motion",
        body: [
          "An object at rest stays at rest and an object in motion stays in motion with the same speed and in the same direction unless acted upon by an unbalanced force.",
          "This one sentence has two clauses and one condition. Learn it in those three pieces and the whole law gets easy."
        ],
        law: true,
        list: {
          label: "The two clauses and the one condition",
          items: [
            "Clause 1 — objects at rest: velocity is 0 m/s, and it stays 0 m/s.",
            "Clause 2 — objects in motion: an object moving 5 m/s East keeps moving 5 m/s East.",
            "The condition — \"unless acted upon by an unbalanced force.\" As long as the forces are balanced, the first law applies."
          ]
        },
        callout: "Short version: objects tend to keep on doing what they're doing."
      },
      {
        heading: "The bucket of water on the track",
        body: [
          "Imagine carrying a baking dish filled with water around an oval track, trying to do a lap as fast as you can. The water spills whenever the state of motion of the container is changed — the water resists the change and keeps on doing what it was doing.",
          "There are exactly three ways to change the container's state of motion, and all three make it spill."
        ],
        list: {
          label: "The water spills when",
          items: [
            "The container was at rest and you attempted to move it.",
            "The container was in motion and you attempted to stop it.",
            "The container was moving in one direction and you attempted to change its direction."
          ]
        }
      },
      {
        heading: "Coffee in a car",
        body: [
          "Coffee sits at rest in a cup in a car. When you accelerate from rest, the road provides an unbalanced force on the spinning wheels that pushes the car forward. The coffee stays at rest in the same position, so it spills out of the back of the cup and into your lap.",
          "Braking is the mirror image. Friction on the locked wheels provides the unbalanced force that changes the car's state of motion. Nothing acts on the coffee, so the coffee continues with the same speed in the same direction — forward, into the windshield or the dash.",
          "The same thing happens to you. In a sudden stop you keep moving forward, sliding along the seat, until something provides an unbalanced force. That something is the seat belt."
        ],
        callout: "A seat belt supplies the unbalanced force that brings you from a state of motion to a state of rest."
      },
      {
        heading: "Everyday applications",
        body: [
          "Every one of these is the first law doing its job. Being able to explain why is usually worth more points than naming the law."
        ],
        list: {
          label: "Inertia in real life",
          items: [
            "Blood rushes from your head to your feet when a descending elevator stops quickly.",
            "A hammer head is tightened onto its wooden handle by banging the bottom of the handle against a hard surface — the handle stops, the head keeps going down onto it.",
            "Ketchup leaves the bottle when the bottle is thrust downward and then abruptly halted — the ketchup keeps moving.",
            "Headrests are in cars to prevent whiplash during rear-end collisions.",
            "A skateboard rider flies forward off the board when the board hits a curb or rock and abruptly stops."
          ]
        }
      },
      {
        heading: "Mass as a measure of inertia",
        body: [
          "All objects have inertia, but some objects have more than others. The tendency of an object to resist changes in its state of motion varies with mass. Mass is the quantity that is solely dependent upon the inertia of an object — the more inertia an object has, the more mass it has.",
          "A more massive object has a greater tendency to resist changes in its state of motion than a less massive object.",
          "Picture two identical-looking bricks on a table. One is mortar, one is Styrofoam. Without lifting them, give each an identical push. The brick that offers the least resistance to the change is the one with the least inertia, and therefore the least mass — the Styrofoam one."
        ],
        callout: "Inertia depends on mass and nothing else. Not speed. Not direction. Mass."
      },
      {
        heading: "The one that trips everyone up: speed is not inertia",
        body: [
          "A fast-moving object feels harder to stop than a slow one, so it seems obvious that going faster should mean more inertia. It doesn't. Speed and inertia are two different things.",
          "Inertia is how strongly an object resists a change in its state of motion, and that resistance is set by mass alone. Throw a tennis ball slowly or hurl it as hard as you can — it is the same ball, with the same mass, and the same inertia both times. What changed is how much motion you have to take away to stop it, not how stubborn the ball is.",
          "So when Mac says flinging the Jell-O faster gives it greater inertia, he is wrong, and Tosh is right — fully right, not half right. Inertia depends upon mass, not upon speed. The only way to give the Jell-O more inertia is to use more Jell-O."
        ],
        callout: "If the question asks what changes an object's inertia, the answer is always mass."
      },
      {
        heading: "The practice sheet, worked through",
        body: [
          "These are the six questions from the inertia practice exercises, with the reasoning behind each answer. Check these against what you wrote."
        ],
        numbered: {
          label: "Answers and why",
          items: [
            {
              head: "Throw a rock far from all gravity and friction → B, it keeps going.",
              text: "It continues in motion in the same direction at constant speed. With no unbalanced force acting on it, nothing can change its state of motion, so it never slows down."
            },
            {
              head: "Force needed to keep a 2-kg object moving at 4 m/s → B, 0 Newtons.",
              text: "None at all. Force is only needed to change a state of motion, never to maintain one. Thinking a force is required to keep something moving is exactly the pre-Newton idea the first law overturned."
            },
            {
              head: "Mac and Tosh on the Jell-O → Tosh is right.",
              text: "Not partly right, and not both right. Inertia does not depend upon speed, only upon mass. Mac's claim that greater speed means greater inertia is simply wrong. This is the single most commonly missed idea in the unit."
            },
            {
              head: "Does it take a force to set an object moving in a weightless environment? → Yes.",
              text: "Weightlessness means gravity is not pulling on the object. It does not mean the object has no mass. It still has mass, so it still has inertia, so a force is still required to change its state of motion."
            },
            {
              head: "Fred eating on the sofa every Sunday → his inertia increases.",
              text: "Eating increases his mass. Because mass is the measure of inertia, more mass means more inertia. Say both halves: the mass goes up, and therefore so does the inertia. Stopping at \"he gains mass\" leaves out the part the question is actually asking about."
            },
            {
              head: "Benny zigzagging away from the moose → the moose can't change direction quickly.",
              text: "The moose's enormous mass gives it enormous inertia, so it strongly resists any change in its state of motion — including a change in direction. Benny has far less mass and far less inertia, so he can cut left and right easily while the moose carries on in the direction it was already going. Changing direction is a change in state of motion, which is the link back to the first law."
            }
          ]
        },
        callout: "Two answers to say in full: Fred gains mass AND therefore inertia; the moose resists changing direction because its mass gives it inertia."
      }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "mass",
    title: "Mass",
    blurb: "The amount of matter in an object — and why it never changes.",
    sections: [
      {
        heading: "What mass is",
        body: [
          "Which is heavier, a ton of feathers or a ton of iron? Neither — a ton is a ton. You can compress something, change its volume, or carry it up a mountain, and the quantity of matter stays the same.",
          "Mass is the measure of the quantity of matter an object contains, and it is a fundamental unit of measurement."
        ],
        terms: [
          { term: "Mass", def: "The measure of the quantity of matter an object contains." }
        ]
      },
      {
        heading: "The four properties of mass",
        body: [
          "The test will almost certainly ask about these four. They are the backbone of the whole packet."
        ],
        numbered: {
          label: "Mass has four properties",
          items: [
            {
              head: "Mass is constant — it does not change.",
              text: "Wherever the object goes, the amount of matter in it is the same."
            },
            {
              head: "Mass is the measure of inertia.",
              text: "Matter is lazy. An object of a certain mass cannot move itself. It doesn't have the ability to start or stop moving, or speed up or slow down, by itself. For these changes to occur, a force is required, such as a push or a pull. This inactive property of matter is called inertia. If a large force is needed to speed up or slow down an object, it has a large mass. If a small force is needed, the mass is small."
            },
            {
              head: "Mass is conserved.",
              text: "It can never be created or destroyed. It can be changed into energy, but the total mass remains the same. No new mass or energy is created — one is simply changed into another."
            },
            {
              head: "Mass has weight.",
              text: "Weight is the only property here that does change. Drop a pen and it falls to the floor, attracted by the pull of gravity. The weight of an object is the measure of the earth's attraction for that object. The further away an object is from the earth, the smaller the gravitational pull — so an object has less weight on top of a mountain than it does in a valley."
            }
          ]
        }
      },
      {
        heading: "Mass versus weight",
        body: [
          "This is the single most common place to lose points. Mass is how much matter is in the object. Weight is how hard gravity is pulling on it. Move the object somewhere else and the mass is identical, but the weight can change."
        ],
        compare: {
          left: { label: "Mass", points: ["The amount of matter in an object", "Constant everywhere", "Measured in grams, kilograms, or slugs", "Is the measure of inertia"] },
          right: { label: "Weight", points: ["The measure of earth's attraction for the object", "Changes with location", "Smaller the further you get from earth", "Is a force, measured in Newtons"] }
        },
        callout: "The mass of an object stays the same no matter where it is in the universe."
      },
      {
        heading: "Units of mass",
        body: [
          "The English system measures mass in slugs. The metric system measures mass in grams or kilograms. One slug is equal to 14.59 kilograms."
        ],
        terms: [
          { term: "Slug", def: "The English-system unit of mass. 1 slug = 14.59 kilograms." }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "forces",
    title: "Forces",
    blurb: "Pushes, pulls, and what happens when they don't cancel out.",
    sections: [
      {
        heading: "What a force is",
        body: [
          "A force is a push or pull upon an object resulting from the object's interaction with another object. Wherever there is an interaction between two objects, there is a force upon each of the objects.",
          "When the interaction ceases, the two objects no longer experience the force. Forces only exist as a result of an interaction."
        ],
        terms: [
          { term: "Force", def: "A push or pull upon an object resulting from its interaction with another object." },
          { term: "Unbalanced force", def: "Another way of saying net force — a force left over after everything else cancels out." }
        ]
      },
      {
        heading: "Balanced forces",
        body: [
          "Consider a physics book at rest on a tabletop. Two forces act upon it. The Earth's gravitational pull exerts a downward force. The table pushes upward on the book — this is sometimes called the normal force.",
          "Since these two forces are of equal magnitude and in opposite directions, they balance each other. The book is said to be at equilibrium. There is no unbalanced force acting on the book, so the book maintains its state of motion.",
          "A person standing on the floor is the same situation. Gravity exerts a downward force, the floor exerts an upward force, they balance, and the person maintains their state of motion.",
          "When all the forces acting on an object are balanced, the object is at equilibrium and will not accelerate. Diagrams drawn this way — the object as a box with labeled arrows for each force — are known as free-body diagrams."
        ],
        terms: [
          { term: "Equilibrium", def: "The state when all forces on an object are balanced, so it does not accelerate." },
          { term: "Free-body diagram", def: "A diagram showing every force acting on an object as a labeled arrow." }
        ]
      },
      {
        heading: "Unbalanced forces",
        body: [
          "Now the same book slides from left to right across the tabletop. Maybe it was shoved, maybe it slid down an incline. Either way it is in motion and at this moment nobody is pushing it.",
          "Gravity still pulls down 20 N and the table still pushes up 20 N, and those two balance. But there is no force present to balance the force of friction, which pushes leftward with 5 N. As the book moves to the right, friction acts to the left to slow the book down. There is an unbalanced force, so the book is not at equilibrium and it accelerates — in this case, it slows down.",
          "To decide whether the forces on an object are balanced, list every force acting on it. If two individual forces are of equal magnitude and opposite direction, they balance each other. An object is acted upon by an unbalanced force only when there is an individual force that is not being balanced by a force of equal magnitude in the opposite direction."
        ],
        callout: "Unbalanced forces cause accelerations. Balanced forces never do.",
        diagram: "friction"
      },
      {
        heading: "Contact and non-contact forces",
        body: [
          "Every force between objects falls into one of two broad categories."
        ],
        numbered: {
          label: "Two categories of force",
          items: [
            {
              head: "Contact forces",
              text: "Forces that result when the two interacting objects physically contact each other. Examples include frictional, tensional, normal, air resistance, applied, and spring forces."
            },
            {
              head: "Non-contact forces",
              text: "Pushing or pulling forces that result even when the two interacting objects are not in physical contact with each other, yet are able to exert a push or pull despite their physical separation. These action-at-a-distance forces include gravitational, magnetic, and electric forces."
            }
          ]
        }
      },
      {
        heading: "The Newton",
        body: [
          "Force is measured using the standard metric unit known as the Newton, abbreviated \"N.\" Saying \"10.0 N\" means 10.0 Newton of force.",
          "One Newton is the amount of force required to give a 1-kg mass an acceleration of 1 m/s². That gives the equivalency 1 Newton = 1 kg · m/s²."
        ],
        terms: [
          { term: "Newton (N)", def: "The metric unit of force. 1 N = 1 kg · m/s²." }
        ]
      },
      {
        heading: "Force is a vector quantity",
        body: [
          "A vector quantity is a quantity that has both magnitude and direction. To fully describe a force acting on an object, you must give both the magnitude — the size or numerical value — and the direction.",
          "So \"10 Newton\" is not a full description of a force. \"10 Newton downward\" is a complete description, because it gives both the magnitude (10 Newton) and the direction (downward).",
          "Because a force is a vector, forces are drawn as arrows. The size of the arrow reflects the magnitude of the force, and the direction of the arrow shows the direction the force is acting.",
          "A 20-Newton upward force on a book is canceled by a 20-Newton downward force on the same book. The two individual forces balance each other, and there is no unbalanced force acting on the book."
        ],
        terms: [
          { term: "Vector quantity", def: "A quantity with both magnitude and direction." },
          { term: "Magnitude", def: "The size or numerical value of a quantity." }
        ]
      }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "second-law",
    title: "Newton's Second Law",
    blurb: "F = ma — what a net force actually does to an object.",
    sections: [
      {
        heading: "From the first law to the second",
        body: [
          "The first law told you that the motion of an object will not change unless a net force acts on it — the brakes on a car, or a fast-moving hockey stick. It tells you when motion changes, but not by how much.",
          "That is the gap the second law fills. Mass, force and acceleration are all related, and the second law is the rule that connects them."
        ]
      },
      {
        heading: "The second law in words",
        body: [
          "A net force acting on an object causes the object to accelerate in the direction of the force.",
          "The acceleration of the object is affected by two factors: the size of the force, and the mass of the object. The larger the force acting on an object, the greater the acceleration of the object. The larger an object's mass, the greater the force needed to give it the same acceleration."
        ],
        law: true,
        callout: "Direction matters: the object accelerates in the direction of the force."
      },
      {
        heading: "The second law as an equation",
        body: [
          "Force = mass × acceleration, written F = ma. Mass is expressed in kilograms and acceleration in m/s².",
          "This is also where the newton comes from. The newton is the amount of force needed to give an object having a mass of 1 kg an acceleration of 1 m/s². In other words, 1 N = 1 kg · 1 m/s².",
          "Think back to the car stalled on the train tracks. To get the greatest acceleration across the tracks, you want to push the smallest mass while exerting the greatest force. So you will want to push the compact car, and you will want the weightlifter to help you exert the strongest force."
        ],
        callout: "F = ma. Rearranged: a = F ÷ m, and m = F ÷ a."
      },
      {
        heading: "How to work an F = ma problem",
        body: [
          "Every one of these problems is the same four steps. Write them out every time — most lost points come from skipping straight to the arithmetic.",
          "Watch for the trick in these problems: when a problem gives you two masses, such as a rider and a motorcycle, add them together first. The force has to accelerate everything that is moving."
        ],
        numbered: {
          label: "The four steps",
          items: [
            { head: "List what you are given.", text: "Write the mass in kilograms and the acceleration in m/s². If there is more than one mass, add them." },
            { head: "Write what you are looking for.", text: "Force, mass, or acceleration — mark the one the question is asking for." },
            { head: "Write the formula.", text: "F = m · a, then rearrange it if you are solving for mass or acceleration." },
            { head: "Substitute and solve.", text: "Put the numbers in, do the arithmetic, and label the answer with its unit: N for force, kg for mass, m/s² for acceleration." }
          ]
        }
      },
      {
        heading: "The worked example from the packet",
        body: [
          "How much force is needed to accelerate a 70 kg rider on a 200 kg motorcycle at a rate of 4 m/s²?",
          "Mass: 70 kg + 200 kg = 270 kg. Acceleration: 4 m/s². Force: unknown.",
          "F = m · a → F = 270 kg · 4 m/s² → F = 1080 N.",
          "Notice the two masses were added before anything else happened. The force has to move the rider and the motorcycle together."
        ],
        callout: "Add the masses first, then multiply."
      },
      {
        heading: "The two practice problems, worked through",
        body: [
          "These are the practice problems at the bottom of the packet. Try them on paper first, then check against the steps here."
        ],
        numbered: {
          label: "Practice problems",
          items: [
            {
              head: "Problem 1 → 3480 N.",
              text: "It takes 3000 N to accelerate an empty 1000 kg car at 3 m/s². A 160 kg wrestler gets in; what force gives the same acceleration? New mass = 1000 + 160 = 1160 kg. Acceleration is still 3 m/s². F = 1160 · 3 = 3480 N. The check that it holds together: the empty car needed 1000 · 3 = 3000 N, which is exactly the number the problem gave you."
            },
            {
              head: "Problem 2 → about 4.76 m/s².",
              text: "A 63 kg skater pushes off a wall with a force of 300 N. This one asks for acceleration, so rearrange: a = F ÷ m = 300 N ÷ 63 kg = 4.76 m/s². Dividing instead of multiplying is the whole point of the question — if you multiply you get 18,900, which is far too large for a person pushing off a wall."
            }
          ]
        },
        callout: "Asked for acceleration? Divide. a = F ÷ m."
      },
      {
        heading: "Falling objects",
        body: [
          "Drop a bowling ball and a marble from a bridge at the same time and they both splash into the water at exactly the same moment. People often expect the bowling ball to land sooner because it is heavier. It doesn't.",
          "The bowling ball does have a greater force of gravity pulling on it, because its mass is larger. But its larger mass also gives it more inertia, so more force is needed to change its velocity. The marble, having a smaller mass, has less inertia and therefore requires less force to accelerate. The two effects cancel, and everything falls at the same rate.",
          "Near Earth's surface, gravity causes all falling objects to accelerate at a rate of 9.81 m/s². That means all falling objects experience an increase in velocity of 9.81 m/s every second that it is falling."
        ],
        terms: [
          { term: "Acceleration due to gravity (g)", def: "9.81 m/s², the same for all objects regardless of mass." }
        ],
        callout: "A heavy object and a light object hit the ground together. Gravity accelerates all matter at the same rate."
      },
      {
        heading: "Finding weight with the formula",
        body: [
          "Weight is a force, so you can substitute W for F in F = ma and rewrite the formula as W = ma. Since the acceleration is always gravity, 9.81 m/s², this becomes W = m · 9.81 m/s². This is why a 1 kg mass weighs 9.81 newtons here on Earth.",
          "To do this yourself on an ordinary bathroom scale: convert your mass from pounds to kilograms, then multiply by 9.81.",
          "The packet's example — a 100 pound person converts to about 45 kg. W = 45 kg · 9.81 m/s² = 441.45 N.",
          "Be careful with the words here. Pounds and kilograms are not the same kind of quantity: the kilogram figure is mass, and the newton figure is weight. The scale gives you one, the formula gives you the other."
        ],
        callout: "W = m · 9.81 m/s². Mass in kilograms goes in, weight in newtons comes out."
      }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "resistance",
    title: "Resistance, Stress & Pressure",
    blurb: "What pushes back — and what a force does to the object it acts on.",
    sections: [
      {
        heading: "Resistance",
        body: [
          "Take two identical sheets of paper, crumple one into a ball, and drop them both from a balcony at the same time. The crumpled ball falls faster than the flat sheet. But gravity accelerates all samples of matter at the same rate — so how can both be true?",
          "The only explanation is that there is an additional force acting on these two objects resisting the force of gravity. That force is resistance.",
          "Resistance is a force that disrupts motion."
        ],
        terms: [
          { term: "Resistance", def: "A force that disrupts motion." }
        ]
      },
      {
        heading: "The four types of resistance",
        body: [
          "The packet names four. Expect to be asked to recognize an example and name which type it is."
        ],
        numbered: {
          label: "Four types",
          items: [
            {
              head: "Resistance of gases (air resistance)",
              text: "A force imposed on objects to disrupt their motion while in air. The amount of air resistance depends on the speed, size and shape of the object. The larger the object, the greater the amount of air resistance. If you hold your hand out the window of a moving car, the more you expose it to the oncoming air, the more it will exert motion against it."
            },
            {
              head: "Resistance of liquid (water)",
              text: "Water also disrupts motion. Because of this resistance it is hard to walk quickly in water. To eliminate some of this resistance, fish are shaped slim, flat and arched."
            },
            {
              head: "Heat and electricity",
              text: "Heat is conducted along a wall, along a pipe, or through the air. Electricity moves along a wire. Some materials resist heat better than others — a good resistor of heat is called an insulator, which is why insulation goes in the walls and roofs of homes. Electrical resistance is a force that disrupts the flow of electricity. Poor resistors are called conductors, and most metals are good conductors of electricity."
            },
            {
              head: "Solids (friction)",
              text: "Solid objects also share a resisting or disruptive motion. If you tried to pull a piece of heavy furniture across the floor, you would find that the floor disrupts the motion. In other words, friction is created. Friction can also be helpful — it is the friction between our shoes and the ground that makes it possible for us to walk."
            }
          ]
        },
        callout: "Four kinds: gases (air), liquid (water), heat and electricity, and solids (friction)."
      },
      {
        heading: "Measuring resistance",
        body: [
          "Since resistance is a force, the units of resistance are the same as the units of force.",
          "Suppose the wind is trying to disrupt an object being pushed along by a 5 kg force, but because of the resistance of the air, the object only moves as though 4 kg of force were pushing it. The resistance of air on this object must be 1 kg, or 9.81 N.",
          "Another example: if you pull a cart with a force of 2 kg and it doesn't move, then the friction force resisting the motion must be 2 kg, or 19.62 N.",
          "Both of those conversions are just W = m · 9.81 again. One kilogram of force is 9.81 newtons; two kilograms is 19.62 newtons."
        ],
        callout: "Resistance is a force, so it is measured in newtons."
      },
      {
        heading: "Terminal velocity",
        body: [
          "As an object falls, air resistance gradually increases until it equals the pull of gravity. When this happens, the two forces are balanced.",
          "According to the law of inertia, when the forces acting on an object are balanced, the motion of the object will not change. So the falling object will stop accelerating. It will continue to fall, but at a constant, final velocity.",
          "Terminal velocity is the highest velocity reached by a falling object."
        ],
        terms: [
          { term: "Terminal velocity", def: "The highest velocity reached by a falling object, once air resistance balances gravity." }
        ],
        callout: "At terminal velocity the object is still falling — it just stops speeding up."
      },
      {
        heading: "Stress",
        body: [
          "Most crafts involve pulling, pressing, stretching, deforming and breaking of different materials. If we were to compare these materials, we would find that clay is easy to compress as opposed to a piece of lead. A wooden stick is easy to break if we try to bend it, while a piece of wire bends into just about any shape we wish. A string breaks if we pull hard enough on it, but a rubber band will stretch before it breaks.",
          "Any time we try to deform an object, it resists a change to its form. If a force tries to deform an object instead of moving it, the body is said to be under stress.",
          "Stress is defined as an internal force that resists a change in the form of a body. So force is applied at a certain point outside the body; stress resists the force within the body.",
          "This matters well beyond crafts. If we were not calculating stress properly, buildings, bridges, and even the stools you are currently sitting on would collapse as a result of the tension and compression forces."
        ],
        terms: [
          { term: "Stress", def: "An internal force that resists a change in the form of a body." }
        ],
        callout: "Force comes from outside the body. Stress is the body resisting from within."
      },
      {
        heading: "The three varieties of stress",
        body: [
          "Stress is a distributed force over a unit area, and it comes in three varieties."
        ],
        numbered: {
          label: "Tension, compression, shear",
          items: [
            { head: "Tension is the result of a pulling force.", text: "A lamp hanging from a beam on the ceiling subjects the beam to tension because it is pulling on it. The chain supporting the lamp is also subjected to tension." },
            { head: "Compression results from a pushing force.", text: "The pillars supporting a roof of a building are in compression because the roof is pushing on them." },
            { head: "Shear is due to forces acting along the surface of a body.", text: "The surface of blackboard erasers are under shear stresses because the friction forces act along the surface as you rub." }
          ]
        },
        callout: "Pulling is tension. Pushing is compression. Rubbing along a surface is shear."
      },
      {
        heading: "Calculating stress",
        body: [
          "Since the whole area of a body resists deforming forces, the units of stress are expressed as force per unit area. When stress measurements are taken, they are expressed as grams or kilograms per square centimeter.",
          "The formula is stress = force ÷ area. All three of the packet's examples are that one division."
        ],
        numbered: {
          label: "The packet's three examples",
          items: [
            { head: "Tension → 2 grams per square centimeter.", text: "A hanging lamp weighs 50 grams and hangs from a beam with a cross section area of 25 square centimeters. 50 ÷ 25 = 2 g/cm²." },
            { head: "Compression → 1000 kilograms per square meter.", text: "A pillar with a one square meter area supports a portion of roof compressing it with a force of 1000 kilograms. 1000 ÷ 1 = 1000 kg/m²." },
            { head: "Shear → one fiftieth of a kilogram per square centimeter.", text: "An eraser with a surface area of 50 square centimeters is pushed with a 1 kilogram force. 1 ÷ 50 = 1/50 kg/cm², or 0.02 kg/cm²." }
          ]
        },
        callout: "Stress = force ÷ area. The answer always carries a 'per unit area' label."
      },
      {
        heading: "Pressure",
        body: [
          "We use the word pressure often — we're always under pressure to do well in school, to act on a dare, or for any other reason. But is this really pressure?",
          "Picture a barrel full of water. If we put the cork on the bottom the water will flow out. Now let's poke a hole in the side of the barrel, and the water starts flowing out of this also. Water would start flowing no matter where we put the hole, except on top.",
          "Try a similar experiment with gases. No matter where we put a hole in a balloon the air or gas would force its way out. So, we can conclude that liquids and gases apply forces to their containers. These forces do not act at any one point but over the entire area. That is how we define the force of a liquid or gas on an area as pressure.",
          "Pressure acts in all directions. This is the reason the water and air coming through any opening is under pressure."
        ],
        terms: [
          { term: "Pressure", def: "The force of a liquid or gas distributed over an entire area rather than acting at one point." }
        ],
        callout: "Pressure acts in all directions, over an entire area — not at a single point."
      },
      {
        heading: "Atmospheric pressure",
        body: [
          "Earth's atmosphere extends a very long way beyond the planet. At high altitudes, atoms and molecules are very far apart. Closer to Earth, these atoms and molecules come closer together due to the pressure of the mass of air above them.",
          "As the atoms and molecules become more closely packed, they exert greater force. The mass of air presses down on Earth's surface where pressure is greatest, with a force of 10.1 newtons per square centimeter. This is known as atmospheric pressure.",
          "Atmospheric pressure is greatest at sea level and decreases outward from the Earth. That follows directly from the packing: the lower you go, the more air is stacked above you.",
          "Although liquids are practically incompressible, they do apply pressure. As we go below the surface of any body of water, the amount of water above us gets larger, thus increasing the pressure on us. Gases are different — we can pump them into containers that are empty or full of liquid. We use gases to pressurize cans, bottles, tires, balloons and fire extinguishers. The pressure of gases can also be reduced to create a vacuum."
        ],
        list: {
          label: "Instruments that measure pressure",
          items: [
            "A manometer",
            "A barometer",
            "An altimeter"
          ]
        },
        callout: "Greatest at sea level, decreasing with altitude — because pressure comes from the weight of air above you."
      }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "chapter4",
    title: "Chapter 4 Review",
    blurb: "The review sheets worked through — and the four traps that cost the most points.",
    sections: [
      {
        heading: "The vocabulary puzzle",
        body: [
          "Every answer from the Chapter 4 puzzle. The hidden word reading down the shaded column is ACCELERATION, which completes the sentence at the bottom: Force equals acceleration times mass. That is F = ma written backwards — same equation, and a useful reminder that the order you multiply in doesn't matter."
        ],
        numbered: {
          label: "All twelve answers",
          items: [
            { head: "Force equals MASS times acceleration.", text: "F = m · a." },
            { head: "Newton's SECOND law of motion.", text: "A net force acting on an object causes it to accelerate in the direction of the force." },
            { head: "Forces that are BALANCED.", text: "The law of inertia says that when forces are balanced, the motion of the object will not change." },
            { head: "The unit of force is the NEWTON.", text: "1 N = 1 kg · 1 m/s²." },
            { head: "Gravity causes FALLING objects to accelerate.", text: "At 9.81 m/s², no matter their mass." },
            { head: "The object's WEIGHT.", text: "The force of gravity acting upon the mass of an object." },
            { head: "The LARGER the force, the greater the acceleration.", text: "The other half: the larger the mass, the smaller the acceleration for the same force." },
            { head: "AIR RESISTANCE.", text: "The force air exerts on a moving object. Two words." },
            { head: "The force of GRAVITY.", text: "Weight is a measure of the force of gravity. Weight is the force; mass is the amount of matter — this blank wants the force." },
            { head: "Any change in position is MOTION.", text: "Changing an object's motion is exactly what an unbalanced force does." },
            { head: "In F = m × a, F stands for FORCE.", text: "m is mass in kilograms, a is acceleration in m/s²." },
            { head: "TERMINAL velocity.", text: "The highest velocity reached by a falling object." }
          ]
        },
        callout: "Hidden word: ACCELERATION. Force equals acceleration times mass."
      },
      {
        heading: "Trap 1: the weightlifter problem",
        body: [
          "A weightlifter raises a 440 kg barbell with an acceleration of 2 m/s². How much force does the weightlifter exert on the barbell?",
          "The answer is 880 N. F = m · a = 440 · 2 = 880 N. That is the whole problem.",
          "The trap is reaching for 9.81. It is sitting right there in your notes, the problem is about lifting something heavy, and gravity feels like it must belong. But the question gives you a mass and an acceleration, and F = ma takes exactly those two numbers. Multiplying by 9.81 as well produces 8,630 — a number that means nothing, because mass × gravity × acceleration is not a quantity in physics.",
          "The rule that keeps this straight: 9.81 is itself an acceleration. You use it when the problem does not give you one, because the object is simply falling or simply sitting there being weighed. The moment a problem hands you its own acceleration — 2 m/s², 3 m/s², 2.5 m/s² — that is the acceleration you use, and 9.81 stays out of it.",
          "The same problem shows up on the reinforcement sheet with different numbers: a 200 kg barbell at 3 m/s² gives 200 · 3 = 600 N. No 9.81 anywhere."
        ],
        compare: {
          left: { label: "Use W = m · 9.81", points: ["The question asks for weight", "Nothing is accelerating", "No acceleration is given in the problem", "Answer comes out in newtons"] },
          right: { label: "Use F = m · a", points: ["The question asks for force", "Something is being pushed, pulled or lifted", "The problem gives you an acceleration", "Answer comes out in newtons"] }
        },
        callout: "One acceleration per problem. If the problem gives you one, use it and leave 9.81 alone."
      },
      {
        heading: "Trap 2: stopping at the net force",
        body: [
          "A force of 10 N is needed to produce an acceleration of 2.0 m/s² on a 3.0 kg wooden block sliding across a table. What is the force of friction on the block, and in what direction?",
          "Start with F = ma to find how much force is actually going into accelerating the block: 3.0 · 2.0 = 6 N. That 6 N is the net force — what's left over after friction has taken its cut.",
          "But the question asks for friction, not net force. You are pushing with 10 N and only 6 N is producing acceleration, so friction must be eating the difference: 10 − 6 = 4 N. The direction is opposite the motion, backward along the table, because friction always opposes the motion that is happening.",
          "The trap is that 6 N feels like an answer. It's a real number you calculated correctly, and it's easy to circle it and move on. It is an intermediate step. Read the question again before you circle anything."
        ],
        list: {
          label: "The three forces in this problem",
          items: [
            "Applied force: 10 N forward — what you push with.",
            "Net force: 6 N forward — what's actually accelerating the block (F = ma).",
            "Friction: 4 N backward — the difference between them."
          ]
        },
        callout: "Friction = applied force − net force. Always opposite the motion."
      },
      {
        heading: "Trap 3: how fast is it going when it lands?",
        body: [
          "A flower pot falls from a 12th floor balcony and smashes on the ground 2.5 seconds later. How fast is it moving just before it hits?",
          "A falling object gains 9.81 m/s of speed every second it falls. So multiply the acceleration by the time: v = g · t = 9.81 · 2.5 = 24.5 m/s.",
          "Two traps here. The first is grabbing the wrong number for the time — the problem says 2.5 seconds, and using 2 gives 19.62 m/s, which looks plausible enough to slip past unnoticed. The second is thinking the 12th floor matters. It doesn't. The floor number is there to tell you the pot fell from somewhere high; the only numbers you need are the acceleration and the time.",
          "Watch the units carefully, because this is where they get mixed up. The acceleration is 9.81 m/s² — per second squared. The answer is a speed, 24.5 m/s — per second. One second of falling gets you to 9.81 m/s, two seconds to 19.62 m/s, 2.5 seconds to 24.5 m/s."
        ],
        terms: [
          { term: "Speed of a falling object", def: "v = g · t — the acceleration due to gravity multiplied by the time spent falling." }
        ],
        callout: "v = 9.81 × time. Use the time the problem gives you, and ignore the height."
      },
      {
        heading: "Trap 4: when the question asks for mass",
        body: [
          "A dancer lifts his partner above his head with an acceleration of 2.5 m/s². The dancer exerts a force of 200 N. What is the mass of the partner?",
          "This one gives you the force and asks for the mass, so rearrange: m = F ÷ a = 200 ÷ 2.5 = 80 kg.",
          "There are only three ways to arrange F = ma, and which one you need depends entirely on which quantity is missing. Find the missing one first, then write the right version down before you touch the numbers."
        ],
        numbered: {
          label: "The three arrangements",
          items: [
            { head: "Missing force → F = m · a", text: "Multiply mass by acceleration." },
            { head: "Missing acceleration → a = F ÷ m", text: "Divide the force by the mass." },
            { head: "Missing mass → m = F ÷ a", text: "Divide the force by the acceleration." }
          ]
        },
        callout: "Force missing means multiply. Mass or acceleration missing means divide."
      },
      {
        heading: "The written inquiry questions",
        body: [
          "Four of the inquiry questions ask you to explain rather than calculate. The ideas are from units 4 and 5 — these are the answers in the form the question wants."
        ],
        numbered: {
          label: "What to say",
          items: [
            {
              head: "Hitting a home run versus bunting.",
              text: "A full swing applies a much larger force to the ball than a bunt does. By Newton's second law, the larger force produces a larger acceleration, so the ball leaves the bat much faster and travels much further. A bunt applies only a small force, so the ball barely accelerates and drops near the plate. Same ball, same mass — the only thing that changed is the force."
            },
            {
              head: "Why a large mass weighs more than a small one.",
              text: "Weight is the force of gravity on an object, W = m · 9.81. Gravity pulls with the same acceleration on everything, so the only thing that differs is the mass. Put a bigger mass into the formula and a bigger weight comes out. Saying it \"depends on gravity\" is only half the answer — it depends on the mass, through gravity."
            },
            {
              head: "Why a heavy object doesn't fall faster than a light one.",
              text: "This is the one to get word-perfect. Gravity does pull harder on the larger mass. But that larger mass also has more inertia, so it needs more force to accelerate it. The extra pull and the extra resistance increase by exactly the same amount and cancel out, so both objects accelerate at 9.81 m/s² and land together. It is not that gravity pulls the heavy object for longer — the time is the same. The two effects cancel."
            },
            {
              head: "Why insects survive long falls.",
              text: "An insect is tiny and light but has a large surface area for its weight, so air resistance builds up and balances gravity almost immediately. Its terminal velocity is therefore very low — it reaches it after falling a short distance and then falls the rest of the way at that slow, constant speed. It hits the ground no faster than if it had fallen a few centimetres, so it walks away."
            }
          ]
        }
      },
      {
        heading: "The reinforcement problems",
        body: [
          "Four problems on the reinforcement sheet, all of them F = ma in one of its three arrangements. Work them on paper first — the answers are here to check against, not to copy.",
          "For each one, decide which quantity is missing before you do any arithmetic."
        ],
        numbered: {
          label: "Answers to check against",
          items: [
            { head: "1000 kg car at 3 m/s² → 3000 N.", text: "Force is missing, so multiply. F = 1000 · 3 = 3000 N." },
            { head: "70 kg swimmer pushing with 250 N → about 3.57 m/s².", text: "Acceleration is missing, so divide. a = 250 ÷ 70 = 3.57 m/s²." },
            { head: "200 kg barbell at 3 m/s² → 600 N.", text: "Force is missing, so multiply. F = 200 · 3 = 600 N. No 9.81 — the problem gave you the acceleration." },
            { head: "Dancer exerting 200 N at 2.5 m/s² → 80 kg.", text: "Mass is missing, so divide by the acceleration. m = 200 ÷ 2.5 = 80 kg." }
          ]
        },
        callout: "Three of these four need a different arrangement of the same formula."
      },
      {
        heading: "The six short-answer questions",
        body: [
          "The reinforcement sheet ends with six questions to answer in words. All six are straight from units 4 and 5."
        ],
        numbered: {
          label: "Short answers",
          items: [
            { head: "What does Newton's second law state?", text: "A net force acting on an object causes the object to accelerate in the direction of the force." },
            { head: "What two factors affect the rate of acceleration?", text: "The size of the force and the mass of the object." },
            { head: "At what rate does gravity cause objects to accelerate?", text: "9.81 m/s²." },
            { head: "What is air resistance?", text: "The force air exerts on a moving object, disrupting its motion." },
            { head: "What three factors affect the amount of air resistance?", text: "The speed, the size, and the shape of the object." },
            { head: "What is terminal velocity?", text: "The highest velocity reached by a falling object — once air resistance has grown until it balances gravity, the object stops accelerating and falls at a constant speed." }
          ]
        }
      }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "third-law",
    title: "Newton's Third Law & Momentum",
    blurb: "Forces always come in pairs — and what makes a moving object hard to stop.",
    sections: [
      {
        heading: "Opposite forces",
        body: [
          "When an object applies a force on another object, the second object applies a force of the same size on the first object. And when an object exerts a force on another object, the second object exerts a force on the first object in the opposite direction.",
          "Those two sentences are the whole idea: equal in size, opposite in direction. Every force in the universe works this way — there is no such thing as a lone force acting by itself."
        ],
        callout: "Same size, opposite direction. Always both."
      },
      {
        heading: "Newton's third law of motion",
        body: [
          "According to Newton's third law of motion, when one object applies a force on a second object, the second object applies an equal force in the opposite direction on the first object.",
          "Any time a person pushes against a stationary object, the object exerts an equal and opposite force on the person. Lean on a wall and the wall leans back on you with exactly the same force. That sounds strange until you remember the wall doesn't have to do anything active — the force appears simply because you pushed.",
          "The short version people memorize is \"for every action there is an equal and opposite reaction,\" but say the long version on a test. It names which object each force acts on, and that is the part that earns the marks."
        ],
        law: true,
        callout: "The wall pushes back just as hard as you push on it."
      },
      {
        heading: "Force pairs, and why they don't cancel",
        body: [
          "A force pair is the forces that two objects apply to each other. The forces in a force pair are equal in strength and act in opposite directions.",
          "So why doesn't everything just cancel out and stay still? Because each force acts on a different object. That is the single most important sentence in this lesson.",
          "Balanced forces — the ones from unit 3 that cancel — both act on the same object. A book on a table has gravity pulling it down and the table pushing it up, both acting on the book, so the book stays put. A force pair is different: you push the wall, the wall pushes you. One force is on the wall, the other is on you. They can't cancel because they aren't acting on the same thing.",
          "Written out fully: for every action force, there is a reaction force that is equal in size but opposite in direction of the action force."
        ],
        terms: [
          { term: "Force pair", def: "The two forces that two objects apply to each other — equal in strength, opposite in direction, acting on different objects." }
        ],
        compare: {
          left: { label: "Balanced forces", points: ["Both act on the SAME object", "They cancel out", "Net force is zero", "Book on a table: gravity down, table up"] },
          right: { label: "A force pair", points: ["Each acts on a DIFFERENT object", "They never cancel", "Each object feels its own force", "You push the wall, the wall pushes you"] }
        },
        callout: "Force pairs don't cancel because the two forces act on two different objects."
      },
      {
        heading: "Using the third law",
        body: [
          "When you push against an object, the force you apply is called the action force. Newton's third law establishes that the object you push on applies an equal and opposite reaction force against you.",
          "So what makes anything move at all? According to Newton's second law of motion, when the reaction force results in an unbalanced force, there is a net force, and the object accelerates.",
          "Swimming is the clearest example. You push the water backward — that's the action force. The water pushes you forward with an equal force — that's the reaction. The water goes backward and you go forward, because the two forces act on two different things."
        ],
        list: {
          label: "Action and reaction in everyday life",
          items: [
            "A swimmer pushes water backward; the water pushes the swimmer forward.",
            "A rocket pushes exhaust gas downward; the gas pushes the rocket upward.",
            "You push down on the ground when you walk; the ground pushes you forward.",
            "A bat pushes on a ball; the ball pushes back on the bat just as hard."
          ]
        },
        callout: "Action force is what you apply. Reaction force is what pushes back on you."
      },
      {
        heading: "Momentum",
        body: [
          "Momentum is a measure of how hard it is to stop a moving object. Momentum is the product of an object's mass and its velocity.",
          "Written as a formula: momentum = mass × velocity, or p = m · v. Mass is in kilograms and velocity is in m/s, so momentum comes out in kg·m/s.",
          "Be careful with the first word. It is mass, not weight — the same distinction from unit 2. Weight is a force measured in newtons; mass is the quantity of matter in kilograms, and that is what goes into the momentum formula.",
          "A 1000 kg car travelling at 20 m/s has a momentum of 20,000 kg·m/s. A 2000 kg truck moving at only 10 m/s has exactly the same momentum — twice the mass, half the speed. Either one is equally hard to stop."
        ],
        terms: [
          { term: "Momentum", def: "A measure of how hard it is to stop a moving object. momentum = mass × velocity." }
        ],
        callout: "p = m · v. Mass in kilograms, never weight in newtons."
      },
      {
        heading: "Force and change in momentum",
        body: [
          "According to Newton's second law of motion, the force on an object is equal to the mass of the object multiplied by the acceleration, or the change in the object's velocity. Acceleration is a change in velocity — those two phrases describe the same thing, which is why the blank is \"change\" and not \"acceleration\" all over again.",
          "Because momentum is the product of mass and velocity, the force on an object equals its change in momentum. A force applied over a stretch of time changes how much momentum an object has, and that quantity — force multiplied by time — is called impulse.",
          "This is why crumple zones, airbags and landing on a crash mat all work. Stopping 20 kg·m/s of momentum in 2 seconds needs 10 N of force. Stopping the very same momentum in 0.1 seconds needs 200 N — twenty times the force, because the stop is twenty times quicker. Nothing about the momentum changed; only the time you spread it over did."
        ],
        terms: [
          { term: "Impulse", def: "Force multiplied by the time it acts. An impulse changes an object's momentum." }
        ],
        callout: "Stopping something slowly takes less force than stopping it suddenly."
      },
      {
        heading: "Conservation of momentum",
        body: [
          "In any collision, one object transfers momentum to another object. According to the law of conservation of momentum, the total momentum of a group of objects remains the same unless outside forces act on the objects.",
          "One outside force is friction, which decreases the velocities of billiard balls and most other moving objects, and they lose momentum. That is the usual reason a real collision doesn't look perfectly conserved — momentum leaked out to the table, the floor, or the air.",
          "To use the law, add up the momentum of everything before the collision and set it equal to the total afterwards. Two kilograms moving at 3 m/s into a stationary 1 kg block gives 6 kg·m/s before the crash. If they stick together, the combined 3 kg must still carry 6 kg·m/s, so they move off at 2 m/s."
        ],
        terms: [
          { term: "Law of conservation of momentum", def: "The total momentum of a group of objects stays the same unless an outside force acts on them." }
        ],
        callout: "Total momentum before = total momentum after."
      },
      {
        heading: "Elastic and inelastic collisions",
        body: [
          "In an elastic collision, the colliding objects bounce off each other. In an inelastic collision, the colliding objects stick together.",
          "The names are easy to mix up, so anchor them to something physical: an elastic band bounces back, so elastic means bounce. Inelastic is the opposite — no bounce, they stay stuck.",
          "In elastic and inelastic collisions, the total momentum of all the objects is always the same before and after any collision. This is the point worth remembering: it does not matter which kind of collision it is. Momentum is conserved either way."
        ],
        compare: {
          left: { label: "Elastic", points: ["The objects bounce off each other", "They move apart separately", "Billiard balls, bouncing balls", "Momentum is conserved"] },
          right: { label: "Inelastic", points: ["The objects stick together", "They move off as one object", "Train cars coupling, clay hitting clay", "Momentum is conserved"] }
        },
        callout: "Elastic bounces, inelastic sticks — and both conserve momentum."
      },
      {
        heading: "Telling action from reaction",
        body: [
          "One worksheet gives you pairs of objects and asks which exerts the action force and which exerts the reaction. The rule that sorts them out: the object that does something — the one that moves, pushes or initiates — exerts the action force. The thing it acts on pushes back with the reaction.",
          "Read the pair and ask who is doing the acting. The order the two objects are printed in does not tell you anything, so don't assume the first one listed is the action."
        ],
        numbered: {
          label: "All ten pairs",
          items: [
            { head: "A: swimmer's hands → R: water", text: "The hands push the water." },
            { head: "A: a runner's foot → R: a starting block", text: "The foot pushes the block, even though the block is printed first." },
            { head: "A: a baseball bat → R: a baseball", text: "The bat swings into the ball." },
            { head: "A: a paddle pushing a boat → R: water under a paddle", text: "The paddle pushes the water." },
            { head: "A: a cat jumping off a table → R: a table", text: "The cat pushes off." },
            { head: "A: an arrow → R: a target", text: "The arrow strikes the target." },
            { head: "A: an airplane wing pushing down on air → R: air pushing up on a wing", text: "The wing acts on the air; the air pushes back and that is what lifts the plane." },
            { head: "A: a girl sitting in a chair → R: a chair supporting a girl", text: "The girl presses down; the chair supports. \"Supporting\" is a giveaway that it is the reaction." },
            { head: "A: wind → R: a windmill", text: "The wind does the pushing here, so the windmill is the one reacting." },
            { head: "A: a pencil → R: a piece of paper", text: "The pencil presses on the paper." }
          ]
        },
        callout: "Whoever does the acting exerts the action force. The order on the page means nothing."
      },
      {
        heading: "True or false — the statements to watch",
        body: [
          "A true/false worksheet on this lesson hides its difficulty in a few statements that are only slightly altered. These are the ones worth reading twice."
        ],
        numbered: {
          label: "The ten statements, with the answers",
          items: [
            { head: "FALSE — the third law says the second object exerts a force in the same direction.", text: "Opposite direction. Swapping \"opposite\" for \"same\" is the easiest way to make this statement false." },
            { head: "TRUE — the forces two objects exert on each other are called a force pair.", text: "" },
            { head: "TRUE — forces in a force pair never cancel each other.", text: "Never, because they act on different objects. The word \"never\" looks extreme, which makes people doubt a statement that is actually correct." },
            { head: "FALSE — the force a hammer exerts on a nail is the reaction force.", text: "The hammer is doing the acting, so that is the action force. The nail's push back on the hammer is the reaction." },
            { head: "TRUE — if an object experiences a net unbalanced force, it accelerates.", text: "Straight from the second law." },
            { head: "TRUE — in p = m × v, the letter p stands for momentum.", text: "p is the standard symbol for momentum, even though the word starts with an m." },
            { head: "FALSE — a bullet has more momentum than a moving ship.", text: "A bullet is fast but almost massless; a ship's mass is enormous. Momentum needs both, and the ship wins by a huge margin." },
            { head: "FALSE — in collisions, momentum is seldom conserved unless an outside force acts.", text: "This one is backwards. Momentum IS conserved unless an outside force acts." },
            { head: "TRUE — a collision between two billiard balls is an elastic collision.", text: "They bounce apart, so it is elastic." },
            { head: "FALSE — a force that causes objects to gain momentum is friction.", text: "Friction takes momentum away." }
          ]
        },
        callout: "Watch for \"same\" swapped for \"opposite,\" and for sentences turned backwards."
      },
      {
        heading: "Short answers to have ready",
        body: [
          "The written practice sheet asks these in words. Say the full version — naming which object each force acts on is what earns the mark."
        ],
        numbered: {
          label: "Six to know cold",
          items: [
            { head: "What is Newton's third law?", text: "When one object exerts a force on a second object, the second object exerts a force equal in size and opposite in direction back on the first object." },
            { head: "What are the two parts of a force pair?", text: "The action force and the reaction force." },
            { head: "Why don't those two parts cancel each other?", text: "Because each one acts on a different object. Forces only cancel when they act on the same object." },
            { head: "How does a swimmer move through water?", text: "The swimmer's hands push the water backward — the action force. The water pushes the swimmer forward with an equal and opposite reaction force. Because the two forces act on different things, the swimmer moves." },
            { head: "Determine the momentum of a 3 kg ball moving at 4 m/s.", text: "p = m · v = 3 × 4 = 12 kg·m/s." },
            { head: "Explain conservation of momentum.", text: "The total momentum of a group of objects stays the same unless an outside force acts on them. In a collision momentum moves from one object to the other, but the total is unchanged." }
          ]
        }
      }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "gravitation",
    title: "The Law of Gravitation",
    blurb: "Why everything attracts everything else — and what that means for weight.",
    sections: [
      {
        heading: "About this unit",
        body: [
          "This unit is built from the course overview sheet rather than a full packet, so it is shorter than the others. It covers the law of gravitation and the topics listed under it: gravity, weight, weightlessness, falling objects, circular motion and projectile motion. When the full packet arrives there will be more detail to add."
        ]
      },
      {
        heading: "The law of universal gravitation",
        body: [
          "Every object attracts every other object with a force that is directly proportional to the masses of the objects and inversely proportional to the square of the distance between them.",
          "The word every is doing a lot of work. It is not only planets and stars — you attract this screen, and it attracts you back with exactly the same force, which is a force pair just like the ones in the third law. The force is far too small to notice because your masses are tiny compared with a planet's."
        ],
        law: true,
        callout: "Every object attracts every other object. No exceptions."
      },
      {
        heading: "The formula",
        body: [
          "Force of gravity = (gravitational constant × mass₁ × mass₂) ÷ radius squared, written F = G · m₁ · m₂ ÷ r².",
          "G is the gravitational constant, 6.674 × 10⁻¹¹ N·m²/kg². It never changes anywhere in the universe. m₁ and m₂ are the two masses in kilograms, and r is the distance between their centres in meters.",
          "Read the formula as two separate rules. The masses are on top, so more mass means more force — double either mass and the force doubles. The distance is on the bottom and it is squared, so more distance means less force, and it drops off fast: double the distance and the force falls to one quarter, triple it and the force falls to one ninth.",
          "One caution about wording. The overview sheet says the force is \"inversely proportional to the distance,\" but its own formula has r squared underneath. The formula is the one to trust — this is an inverse-square law, and the squared part is what makes gravity weaken so quickly with distance."
        ],
        numbered: {
          label: "What happens to the force when…",
          items: [
            { head: "One mass doubles → force doubles.", text: "Mass is on top of the fraction, so the force grows in step with it." },
            { head: "The distance doubles → force drops to one quarter.", text: "2 squared is 4, and the 4 is underneath." },
            { head: "The distance triples → force drops to one ninth.", text: "3 squared is 9. Distance matters far more than mass does." }
          ]
        },
        callout: "More mass, more force. More distance, much less force — squared."
      },
      {
        heading: "Gravity, weight and weightlessness",
        body: [
          "Gravity is the attraction between masses; weight is the force gravity exerts on a particular object, which is why W = m · 9.81 works near Earth's surface. The 9.81 is what the gravitation formula produces for an object sitting on this particular planet.",
          "Stand on a different planet and your mass is unchanged but your weight is different, because the planet's mass and radius are different numbers in the formula. Mass travels with you; weight depends on where you are.",
          "Weightlessness confuses almost everyone. Astronauts floating in the space station are not beyond gravity's reach — at that altitude Earth's pull is still almost as strong as it is on the ground. They float because they and the station are both falling around the Earth together, so there is nothing pressing them against a floor. Weightless means nothing is pushing back on you, not that gravity has switched off."
        ],
        callout: "Weightless does not mean gravity-free. It means falling freely with everything around you."
      },
      {
        heading: "Falling, circular and projectile motion",
        body: [
          "All three of these are gravity doing the same job in different situations, which is why they sit together on the sheet.",
          "Falling objects accelerate straight down at 9.81 m/s², whatever their mass, as unit 4 covered. Projectile motion is what happens when something is moving sideways as it falls — a thrown ball keeps its sideways speed while gravity pulls it down at the same 9.81 m/s², and the combination curves its path. The sideways motion and the downward motion don't interfere with each other at all.",
          "Circular motion is the same idea taken further. The Moon is falling toward Earth constantly, but it is also moving sideways fast enough that it keeps missing — so it curves around instead of landing. An orbit is a projectile that never hits the ground."
        ],
        list: {
          label: "Same force, three situations",
          items: [
            "Falling: straight down at 9.81 m/s².",
            "Projectile: sideways motion plus falling at 9.81 m/s², producing a curve.",
            "Circular: moving sideways fast enough that falling becomes orbiting."
          ]
        },
        callout: "An orbit is just falling while moving sideways fast enough to keep missing."
      }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "impulse",
    title: "Impulse",
    blurb: "Force multiplied by time — and why that equals the change in momentum.",
    sections: [
      {
        heading: "Two ways to change momentum",
        body: [
          "The momentum of a body in motion can be changed in two ways. The size of the force producing the motion can be increased or decreased, and the amount of time the force acts can be increased or decreased.",
          "Both of those matter equally, and that is the whole idea behind impulse. A small force applied for a long time can produce the same momentum change as a large force applied over a short time."
        ],
        callout: "Change the force, change the time, or change both."
      },
      {
        heading: "What impulse is",
        body: [
          "Impulse is defined as the product of force multiplied by the time the force acts on a body. It is abbreviated I or J, and written J = F × t.",
          "When a force is applied to a rigid body it changes the momentum of that body. If the momentum of an object changes, then either the mass or the velocity changes. If the mass remains unchanged, then the velocity changes and acceleration occurs.",
          "A force sustained over a long time produces more change in momentum than the same force applied over a short time, because it is the product of the force and the time that matters.",
          "Impulse is measured in N·s, newton seconds, because both the force and the time interval matter in changing momentum."
        ],
        terms: [
          { term: "Impulse (J)", def: "Force multiplied by the time it acts. J = F × t, measured in N·s." }
        ],
        callout: "J = F × t. Measured in newton seconds."
      },
      {
        heading: "Impulse equals change in momentum",
        body: [
          "The impulse is always equal to the change of momentum. That sentence is the most useful thing in this lesson, because it means a question about impulse and a question about momentum change are the same question with different wording.",
          "The units prove it. A newton is 1 kg·m/s², so a newton second is kg·m/s² × s, which cancels down to kg·m/s — exactly the unit of momentum. N·s and kg·m/s are the same unit wearing two different hats.",
          "That gives you a second formula. Since impulse equals change in momentum, F × t = m × Δv. If a question gives you any three of force, time, mass and velocity change, you can always find the fourth."
        ],
        numbered: {
          label: "Four ways to use the same relationship",
          items: [
            { head: "Impulse from force and time → J = F · t", text: "Multiply them." },
            { head: "Impulse from mass and velocity change → J = m · Δv", text: "Also gives the momentum change, because they are the same thing." },
            { head: "Force from impulse and time → F = J ÷ t", text: "Divide the impulse by how long the force acted." },
            { head: "Velocity change from impulse and mass → Δv = J ÷ m", text: "Divide the impulse by the mass." }
          ]
        },
        callout: "Impulse = change in momentum. N·s and kg·m/s are the same unit."
      },
      {
        heading: "The car, step by step",
        body: [
          "A 1000 kg car is at rest at a stoplight. When the light turns green it is pushed by a net force of 2000 N for 10 seconds. The worksheet walks through eleven questions about it, and they build on each other — each answer feeds the next.",
          "Then the car cruises, then it brakes to rest in 4 seconds. Notice what happens to the signs when it brakes: the momentum change and the force both go negative, because they point against the motion."
        ],
        numbered: {
          label: "All eleven answers",
          items: [
            { head: "Acceleration → 2 m/s²", text: "a = F ÷ m = 2000 ÷ 1000. The unit is m/s², not m/s — it is an acceleration." },
            { head: "Change in velocity → 20 m/s", text: "Δv = a · t = 2 × 10." },
            { head: "Impulse → 20,000 N·s", text: "J = F · t = 2000 × 10." },
            { head: "Change in momentum → 20,000 kg·m/s", text: "The same number as the impulse. That is not a coincidence — it is the rule." },
            { head: "Final velocity → 20 m/s", text: "It started at 0 and gained 20 m/s." },
            { head: "Change in momentum while cruising → zero", text: "Constant velocity means momentum is not changing." },
            { head: "Impulse while cruising → zero", text: "No change in momentum means no impulse. The net force is zero." },
            { head: "Change in momentum while braking → −20,000 kg·m/s", text: "From 20,000 down to 0. The minus sign says it is losing momentum." },
            { head: "Impulse while braking → −20,000 N·s", text: "Equal to the momentum change, as always." },
            { head: "Average stopping force → −5000 N", text: "F = J ÷ t = −20,000 ÷ 4. Compare it with the 2000 N that got the car moving: stopping in 4 seconds takes more force than accelerating for 10." },
            { head: "Acceleration while stopping → −5 m/s²", text: "a = Δv ÷ t = −20 ÷ 4. Negative because it is slowing down." }
          ]
        },
        callout: "Stopping in 4 seconds needs more force than accelerating for 10 — same car, shorter time."
      },
      {
        heading: "Watch for numbers you don't need",
        body: [
          "Several of the worksheet problems hand you a number that has nothing to do with the answer. That is deliberate — it is testing whether you understand the relationship or are just grabbing at whatever digits are on the page.",
          "The sheet even has a name for the habit it is trying to break: formula fixation, which it describes as a disease common among physics students who treat the subject as applied maths and combine numbers and equations without asking what they mean.",
          "The cure is to decide what the question is asking for first, then pick only the numbers that relationship needs."
        ],
        numbered: {
          label: "Problems 12 to 16, worked",
          items: [
            { head: "800 N changes an 80 kg fullback's velocity by 10 m/s. Impulse? → 800 N·s", text: "Impulse equals momentum change: m · Δv = 80 × 10 = 800 N·s. The 800 N force is not needed, and it matching the answer is a coincidence." },
            { head: "A 0.80 kg soccer ball gets a 25 N·s impulse. Momentum change? → 25 kg·m/s", text: "No calculation at all. Impulse IS the momentum change, so the answer is the number you were given. The mass is a pure distractor." },
            { head: "A 1200 kg car goes from 25 m/s to 10 m/s in 5.0 s. Force? → −3600 N", text: "Δv = 10 − 25 = −15. Δp = 1200 × −15 = −18,000. F = −18,000 ÷ 5 = −3600 N. Subtract in the right order: final minus initial." },
            { head: "A 90 kg tight end meets a 400 N·s impulse. Velocity change? → about 4.44 m/s", text: "Δv = J ÷ m = 400 ÷ 90. His starting speed of 9.0 m/s is a distractor — the question asks for the change, not the final speed." },
            { head: "A 0.10 kg puck goes from 40 m/s to 0 in 0.025 s. Force? → −160 N", text: "Δp = 0.10 × −40 = −4 kg·m/s. F = −4 ÷ 0.025 = −160 N. A tiny puck produces a big force because the time is so short." }
          ]
        },
        callout: "Decide what you're solving for before you pick up any numbers."
      },
      {
        heading: "The brain twister",
        body: [
          "A 0.10 kg hockey puck is at rest. It gets a force of 20 N for 0.2 seconds that sets it moving. Over the next 2.0 seconds it meets 0.4 N of resistance. Finally it gets 24 N for 0.05 seconds in the direction of motion. What is its final velocity?",
          "The trick is that there are three separate impulses and you add them — but the resistance one is negative, because it pushes against the motion.",
          "First impulse: 20 × 0.2 = +4 N·s. Second: 0.4 × 2.0 = 0.8 N·s, but it resists, so −0.8. Third: 24 × 0.05 = +1.2 N·s. Total: 4 − 0.8 + 1.2 = 4.4 N·s.",
          "That total impulse is the total change in momentum. The puck started at rest, so its final momentum is 4.4 kg·m/s, and v = 4.4 ÷ 0.10 = 44 m/s."
        ],
        callout: "Add the impulses, but make anything that opposes the motion negative."
      },
      {
        heading: "Where impulse shows up",
        body: [
          "Every one of these is a force applied over a stretch of time to change something's momentum."
        ],
        list: {
          label: "Examples from the sheet",
          items: [
            "The gunpowder accelerating the bullet in a rifle.",
            "The bow string accelerating the arrow.",
            "The rocket engines accelerating the shuttle.",
            "The fist accelerating the punching bag.",
            "A golf club striking a golf ball.",
            "A tennis racket striking a tennis ball."
          ]
        }
      },
      {
        heading: "Where the formula comes from",
        body: [
          "The sheet builds the impulse relationship out of two things you already know, and it is worth following once so the formula stops looking arbitrary.",
          "Start with force = mass × acceleration. Acceleration is change in velocity ÷ change in time. Substitute the second into the first and you get force = mass × (change in velocity ÷ change in time).",
          "Multiply both sides by the change in time and the time cancels on the right: force × change in time = mass × change in velocity. The left side is impulse. The right side is change in momentum, since momentum is mass × velocity.",
          "So impulse = change in momentum is not a separate rule to memorize. It is F = ma rearranged."
        ],
        numbered: {
          label: "The chain, line by line",
          items: [
            { head: "Force = mass × acceleration", text: "Newton's second law." },
            { head: "Acceleration = change in velocity ÷ change in time", text: "The definition of acceleration." },
            { head: "Therefore force = mass × change in velocity ÷ change in time", text: "Substituting the second into the first." },
            { head: "So force × change in time = mass × change in velocity", text: "Multiply both sides by time." },
            { head: "That is: impulse = change in momentum", text: "Because force × time is impulse and mass × velocity is momentum." }
          ]
        },
        callout: "Impulse = change in momentum is just F = ma with the time moved across."
      },
      {
        heading: "The worked example from the sheet",
        body: [
          "A 3 kg box is pushed with a force of 15 N for 5 seconds. Find the impulse.",
          "Impulse = force × time interval = 15 N × 5 s = 75 N·s.",
          "Notice the mass was not needed. Impulse only asks for force and time. The 3 kg matters if you then want the velocity change: Δv = J ÷ m = 75 ÷ 3 = 25 m/s."
        ],
        callout: "Impulse needs force and time. Mass only enters when you want the velocity change."
      },
      {
        heading: "Force-time graphs",
        body: [
          "A force vs. time graph shows force on the y-axis and time on the x-axis — for example, the force applied to a shopping cart over time as it is pushed across the supermarket.",
          "On this kind of graph the slope is not what matters. The area is. The area under a force-time graph is force multiplied by time, which is impulse. So the area under the curve tells you how much the momentum changed.",
          "If the force is constant the area is a rectangle, so you multiply height by width: a steady 15 N for 5 seconds gives an area of 75 N·s. If the force ramps up in a straight line from zero the area is a triangle, so you take half the base times the height: a force climbing from 0 to 20 N over 4 seconds gives ½ × 4 × 20 = 40 N·s.",
          "Impulse is also a vector quantity, having both magnitude and direction, and it points the same direction as the applied net force."
        ],
        list: {
          label: "Reading the graph",
          items: [
            "The y-axis is force, the x-axis is time.",
            "The slope means nothing here — don't calculate it.",
            "Area = impulse = change in momentum.",
            "Constant force: area of a rectangle. Ramping force: area of a triangle."
          ]
        },
        callout: "On a force-time graph, the area under the line is the impulse."
      },
      {
        heading: "Thrust",
        body: [
          "A system with variable mass is one that throws part of itself away — a rocket burning fuel is the standard example.",
          "When a system expels mass in one direction, the force the expelled mass applies to the system is called thrust. The force the system applies to the mass being expelled is equal in magnitude but opposite in direction.",
          "That last sentence should sound familiar: it is Newton's third law. The rocket pushes exhaust gas one way, the gas pushes the rocket the other way, and they are a force pair."
        ],
        terms: [
          { term: "Thrust", def: "The force that expelled mass applies back on the system that expelled it." }
        ],
        callout: "Thrust is the third law with the rocket pushing its own fuel away."
      }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "collisions",
    title: "Collision Problems",
    blurb: "Every conservation-of-momentum problem, and the traps in each kind.",
    sections: [
      {
        heading: "The one rule behind all of them",
        body: [
          "For a collision between two objects in an isolated system, the total momentum of the two objects before the collision is equal to the total momentum of the two objects after the collision. The momentum lost by the first object is gained by the second object, and vice versa. There are no exceptions to this law.",
          "Every problem on these sheets is that one sentence turned into arithmetic. Write it the same way every time:",
          "(m × v)₁ before + (m × v)₂ before = (m × v)₁ after + (m × v)₂ after",
          "Fill in the three numbers you know, and solve for the one you don't. What changes from problem to problem is only what the right-hand side looks like."
        ],
        law: true,
        callout: "Total momentum before = total momentum after. Every time."
      },
      {
        heading: "Four shapes of problem",
        body: [
          "Before doing any arithmetic, work out which of these four you are looking at. That decides how the right-hand side is written, and almost every lost mark comes from setting that up wrong."
        ],
        numbered: {
          label: "Identify the shape first",
          items: [
            { head: "They stick together (inelastic).", text: "One combined object afterwards, so the right side is a single term: (m₁ + m₂) × v. Watch for words like couples, embeds, catches, holds on, or \"move as a single object.\"" },
            { head: "They bounce off each other (elastic or semi-elastic).", text: "Two separate terms afterwards, each with its own velocity. Look for bounces, rebounds, or two different speeds given for afterwards." },
            { head: "Something passes through.", text: "Still two terms — the bullet keeps going at a slower speed and the target moves off. The bullet's mass appears on both sides." },
            { head: "An explosion or push-off.", text: "Everything starts at rest, so the total before is zero. That means the two momenta afterwards must cancel: one object goes one way, the other goes the opposite way." }
          ]
        }
      },
      {
        heading: "Objects that stick together",
        body: [
          "The most common shape. Add the momenta before, then divide by the combined mass.",
          "A 13,500 kg freight car at 4.5 m/s couples with a 25,000 kg car at rest. Before: 13,500 × 4.5 = 60,750 kg·m/s. The combined mass is 38,500 kg, so v = 60,750 ÷ 38,500 = 1.58 m/s.",
          "A 40 kg girl at 3.5 m/s is caught by a 65 kg friend standing still. Before: 140 kg·m/s. Combined mass 105 kg. v = 140 ÷ 105 = 1.33 m/s.",
          "A 0.01 kg bullet at 700 m/s embeds in a 0.95 kg block. Before: 7 kg·m/s. Combined mass 0.96 kg. v = 7 ÷ 0.96 = 7.29 m/s."
        ],
        list: {
          label: "More of the same shape",
          items: [
            "3.2 kg at 5.1 m/s plus 1.8 kg at 1.4 m/s, both rightward: (16.32 + 2.52) ÷ 5.0 = 3.77 m/s.",
            "A 15 kg medicine ball at 20 into a 60 kg person at rest: 300 ÷ 75 = 4.",
            "A 0.150 kg baseball at 45 m/s into a 0.250 kg mitt: 6.75 ÷ 0.40 = 16.9 m/s."
          ]
        },
        callout: "Stick together → one velocity afterwards → divide by the combined mass."
      },
      {
        heading: "Objects that bounce or pass through",
        body: [
          "Here both objects still exist separately afterwards, so the right-hand side keeps two terms.",
          "A 0.015 kg bullet at 500 m/s goes through a 1.5 kg block and leaves at 400 m/s. Before: 0.015 × 500 = 7.5. The bullet afterwards: 0.015 × 400 = 6. So the block must have 7.5 − 6 = 1.5 kg·m/s of momentum, and v = 1.5 ÷ 1.5 = 1 m/s.",
          "A 3000 kg truck at 10 m/s hits a parked 1000 kg car and sets it moving at 15 m/s. Before: 30,000. The car takes 15,000. The truck keeps 15,000, so its new speed is 15,000 ÷ 3000 = 5 m/s.",
          "A rebound is the same shape with one extra catch. A 0.5 kg cart at 129 cm/s hits a 1.5 kg cart at rest and rebounds at 45 cm/s. Rebounds means it reverses, so its velocity afterwards is −45, not 45. Before: 64.5. After: (0.5 × −45) + 1.5v = −22.5 + 1.5v. So 1.5v = 87 and v = 58 cm/s."
        ],
        callout: "\"Rebounds\" means the velocity turns negative. Forgetting that loses the problem."
      },
      {
        heading: "Explosions and push-offs",
        body: [
          "When everything starts at rest the total momentum is zero, and it has to stay zero. So whatever momentum one object gains, the other must gain exactly as much in the opposite direction.",
          "A 55 kg skater at rest throws a 3 kg ball at 8 m/s. The ball carries 3 × 8 = 24 kg·m/s one way, so the skater must carry 24 kg·m/s the other way. v = 24 ÷ 55 = 0.44 m/s, backwards.",
          "The skater moves much slower than the ball because the skater has far more mass. Same momentum, bigger mass, smaller velocity.",
          "This is also what thrust is. A rocket at rest throws gas backwards and moves forwards for exactly this reason."
        ],
        callout: "Starts at rest → the two objects fly apart with equal and opposite momentum."
      },
      {
        heading: "Head-on collisions: the sign trap",
        body: [
          "When the two objects move toward each other, one of the velocities must be negative. Choose a positive direction, stick to it for the whole problem, and give anything moving the other way a minus sign.",
          "A 75 kg fullback runs east at 8 m/s into a 100 kg lineman running west at 4 m/s, and they stick. Taking east as positive: 75 × 8 = 600, and 100 × (−4) = −400. Total before = 200 kg·m/s, not 1000. Combined mass is 175 kg, so v = 200 ÷ 175 = 1.14 m/s east.",
          "A 3000 kg truck at 5 km/hr right meets a 1000 kg car at 10 km/hr left. Total = 15,000 − 10,000 = 5000. Combined mass 4000. v = 1.25 km/hr, rightward.",
          "A 0.5 kg cart at 92.8 cm/s right meets a 1.5 kg cart at 21.6 cm/s left. Total = 46.4 − 32.4 = 14.0 kg·cm/s. Combined mass 2.0 kg, so v = 7 cm/s rightward."
        ],
        list: {
          label: "How to keep the signs straight",
          items: [
            "Pick a positive direction before you write anything down — right, or east.",
            "Anything moving the other way gets a minus sign on its velocity.",
            "Add, don't subtract. The minus sign in the number does the subtracting for you.",
            "A negative answer is not a mistake — it means the combined object moves in the negative direction."
          ]
        },
        callout: "Head-on means one velocity is negative. Add them; the sign does the work."
      },
      {
        heading: "The unit traps",
        body: [
          "Two of the problems warn you to be careful of the units on mass, and they mean it.",
          "A 25.0 gram bullet is 0.025 kg. Leave it in grams and every number afterwards is wrong by a factor of a thousand. Convert first, before anything else goes on the page.",
          "Worked through: a 25.0 g bullet embeds in a 2.35 kg melon and the pair moves off at 3.82 m/s. The combined mass is 0.025 + 2.35 = 2.375 kg, so the momentum afterwards is 2.375 × 3.82 = 9.0725 kg·m/s. All of that came from the bullet, so its entry speed was 9.0725 ÷ 0.025 = 363 m/s.",
          "And the pass-through version: the same bullet enters at 217 m/s and exits at 109 m/s. Before: 0.025 × 217 = 5.425. Bullet after: 0.025 × 109 = 2.725. The melon gets 5.425 − 2.725 = 2.7 kg·m/s, so v = 2.7 ÷ 2.35 = 1.15 m/s."
        ],
        numbered: {
          label: "Before you start any problem",
          items: [
            { head: "Grams → kilograms.", text: "Divide by 1000. A 25.0 g bullet is 0.025 kg." },
            { head: "Keep the speed units consistent.", text: "If the speeds are in cm/s, the answer is in cm/s. You don't have to convert, but you must not mix." },
            { head: "Label the answer.", text: "A velocity is m/s or cm/s, never m/kg. Momentum is kg·m/s." }
          ]
        },
        callout: "Convert grams to kilograms first, before any other arithmetic."
      }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "fbd",
    title: "Free Body Diagrams",
    blurb: "Drawing every force on an object — and reading the net force off the picture.",
    sections: [
      {
        heading: "What a free body diagram is",
        body: [
          "Free body diagrams are simplified representations of an object in a problem, showing the force vectors acting on it. The body is \"free\" because the diagram shows it without its surroundings — everything else in the problem is stripped away, which removes information you don't need.",
          "The object is drawn as a box. Each force is an arrow drawn from the centre of the box outward in the direction the force acts. The size of the arrow reflects the relative magnitude of the force, and each arrow is labelled with the type of force it is.",
          "There is no rule about how many arrows a diagram has. It might be one, two, three or four. The only rule is to show every force acting on that object, and nothing else."
        ],
        terms: [
          { term: "Free body diagram", def: "A drawing of an object as a box, with a labelled arrow for every force acting on it." }
        ],
        diagram: "friction",
        callout: "Draw only the forces acting ON the object. Everything else comes off the page."
      },
      {
        heading: "The seven types of force",
        body: [
          "A force is a push or pull acting upon an object as a result of its interaction with another object. These are the ones the sheet names, each with the symbol used to label it on a diagram."
        ],
        numbered: {
          label: "Know the symbol and the direction",
          items: [
            { head: "Applied force (F_app)", text: "A force applied to an object by a person or another object. Pushing a desk across the room is an applied force on the desk." },
            { head: "Gravity force (F_grav)", text: "The force with which the Earth attracts an object toward itself — its weight. Always directed downward toward the centre of the earth. F_grav = mass × 9.81 m/s²." },
            { head: "Normal force (F_norm)", text: "The support force exerted on an object in contact with another stable object. Always perpendicular to the surface — upward from a floor, sideways from a wall." },
            { head: "Friction force (F_frict)", text: "Exerted by a surface as an object moves across it or tries to. It opposes the motion, so it points opposite the direction of movement. Comes in sliding and static varieties." },
            { head: "Air resistance (F_air)", text: "A special kind of frictional force acting on objects travelling through the air. Often ignored because it is small, but noticeable at high speeds or for large surface areas." },
            { head: "Tension force (F_tens)", text: "Transmitted through a string, rope, cable or wire when it is pulled tight. Directed along the length of the wire, pulling equally on the objects at both ends." },
            { head: "Spring force (F_spring)", text: "Exerted by a compressed or stretched spring. It always acts to restore the spring to its resting position." }
          ]
        },
        callout: "Gravity always points down. Normal force is always perpendicular to the surface. Friction always opposes the motion."
      },
      {
        heading: "Finding the net force",
        body: [
          "Once the diagram is drawn, the net force is just arithmetic on the arrows. Forces in opposite directions subtract; forces in the same direction add.",
          "Do the vertical direction and the horizontal direction separately. Up against down, then left against right. They don't interfere with each other.",
          "If the up and down forces are equal they cancel, and the same for left and right. An object with everything cancelling has a net force of zero, which by the first law means its motion does not change.",
          "The sheet's four situations work out to a net force of 0 N; 900 N upward; 60 N leftward; and 30 N rightward. Check your arithmetic against those."
        ],
        numbered: {
          label: "The method",
          items: [
            { head: "Draw every force as a labelled arrow.", text: "Gravity down, normal perpendicular to the surface, friction opposing the motion, and any applied or tension forces." },
            { head: "Handle vertical and horizontal separately.", text: "Up minus down, then right minus left." },
            { head: "Subtract opposites, add same directions.", text: "Equal and opposite forces cancel to zero." },
            { head: "Give the answer a direction.", text: "\"60 N\" is incomplete. \"60 N left\" is the answer." }
          ]
        },
        callout: "Vertical and horizontal are separate problems. Solve each on its own."
      },
      {
        heading: "Working backwards to an unknown force",
        body: [
          "Some problems give you the net force and leave one of the individual forces blank. Set it up the same way and solve for the missing arrow.",
          "If a box has 300 N pushing right, an unknown friction force pushing left, and a net force of 60 N to the left, then the leftward force must exceed the rightward by 60 N — so friction is 360 N.",
          "Work in the direction the net force points. If the net force is zero, the opposing forces must be equal, which usually gives you the answer in one step."
        ],
        callout: "Net force of zero means the opposing forces are equal. That is often the whole problem."
      },
      {
        heading: "Spotting a net force on a velocity-time graph",
        body: [
          "A net force causes an acceleration, and acceleration is a change in velocity. So a velocity-time graph tells you whether a net force exists without any numbers at all.",
          "A flat horizontal line means the velocity is not changing, so there is no acceleration and therefore no net force. A line sloping up means the object is speeding up, and a line sloping down means it is slowing down — both are accelerations, so both mean a net force is acting.",
          "The key realisation is that a moving object does not need a net force to keep moving. Constant velocity and zero net force go together, which is the first law again."
        ],
        compare: {
          left: { label: "No net force", points: ["Flat horizontal line", "Velocity is constant", "No acceleration", "Could be at rest or cruising"] },
          right: { label: "Net force acting", points: ["Line slopes up or down", "Velocity is changing", "There is acceleration", "Speeding up or slowing down"] }
        },
        callout: "Flat line, no net force. Any slope at all, there is one."
      }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "projectile",
    title: "Projectile & Circular Motion",
    blurb: "Curved paths — why a thrown ball arcs, and why a car slides off an icy bend.",
    sections: [
      {
        heading: "Projectiles",
        body: [
          "Nearly all the motion so far has been in a straight line, but that is not the only kind of motion. Skateboarders wheel around in circles, cars go around hairpin curves, and rockets shoot into the air and curve back to Earth.",
          "If you have ever played darts, thrown a ball, or shot an arrow from a bow, you have probably noticed that it doesn't travel in a straight line. It starts off straight, then curves downward. This is why dart players and archers learn to aim above the target they are trying to hit.",
          "Anything that is thrown or shot through the air is called a projectile. Because of Earth's gravitational pull and their own inertia, projectiles follow a curved path."
        ],
        terms: [
          { term: "Projectile", def: "Anything thrown or shot through the air." }
        ]
      },
      {
        heading: "Why the path curves",
        body: [
          "When you throw a ball, the force from your hand makes the ball move forward. Suppose it gives the ball a straight line trajectory — motion parallel to Earth's surface. Once you let go of the ball, no other force moves it forward, so it does not accelerate in the horizontal direction. Its horizontal velocity is constant.",
          "But when you let go, something else happens as well. Gravity starts pulling it downward, giving it vertical motion — motion perpendicular to Earth's surface. Gravity makes the ball accelerate downward. So the ball now has constant horizontal velocity but increasing vertical velocity.",
          "Gravity is an unbalanced force acting on the ball, changing the direction of its path from forward to forward-and-downward. The result is a curved path known as a parabolic trajectory, or arc.",
          "The ball's horizontal and vertical motions are completely independent of each other. That independence is the single most important idea in this unit."
        ],
        terms: [
          { term: "Parabolic trajectory", def: "The curved arc a projectile follows, produced by constant horizontal velocity combined with downward acceleration." }
        ],
        compare: {
          left: { label: "Horizontal motion", points: ["No force acts horizontally", "Velocity stays constant", "No acceleration", "Covers equal distances in equal times"] },
          right: { label: "Vertical motion", points: ["Gravity acts downward", "Velocity increases", "Accelerates at 9.81 m/s²", "Falls further each second"] }
        },
        callout: "Constant sideways, accelerating downward. Together they make the arc."
      },
      {
        heading: "The experiment that proves it",
        body: [
          "If you throw a ball horizontally from shoulder height, will it take longer to hit the ground than a ball you simply drop from the same height?",
          "Surprisingly, the answer is no. Both hit the ground at the same time.",
          "If two cannon balls are released at the same time, gravity causes both to accelerate downward at the same rate. Therefore both have the same vertical acceleration due to gravity, 9.81 m/s², regardless of their horizontal velocity.",
          "The thrown ball travels much further, but it does not stay in the air any longer. Its sideways motion has no effect at all on how fast it falls — which is exactly what it means to say the two motions are independent."
        ],
        callout: "Thrown sideways or simply dropped, they land together. Sideways speed doesn't slow the fall."
      },
      {
        heading: "Moving in circles",
        body: [
          "Acceleration is a change in velocity, and that change may be a change in speed, a change in direction, or both. This is the part people forget: changing direction counts as accelerating, even at constant speed.",
          "Picture a bicycle moving at a constant speed along the straightaway of an oval track. Because the speed is constant in a straight line, the bicycle is not accelerating — speed and direction are not changing.",
          "When it enters a curve, it accelerates, because the direction of its velocity changes. The acceleration points toward the centre of the curve, and acceleration toward the centre of a curved path is called centripetal acceleration. The word centripetal means \"toward the centre\".",
          "For the bicycle to be accelerating, some unbalanced force must act on it in a direction toward the centre of the curve. That force is a centripetal force — a force that causes a moving object to move in a curved or circular path."
        ],
        terms: [
          { term: "Centripetal acceleration", def: "Acceleration directed toward the centre of a curved path. Centripetal means \"toward the centre\"." },
          { term: "Centripetal force", def: "A force that causes a moving object to move in a curved or circular path." }
        ],
        callout: "Changing direction is accelerating, even when the speed never changes."
      },
      {
        heading: "Cars on curves",
        body: [
          "When a car rounds a sharp curve on a highway, the centripetal force is the friction between the tires and the road surface. Friction is what pulls the car toward the centre of the curve and keeps it turning.",
          "But if the road is icy or wet and the tires lose their grip, the centripetal force may not be enough to overcome the car's own inertia. The car would then not be able to follow the curve of the road and would shoot off the road in a straight line, in the direction it was travelling from the spot where it lost traction.",
          "Notice what the car does when the force disappears: it goes straight. That is the first law. An object in motion keeps moving in the same direction unless an unbalanced force changes it, and on ice there is no longer a force to do the changing."
        ],
        callout: "Lose the centripetal force and the object doesn't curve outward — it goes straight."
      },
      {
        heading: "Weightlessness revisited",
        body: [
          "We have all seen pictures of astronauts floating inside the space station with equipment suspended in midair beside them. They are experiencing weightlessness.",
          "But to be truly weightless, the astronauts would have to be free from the effects of gravity. Orbiting between 370 and 460 kilometres above Earth and travelling at roughly 27,500 km/hr, the astronauts and everything inside still respond to those effects. In fact, gravity is what keeps the shuttle in orbit.",
          "So what does it really mean to be weightless? Think about how the weight of an object is measured. When you place an object on a scale, gravity causes the object to push down on the scale — the action force. In return, the scale pushes back on the object with a force that is equal and opposite — the reaction force. The dial on the scale measures the amount of upward force needed to offset gravity.",
          "Now suppose the scale is falling, pulled downward by gravity at the same rate (9.81 m/s²) as the object being weighed. The scale could not push back on the object and the dial would read zero. The object would seem to be weightless. This is what is happening on the space station: everything in it, astronauts included, is falling toward Earth at exactly the same rate of acceleration. When an object is influenced only by gravity it is said to be falling freely, or in free fall. The orbiting space station and everything in it are in free fall around Earth."
        ],
        terms: [
          { term: "Free fall", def: "When an object is influenced only by gravity. Everything falls at the same rate, so nothing pushes back — which is what feels like weightlessness." }
        ],
        callout: "A scale falling as fast as you reads zero. That is weightlessness — free fall, not the absence of gravity."
      }
    ]
  },

  /* ---------------------------------------------------------------- */
  {
    id: "motion-practice",
    title: "Motion Practice Problems",
    blurb: "The big practice set worked through, sorted by the formula each problem needs.",
    sections: [
      {
        heading: "Pick the formula first",
        body: [
          "The practice set mixes speed, acceleration, force, weight and falling-object problems together on purpose, so the first job on every question is working out which formula it wants. Sort it before you touch the numbers.",
          "Nearly every problem here is one of five formulas, and the giveaway is which units appear in the question."
        ],
        numbered: {
          label: "Five formulas, and how to spot them",
          items: [
            { head: "speed = distance ÷ time", text: "The question gives you a distance and a time, or asks \"how fast\" or \"how long\"." },
            { head: "acceleration = change in velocity ÷ time", text: "Two different speeds, or a start and a finish, with a time between them." },
            { head: "F = m · a", text: "A mass in kilograms and an acceleration in m/s². Rearrange to m = F ÷ a or a = F ÷ m depending on what is missing." },
            { head: "W = m · 9.81", text: "The question mentions weight, or gives a mass and asks for newtons — and gives no acceleration of its own." },
            { head: "d = ½ · 9.81 · t²  and  v = 9.81 · t", text: "Something is dropped or falls. Distance needs the squared one; speed needs the simple one." }
          ]
        },
        callout: "Decide which of the five it is before writing anything down."
      },
      {
        heading: "Force problems",
        body: [
          "All of these are F = ma in one of its three arrangements. The only question is which quantity is missing."
        ],
        list: {
          label: "Answers to check against",
          items: [
            "3000 kg car at 2 m/s² → F = 6000 N. The unit is newtons, not kilograms.",
            "10 kg bowling ball at 3 m/s² → F = 30 N.",
            "1000 kg car at 5 m/s² → F = 5000 N.",
            "A falling rock producing 147 N → m = 147 ÷ 9.81 = 14.98 kg. Falling, so the acceleration is gravity.",
            "14,000 N at 5 m/s² → m = 2800 kg.",
            "0.5 kg softball hit with 25 N → a = 50 m/s².",
            "2000 kg car producing 5000 N → a = 2.5 m/s².",
            "Same 5000 N on a lighter 1500 kg car → a = 3.33 m/s². Less mass, more acceleration.",
            "5000 N but only 2 m/s² because of the hay bale → m = 2500 kg.",
            "10,000 N on a 500 kg car → a = 20 m/s²."
          ]
        },
        callout: "Force missing: multiply. Mass or acceleration missing: divide."
      },
      {
        heading: "Speed and acceleration problems",
        body: [
          "Speed is distance ÷ time. Acceleration is change in velocity ÷ time. The traps here are almost all unit conversions — minutes that need to be seconds, kilometres that need to be metres.",
          "Convert before you divide, not after."
        ],
        list: {
          label: "Answers to check against",
          items: [
            "20 miles in 2 hours → 10 mi/hr.",
            "0 to 10 m/s in 20 seconds → 0.5 m/s².",
            "9000 m in 12.12 s → 742.57 m/s.",
            "528 m in 4 s → 132 m/s.",
            "350 km at 80 km/hr → 4.375 hours.",
            "6 m/s for 3 minutes → 3 min is 180 s, so 1080 metres. The answer is a distance, so it is in metres.",
            "816 km in 10 hours → 81.6 km/hr.",
            "450 km at 120 m/s → convert to 450,000 m first, then 3750 seconds.",
            "1000 m in 20 minutes → 1200 s, so 0.833 m/s.",
            "0.8 m/s to 7 m/s in 15 s → 0.413 m/s².",
            "1.0 km/s to 1.8 km/s in 0.03 s → the change is 800 m/s, so 26,667 m/s².",
            "50 mph to 80 mph in 5 s → 6 mph per second.",
            "0 to 1700 m/s in 25 s → 68 m/s².",
            "12 m/s to a stop in 36 s → −0.333 m/s². Negative because it is slowing.",
            "2000 kg truck at 3 m/s² → 6000 N.",
            "0 to 60 m/s in 8.0 s → 7.5 m/s².",
            "300 N on a 25 kg object → 12 m/s²."
          ]
        },
        callout: "Minutes to seconds, kilometres to metres — convert first, divide second."
      },
      {
        heading: "Weight problems",
        body: [
          "These use W = m · 9.81, sometimes backwards to find a mass from a weight. One of them also converts newtons to pounds, using the figure the sheet gives: 1.00 N = 0.225 pounds.",
          "A 6000 kg elephant weighs 6000 × 9.81 = 58,860 N, which is 58,860 × 0.225 = about 13,240 pounds.",
          "A 300 pound (1330 N) football player has a mass of 1330 ÷ 9.81 = 135.6 kg. The question gives you a weight and asks for a mass, so divide.",
          "The ultralight car at 540 kg compared with a 1450 kg Honda Accord is 910 kg lighter. Expressed as a weight difference that is 910 × 9.81 = about 8930 N."
        ],
        callout: "Mass to weight, multiply by 9.81. Weight to mass, divide by it."
      },
      {
        heading: "The two that need more care",
        body: [
          "Two problems in the set need a step most of the others don't.",
          "Sophia, mass 52 kg, feels a net force of 1800 N at the bottom of a roller coaster loop. Her acceleration is 1800 ÷ 52 = 34.6 m/s². Straightforward, but worth doing carefully — the division is awkward and it is easy to land a tenth or two off.",
          "Natalya, mass 46.8 kg, floats in a skydiving tunnel feeling 521 N of upward air resistance. Here the air resistance is not the only force on her. Her weight is 46.8 × 9.81 = 459 N downward. The net force is 521 − 459 = 62 N upward, so her acceleration is 62 ÷ 46.8 = 1.32 m/s² upward.",
          "Dividing 521 by 46.8 gives 11.13 m/s², and that is the trap. It treats the air resistance as the only force and forgets that gravity is still pulling her down. Any time a problem gives you one force but the object also has weight, find the net force first."
        ],
        callout: "One force given but the object has weight too? Subtract the weight before dividing."
      },
      {
        heading: "Falling object problems",
        body: [
          "Two formulas cover these. For how far something falls in a given time, distance = ½ × 9.81 × time². For how fast it is going after a given time, velocity = 9.81 × time.",
          "The one to be careful with is distance, because the time is squared. Work out t² first, then multiply.",
          "Luke's shingles dropped from 8.52 m: rearranged, t² = 2 × 8.52 ÷ 9.81 = 1.74, so t = 1.3 seconds.",
          "To reach 19.6 m/s from rest: t = 19.6 ÷ 9.81 = 2.0 seconds. Falling for 5 seconds covers ½ × 9.81 × 25 = 122.6 metres. After 12 seconds a skydiver is moving at 9.81 × 12 = 117.7 m/s.",
          "A ball falling 7.0 m takes t = √(2 × 7.0 ÷ 9.81) = 1.2 seconds, and hits the ground at 9.81 × 1.2 = 11.7 m/s."
        ],
        numbered: {
          label: "Which falling formula",
          items: [
            { head: "Asked for a distance → d = ½ · 9.81 · t²", text: "Square the time first, then multiply by 4.905." },
            { head: "Asked for a speed → v = 9.81 · t", text: "Just multiply. A falling object gains 9.81 m/s every second." },
            { head: "Given a distance, asked for a time → rearrange", text: "t² = 2d ÷ 9.81, then take the square root." }
          ]
        },
        callout: "Distance squares the time. Speed doesn't. That one difference decides the formula."
      }
    ]
  }
];

/* =========================================================================== */

const FLASHCARDS = [
  { topic: "inertia", front: "Inertia", back: "The tendency of an object to resist changes in its state of motion." },
  { topic: "inertia", front: "Newton's first law of motion", back: "An object at rest stays at rest and an object in motion stays in motion with the same speed and in the same direction unless acted upon by an unbalanced force." },
  { topic: "inertia", front: "The condition in Newton's first law", back: "\"Unless acted upon by an unbalanced force.\" The law applies as long as the forces are balanced." },
  { topic: "inertia", front: "State of motion", back: "Whether an object is at rest or moving, how fast it is going, and in what direction." },
  { topic: "inertia", front: "What did people believe before Newton?", back: "That rest was the natural state — moving objects would eventually stop, and a force was necessary to keep an object moving." },
  { topic: "inertia", front: "What does inertia depend on?", back: "Mass only. Not speed, not direction. A more massive object has a greater tendency to resist changes in its state of motion." },
  { topic: "inertia", front: "Why does a seat belt matter, in physics terms?", back: "It provides the unbalanced force that brings you from a state of motion to a state of rest when the car stops." },
  { topic: "inertia", front: "Three ways to make the water spill", back: "The container was at rest and you moved it; it was in motion and you stopped it; it was moving one direction and you changed its direction." },

  { topic: "mass", front: "Mass", back: "The measure of the quantity of matter an object contains. A fundamental unit of measurement." },
  { topic: "mass", front: "The four properties of mass", back: "1. Mass is constant. 2. Mass is the measure of inertia. 3. Mass is conserved. 4. Mass has weight." },
  { topic: "mass", front: "Weight", back: "The measure of the earth's attraction for an object. It changes with location — less on a mountain than in a valley." },
  { topic: "mass", front: "\"Mass is conserved\"", back: "Mass can never be created or destroyed. It can be changed into energy, but the total remains the same." },
  { topic: "mass", front: "\"Matter is lazy\"", back: "An object cannot start moving, stop, speed up, or slow down by itself. A force — a push or a pull — is required." },
  { topic: "mass", front: "Large force needed to speed up or slow an object means…", back: "A large mass. If only a small force is needed, the mass is small." },
  { topic: "mass", front: "Units of mass", back: "Slugs in the English system; grams or kilograms in the metric system. 1 slug = 14.59 kilograms." },
  { topic: "mass", front: "Does mass change if you fly to the moon?", back: "No. The mass of an object stays the same no matter where it is in the universe. Only its weight changes." },

  { topic: "forces", front: "Force", back: "A push or pull upon an object resulting from the object's interaction with another object." },
  { topic: "forces", front: "When does a force stop existing?", back: "When the interaction ceases. Forces only exist as a result of an interaction between two objects." },
  { topic: "forces", front: "Balanced forces", back: "Forces of equal magnitude in opposite directions. They cancel, the object is at equilibrium, and it does not accelerate." },
  { topic: "forces", front: "Equilibrium", back: "The state when all forces acting on an object are balanced, so there is no unbalanced force and no acceleration." },
  { topic: "forces", front: "What do unbalanced forces cause?", back: "Accelerations. An object with an unbalanced force on it is not at equilibrium." },
  { topic: "forces", front: "Contact forces", back: "Forces that result when two interacting objects physically touch. Friction, tension, normal, air resistance, applied, and spring forces." },
  { topic: "forces", front: "Non-contact forces", back: "Action-at-a-distance forces that act despite physical separation: gravitational, magnetic, and electric." },
  { topic: "forces", front: "The Newton (N)", back: "The metric unit of force. One Newton gives a 1-kg mass an acceleration of 1 m/s². 1 N = 1 kg · m/s²." },
  { topic: "forces", front: "Vector quantity", back: "A quantity with both magnitude and direction. Force is a vector, so \"10 N downward\" is complete but \"10 N\" is not." },
  { topic: "forces", front: "Free-body diagram", back: "A diagram showing the object as a box with a labeled arrow for every force acting on it. Arrow size shows magnitude; arrow direction shows direction." },
  { topic: "forces", front: "Normal force", back: "The upward push a surface exerts on an object resting on it — the table pushing up on the book." },

  { topic: "second-law", front: "Newton's second law in words", back: "A net force acting on an object causes the object to accelerate in the direction of the force." },
  { topic: "second-law", front: "Newton's second law as an equation", back: "Force = mass × acceleration, or F = ma. Mass in kilograms, acceleration in m/s²." },
  { topic: "second-law", front: "The two factors that affect acceleration", back: "The size of the force and the mass of the object. More force means more acceleration; more mass means more force is needed for the same acceleration." },
  { topic: "second-law", front: "Solving for acceleration", back: "Rearrange F = ma to a = F ÷ m. Divide the force by the mass." },
  { topic: "second-law", front: "Solving for mass", back: "Rearrange F = ma to m = F ÷ a. Divide the force by the acceleration." },
  { topic: "second-law", front: "1 newton equals", back: "The force needed to give a 1 kg mass an acceleration of 1 m/s². 1 N = 1 kg · 1 m/s²." },
  { topic: "second-law", front: "A problem gives you two masses — what first?", back: "Add them. The force has to accelerate everything that is moving, like a rider plus the motorcycle." },
  { topic: "second-law", front: "Acceleration due to gravity", back: "9.81 m/s². All falling objects gain 9.81 m/s of velocity every second they fall, whatever their mass." },
  { topic: "second-law", front: "Why do a bowling ball and a marble land together?", back: "The bowling ball has more gravity pulling on it, but its greater mass also gives it more inertia. The two effects cancel out." },
  { topic: "second-law", front: "The weight formula", back: "W = m · 9.81 m/s². Mass in kilograms goes in; weight in newtons comes out." },
  { topic: "second-law", front: "What does a 1 kg mass weigh on Earth?", back: "9.81 newtons." },

  { topic: "resistance", front: "Resistance", back: "A force that disrupts motion." },
  { topic: "resistance", front: "The four types of resistance", back: "Gases (air), liquid (water), heat and electricity, and solids (friction)." },
  { topic: "resistance", front: "Why does crumpled paper fall faster than a flat sheet?", back: "Gravity pulls both the same, but the flat sheet meets more air resistance. The difference is resistance, not gravity." },
  { topic: "resistance", front: "What does air resistance depend on?", back: "The speed, size and shape of the object. Larger objects meet more air resistance." },
  { topic: "resistance", front: "Insulator vs conductor", back: "An insulator is a good resistor — it resists heat or electricity. A conductor is a poor resistor, so heat or electricity moves through it easily. Most metals are conductors." },
  { topic: "resistance", front: "Terminal velocity", back: "The highest velocity reached by a falling object, once air resistance has grown until it balances gravity." },
  { topic: "resistance", front: "Why does a falling object stop accelerating?", back: "Air resistance increases until it equals the pull of gravity. The forces become balanced, so by the law of inertia the motion stops changing." },
  { topic: "resistance", front: "Stress", back: "An internal force that resists a change in the form of a body." },
  { topic: "resistance", front: "The three varieties of stress", back: "Tension (pulling), compression (pushing), and shear (forces acting along a surface)." },
  { topic: "resistance", front: "Tension", back: "Stress from a pulling force — a lamp hanging from a beam puts the beam and chain under tension." },
  { topic: "resistance", front: "Compression", back: "Stress from a pushing force — pillars holding up a roof are in compression." },
  { topic: "resistance", front: "Shear", back: "Stress from forces acting along the surface of a body — a blackboard eraser being rubbed across the board." },
  { topic: "resistance", front: "How is stress calculated?", back: "Stress = force ÷ area. The units are force per unit area, such as grams or kilograms per square centimeter." },
  { topic: "resistance", front: "Pressure", back: "The force of a liquid or gas spread over an entire area rather than acting at one point. It acts in all directions." },
  { topic: "resistance", front: "Atmospheric pressure at sea level", back: "10.1 newtons per square centimeter — and it is greatest at sea level, decreasing with altitude." },
  { topic: "resistance", front: "Three instruments that measure pressure", back: "A manometer, a barometer, and an altimeter." },

  { topic: "chapter4", front: "When do you use 9.81, and when don't you?", back: "Use it when the problem gives you no acceleration — the object is falling or being weighed. If the problem gives you an acceleration, use that one instead and leave 9.81 out." },
  { topic: "chapter4", front: "A weightlifter raises a 440 kg barbell at 2 m/s². Force?", back: "F = ma = 440 · 2 = 880 N. The acceleration is given, so 9.81 does not appear anywhere." },
  { topic: "chapter4", front: "The three arrangements of F = ma", back: "Force missing: F = m · a. Acceleration missing: a = F ÷ m. Mass missing: m = F ÷ a." },
  { topic: "chapter4", front: "How do you find friction from an applied force?", back: "Friction = applied force − net force. Find the net force with F = ma first, then subtract it from what you applied." },
  { topic: "chapter4", front: "Which direction does friction act?", back: "Always opposite the motion." },
  { topic: "chapter4", front: "Speed of a falling object after t seconds", back: "v = g · t = 9.81 × the time. A falling object gains 9.81 m/s of speed every second." },
  { topic: "chapter4", front: "A pot falls for 2.5 seconds. How fast is it going?", back: "v = 9.81 · 2.5 = 24.5 m/s. The height it fell from is not needed." },
  { topic: "chapter4", front: "The hidden word in the Chapter 4 puzzle", back: "ACCELERATION — \"Force equals acceleration times mass,\" which is F = ma written backwards." },
  { topic: "chapter4", front: "Why doesn't a heavy object fall faster than a light one?", back: "Gravity pulls harder on it, but its greater mass also gives it more inertia. The two effects increase by the same amount and cancel, so both accelerate at 9.81 m/s²." },
  { topic: "chapter4", front: "Why do insects survive long falls?", back: "They have a large surface area for their weight, so air resistance balances gravity almost at once. Their terminal velocity is very low, so they land slowly." },
  { topic: "chapter4", front: "Home run versus bunt, in terms of the second law", back: "A swing applies a much larger force, so by F = ma the ball accelerates far more and travels further. A bunt applies a small force and barely accelerates the ball." },
  { topic: "chapter4", front: "Why does a large mass weigh more than a small one?", back: "W = m · 9.81. Gravity's pull is the same for everything, so the only difference is the mass — a bigger mass in gives a bigger weight out." },

  { topic: "third-law", front: "Newton's third law of motion", back: "When one object applies a force on a second object, the second object applies an equal force in the opposite direction on the first object." },
  { topic: "third-law", front: "Force pair", back: "The forces that two objects apply to each other — equal in strength, opposite in direction, each acting on a different object." },
  { topic: "third-law", front: "Why don't the forces in a force pair cancel?", back: "Because each one acts on a different object. Forces only cancel when they act on the same object." },
  { topic: "third-law", front: "Action force vs reaction force", back: "The action force is the one you apply to an object. The reaction force is the equal and opposite force that object applies back on you." },
  { topic: "third-law", front: "If the forces are always equal, why does anything move?", back: "The two forces act on different objects. When the force on one object is unbalanced, there is a net force and that object accelerates." },
  { topic: "third-law", front: "Momentum", back: "A measure of how hard it is to stop a moving object. momentum = mass × velocity, in kg·m/s." },
  { topic: "third-law", front: "The momentum formula", back: "p = m · v — mass in kilograms times velocity in m/s. Mass, not weight." },
  { topic: "third-law", front: "Impulse", back: "Force multiplied by the time it acts. An impulse changes an object's momentum." },
  { topic: "third-law", front: "Why do airbags and crumple zones work?", back: "They stretch the stopping time out. The same change in momentum spread over more time needs much less force." },
  { topic: "third-law", front: "Law of conservation of momentum", back: "The total momentum of a group of objects remains the same unless outside forces act on them." },
  { topic: "third-law", front: "What outside force makes billiard balls lose momentum?", back: "Friction, which decreases their velocities." },
  { topic: "third-law", front: "Elastic collision", back: "The colliding objects bounce off each other. Think of an elastic band bouncing back." },
  { topic: "third-law", front: "Inelastic collision", back: "The colliding objects stick together and move off as one." },
  { topic: "third-law", front: "Is momentum conserved in both kinds of collision?", back: "Yes. In elastic and inelastic collisions the total momentum of all the objects is the same before and after." },

  { topic: "gravitation", front: "The law of universal gravitation", back: "Every object attracts every other object with a force directly proportional to the masses and inversely proportional to the square of the distance between them." },
  { topic: "gravitation", front: "The gravitation formula", back: "F = G · m₁ · m₂ ÷ r² — the gravitational constant times both masses, divided by the distance squared." },
  { topic: "gravitation", front: "What is G?", back: "The gravitational constant, 6.674 × 10⁻¹¹ N·m²/kg². It is the same everywhere in the universe." },
  { topic: "gravitation", front: "If the distance doubles, what happens to gravity?", back: "The force drops to one quarter. Distance is squared on the bottom of the formula, so 2² = 4." },
  { topic: "gravitation", front: "If one mass doubles, what happens to gravity?", back: "The force doubles. Mass is on top of the fraction, so the force grows in step with it." },
  { topic: "gravitation", front: "Why do astronauts float if gravity still acts on them?", back: "They and their spacecraft are falling around the Earth together, so nothing is pressing back on them. Weightless means nothing pushes on you, not that gravity is gone." },
  { topic: "gravitation", front: "Projectile motion", back: "Sideways motion combined with falling at 9.81 m/s². The two are independent, and together they curve the path." },
  { topic: "gravitation", front: "What is an orbit, really?", back: "An object falling toward Earth while moving sideways fast enough that it keeps missing — a projectile that never lands." },

  { topic: "impulse", front: "Impulse", back: "The product of force multiplied by the time the force acts. J = F × t, measured in N·s." },
  { topic: "impulse", front: "The impulse formula", back: "J = F × t — force times the time it acts." },
  { topic: "impulse", front: "Impulse equals what?", back: "The change in momentum. A question about impulse and a question about momentum change are the same question." },
  { topic: "impulse", front: "Why are N·s and kg·m/s the same unit?", back: "A newton is kg·m/s². Multiply by seconds and it becomes kg·m/s — the unit of momentum. That is why impulse equals momentum change." },
  { topic: "impulse", front: "Two ways to change an object's momentum", back: "Change the size of the force, or change the amount of time the force acts." },
  { topic: "impulse", front: "Finding velocity change from an impulse", back: "Δv = J ÷ m. Divide the impulse by the mass." },
  { topic: "impulse", front: "Finding force from an impulse", back: "F = J ÷ t. Divide the impulse by the time the force acted." },
  { topic: "impulse", front: "A small force for a long time vs a large force briefly", back: "They can produce the same change in momentum, because impulse is the product of force and time." },
  { topic: "impulse", front: "Thrust", back: "When a system expels mass, the force the expelled mass applies back on the system. The rocket pushes the gas, the gas pushes the rocket — a force pair." },
  { topic: "impulse", front: "What is \"formula fixation\"?", back: "Combining whatever numbers are on the page without asking what they mean. The cure is to decide what you are solving for first, then pick only the numbers you need." },

  { topic: "collisions", front: "The conservation of momentum equation", back: "(m·v)₁ before + (m·v)₂ before = (m·v)₁ after + (m·v)₂ after. Total momentum before equals total after." },
  { topic: "collisions", front: "They stick together — how do you write the right-hand side?", back: "As one term: (m₁ + m₂) × v. One combined object means one velocity." },
  { topic: "collisions", front: "They bounce apart — how do you write the right-hand side?", back: "As two separate terms, each with its own velocity afterwards." },
  { topic: "collisions", front: "What does \"rebounds\" tell you about the velocity?", back: "It reverses, so the velocity afterwards is negative. A cart rebounding at 45 cm/s has a velocity of −45." },
  { topic: "collisions", front: "Everything starts at rest — what is the total momentum?", back: "Zero, and it stays zero. The two objects fly apart with equal and opposite momentum." },
  { topic: "collisions", front: "Head-on collision — what do you do with the velocities?", back: "Pick a positive direction and give anything moving the other way a minus sign. Then add; the sign does the subtracting." },
  { topic: "collisions", front: "What is the first thing to do with a mass given in grams?", back: "Convert to kilograms by dividing by 1000, before any other arithmetic. 25.0 g = 0.025 kg." },
  { topic: "collisions", front: "A skater at rest throws a ball. Why does the skater move slower than the ball?", back: "They carry equal and opposite momentum, but the skater has far more mass — so the same momentum gives a much smaller velocity." },
  { topic: "collisions", front: "What units does a velocity answer carry?", back: "m/s, or cm/s if the problem used cm/s. Never kg·m/s — that is momentum." },

  { topic: "impulse", front: "What does the area under a force-time graph give you?", back: "The impulse, which is the change in momentum. The slope means nothing on this graph — only the area." },
  { topic: "impulse", front: "Area under a constant-force graph", back: "A rectangle: height × width. A steady 15 N for 5 s gives 75 N·s." },
  { topic: "impulse", front: "Area under a ramping-force graph", back: "A triangle: ½ × base × height. A force climbing 0 to 20 N over 4 s gives 40 N·s." },
  { topic: "impulse", front: "Where does impulse = change in momentum come from?", back: "F = ma, with acceleration written as change in velocity ÷ time. Multiply both sides by time and you get F × t = m × Δv." },

  { topic: "fbd", front: "Free body diagram", back: "A drawing of an object as a box with a labelled arrow for every force acting on it, and nothing else." },
  { topic: "fbd", front: "F_grav", back: "The gravity force — the object's weight, always pointing downward. F_grav = mass × 9.81 m/s²." },
  { topic: "fbd", front: "F_norm", back: "The normal force — the support force from a surface, always perpendicular to that surface." },
  { topic: "fbd", front: "F_frict", back: "The friction force from a surface, always opposing the motion." },
  { topic: "fbd", front: "F_tens", back: "The tension force, transmitted through a rope or wire pulled tight, directed along its length." },
  { topic: "fbd", front: "F_app and F_air", back: "Applied force (a push or pull from a person or object) and air resistance (friction from travelling through air)." },
  { topic: "fbd", front: "F_spring", back: "The force from a compressed or stretched spring, always acting to restore it to its resting position." },
  { topic: "fbd", front: "How do you find net force from a diagram?", back: "Handle vertical and horizontal separately. Subtract opposing forces, add forces in the same direction, and give the answer a direction." },
  { topic: "fbd", front: "What does a flat line on a velocity-time graph tell you?", back: "Velocity is constant, so there is no acceleration and no net force." },
  { topic: "fbd", front: "What does any slope on a velocity-time graph tell you?", back: "Velocity is changing, so there is an acceleration and therefore a net force." },

  { topic: "projectile", front: "Projectile", back: "Anything thrown or shot through the air. It follows a curved path because of gravity and its own inertia." },
  { topic: "projectile", front: "Parabolic trajectory", back: "The arc a projectile follows — constant horizontal velocity combined with downward acceleration." },
  { topic: "projectile", front: "What happens to a projectile's horizontal velocity?", back: "Nothing. No force acts horizontally once it is released, so the horizontal velocity stays constant." },
  { topic: "projectile", front: "Drop a ball and throw one sideways at the same time — which lands first?", back: "Neither. They land together. Both accelerate downward at 9.81 m/s² regardless of horizontal velocity." },
  { topic: "projectile", front: "Why are horizontal and vertical motion independent?", back: "Gravity acts only downward, so it changes the vertical motion and leaves the horizontal motion alone." },
  { topic: "projectile", front: "Centripetal acceleration", back: "Acceleration toward the centre of a curved path. Centripetal means \"toward the centre\"." },
  { topic: "projectile", front: "Centripetal force", back: "A force that causes a moving object to move in a curved or circular path." },
  { topic: "projectile", front: "Can an object accelerate at constant speed?", back: "Yes — changing direction is a change in velocity, so going around a curve at constant speed is accelerating." },
  { topic: "projectile", front: "What supplies the centripetal force for a car on a curve?", back: "Friction between the tires and the road surface." },
  { topic: "projectile", front: "What happens when a car hits ice on a curve?", back: "It loses the centripetal force, so it cannot follow the curve and shoots off in a straight line — the first law." },
  { topic: "projectile", front: "Free fall", back: "When an object is influenced only by gravity. Everything falls at the same rate, so nothing pushes back." },
  { topic: "projectile", front: "Why does a falling scale read zero?", back: "It is falling at the same 9.81 m/s² as the object on it, so it cannot push back. That reading of zero is what weightlessness is." },

  { topic: "motion-practice", front: "Which formula: given a distance and a time?", back: "speed = distance ÷ time." },
  { topic: "motion-practice", front: "Which formula: given two speeds and a time?", back: "acceleration = change in velocity ÷ time." },
  { topic: "motion-practice", front: "Which formula: something is dropped and you want the distance?", back: "d = ½ × 9.81 × t². Square the time first." },
  { topic: "motion-practice", front: "Which formula: something is dropped and you want the speed?", back: "v = 9.81 × t. No squaring." },
  { topic: "motion-practice", front: "Given a distance fallen, how do you find the time?", back: "Rearrange: t² = 2d ÷ 9.81, then take the square root." },
  { topic: "motion-practice", front: "A problem gives one force but the object has weight too — what first?", back: "Find the net force by subtracting the weight, before dividing by the mass." },
  { topic: "motion-practice", front: "Converting newtons to pounds", back: "1.00 N = 0.225 pounds, the figure the practice sheet gives." }
];

/* ===========================================================================
   QUESTIONS — the quiz pulls a random 15 from this pool each time.
   `answer` is the index (starting at 0) of the correct choice.
   =========================================================================== */

const QUESTIONS = [
  /* ---------------- Inertia & Newton's First Law ---------------- */
  {
    topic: "inertia",
    q: "Which statement best defines inertia?",
    choices: [
      "The force that pulls objects toward the earth",
      "The tendency of an object to resist changes in its state of motion",
      "The speed at which an object is traveling",
      "The amount of space an object takes up"
    ],
    answer: 1,
    why: "Inertia is the tendency of an object to resist changes in its state of motion. It is not a force and it has nothing to do with volume."
  },
  {
    topic: "inertia",
    q: "Complete Newton's first law: an object in motion stays in motion with the same speed and in the same direction unless…",
    choices: [
      "it runs out of energy",
      "enough time passes",
      "it is acted upon by an unbalanced force",
      "it reaches its natural resting place"
    ],
    answer: 2,
    why: "\"Unless acted upon by an unbalanced force\" is the one condition in the law. As long as the forces are balanced, the object keeps doing what it's doing."
  },
  {
    topic: "inertia",
    q: "For about 2000 years before Newton, what did most people believe about motion?",
    choices: [
      "That a force is necessary to keep an object moving",
      "That objects in motion stay in motion forever",
      "That mass and weight are the same thing",
      "That gravity does not exist"
    ],
    answer: 0,
    why: "The dominant thought before Newton was that rest was the natural state: moving objects would eventually stop, and a force was necessary to keep an object moving. Newton's conception of inertia stood in direct opposition to that."
  },
  {
    topic: "inertia",
    q: "An object is moving East at 5 m/s. The forces acting on it are balanced. What happens next?",
    choices: [
      "It gradually slows down and stops",
      "It continues East at 5 m/s",
      "It speeds up",
      "It changes direction"
    ],
    answer: 1,
    why: "With balanced forces there is no unbalanced force, so the first law applies: it continues in the same state of motion — 5 m/s, East."
  },
  {
    topic: "inertia",
    q: "Mac says that if he flings the Jell-O with a greater speed it will have greater inertia. Tosh says inertia does not depend on speed, but on mass. Who is right?",
    choices: [
      "Mac — faster objects are harder to stop, so they have more inertia",
      "Tosh — inertia depends only upon mass",
      "Both are partly right — inertia depends on both speed and mass",
      "Neither — inertia depends on the direction of motion"
    ],
    answer: 1,
    why: "Tosh is right, and completely right. Inertia is determined by mass alone. Flinging the Jell-O faster changes its speed, not its inertia."
  },
  {
    topic: "inertia",
    q: "A 2-kg object is moving horizontally with a speed of 4 m/s. According to Newton's first law, how much net force is required to keep the object moving at this speed and in this direction?",
    choices: ["8 Newtons", "0 Newtons", "20 Newtons", "6 Newtons"],
    answer: 1,
    why: "None at all. A force is only needed to change an object's state of motion, never to maintain it. This is the single biggest break from pre-Newton thinking."
  },
  {
    topic: "inertia",
    q: "Imagine a place in the cosmos far from all gravitational and frictional influences. You throw a rock. What does the rock do?",
    choices: [
      "It gradually slows down and stops",
      "It continues in motion in the same direction at constant speed",
      "It curves downward",
      "It stops as soon as it leaves your hand"
    ],
    answer: 1,
    why: "With no gravity and no friction, there is no unbalanced force to change the rock's state of motion, so it keeps going in the same direction at the same speed."
  },
  {
    topic: "inertia",
    q: "In a weightless environment in space, would it require a force to set an object in motion?",
    choices: [
      "No — without weight, objects move on their own",
      "No — inertia only exists where there is gravity",
      "Yes — the object still has mass, so it still has inertia",
      "Only if the object is very large"
    ],
    answer: 2,
    why: "Weightlessness changes the pull of gravity, not the amount of matter. The object still has mass, so it still has inertia, and a force is still needed to change its state of motion."
  },
  {
    topic: "inertia",
    q: "Fred spends every Sunday at rest on the sofa watching football and eating large quantities of food. What effect does this have on his inertia?",
    choices: [
      "No effect — inertia depends on how much he moves",
      "It decreases his inertia because he is at rest",
      "It increases his mass, and therefore increases his inertia",
      "It increases his weight but not his inertia"
    ],
    answer: 2,
    why: "Eating increases his mass. Because mass is the measure of inertia, more mass means more inertia. Sitting still has nothing to do with it."
  },
  {
    topic: "inertia",
    q: "Benny is chased through the woods by a bull moose. Why does running in a zigzag help him?",
    choices: [
      "The moose gets dizzy and loses track of him",
      "The moose's large mass gives it large inertia, so it resists changing direction quickly",
      "Zigzagging makes Benny move faster than the moose",
      "The moose has less inertia than Benny, so it cannot keep up"
    ],
    answer: 1,
    why: "The moose's enormous mass means enormous inertia — a strong resistance to any change in its state of motion, including a change in direction. Benny has less mass, so he can change direction much more easily."
  },
  {
    topic: "inertia",
    q: "You carry a dish of water around an oval track. When does the water spill?",
    choices: [
      "Only when you are moving fastest",
      "Only when you first start moving",
      "Whenever the state of motion of the container is changed",
      "Only on the straight sections of the track"
    ],
    answer: 2,
    why: "The water resists any change in its own state of motion. It spills when the container starts, stops, or changes direction — all three are changes in state of motion."
  },
  {
    topic: "inertia",
    q: "A car accelerates forward from rest and the coffee spills. Which way does it go, and why?",
    choices: [
      "Toward the windshield, because the coffee is pushed forward",
      "Out of the back of the cup, because the coffee tends to stay at rest",
      "Straight up, because the car shakes",
      "It doesn't spill — the cup moves with the coffee"
    ],
    answer: 1,
    why: "The road provides an unbalanced force on the car's wheels, so the car accelerates forward. Nothing pushes the coffee, so it remains at rest in the same position — and the cup moves forward out from under it."
  },
  {
    topic: "inertia",
    q: "A car brakes hard to a stop. What does the coffee in the cup do?",
    choices: [
      "Stops at the same moment the car does",
      "Spills out the back of the cup",
      "Continues forward in the same direction, toward the windshield",
      "Stays perfectly level"
    ],
    answer: 2,
    why: "Friction on the locked wheels is the unbalanced force that stops the car. No unbalanced force acts on the coffee, so it continues in motion with the same speed and in the same direction."
  },
  {
    topic: "inertia",
    q: "In terms of Newton's first law, what does a seat belt do?",
    choices: [
      "It removes your inertia",
      "It provides the unbalanced force that brings you from motion to rest",
      "It reduces the mass of the passenger",
      "It balances the force of gravity"
    ],
    answer: 1,
    why: "Without it, you keep moving forward when the car stops. The belt supplies the unbalanced force that changes your state of motion from motion to rest."
  },
  {
    topic: "inertia",
    q: "You tighten a loose hammer head onto its wooden handle by banging the bottom of the handle against a hard surface. Why does this work?",
    choices: [
      "The impact heats the metal so it expands",
      "The handle stops abruptly but the head stays in motion and slides further down",
      "The vibration loosens the wood fibers",
      "Gravity pulls the head down"
    ],
    answer: 1,
    why: "When the handle hits the surface it stops, but nothing stops the hammer head. The head keeps on doing what it was doing — moving downward — and wedges itself tighter onto the handle."
  },
  {
    topic: "inertia",
    q: "Headrests are placed in cars to prevent whiplash injuries during which kind of collision?",
    choices: ["Head-on collisions", "Rear-end collisions", "Side-impact collisions", "Rollovers"],
    answer: 1,
    why: "In a rear-end collision the car and your body are suddenly pushed forward while your head, with nothing acting on it, tends to stay where it was. The headrest supplies the force that moves your head along with the rest of you."
  },
  {
    topic: "inertia",
    q: "A skateboard hits a curb and stops suddenly. What happens to the rider?",
    choices: [
      "The rider stops with the board",
      "The rider falls straight down",
      "The rider continues forward, off the front of the board",
      "The rider is pushed backward"
    ],
    answer: 2,
    why: "The curb provides an unbalanced force on the board, not on the rider. The rider keeps moving forward with the same speed in the same direction."
  },
  {
    topic: "inertia",
    q: "Two bricks look identical. One is mortar and one is Styrofoam. Without lifting them, you give each an identical push. How do you know which is which?",
    choices: [
      "The one that offers the least resistance has the least mass — that's the Styrofoam",
      "The one that offers the least resistance has the most mass",
      "They will resist exactly the same because they are the same size",
      "You cannot tell without lifting them"
    ],
    answer: 0,
    why: "Resistance to a change in state of motion is inertia, and inertia is measured by mass. The brick that barely resists has the least inertia and therefore the least mass."
  },
  {
    topic: "inertia",
    q: "A bowling ball rolls slowly down the lane. A ping-pong ball is fired across the room much faster. Which has more inertia?",
    choices: [
      "The ping-pong ball, because it is moving faster",
      "The bowling ball, because it has more mass",
      "They have the same inertia because both are moving",
      "Whichever one travels farther"
    ],
    answer: 1,
    why: "Speed has nothing to do with it. Inertia is set by mass alone, and the bowling ball has far more mass — so it has far more inertia even though it is moving slower."
  },
  {
    topic: "inertia",
    q: "You throw the same baseball twice: once gently, once as hard as you can. How does its inertia compare between the two throws?",
    choices: [
      "Greater on the hard throw",
      "Greater on the gentle throw",
      "Exactly the same both times",
      "It depends how far it travels"
    ],
    answer: 2,
    why: "It is the same ball with the same mass, so it has the same inertia both times. Throwing it harder changes its speed, not its resistance to a change in its state of motion."
  },
  {
    topic: "inertia",
    q: "Which of these would actually increase an object's inertia?",
    choices: [
      "Speeding it up",
      "Changing its direction",
      "Adding more mass to it",
      "Moving it to a place with less gravity"
    ],
    answer: 2,
    why: "Mass is the only thing inertia depends on, so the only way to increase it is to add mass. Speed and direction describe the object's motion, and gravity affects weight — none of those change inertia."
  },

  /* ---------------- Mass ---------------- */
  {
    topic: "mass",
    q: "Which is heavier: a ton of feathers or a ton of iron?",
    choices: [
      "The iron, because it is denser",
      "The feathers, because there are more of them",
      "Neither — a ton is a ton",
      "It depends on the temperature"
    ],
    answer: 2,
    why: "A ton is a ton whether it is made of feathers or iron. Mass measures the quantity of matter, not how much space it takes up."
  },
  {
    topic: "mass",
    q: "Mass is best defined as:",
    choices: [
      "The measure of the quantity of matter an object contains",
      "The pull of gravity on an object",
      "The amount of space an object occupies",
      "The force needed to lift an object"
    ],
    answer: 0,
    why: "Mass is the measure of the quantity of matter an object contains, and it is a fundamental unit of measurement. The pull of gravity on an object is its weight."
  },
  {
    topic: "mass",
    q: "You compress an object, change its volume, and carry it up a mountain. What happens to its mass?",
    choices: [
      "It increases", "It decreases", "It stays the same", "It becomes zero"
    ],
    answer: 2,
    why: "None of those changes the quantity of matter. The mass of an object stays the same no matter where it is in the universe."
  },
  {
    topic: "mass",
    q: "Which of these changes depending on where an object is located?",
    choices: ["Its mass", "Its weight", "Its inertia", "Its quantity of matter"],
    answer: 1,
    why: "Weight is the measure of earth's attraction for the object, and that attraction gets weaker the further away you are. Mass, inertia, and quantity of matter are all the same thing and none of them change."
  },
  {
    topic: "mass",
    q: "Why would an object weigh less on top of a mountain than in a valley?",
    choices: [
      "There is less matter in it at high altitude",
      "It is further from the earth, so the gravitational pull is smaller",
      "The air is thinner so it floats",
      "Cold temperatures reduce weight"
    ],
    answer: 1,
    why: "Weight is the measure of the earth's attraction for an object. The further away the object is from the earth, the smaller the gravitational pull — so the smaller the weight."
  },
  {
    topic: "mass",
    q: "\"Mass is conserved\" means that mass:",
    choices: [
      "Can be created but not destroyed",
      "Can be destroyed but not created",
      "Can never be created or destroyed",
      "Disappears when an object is burned"
    ],
    answer: 2,
    why: "Mass can never be created or destroyed. It can be changed into energy, but the total remains the same — nothing new is created, one is simply changed into another."
  },
  {
    topic: "mass",
    q: "Mass can be changed into:",
    choices: ["Volume", "Energy", "Weight", "Nothing at all"],
    answer: 1,
    why: "Mass can be changed into energy, but the total mass remains the same. No new mass or energy is created in the process."
  },
  {
    topic: "mass",
    q: "The packet says \"matter is lazy.\" What does that mean?",
    choices: [
      "Heavy objects fall more slowly",
      "An object cannot start, stop, speed up, or slow down by itself — a force is required",
      "Matter loses mass over time",
      "Objects always come to rest eventually"
    ],
    answer: 1,
    why: "An object of a certain mass cannot move itself. For it to start moving, stop, speed up, or slow down, a force is required — a push or a pull. This inactive property of matter is called inertia."
  },
  {
    topic: "mass",
    q: "A very large force is needed to speed up or slow down a certain object. What does that tell you?",
    choices: [
      "It has a large mass", "It has a small mass", "It has no weight", "It is moving very fast"
    ],
    answer: 0,
    why: "When a large force is needed to change an object's motion, it has a large mass. If only a small force is needed, the mass is small. That is what it means to say mass is the measure of inertia."
  },
  {
    topic: "mass",
    q: "Weight is best described as:",
    choices: [
      "The amount of matter in an object",
      "The measure of the earth's attraction for an object",
      "The speed at which an object falls",
      "The same thing as mass"
    ],
    answer: 1,
    why: "The weight of an object is the measure of the earth's attraction for that object. Since that attraction is called gravity, weight and the pull of gravity are the same thing."
  },
  {
    topic: "mass",
    q: "What unit does the English system use to measure mass?",
    choices: ["The pound", "The Newton", "The slug", "The kilogram"],
    answer: 2,
    why: "Mass is measured in slugs in the English system. The metric system uses grams or kilograms."
  },
  {
    topic: "mass",
    q: "One slug is equal to how many kilograms?",
    choices: ["1.459 kilograms", "14.59 kilograms", "145.9 kilograms", "0.1459 kilograms"],
    answer: 1,
    why: "One slug equals 14.59 kilograms."
  },
  {
    topic: "mass",
    q: "An astronaut travels to a planet where gravity is much weaker than on earth. What happens to the astronaut's mass?",
    choices: [
      "It decreases along with the weight",
      "It increases",
      "It stays exactly the same",
      "It becomes zero"
    ],
    answer: 2,
    why: "The mass of an object stays the same no matter where it is in the universe. Only the weight changes, because weight depends on the gravitational pull at that location."
  },
  {
    topic: "mass",
    q: "Which property is the measure of inertia?",
    choices: ["Weight", "Volume", "Mass", "Speed"],
    answer: 2,
    why: "Mass is the measure of inertia. Mass is the quantity that is solely dependent upon the inertia of an object — more inertia means more mass."
  },
  {
    topic: "mass",
    q: "A more massive object, compared with a less massive one:",
    choices: [
      "Has a greater tendency to resist changes in its state of motion",
      "Has a smaller tendency to resist changes in its state of motion",
      "Always moves faster",
      "Has the same inertia"
    ],
    answer: 0,
    why: "The tendency of an object to resist changes in its state of motion varies with mass. More mass means more inertia means more resistance."
  },

  /* ---------------- Forces ---------------- */
  {
    topic: "forces",
    q: "A force is:",
    choices: [
      "A push or pull resulting from the interaction of two objects",
      "The speed of a moving object",
      "The amount of matter in an object",
      "Something an object stores inside itself"
    ],
    answer: 0,
    why: "A force is a push or pull upon an object resulting from the object's interaction with another object. Wherever there is an interaction, there is a force upon each of the objects."
  },
  {
    topic: "forces",
    q: "What happens to the force between two objects when their interaction ceases?",
    choices: [
      "The force stays with the objects",
      "The objects no longer experience the force",
      "The force doubles",
      "The force turns into inertia"
    ],
    answer: 1,
    why: "Forces only exist as a result of an interaction. When the interaction ceases, the two objects no longer experience the force."
  },
  {
    topic: "forces",
    q: "A physics book rests on a tabletop. Which two forces act upon it?",
    choices: [
      "Friction and air resistance",
      "Gravity pulling down and the table pushing up",
      "Gravity pulling down and friction pushing up",
      "Only gravity"
    ],
    answer: 1,
    why: "The Earth's gravitational pull exerts a downward force, and the table pushes upward on the book — the normal force. They are equal in magnitude and opposite in direction, so they balance."
  },
  {
    topic: "forces",
    q: "Two forces are of equal magnitude and in opposite directions. The object they act on is:",
    choices: [
      "Accelerating", "At equilibrium", "Speeding up", "Changing direction"
    ],
    answer: 1,
    why: "Equal magnitude and opposite direction means the forces balance each other. The object is at equilibrium and maintains its state of motion."
  },
  {
    topic: "forces",
    q: "When all the forces acting on an object are balanced, the object:",
    choices: [
      "Will accelerate", "Will not accelerate", "Must be at rest", "Must be moving"
    ],
    answer: 1,
    why: "Balanced forces mean no unbalanced force, so the object will not accelerate. Note it does not have to be at rest — it could be moving at constant speed in a constant direction."
  },
  {
    topic: "forces",
    q: "What do unbalanced forces cause?",
    choices: ["Equilibrium", "Accelerations", "Inertia", "Mass"],
    answer: 1,
    why: "Unbalanced forces cause accelerations. An object acted on by an unbalanced force is not at equilibrium."
  },
  {
    topic: "forces",
    q: "A book slides to the right across a rough table and slows down. Why?",
    choices: [
      "The book ran out of force",
      "Gravity is pulling it backward",
      "Friction acts leftward and nothing balances it",
      "The table pushes it backward"
    ],
    answer: 2,
    why: "Gravity down and the table's push up balance each other. But there is no force present to balance friction, which acts opposite the book's motion. That unbalanced force causes the book to slow down."
  },
  {
    topic: "forces",
    q: "An object is said to be acted upon by an unbalanced force only when:",
    choices: [
      "More than two forces act on it",
      "There is an individual force not balanced by an equal force in the opposite direction",
      "It is moving",
      "It is at rest"
    ],
    answer: 1,
    why: "List every force acting on the object. If two individual forces are of equal magnitude and opposite direction, they balance. An unbalanced force exists only when some individual force is left over with nothing to cancel it."
  },
  {
    topic: "forces",
    q: "Which of these is a contact force?",
    choices: ["Gravitational force", "Magnetic force", "Frictional force", "Electric force"],
    answer: 2,
    why: "Contact forces result when the two interacting objects physically contact each other — friction, tension, normal, air resistance, applied, and spring forces. Gravitational, magnetic, and electric forces are non-contact."
  },
  {
    topic: "forces",
    q: "Which list contains only non-contact forces?",
    choices: [
      "Gravitational, magnetic, electric",
      "Friction, tension, normal",
      "Applied, spring, air resistance",
      "Normal, gravitational, friction"
    ],
    answer: 0,
    why: "Non-contact forces act even when the two objects are not touching. These action-at-a-distance forces are gravitational, magnetic, and electric."
  },
  {
    topic: "forces",
    q: "What makes a force a non-contact force?",
    choices: [
      "It is always very weak",
      "It acts even though the two objects are not physically touching",
      "It only works in space",
      "It cannot cause acceleration"
    ],
    answer: 1,
    why: "Non-contact forces are pushing or pulling forces that result even when the two interacting objects are not in physical contact, yet are able to exert a push or pull despite their physical separation."
  },
  {
    topic: "forces",
    q: "What is the standard metric unit of force?",
    choices: ["The kilogram", "The slug", "The Newton", "The meter per second"],
    answer: 2,
    why: "Force is measured using the standard metric unit known as the Newton, abbreviated \"N.\""
  },
  {
    topic: "forces",
    q: "One Newton is the amount of force required to:",
    choices: [
      "Lift a 1-kg mass off the ground",
      "Give a 1-kg mass an acceleration of 1 m/s²",
      "Move a 1-slug mass one meter",
      "Stop a moving object"
    ],
    answer: 1,
    why: "One Newton is the force required to give a 1-kg mass an acceleration of 1 m/s². That gives the equivalency 1 N = 1 kg · m/s²."
  },
  {
    topic: "forces",
    q: "1 Newton is equivalent to:",
    choices: ["1 kg · m/s²", "1 kg / m·s", "1 kg · m", "1 m/s²"],
    answer: 0,
    why: "Since one Newton gives a 1-kg mass an acceleration of 1 m/s², the units work out to 1 N = 1 kg · m/s²."
  },
  {
    topic: "forces",
    q: "A vector quantity is one that has:",
    choices: [
      "Only a magnitude",
      "Only a direction",
      "Both magnitude and direction",
      "Neither magnitude nor direction"
    ],
    answer: 2,
    why: "A vector quantity has both magnitude and direction. Force is a vector quantity, which is why you must give both to describe it fully."
  },
  {
    topic: "forces",
    q: "Which is a complete description of a force?",
    choices: ["10 Newton", "Downward", "10 Newton downward", "A strong push"],
    answer: 2,
    why: "\"10 Newton\" gives only the magnitude. \"10 Newton downward\" is complete because it gives both the magnitude (10 Newton) and the direction (downward)."
  },
  {
    topic: "forces",
    q: "In a free-body diagram, what does the size of an arrow tell you?",
    choices: [
      "The magnitude of the force",
      "The mass of the object",
      "How long the force has acted",
      "The speed of the object"
    ],
    answer: 0,
    why: "The size of the arrow reflects the magnitude of the force, and the direction of the arrow reveals the direction in which the force is acting."
  },
  {
    topic: "forces",
    q: "A 20-Newton upward force and a 20-Newton downward force act on a book. What is the result?",
    choices: [
      "The book accelerates upward",
      "The book accelerates downward",
      "They balance each other and there is no unbalanced force",
      "The forces add up to 40 Newtons"
    ],
    answer: 2,
    why: "The effect of the 20-Newton upward force is canceled by the 20-Newton downward force. The two individual forces balance, so there is no unbalanced force acting upon the book."
  },
  {
    topic: "forces",
    q: "A book slides right across a table. Gravity pulls down with 20 N, the table pushes up with 20 N, and friction pushes left with 5 N. What happens?",
    choices: [
      "All forces balance and the book keeps a constant speed",
      "An unbalanced 5 N force acts leftward and the book slows down",
      "An unbalanced 20 N force acts downward and the book falls",
      "The book speeds up to the right"
    ],
    answer: 1,
    why: "The 20 N up and 20 N down cancel. Nothing cancels the 5 N of friction, so there is an unbalanced leftward force — opposite the book's motion — and the book slows down."
  },
  {
    topic: "forces",
    q: "\"Unbalanced force\" is another way of saying:",
    choices: ["Net force", "Gravity", "Inertia", "Normal force"],
    answer: 0,
    why: "The unbalanced force is the force left over after all the balanced pairs cancel out — the net force on the object."
  },
  {
    topic: "forces",
    q: "A person stands still on the floor. Which statement is true?",
    choices: [
      "Only gravity acts on the person",
      "Gravity pulls down and the floor pushes up with equal force, so the person is at equilibrium",
      "The person is accelerating downward",
      "There is an unbalanced force on the person"
    ],
    answer: 1,
    why: "The force of gravity exerts a downward force and the floor exerts an upward force. They are equal in magnitude and opposite in direction, so they balance and the person maintains their state of motion."
  },

  /* ---------------- Newton's Second Law ---------------- */
  {
    topic: "second-law",
    q: "Newton's second law of motion states that:",
    choices: [
      "An object at rest stays at rest unless acted on by a force",
      "A net force acting on an object causes it to accelerate in the direction of the force",
      "Every action has an equal and opposite reaction",
      "Mass can never be created or destroyed"
    ],
    answer: 1,
    why: "That is the second law in words. The first law tells you that motion changes only when a net force acts; the second law tells you how much it changes, and in which direction."
  },
  {
    topic: "second-law",
    q: "Newton's second law written as an equation is:",
    choices: ["F = ma", "F = m ÷ a", "a = mF", "m = Fa"],
    answer: 0,
    why: "Force = mass × acceleration. Mass is expressed in kilograms and acceleration in m/s², which gives force in newtons."
  },
  {
    topic: "second-law",
    q: "Which two factors affect the acceleration of an object?",
    choices: [
      "The size of the force and the mass of the object",
      "The weight of the object and how long the force acts",
      "The speed of the object and its direction",
      "The volume of the object and the surface it sits on"
    ],
    answer: 0,
    why: "The larger the force, the greater the acceleration. The larger the mass, the greater the force needed to produce that same acceleration."
  },
  {
    topic: "second-law",
    q: "In which direction does an object accelerate when a net force acts on it?",
    choices: [
      "Always downward",
      "In the direction of the force",
      "Opposite the direction of the force",
      "In whatever direction it was already moving"
    ],
    answer: 1,
    why: "The second law says the object accelerates in the direction of the force. Force is a vector, so its direction is part of the answer."
  },
  {
    topic: "second-law",
    q: "You need to push a stalled car across train tracks as quickly as possible. What gives you the greatest acceleration?",
    choices: [
      "The largest mass with the smallest force",
      "The smallest mass with the greatest force",
      "The largest mass with the greatest force",
      "Mass makes no difference, only force"
    ],
    answer: 1,
    why: "Acceleration goes up when force goes up and down when mass goes up. So push the compact car rather than the SUV, and get the weightlifter to help."
  },
  {
    topic: "second-law",
    q: "What force is needed to accelerate a 50 kg object at 2 m/s²?",
    choices: ["25 N", "52 N", "100 N", "200 N"],
    answer: 2,
    why: "F = m · a = 50 kg · 2 m/s² = 100 N. Multiply the mass by the acceleration."
  },
  {
    topic: "second-law",
    q: "A 70 kg rider sits on a 200 kg motorcycle. What force is needed to accelerate them at 4 m/s²?",
    choices: ["280 N", "800 N", "1080 N", "270 N"],
    answer: 2,
    why: "Add the masses first: 70 + 200 = 270 kg. Then F = 270 · 4 = 1080 N. Forgetting to add the rider's mass is the usual mistake."
  },
  {
    topic: "second-law",
    q: "It takes 3000 N to accelerate an empty 1000 kg car at 3 m/s². A 160 kg wrestler gets in. What force now gives the same acceleration?",
    choices: ["3000 N", "3160 N", "3480 N", "480 N"],
    answer: 2,
    why: "The new mass is 1000 + 160 = 1160 kg, and the acceleration is still 3 m/s². F = 1160 · 3 = 3480 N. Adding 160 to the force instead of the mass gives 3160 N, which is the trap."
  },
  {
    topic: "second-law",
    q: "A 63 kg skater pushes off a wall with a force of 300 N. What is the skater's acceleration?",
    choices: ["18,900 m/s²", "4.76 m/s²", "363 m/s²", "0.21 m/s²"],
    answer: 1,
    why: "The question asks for acceleration, so rearrange: a = F ÷ m = 300 ÷ 63 = 4.76 m/s². Multiplying instead of dividing gives 18,900, which is nowhere near reasonable for a person pushing off a wall."
  },
  {
    topic: "second-law",
    q: "If you know the force and the mass, how do you find the acceleration?",
    choices: [
      "Multiply the force by the mass",
      "Divide the force by the mass",
      "Divide the mass by the force",
      "Subtract the mass from the force"
    ],
    answer: 1,
    why: "F = ma rearranges to a = F ÷ m. Whenever the unknown is on the right side of the formula, you divide."
  },
  {
    topic: "second-law",
    q: "One newton is defined as the force needed to:",
    choices: [
      "Lift a 1 kg mass off the ground",
      "Give a 1 kg mass an acceleration of 1 m/s²",
      "Move a 1 kg mass one meter",
      "Hold a 1 kg mass still"
    ],
    answer: 1,
    why: "1 N = 1 kg · 1 m/s². The newton comes straight out of F = ma with a mass of 1 kg and an acceleration of 1 m/s²."
  },
  {
    topic: "second-law",
    q: "A bowling ball and a marble are dropped from a bridge at the same moment. What happens?",
    choices: [
      "The bowling ball splashes down well before the marble",
      "The marble splashes down first because it is smaller",
      "They splash down at exactly the same time",
      "The bowling ball falls at 9.81 m/s² and the marble falls slower"
    ],
    answer: 2,
    why: "They land together. The bowling ball has more gravitational force on it, but its greater mass also gives it more inertia, so more force is needed to change its velocity. The two effects cancel."
  },
  {
    topic: "second-law",
    q: "At what rate does gravity accelerate falling objects near Earth's surface?",
    choices: ["9.81 m/s²", "9.81 m/s", "1 m/s²", "It depends on the object's mass"],
    answer: 0,
    why: "9.81 m/s², and it is the same for every object regardless of mass. The units are m/s² because it is an acceleration — the velocity increases by 9.81 m/s every second."
  },
  {
    topic: "second-law",
    q: "A falling object has been falling for one second. Its velocity has increased by:",
    choices: ["1 m/s", "9.81 m/s", "9.81 m/s²", "It depends on its mass"],
    answer: 1,
    why: "Accelerating at 9.81 m/s² means gaining 9.81 m/s of velocity every second. The acceleration carries the m/s² label; the velocity gained carries m/s."
  },
  {
    topic: "second-law",
    q: "What is the formula for finding weight?",
    choices: [
      "W = m ÷ 9.81 m/s²",
      "W = m · 9.81 m/s²",
      "W = m + 9.81 m/s²",
      "W = 9.81 m/s² ÷ m"
    ],
    answer: 1,
    why: "Weight is a force, so substitute W for F in F = ma. The acceleration is always gravity, so W = m · 9.81 m/s²."
  },
  {
    topic: "second-law",
    q: "A person has a mass of 45 kg. What is their weight?",
    choices: ["45 N", "4.59 N", "441.45 N", "54.81 N"],
    answer: 2,
    why: "W = m · 9.81 = 45 · 9.81 = 441.45 N. Mass in kilograms goes in, weight in newtons comes out — the two are different quantities with different units."
  },
  {
    topic: "second-law",
    q: "An object with a mass of 1 kg weighs how much on Earth?",
    choices: ["1 N", "9.81 N", "9.81 kg", "0.1 N"],
    answer: 1,
    why: "W = 1 kg · 9.81 m/s² = 9.81 N. This is the standard figure the packet uses to convert between kilograms of force and newtons."
  },
  {
    topic: "second-law",
    q: "Which of these is a mass, and which is a weight?",
    choices: [
      "Kilograms measure weight; newtons measure mass",
      "Kilograms measure mass; newtons measure weight",
      "Both measure the same thing",
      "Newtons measure acceleration"
    ],
    answer: 1,
    why: "Mass is in kilograms and is the quantity of matter. Weight is a force, measured in newtons, and you get it by multiplying mass by 9.81 m/s²."
  },

  /* ---------------- Resistance, Stress & Pressure ---------------- */
  {
    topic: "resistance",
    q: "Resistance is best defined as:",
    choices: [
      "A force that disrupts motion",
      "The mass of an object in motion",
      "The speed at which an object falls",
      "Another word for gravity"
    ],
    answer: 0,
    why: "Resistance is a force that disrupts motion. It is what explains why two objects of the same mass can fall at different rates."
  },
  {
    topic: "resistance",
    q: "A crumpled sheet of paper falls faster than an identical flat sheet. Why?",
    choices: [
      "The crumpled ball has more mass",
      "Gravity pulls harder on compact objects",
      "The flat sheet meets more air resistance",
      "The crumpled ball has more inertia"
    ],
    answer: 2,
    why: "Gravity accelerates all matter at the same rate, and both sheets have the same mass. The only difference is air resistance, which acts more on the spread-out flat sheet."
  },
  {
    topic: "resistance",
    q: "Which is NOT one of the four types of resistance in the packet?",
    choices: [
      "Resistance of gases",
      "Resistance of liquid",
      "Gravitational resistance",
      "Friction of solids"
    ],
    answer: 2,
    why: "The four are gases (air), liquid (water), heat and electricity, and solids (friction). Gravity is a force, but it is not one of the four types of resistance."
  },
  {
    topic: "resistance",
    q: "The amount of air resistance on an object depends on:",
    choices: [
      "Only its mass",
      "Its speed, size and shape",
      "Only how far it has fallen",
      "The temperature of the air"
    ],
    answer: 1,
    why: "Speed, size and shape. The larger the object, the greater the air resistance — which is why holding more of your hand out a car window makes you feel more force."
  },
  {
    topic: "resistance",
    q: "A material that is a good resistor of heat is called:",
    choices: ["A conductor", "An insulator", "A compressor", "A barometer"],
    answer: 1,
    why: "A good resistor of heat is an insulator, which is why insulation goes in walls and roofs. A poor resistor is a conductor — most metals conduct electricity well."
  },
  {
    topic: "resistance",
    q: "Why are fish shaped slim, flat and arched?",
    choices: [
      "To increase their mass",
      "To eliminate some of the resistance of water",
      "To reduce their weight",
      "To increase friction with the water"
    ],
    answer: 1,
    why: "Water resists motion, which is why walking quickly in water is hard. A fish's shape reduces that resistance."
  },
  {
    topic: "resistance",
    q: "Friction is an example of which type of resistance?",
    choices: ["Gases", "Liquid", "Electrical", "Solids"],
    answer: 3,
    why: "Friction is the resistance of solids. Dragging heavy furniture across a floor is the packet's example — and the same friction between shoes and ground is what lets us walk."
  },
  {
    topic: "resistance",
    q: "If a cart is pulled with a force of 2 kg and does not move, the friction resisting it must be:",
    choices: ["2 kg, or 19.62 N", "2 kg, or 9.81 N", "1 kg, or 9.81 N", "4 kg, or 39.24 N"],
    answer: 0,
    why: "If the cart does not move, the forces are balanced, so friction must equal the 2 kg pull. Converting to newtons: 2 · 9.81 = 19.62 N."
  },
  {
    topic: "resistance",
    q: "Terminal velocity is:",
    choices: [
      "The speed at which an object begins to fall",
      "The highest velocity reached by a falling object",
      "The acceleration of a falling object",
      "The point at which a falling object stops moving"
    ],
    answer: 1,
    why: "Terminal velocity is the highest velocity a falling object reaches. The object keeps falling at that speed — it just stops speeding up."
  },
  {
    topic: "resistance",
    q: "Why does a falling object stop accelerating once it reaches terminal velocity?",
    choices: [
      "Gravity stops acting on it",
      "It runs out of energy",
      "Air resistance has increased until it balances gravity",
      "It has reached the ground"
    ],
    answer: 2,
    why: "Air resistance increases as the object falls until it equals the pull of gravity. The forces are then balanced, and by the law of inertia balanced forces mean no change in motion."
  },
  {
    topic: "resistance",
    q: "An object falling at terminal velocity is:",
    choices: [
      "Speeding up at 9.81 m/s²",
      "Slowing down",
      "Falling at a constant velocity",
      "Momentarily stopped in mid-air"
    ],
    answer: 2,
    why: "It continues to fall, but at a constant, final velocity. Terminal velocity means no more acceleration, not no more motion."
  },
  {
    topic: "resistance",
    q: "Stress is defined as:",
    choices: [
      "An external force applied to an object",
      "An internal force that resists a change in the form of a body",
      "The weight of an object divided by its mass",
      "The pressure of a gas in a container"
    ],
    answer: 1,
    why: "Stress is internal. The force is applied from outside the body; the stress is the body resisting that change from within."
  },
  {
    topic: "resistance",
    q: "When does an object experience stress rather than simply moving?",
    choices: [
      "When the force tries to deform it instead of moving it",
      "When the force is very large",
      "Whenever it is at rest",
      "Only when it breaks"
    ],
    answer: 0,
    why: "If a force tries to deform a body rather than move it, the body is said to be under stress. Pulling, pressing and stretching all deform rather than displace."
  },
  {
    topic: "resistance",
    q: "A lamp hangs from a ceiling beam. The beam is under which kind of stress?",
    choices: ["Compression", "Tension", "Shear", "Pressure"],
    answer: 1,
    why: "Tension is the result of a pulling force, and the hanging lamp pulls down on the beam. The chain holding the lamp is under tension too."
  },
  {
    topic: "resistance",
    q: "Pillars supporting the roof of a building are under which kind of stress?",
    choices: ["Tension", "Shear", "Compression", "Terminal stress"],
    answer: 2,
    why: "Compression results from a pushing force, and the roof pushes down on the pillars."
  },
  {
    topic: "resistance",
    q: "Rubbing a blackboard eraser across a board puts its surface under which kind of stress?",
    choices: ["Shear", "Tension", "Compression", "Atmospheric stress"],
    answer: 0,
    why: "Shear is due to forces acting along the surface of a body. The friction force acts along the eraser's surface as you rub."
  },
  {
    topic: "resistance",
    q: "How is stress calculated?",
    choices: [
      "Force × area",
      "Force ÷ area",
      "Area ÷ force",
      "Force × mass"
    ],
    answer: 1,
    why: "Stress = force ÷ area, because the whole area of the body resists the deforming force. That is why the units are force per unit area."
  },
  {
    topic: "resistance",
    q: "A 50 gram lamp hangs from a beam with a cross section of 25 square centimeters. What is the tension stress on the beam?",
    choices: ["1250 g/cm²", "2 g/cm²", "0.5 g/cm²", "75 g/cm²"],
    answer: 1,
    why: "Stress = force ÷ area = 50 g ÷ 25 cm² = 2 grams per square centimeter."
  },
  {
    topic: "resistance",
    q: "An eraser with a surface area of 50 square centimeters is pushed with a 1 kilogram force. What is the shear stress?",
    choices: ["50 kg/cm²", "51 kg/cm²", "1/50 kg/cm²", "1 kg/cm²"],
    answer: 2,
    why: "Stress = force ÷ area = 1 kg ÷ 50 cm² = one fiftieth of a kilogram per square centimeter, or 0.02 kg/cm²."
  },
  {
    topic: "resistance",
    q: "Water flows out of a hole anywhere in a barrel except the top. What does this show?",
    choices: [
      "Water is heavier than air",
      "Liquids apply force over their entire container, not at one point",
      "Gravity only pulls downward",
      "The barrel is under tension"
    ],
    answer: 1,
    why: "The forces of a liquid or gas do not act at any one point but over the entire area. That distributed force is what we call pressure, and it acts in all directions."
  },
  {
    topic: "resistance",
    q: "Pressure is best described as:",
    choices: [
      "A force acting at a single point",
      "The force of a liquid or gas distributed over an entire area",
      "The internal force resisting deformation",
      "The weight of an object"
    ],
    answer: 1,
    why: "Pressure is the force of a liquid or gas on an area, spread over the whole area rather than concentrated at one point. A force resisting deformation is stress, not pressure."
  },
  {
    topic: "resistance",
    q: "Where is atmospheric pressure greatest?",
    choices: [
      "At the top of the atmosphere",
      "At sea level",
      "On a mountain peak",
      "It is the same everywhere"
    ],
    answer: 1,
    why: "Atmospheric pressure is greatest at sea level and decreases outward from Earth, because pressure comes from the mass of air stacked above you."
  },
  {
    topic: "resistance",
    q: "Why are air molecules more closely packed near Earth's surface?",
    choices: [
      "The air is warmer there",
      "Because of the pressure of the mass of air above them",
      "Because Earth spins",
      "They are not — they are farther apart near the surface"
    ],
    answer: 1,
    why: "At high altitudes atoms and molecules are very far apart. Closer to Earth they are pressed together by the weight of all the air above, and more closely packed molecules exert greater force."
  },
  {
    topic: "resistance",
    q: "What force does the atmosphere exert at Earth's surface?",
    choices: [
      "10.1 newtons per square centimeter",
      "9.81 newtons per square centimeter",
      "1 newton per square centimeter",
      "101 newtons per square centimeter"
    ],
    answer: 0,
    why: "10.1 newtons per square centimeter at the surface, where atmospheric pressure is greatest. Don't confuse this with 9.81 m/s², which is the acceleration due to gravity."
  },
  {
    topic: "resistance",
    q: "Why does pressure increase as you go deeper underwater?",
    choices: [
      "Water becomes denser with depth",
      "The amount of water above you gets larger",
      "Water is compressible",
      "Gravity is stronger at greater depths"
    ],
    answer: 1,
    why: "As you go below the surface the amount of water above you increases, which increases the pressure on you. It is the same reasoning as atmospheric pressure being greatest at sea level."
  },
  {
    topic: "resistance",
    q: "Which of these is used to measure pressure?",
    choices: ["A manometer", "A thermometer", "A spectrometer", "An odometer"],
    answer: 0,
    why: "The packet names three instruments: a manometer, a barometer, and an altimeter."
  },

  /* ---------------- Chapter 4 Review ---------------- */
  {
    topic: "chapter4",
    q: "A weightlifter raises a 440 kg barbell with an acceleration of 2 m/s². How much force does the weightlifter exert?",
    choices: ["880 N", "4316 N", "8630 N", "220 N"],
    answer: 0,
    why: "F = m · a = 440 · 2 = 880 N. The problem hands you the acceleration, so 9.81 never enters. Multiplying by 9.81 as well gives 8630, which is mass × gravity × acceleration — not a real quantity."
  },
  {
    topic: "chapter4",
    q: "A weightlifter raises a 200 kg barbell with an acceleration of 3 m/s². How much force is used?",
    choices: ["600 N", "1962 N", "5886 N", "66.7 N"],
    answer: 0,
    why: "F = m · a = 200 · 3 = 600 N. Same shape as the 440 kg problem — the acceleration is given, so use it and leave 9.81 alone."
  },
  {
    topic: "chapter4",
    q: "When should you use 9.81 m/s² in a force problem?",
    choices: [
      "In every force problem, since gravity is always acting",
      "Only when the problem does not give you an acceleration of its own",
      "Only when the object is moving upward",
      "Whenever the object is heavy"
    ],
    answer: 1,
    why: "9.81 is itself an acceleration. You use it when the problem gives you none — the object is falling or being weighed. If the problem provides an acceleration, that is the one that goes into F = ma."
  },
  {
    topic: "chapter4",
    q: "A problem gives you a mass and an acceleration and asks for force. How many numbers do you multiply?",
    choices: [
      "Three — mass, acceleration and 9.81",
      "Two — mass and acceleration",
      "Two — mass and 9.81",
      "Three — mass, acceleration and the time"
    ],
    answer: 1,
    why: "F = ma takes exactly two numbers. Bringing 9.81 in as well is the single most common way to wreck a problem that was otherwise set up correctly."
  },
  {
    topic: "chapter4",
    q: "A force of 10 N produces an acceleration of 2.0 m/s² on a 3.0 kg block. What is the force of friction on the block?",
    choices: ["6 N", "4 N", "10 N", "16 N"],
    answer: 1,
    why: "First find the net force: F = ma = 3.0 · 2.0 = 6 N. That is what is actually accelerating the block. Friction is the difference between what you applied and that net force: 10 − 6 = 4 N. Stopping at 6 N answers a question that wasn't asked."
  },
  {
    topic: "chapter4",
    q: "A block slides to the right across a table. In which direction does friction act on it?",
    choices: ["To the right, with the motion", "To the left, opposite the motion", "Downward", "Upward"],
    answer: 1,
    why: "Friction always opposes the motion that is happening. A question asking for a friction force usually wants the direction as well as the size."
  },
  {
    topic: "chapter4",
    q: "You push a box with 20 N. The net force on it is 12 N. What is friction?",
    choices: ["32 N", "12 N", "8 N", "20 N"],
    answer: 2,
    why: "Friction = applied force − net force = 20 − 12 = 8 N, acting opposite the motion."
  },
  {
    topic: "chapter4",
    q: "A flower pot falls from a balcony and hits the ground 2.5 seconds later. How fast is it moving just before impact?",
    choices: ["19.62 m/s", "24.5 m/s", "9.81 m/s", "2.5 m/s"],
    answer: 1,
    why: "v = g · t = 9.81 · 2.5 = 24.5 m/s. Using 2 seconds instead of 2.5 gives 19.62, which looks reasonable enough to slip past — read the time carefully."
  },
  {
    topic: "chapter4",
    q: "How do you find the speed of a falling object after a given time?",
    choices: [
      "Multiply 9.81 by the time",
      "Divide 9.81 by the time",
      "Multiply 9.81 by the height it fell",
      "Multiply the mass by 9.81"
    ],
    answer: 0,
    why: "v = g · t. A falling object gains 9.81 m/s of speed for every second it falls, so three seconds of falling gives 29.43 m/s."
  },
  {
    topic: "chapter4",
    q: "A pot falls from a 12th floor balcony for 2.5 seconds. Which number do you NOT need?",
    choices: ["9.81 m/s²", "2.5 seconds", "The 12th floor", "All three are needed"],
    answer: 2,
    why: "The floor number only tells you it fell from somewhere high. v = g · t needs the acceleration and the time, nothing else."
  },
  {
    topic: "chapter4",
    q: "After falling for 1 second, how fast is an object moving?",
    choices: ["1 m/s", "9.81 m/s", "9.81 m/s²", "19.62 m/s"],
    answer: 1,
    why: "v = 9.81 · 1 = 9.81 m/s. Note the units: the acceleration is 9.81 m/s², but a speed is in m/s."
  },
  {
    topic: "chapter4",
    q: "A dancer lifts his partner with an acceleration of 2.5 m/s², exerting a force of 200 N. What is the partner's mass?",
    choices: ["500 kg", "80 kg", "20.4 kg", "202.5 kg"],
    answer: 1,
    why: "Mass is what's missing, so divide by the acceleration: m = F ÷ a = 200 ÷ 2.5 = 80 kg."
  },
  {
    topic: "chapter4",
    q: "If a problem asks for mass and gives you force and acceleration, you should:",
    choices: [
      "Multiply the force by the acceleration",
      "Divide the force by the acceleration",
      "Divide the acceleration by the force",
      "Divide the force by 9.81"
    ],
    answer: 1,
    why: "m = F ÷ a. Only one of the three quantities is ever missing — find which, then write the matching arrangement before doing any arithmetic."
  },
  {
    topic: "chapter4",
    q: "A 70 kg swimmer pushes off a wall with a force of 250 N. At what rate does the swimmer accelerate?",
    choices: ["17,500 m/s²", "3.57 m/s²", "0.28 m/s²", "320 m/s²"],
    answer: 1,
    why: "Acceleration is missing, so divide: a = F ÷ m = 250 ÷ 70 = 3.57 m/s²."
  },
  {
    topic: "chapter4",
    q: "How much force is needed to accelerate a 1000 kg car at 3 m/s²?",
    choices: ["333 N", "3000 N", "9810 N", "29,430 N"],
    answer: 1,
    why: "F = m · a = 1000 · 3 = 3000 N. The acceleration is given, so 9.81 is not involved."
  },
  {
    topic: "chapter4",
    q: "Why does a full swing send a baseball further than a bunt?",
    choices: [
      "The ball has less mass during a swing",
      "The swing applies a larger force, so the ball accelerates more",
      "A bunt changes the ball's mass",
      "Gravity acts differently on a bunted ball"
    ],
    answer: 1,
    why: "Same ball, same mass. By F = ma, the much larger force of a full swing produces a much larger acceleration, so the ball leaves the bat faster."
  },
  {
    topic: "chapter4",
    q: "Why does an object with a large mass weigh more than one with a small mass?",
    choices: [
      "Gravity pulls harder on larger objects than the formula suggests",
      "W = m · 9.81, so a larger mass gives a larger weight",
      "Larger objects have more air resistance",
      "Larger objects have less inertia"
    ],
    answer: 1,
    why: "Gravity's acceleration is the same for everything. The only thing that differs in W = m · 9.81 is the mass, so a bigger mass produces a bigger weight."
  },
  {
    topic: "chapter4",
    q: "Why does a heavy object NOT fall faster than a light one?",
    choices: [
      "Gravity pulls on the heavy object for a longer time",
      "The heavy object has less inertia",
      "The extra gravitational pull is exactly cancelled by the extra inertia",
      "Air resistance pushes the heavy object back more"
    ],
    answer: 2,
    why: "Gravity does pull harder on the larger mass, but that mass also resists acceleration more. The two increase by the same amount and cancel, so everything falls at 9.81 m/s². The time is identical for both — gravity does not pull one for longer."
  },
  {
    topic: "chapter4",
    q: "How can a small insect fall hundreds of meters and walk away unharmed?",
    choices: [
      "Gravity is weaker on very small objects",
      "Its terminal velocity is very low, so it lands slowly",
      "It has no mass worth speaking of",
      "It accelerates at less than 9.81 m/s²"
    ],
    answer: 1,
    why: "An insect has a large surface area for its weight, so air resistance balances gravity almost immediately. It reaches a very low terminal velocity and falls the rest of the way at that slow constant speed."
  },
  {
    topic: "chapter4",
    q: "\"Force equals ____ times mass\" — what completes the sentence?",
    choices: ["Acceleration", "Gravity", "Velocity", "Weight"],
    answer: 0,
    why: "Force equals acceleration times mass — the hidden word in the Chapter 4 puzzle, and F = ma written in the other order. Multiplication works either way round."
  },
  {
    topic: "chapter4",
    q: "Weight is a measure of the force of:",
    choices: ["Mass", "Gravity", "Inertia", "Acceleration"],
    answer: 1,
    why: "Weight is the force of gravity acting on an object's mass. Mass is the amount of matter; the force acting on it is gravity."
  },
  {
    topic: "chapter4",
    q: "In the equation F = m × a, what does m stand for, and in what unit?",
    choices: [
      "Motion, in meters",
      "Mass, in kilograms",
      "Mass, in newtons",
      "Momentum, in m/s"
    ],
    answer: 1,
    why: "m is mass, expressed in kilograms. Newtons are the unit of force, which is what F gives you."
  },

  /* ---------------- Newton's Third Law & Momentum ---------------- */
  {
    topic: "third-law",
    q: "When an object applies a force on another object, the second object applies a force of the same ____ on the first object.",
    choices: ["size", "mass", "speed", "direction"],
    answer: 0,
    why: "The same size — equal in strength. The direction is the opposite one, so \"direction\" is the wrong word for this blank."
  },
  {
    topic: "third-law",
    q: "When an object exerts a force on another object, the second object exerts a force on the first in the ____ direction.",
    choices: ["same", "opposite", "downward", "forward"],
    answer: 1,
    why: "Equal in size, opposite in direction. Those two words together are Newton's third law."
  },
  {
    topic: "third-law",
    q: "Newton's third law of motion states that:",
    choices: [
      "An object in motion stays in motion unless acted on by a force",
      "Force equals mass times acceleration",
      "When one object applies a force on a second object, the second applies an equal force in the opposite direction on the first",
      "The total momentum of a group of objects never changes"
    ],
    answer: 2,
    why: "That is the third law stated fully. Saying which object each force acts on is the part that earns the marks."
  },
  {
    topic: "third-law",
    q: "A force pair is:",
    choices: [
      "Two forces acting on the same object",
      "The forces that two objects apply to each other",
      "Two forces that cancel each other out",
      "A force applied twice in a row"
    ],
    answer: 1,
    why: "A force pair is the forces two objects apply to each other — equal in strength, opposite in direction, and acting on different objects."
  },
  {
    topic: "third-law",
    q: "Why do the forces in a force pair NOT cancel each other out?",
    choices: [
      "One force is slightly stronger than the other",
      "They act at different times",
      "Each force acts on a different object",
      "Friction uses one of them up"
    ],
    answer: 2,
    why: "This is the key idea of the lesson. Forces only cancel when they act on the same object. In a force pair each force acts on a different object, so neither can cancel the other."
  },
  {
    topic: "third-law",
    q: "A book rests on a table. Gravity pulls it down, the table pushes it up. Is this a force pair?",
    choices: [
      "Yes — the forces are equal and opposite",
      "No — both forces act on the book, so they are balanced forces",
      "Yes — every pair of forces is a force pair",
      "No — the table is not moving"
    ],
    answer: 1,
    why: "Both of those forces act on the book, so they are balanced forces and they cancel. A force pair has its two forces on two different objects — the book pulls up on the Earth, and the book pushes down on the table."
  },
  {
    topic: "third-law",
    q: "When you push against an object, the force you apply is called the:",
    choices: ["reaction force", "action force", "net force", "normal force"],
    answer: 1,
    why: "The force you apply is the action force. The equal and opposite force the object applies back on you is the reaction force."
  },
  {
    topic: "third-law",
    q: "A swimmer pushes water backward and moves forward. Which is the reaction force?",
    choices: [
      "The swimmer pushing the water backward",
      "The water pushing the swimmer forward",
      "Gravity pulling the swimmer down",
      "The water's resistance slowing the swimmer"
    ],
    answer: 1,
    why: "The swimmer's push on the water is the action; the water's push on the swimmer is the reaction. They act on different objects, which is why the swimmer moves."
  },
  {
    topic: "third-law",
    q: "If action and reaction forces are always equal, how does anything ever accelerate?",
    choices: [
      "The action force is applied first, giving it an advantage",
      "The two forces act on different objects, so one object can have a net force on it",
      "Reaction forces are slightly weaker in practice",
      "Acceleration only happens when forces are unequal in size"
    ],
    answer: 1,
    why: "The pair never cancels because the forces land on two different objects. Looking at just one of those objects, the forces on it may be unbalanced — and then there is a net force and it accelerates."
  },
  {
    topic: "third-law",
    q: "Momentum is a measure of:",
    choices: [
      "How much matter an object contains",
      "How hard it is to stop a moving object",
      "How fast an object is accelerating",
      "The force of gravity on an object"
    ],
    answer: 1,
    why: "Momentum measures how hard it is to stop a moving object. The amount of matter is mass, which is one of the two things momentum depends on."
  },
  {
    topic: "third-law",
    q: "Momentum is the product of an object's ____ and its ____.",
    choices: [
      "weight and velocity",
      "mass and velocity",
      "mass and acceleration",
      "weight and acceleration"
    ],
    answer: 1,
    why: "Mass and velocity. Weight is a force in newtons; mass in kilograms is what goes into p = m · v."
  },
  {
    topic: "third-law",
    q: "What is the momentum of a 1000 kg car travelling at 20 m/s?",
    choices: ["50 kg·m/s", "1020 kg·m/s", "20,000 kg·m/s", "9810 kg·m/s"],
    answer: 2,
    why: "p = m · v = 1000 · 20 = 20,000 kg·m/s."
  },
  {
    topic: "third-law",
    q: "A 2000 kg truck moves at 10 m/s. A 1000 kg car moves at 20 m/s. Which has more momentum?",
    choices: [
      "The truck, because it has more mass",
      "The car, because it is moving faster",
      "They have exactly the same momentum",
      "There is not enough information"
    ],
    answer: 2,
    why: "Both come to 20,000 kg·m/s. Twice the mass at half the speed gives the same momentum, so either one is equally hard to stop."
  },
  {
    topic: "third-law",
    q: "A 70 kg runner moves at 5 m/s. What is the runner's momentum?",
    choices: ["14 kg·m/s", "75 kg·m/s", "350 kg·m/s", "686 kg·m/s"],
    answer: 2,
    why: "p = m · v = 70 · 5 = 350 kg·m/s. The 686 answer comes from multiplying by 9.81, which belongs to weight, not momentum."
  },
  {
    topic: "third-law",
    q: "In what units is momentum measured?",
    choices: ["newtons (N)", "kg·m/s", "m/s²", "kilograms"],
    answer: 1,
    why: "Mass in kilograms times velocity in m/s gives kg·m/s. Newtons are for force."
  },
  {
    topic: "third-law",
    q: "Because momentum is the product of mass and velocity, the force on an object equals its change in:",
    choices: ["momentum", "mass", "weight", "direction"],
    answer: 0,
    why: "Force equals the change in momentum. Force multiplied by the time it acts is called impulse, and an impulse is what changes an object's momentum."
  },
  {
    topic: "third-law",
    q: "Impulse is:",
    choices: [
      "Mass multiplied by velocity",
      "Force multiplied by the time it acts",
      "Force divided by mass",
      "The momentum lost to friction"
    ],
    answer: 1,
    why: "Impulse is force times time, and it is what changes an object's momentum."
  },
  {
    topic: "third-law",
    q: "Why does an airbag reduce injury in a crash?",
    choices: [
      "It reduces the passenger's momentum before impact",
      "It spreads the stop over more time, so less force is needed",
      "It makes the collision elastic instead of inelastic",
      "It cancels the reaction force"
    ],
    answer: 1,
    why: "The change in momentum is the same either way. Stretching the stop over more time means the force needed is much smaller — stopping 20 kg·m/s in 2 seconds takes 10 N, but in 0.1 seconds it takes 200 N."
  },
  {
    topic: "third-law",
    q: "In any collision, one object transfers ____ to another object.",
    choices: ["mass", "momentum", "weight", "inertia"],
    answer: 1,
    why: "Momentum is transferred between the objects. The total across all of them stays the same unless an outside force acts."
  },
  {
    topic: "third-law",
    q: "The law of conservation of momentum states that:",
    choices: [
      "Momentum is always lost in a collision",
      "The total momentum of a group of objects stays the same unless outside forces act",
      "Momentum can be created but not destroyed",
      "Each object keeps its own momentum in a collision"
    ],
    answer: 1,
    why: "The total stays the same unless an outside force acts on the objects. Individual objects do swap momentum between themselves."
  },
  {
    topic: "third-law",
    q: "What outside force causes billiard balls to lose momentum?",
    choices: ["gravity", "friction", "air pressure", "inertia"],
    answer: 1,
    why: "Friction decreases the velocities of billiard balls and most other moving objects, so they lose momentum to their surroundings."
  },
  {
    topic: "third-law",
    q: "In an elastic collision, the colliding objects:",
    choices: ["stick together", "bounce off each other", "both stop", "lose all their momentum"],
    answer: 1,
    why: "Elastic means bounce — think of an elastic band springing back. Sticking together is an inelastic collision."
  },
  {
    topic: "third-law",
    q: "In an inelastic collision, the colliding objects:",
    choices: ["bounce off each other", "stick together", "pass through each other", "gain momentum"],
    answer: 1,
    why: "Inelastic means no bounce — the objects stay stuck and move off as a single object."
  },
  {
    topic: "third-law",
    q: "In which kind of collision is total momentum conserved?",
    choices: ["elastic only", "inelastic only", "both elastic and inelastic", "neither"],
    answer: 2,
    why: "In elastic and inelastic collisions alike, the total momentum of all the objects is the same before and after. The kind of collision changes whether they bounce, not whether momentum is conserved."
  },
  {
    topic: "third-law",
    q: "A 2 kg block moving at 3 m/s hits a stationary 1 kg block and they stick together. How fast do they move?",
    choices: ["6 m/s", "3 m/s", "2 m/s", "1.5 m/s"],
    answer: 2,
    why: "Momentum before = 2 · 3 = 6 kg·m/s. They stick, so the combined 3 kg must still carry 6 kg·m/s: v = 6 ÷ 3 = 2 m/s."
  },

  /* ---------------- The Law of Gravitation ---------------- */
  {
    topic: "gravitation",
    q: "The law of universal gravitation says that gravitational force is:",
    choices: [
      "Directly proportional to the masses and inversely proportional to the square of the distance",
      "Directly proportional to the distance and inversely proportional to the masses",
      "The same between any two objects",
      "Only significant between planets and stars"
    ],
    answer: 0,
    why: "More mass means more force; more distance means much less force, because the distance is squared on the bottom of the formula."
  },
  {
    topic: "gravitation",
    q: "Which objects attract each other gravitationally?",
    choices: [
      "Only objects in space",
      "Only objects with very large mass",
      "Every object attracts every other object",
      "Only objects that are touching"
    ],
    answer: 2,
    why: "Every object attracts every other object. Between everyday objects the force is far too small to notice, but it is there."
  },
  {
    topic: "gravitation",
    q: "In F = G · m₁ · m₂ ÷ r², what does r stand for?",
    choices: [
      "The radius of the larger object",
      "The distance between the objects",
      "The rate of acceleration",
      "The resistance between them"
    ],
    answer: 1,
    why: "r is the distance between the centres of the two objects, and it is squared — which is why gravity weakens so quickly as things move apart."
  },
  {
    topic: "gravitation",
    q: "If the distance between two objects doubles, the gravitational force between them:",
    choices: ["doubles", "halves", "drops to one quarter", "stays the same"],
    answer: 2,
    why: "The distance is squared on the bottom of the formula, so doubling it divides the force by 2² = 4."
  },
  {
    topic: "gravitation",
    q: "If the distance between two objects triples, the gravitational force becomes:",
    choices: ["one third", "one sixth", "one ninth", "three times larger"],
    answer: 2,
    why: "3² = 9, and the 9 is underneath — so the force falls to one ninth."
  },
  {
    topic: "gravitation",
    q: "If one object's mass doubles and the distance stays the same, the gravitational force:",
    choices: ["doubles", "halves", "quadruples", "stays the same"],
    answer: 0,
    why: "The masses are on top of the fraction and are not squared, so doubling one mass doubles the force."
  },
  {
    topic: "gravitation",
    q: "What is G in the gravitation formula?",
    choices: [
      "The acceleration due to gravity, 9.81 m/s²",
      "The gravitational constant, the same everywhere in the universe",
      "The mass of the Earth",
      "The force of gravity between the two objects"
    ],
    answer: 1,
    why: "G is the gravitational constant, 6.674 × 10⁻¹¹ N·m²/kg². Don't confuse it with 9.81 m/s², which is the acceleration gravity produces near Earth's surface."
  },
  {
    topic: "gravitation",
    q: "An astronaut floats inside an orbiting space station. Why?",
    choices: [
      "There is no gravity that far from Earth",
      "The astronaut and the station are falling around Earth together",
      "The astronaut's mass has become zero",
      "The station's motion cancels gravity out"
    ],
    answer: 1,
    why: "Gravity at that altitude is nearly as strong as on the ground. The astronaut floats because everything around them is falling at the same rate, so nothing presses back on them."
  },
  {
    topic: "gravitation",
    q: "An astronaut travels to a planet with weaker gravity. What changes?",
    choices: [
      "Their mass decreases but their weight stays the same",
      "Their weight decreases but their mass stays the same",
      "Both mass and weight decrease",
      "Neither changes"
    ],
    answer: 1,
    why: "Mass is the amount of matter and travels with you. Weight is the force gravity exerts, so it depends on the planet's mass and radius."
  },
  {
    topic: "gravitation",
    q: "A ball is thrown sideways. What does gravity do to its sideways motion?",
    choices: [
      "Slows it down immediately",
      "Nothing — gravity only pulls it downward",
      "Speeds it up",
      "Reverses it"
    ],
    answer: 1,
    why: "Gravity acts downward at 9.81 m/s². The sideways motion carries on independently, and combining the two is what curves the path — that is projectile motion."
  },
  {
    topic: "gravitation",
    q: "What is an orbit, in terms of falling?",
    choices: [
      "An object far enough away that gravity cannot reach it",
      "An object falling toward Earth while moving sideways fast enough to keep missing",
      "An object balanced between two gravitational pulls",
      "An object moving too fast for gravity to affect it"
    ],
    answer: 1,
    why: "An orbiting object is constantly falling toward Earth, but its sideways speed means it keeps missing. An orbit is a projectile that never lands."
  },

  /* ---------------- Impulse ---------------- */
  {
    topic: "impulse",
    q: "Impulse is defined as:",
    choices: [
      "Mass multiplied by velocity",
      "Force multiplied by the time the force acts",
      "Force divided by time",
      "The momentum an object loses to friction"
    ],
    answer: 1,
    why: "J = F × t — the product of the force and the time it acts on the body."
  },
  {
    topic: "impulse",
    q: "What are the two ways the momentum of a moving body can be changed?",
    choices: [
      "Change its mass or change its weight",
      "Change the size of the force, or change how long the force acts",
      "Change its direction or change its acceleration",
      "Add friction or remove friction"
    ],
    answer: 1,
    why: "The size of the force can be increased or decreased, and the amount of time the force acts can be increased or decreased. Impulse is the product of the two."
  },
  {
    topic: "impulse",
    q: "Impulse is always equal to:",
    choices: [
      "The object's total momentum",
      "The change in momentum",
      "The object's mass",
      "The force applied"
    ],
    answer: 1,
    why: "Impulse equals the change in momentum. That means a question about impulse and a question about momentum change are the same question in different words."
  },
  {
    topic: "impulse",
    q: "In what units is impulse measured?",
    choices: ["N·s", "N", "m/s", "kg"],
    answer: 0,
    why: "Newton seconds, because both the force and the time interval matter. N·s works out to the same thing as kg·m/s, the unit of momentum."
  },
  {
    topic: "impulse",
    q: "Why do N·s and kg·m/s turn out to be the same unit?",
    choices: [
      "They are not — they measure different things",
      "A newton is kg·m/s², so multiplying by seconds leaves kg·m/s",
      "Because force and momentum are the same quantity",
      "Because seconds cancel out of both"
    ],
    answer: 1,
    why: "N = kg·m/s². Multiply by s and you get kg·m/s. The units themselves show why impulse equals change in momentum."
  },
  {
    topic: "impulse",
    q: "A net force of 2000 N pushes a car for 10 seconds. What is the impulse on the car?",
    choices: ["200 N·s", "2010 N·s", "20,000 N·s", "20,000 N"],
    answer: 2,
    why: "J = F × t = 2000 × 10 = 20,000 N·s. The unit is N·s, not N — impulse is not a force."
  },
  {
    topic: "impulse",
    q: "That same car experiences an impulse of 20,000 N·s. What is its change in momentum?",
    choices: ["20,000 kg·m/s", "2000 kg·m/s", "200 kg·m/s", "You need the mass to know"],
    answer: 0,
    why: "Impulse IS the change in momentum, so the number is identical — 20,000 kg·m/s. No extra calculation and no mass needed."
  },
  {
    topic: "impulse",
    q: "A 1000 kg car is pushed by a net force of 2000 N. What acceleration does it experience?",
    choices: ["2 m/s", "2 m/s²", "2000 m/s²", "0.5 m/s²"],
    answer: 1,
    why: "a = F ÷ m = 2000 ÷ 1000 = 2 m/s². Note the unit is m/s², not m/s — it is an acceleration, not a speed."
  },
  {
    topic: "impulse",
    q: "A car cruises at a constant velocity. What is the impulse on it during that time?",
    choices: ["Equal to its momentum", "Zero", "Equal to its weight", "It increases steadily"],
    answer: 1,
    why: "Constant velocity means momentum is not changing, and impulse equals change in momentum. No change, no impulse."
  },
  {
    topic: "impulse",
    q: "A car with 20,000 kg·m/s of momentum brakes to rest in 4 seconds. What average force stopped it?",
    choices: ["−80,000 N", "−5000 N", "−2000 N", "−20,000 N"],
    answer: 1,
    why: "F = J ÷ t = −20,000 ÷ 4 = −5000 N. Negative because it opposes the motion — and larger than the 2000 N that got the car moving, because the stop took less time."
  },
  {
    topic: "impulse",
    q: "A 0.80 kg soccer ball experiences an impulse of 25 N·s. What is its change in momentum?",
    choices: ["20 kg·m/s", "25 kg·m/s", "31.25 kg·m/s", "0.032 kg·m/s"],
    answer: 1,
    why: "No calculation needed — impulse is the change in momentum, so the answer is 25 kg·m/s. The 0.80 kg mass is a distractor put there on purpose."
  },
  {
    topic: "impulse",
    q: "A force of 800 N changes an 80 kg fullback's velocity by 10 m/s. What impulse did he experience?",
    choices: ["80 N·s", "800 N·s", "8000 N·s", "10 N·s"],
    answer: 1,
    why: "Impulse equals momentum change: m · Δv = 80 × 10 = 800 N·s. The 800 N force isn't needed, and it matching the answer is a coincidence."
  },
  {
    topic: "impulse",
    q: "A 1200 kg car slows from 25 m/s to 10 m/s over 5.0 seconds. What force did it experience?",
    choices: ["−3600 N", "−6000 N", "−18,000 N", "−2400 N"],
    answer: 0,
    why: "Δv = 10 − 25 = −15 m/s. Δp = 1200 × −15 = −18,000 kg·m/s. F = −18,000 ÷ 5 = −3600 N. Subtract final minus initial, in that order."
  },
  {
    topic: "impulse",
    q: "A 90 kg tight end moving at 9.0 m/s encounters a 400 N·s impulse. What is his velocity change?",
    choices: ["4.44 m/s", "36,000 m/s", "0.225 m/s", "13.4 m/s"],
    answer: 0,
    why: "Δv = J ÷ m = 400 ÷ 90 = 4.44 m/s. His starting speed of 9.0 m/s is a distractor — the question asks for the change, not the final speed."
  },
  {
    topic: "impulse",
    q: "A 0.10 kg hockey puck goes from 40 m/s to 0 in 0.025 seconds. What force did it experience?",
    choices: ["−4 N", "−160 N", "−1.6 N", "−400 N"],
    answer: 1,
    why: "Δp = 0.10 × (0 − 40) = −4 kg·m/s. F = −4 ÷ 0.025 = −160 N. A light puck produces a large force because the time is so short."
  },
  {
    topic: "impulse",
    q: "A 0.10 kg puck at rest gets +20 N for 0.2 s, then 0.4 N of resistance for 2.0 s, then +24 N for 0.05 s. What is its final velocity?",
    choices: ["52 m/s", "44 m/s", "4.4 m/s", "40 m/s"],
    answer: 1,
    why: "Add the impulses, making the resistance negative: (20 × 0.2) − (0.4 × 2.0) + (24 × 0.05) = 4 − 0.8 + 1.2 = 4.4 N·s. Then v = 4.4 ÷ 0.10 = 44 m/s. Leaving the resistance out altogether gives 52, and forgetting to divide by the mass gives 4.4."
  },
  {
    topic: "impulse",
    q: "Which of these is an example of impulse?",
    choices: [
      "A book resting on a table",
      "A golf club striking a golf ball",
      "A planet orbiting the sun",
      "An object floating in space"
    ],
    answer: 1,
    why: "A force applied over a stretch of time to change momentum. The sheet also lists gunpowder accelerating a bullet, a bow string accelerating an arrow, and rocket engines accelerating a shuttle."
  },
  {
    topic: "impulse",
    q: "When a rocket expels gas, the force the expelled gas applies back on the rocket is called:",
    choices: ["impulse", "thrust", "momentum", "friction"],
    answer: 1,
    why: "Thrust. The rocket pushes the gas one way and the gas pushes the rocket the other way, equal in magnitude and opposite in direction — Newton's third law."
  },

  /* ---------------- Collision Problems ---------------- */
  {
    topic: "collisions",
    q: "In a collision between two objects in an isolated system, the total momentum of the two objects before the collision is:",
    choices: [
      "Always greater than afterwards",
      "Equal to the total momentum afterwards",
      "Always less than afterwards",
      "Unrelated to the momentum afterwards"
    ],
    answer: 1,
    why: "Total momentum before equals total momentum after. What one object loses, the other gains — there are no exceptions to this law."
  },
  {
    topic: "collisions",
    q: "Two objects stick together after colliding. How do you write the momentum afterwards?",
    choices: [
      "As two separate terms with different velocities",
      "As one term: (m₁ + m₂) × v",
      "As zero, since they stopped",
      "As m₁ × v₁ only"
    ],
    answer: 1,
    why: "Sticking together means one combined object with one velocity, so the right-hand side is a single term using the combined mass."
  },
  {
    topic: "collisions",
    q: "A 13,500 kg freight car at 4.5 m/s couples with a 25,000 kg car at rest. What is their speed afterwards?",
    choices: ["4.5 m/s", "1.58 m/s", "2.43 m/s", "0.63 m/s"],
    answer: 1,
    why: "p = 13,500 × 4.5 = 60,750 kg·m/s. Combined mass = 38,500 kg. v = 60,750 ÷ 38,500 = 1.58 m/s."
  },
  {
    topic: "collisions",
    q: "A 40 kg girl skating at 3.5 m/s is caught by a 65 kg friend standing still. How fast do they move together?",
    choices: ["3.5 m/s", "1.33 m/s", "2.15 m/s", "0.75 m/s"],
    answer: 1,
    why: "p = 40 × 3.5 = 140 kg·m/s. Combined mass = 105 kg. v = 140 ÷ 105 = 1.33 m/s."
  },
  {
    topic: "collisions",
    q: "A 0.01 kg bullet at 700 m/s embeds in a 0.95 kg block at rest. How fast does the block move afterwards?",
    choices: ["700 m/s", "7.29 m/s", "7 m/s", "0.96 m/s"],
    answer: 1,
    why: "p = 0.01 × 700 = 7 kg·m/s. Combined mass = 0.96 kg. v = 7 ÷ 0.96 = 7.29 m/s. Don't forget to include the bullet's mass in the combined total."
  },
  {
    topic: "collisions",
    q: "A 0.150 kg baseball at 45.0 m/s is caught by a 0.250 kg mitt at rest. What is their velocity afterwards?",
    choices: ["45.0 m/s", "16.9 m/s", "27.0 m/s", "6.75 m/s"],
    answer: 1,
    why: "p = 0.150 × 45.0 = 6.75 kg·m/s. Combined mass = 0.400 kg. v = 6.75 ÷ 0.400 = 16.9 m/s."
  },
  {
    topic: "collisions",
    q: "A 3000 kg truck at 10 m/s hits a parked 1000 kg car, setting it moving at 15 m/s. How fast is the truck afterwards?",
    choices: ["10 m/s", "5 m/s", "15 m/s", "7.5 m/s"],
    answer: 1,
    why: "Before: 30,000 kg·m/s. The car takes 1000 × 15 = 15,000, leaving 15,000 for the truck. v = 15,000 ÷ 3000 = 5 m/s."
  },
  {
    topic: "collisions",
    q: "A 0.015 kg bullet at 500 m/s passes through a 1.5 kg block and exits at 400 m/s. How fast does the block move?",
    choices: ["100 m/s", "1 m/s", "5 m/s", "0.1 m/s"],
    answer: 1,
    why: "Before: 0.015 × 500 = 7.5. Bullet after: 0.015 × 400 = 6. The block gets 7.5 − 6 = 1.5 kg·m/s, so v = 1.5 ÷ 1.5 = 1 m/s."
  },
  {
    topic: "collisions",
    q: "A 0.5 kg cart at 129 cm/s hits a 1.5 kg cart at rest and REBOUNDS at 45 cm/s. What is the second cart's speed?",
    choices: ["28 cm/s", "58 cm/s", "43 cm/s", "84 cm/s"],
    answer: 1,
    why: "Rebounding means the velocity reverses, so it is −45, not 45. Before: 64.5. After: −22.5 + 1.5v = 64.5, so 1.5v = 87 and v = 58 cm/s. Using +45 gives 28 and loses the problem."
  },
  {
    topic: "collisions",
    q: "What does the word \"rebounds\" tell you about an object's velocity after a collision?",
    choices: [
      "It is zero",
      "It is negative, because the object reversed direction",
      "It is unchanged",
      "It doubles"
    ],
    answer: 1,
    why: "Rebounding means bouncing back the way it came, so the velocity takes a minus sign. Missing that sign is one of the most common errors in these problems."
  },
  {
    topic: "collisions",
    q: "A 55 kg skater at rest throws a 3 kg ball at 8 m/s. How fast does the skater move, and which way?",
    choices: [
      "8 m/s, same direction as the ball",
      "0.44 m/s, opposite to the ball",
      "0.44 m/s, same direction as the ball",
      "The skater does not move"
    ],
    answer: 1,
    why: "Everything started at rest, so the total momentum is zero and must stay zero. The ball carries 24 kg·m/s one way, so the skater carries 24 the other way: v = 24 ÷ 55 = 0.44 m/s, backwards."
  },
  {
    topic: "collisions",
    q: "In a push-off where both objects start at rest, what is the total momentum afterwards?",
    choices: [
      "Zero — the two momenta are equal and opposite",
      "Equal to the heavier object's momentum",
      "Double what it was before",
      "It depends on which object is pushed"
    ],
    answer: 0,
    why: "It started at zero and must stay zero, so whatever momentum one object gains, the other gains exactly as much in the opposite direction."
  },
  {
    topic: "collisions",
    q: "A 75 kg fullback runs east at 8 m/s into a 100 kg lineman running west at 4 m/s. They stick. What is their velocity?",
    choices: ["5.71 m/s east", "1.14 m/s east", "1.14 m/s west", "0.57 m/s east"],
    answer: 1,
    why: "Taking east as positive: 600 + (−400) = 200 kg·m/s, not 1000. Combined mass 175 kg, so v = 200 ÷ 175 = 1.14 m/s east. Adding both as positive gives 5.71 and is the trap."
  },
  {
    topic: "collisions",
    q: "A 3000 kg truck at 5 km/hr rightward hits a 1000 kg car at 10 km/hr leftward, and they stick. What is their velocity?",
    choices: ["6.25 km/hr rightward", "1.25 km/hr rightward", "1.25 km/hr leftward", "2.5 km/hr rightward"],
    answer: 1,
    why: "15,000 + (−10,000) = 5000 kg·km/hr. Combined mass 4000 kg. v = 1.25 km/hr. It is positive, so the pair moves rightward — the truck's momentum won."
  },
  {
    topic: "collisions",
    q: "In a head-on collision, what must you do with one of the velocities?",
    choices: [
      "Double it",
      "Make it negative, because the object moves the opposite way",
      "Ignore it",
      "Convert it to momentum first"
    ],
    answer: 1,
    why: "Pick a positive direction and give anything moving the other way a minus sign. Then add the momenta — the minus sign does the subtracting for you."
  },
  {
    topic: "collisions",
    q: "A 25.0 gram bullet is used in a momentum problem. What is the very first thing you should do?",
    choices: [
      "Multiply it by the velocity",
      "Convert it to 0.025 kg",
      "Convert it to 25,000 kg",
      "Nothing — grams work fine"
    ],
    answer: 1,
    why: "Convert grams to kilograms by dividing by 1000, before anything else. Leaving it in grams makes every number afterwards wrong by a factor of a thousand."
  },
  {
    topic: "collisions",
    q: "A 25.0 g bullet embeds in a 2.35 kg melon, and the pair moves off at 3.82 m/s. What was the bullet's entry speed?",
    choices: ["363 m/s", "9.07 m/s", "3.82 m/s", "359 m/s"],
    answer: 0,
    why: "Convert first: 25.0 g = 0.025 kg. Combined mass = 2.375 kg, so momentum after = 2.375 × 3.82 = 9.0725 kg·m/s. All of it came from the bullet: 9.0725 ÷ 0.025 = 363 m/s."
  },
  {
    topic: "collisions",
    q: "A 25.0 g bullet enters a 2.35 kg melon at 217 m/s and exits at 109 m/s. How fast does the melon move?",
    choices: ["108 m/s", "1.15 m/s", "2.31 m/s", "0.87 m/s"],
    answer: 1,
    why: "Before: 0.025 × 217 = 5.425. Bullet after: 0.025 × 109 = 2.725. The melon gets 2.7 kg·m/s, so v = 2.7 ÷ 2.35 = 1.15 m/s."
  },
  {
    topic: "collisions",
    q: "A 0.5 kg cart at 92.8 cm/s rightward meets a 1.5 kg cart at 21.6 cm/s leftward. They stick. What is their velocity?",
    choices: ["39.4 cm/s rightward", "7 cm/s rightward", "7 cm/s leftward", "14 cm/s rightward"],
    answer: 1,
    why: "46.4 + (−32.4) = 14.0 kg·cm/s. Combined mass 2.0 kg, so v = 7 cm/s rightward. Note the answer stays in cm/s because the problem was given in cm/s."
  },
  {
    topic: "collisions",
    q: "Two carts, 3.2 kg at 5.1 m/s and 1.8 kg at 1.4 m/s, both moving right, collide and stick. What is their speed?",
    choices: ["6.5 m/s", "3.77 m/s", "3.25 m/s", "18.84 m/s"],
    answer: 1,
    why: "16.32 + 2.52 = 18.84 kg·m/s. Combined mass 5.0 kg. v = 18.84 ÷ 5.0 = 3.77 m/s. Both move the same way here, so both terms are positive."
  },
  {
    topic: "collisions",
    q: "You calculate a collision answer of 3.768. What unit should it carry?",
    choices: ["m/kg", "kg·m/s", "m/s", "N·s"],
    answer: 2,
    why: "It is a velocity, so m/s. kg·m/s is momentum, and m/kg is not a unit of anything."
  },

  /* ---------------- Force-time graphs (impulse) ---------------- */
  {
    topic: "impulse",
    q: "On a force vs. time graph, what does the area under the line represent?",
    choices: ["The acceleration", "The impulse", "The mass", "The final velocity"],
    answer: 1,
    why: "Area is force multiplied by time, which is impulse — and therefore the change in momentum. On this graph the slope means nothing."
  },
  {
    topic: "impulse",
    q: "A constant force of 15 N acts for 5 seconds. What is the area under the force-time graph?",
    choices: ["3 N·s", "20 N·s", "75 N·s", "37.5 N·s"],
    answer: 2,
    why: "A constant force makes a rectangle, so area = height × width = 15 × 5 = 75 N·s."
  },
  {
    topic: "impulse",
    q: "A force ramps steadily from 0 to 20 N over 4 seconds. What is the impulse?",
    choices: ["80 N·s", "40 N·s", "5 N·s", "24 N·s"],
    answer: 1,
    why: "A ramping force makes a triangle, so area = ½ × base × height = ½ × 4 × 20 = 40 N·s. Using the full rectangle gives 80 and is the trap."
  },
  {
    topic: "impulse",
    q: "A 3 kg box is pushed with 15 N for 5 seconds. What is the impulse?",
    choices: ["75 N·s", "25 N·s", "225 N·s", "45 N·s"],
    answer: 0,
    why: "Impulse = force × time = 15 × 5 = 75 N·s. The mass isn't needed for impulse — it only matters if you then want the velocity change, 75 ÷ 3 = 25 m/s."
  },
  {
    topic: "impulse",
    q: "Where does the relationship \"impulse = change in momentum\" come from?",
    choices: [
      "It is a separate law that must be memorized",
      "From F = ma, with acceleration written as change in velocity ÷ time",
      "From the law of conservation of momentum",
      "From Newton's third law"
    ],
    answer: 1,
    why: "Substitute a = Δv ÷ t into F = ma, then multiply both sides by time. The time cancels on the right and you get F × t = m × Δv."
  },

  /* ---------------- Free Body Diagrams ---------------- */
  {
    topic: "fbd",
    q: "A free body diagram shows:",
    choices: [
      "The object and everything around it",
      "Only the forces acting on the object, drawn as labelled arrows",
      "The path the object will take",
      "The object's velocity over time"
    ],
    answer: 1,
    why: "The body is drawn \"free\" of its surroundings — just a box with an arrow for every force acting on it, which removes information you don't need."
  },
  {
    topic: "fbd",
    q: "In a free body diagram, what does the size of an arrow show?",
    choices: [
      "How long the force acts",
      "The relative magnitude of the force",
      "The mass of the object",
      "The object's speed"
    ],
    answer: 1,
    why: "Arrow length reflects relative magnitude, and arrow direction shows which way the force acts."
  },
  {
    topic: "fbd",
    q: "Which symbol represents the gravity force on a free body diagram?",
    choices: ["F_norm", "F_grav", "F_app", "F_tens"],
    answer: 1,
    why: "F_grav, always drawn pointing downward. It equals mass × 9.81 m/s², which is the object's weight."
  },
  {
    topic: "fbd",
    q: "The normal force is always directed:",
    choices: [
      "Downward",
      "Perpendicular to the surface",
      "Opposite the motion",
      "In the direction of the applied force"
    ],
    answer: 1,
    why: "The normal force is the support force from a surface and is always perpendicular to it — upward from a floor, sideways from a wall."
  },
  {
    topic: "fbd",
    q: "Which way does the friction force point on a free body diagram?",
    choices: [
      "In the direction of motion",
      "Opposite the direction of motion",
      "Downward",
      "Perpendicular to the surface"
    ],
    answer: 1,
    why: "Friction always opposes the motion. The force perpendicular to the surface is the normal force."
  },
  {
    topic: "fbd",
    q: "A rope pulled tight transmits which force?",
    choices: ["F_spring", "F_tens", "F_norm", "F_air"],
    answer: 1,
    why: "Tension force, directed along the length of the rope and pulling equally on the objects at both ends."
  },
  {
    topic: "fbd",
    q: "A box has 5 N pushing up and 5 N pulling down. What is the net vertical force?",
    choices: ["10 N up", "10 N down", "0 N", "5 N down"],
    answer: 2,
    why: "Equal and opposite forces cancel, so the net force is zero and the object's motion does not change."
  },
  {
    topic: "fbd",
    q: "A box has 300 N pushing right and 360 N of friction pushing left. What is the net force?",
    choices: ["660 N right", "60 N left", "60 N right", "660 N left"],
    answer: 1,
    why: "Opposing forces subtract: 360 − 300 = 60 N, and the larger force points left, so the net force is 60 N left. An answer without a direction is incomplete."
  },
  {
    topic: "fbd",
    q: "When finding net force from a diagram, how should you treat vertical and horizontal forces?",
    choices: [
      "Add them all together as one total",
      "Handle each direction separately",
      "Ignore the vertical ones",
      "Multiply them"
    ],
    answer: 1,
    why: "Up against down, then left against right. The two directions are independent and don't interfere with each other."
  },
  {
    topic: "fbd",
    q: "A velocity-time graph shows a flat horizontal line. What does that tell you?",
    choices: [
      "There is a large net force",
      "There is no net force, because the velocity is not changing",
      "The object is at rest",
      "The object is accelerating steadily"
    ],
    answer: 1,
    why: "Constant velocity means no acceleration, which means no net force. Note it does not have to be at rest — it could be cruising at a steady speed."
  },
  {
    topic: "fbd",
    q: "A velocity-time graph slopes downward. Is there a net force?",
    choices: [
      "No — the object is slowing, not speeding up",
      "Yes — the velocity is changing, so there is an acceleration",
      "Only if the line reaches zero",
      "There is not enough information"
    ],
    answer: 1,
    why: "Slowing down is still a change in velocity, so it is an acceleration, so a net force must be acting. Any slope at all means a net force."
  },

  /* ---------------- Projectile & Circular Motion ---------------- */
  {
    topic: "projectile",
    q: "A projectile is:",
    choices: [
      "Any object that moves in a straight line",
      "Anything thrown or shot through the air",
      "An object in orbit",
      "An object at rest"
    ],
    answer: 1,
    why: "Anything thrown or shot through the air. Because of gravity and its own inertia, it follows a curved path."
  },
  {
    topic: "projectile",
    q: "What happens to a thrown ball's horizontal velocity after it leaves your hand?",
    choices: [
      "It decreases steadily",
      "It stays constant",
      "It increases",
      "It reverses"
    ],
    answer: 1,
    why: "Once you let go, no force acts on it horizontally, so there is no horizontal acceleration and the horizontal velocity is constant."
  },
  {
    topic: "projectile",
    q: "What is the curved path of a projectile called?",
    choices: ["A circular orbit", "A parabolic trajectory", "A centripetal path", "A straight-line trajectory"],
    answer: 1,
    why: "A parabolic trajectory, or arc — constant horizontal velocity combined with downward acceleration from gravity."
  },
  {
    topic: "projectile",
    q: "One ball is thrown horizontally and another is dropped from the same height at the same moment. Which lands first?",
    choices: [
      "The dropped ball, because it travels less distance",
      "The thrown ball, because it is moving faster",
      "They land at the same time",
      "It depends on how hard the ball is thrown"
    ],
    answer: 2,
    why: "They land together. Both accelerate downward at 9.81 m/s² regardless of horizontal velocity, because horizontal and vertical motion are completely independent."
  },
  {
    topic: "projectile",
    q: "Why are a projectile's horizontal and vertical motions independent?",
    choices: [
      "Because gravity acts only downward, so it leaves the horizontal motion alone",
      "Because the object has no mass horizontally",
      "Because air resistance cancels the horizontal force",
      "They are not independent — they affect each other"
    ],
    answer: 0,
    why: "Gravity is a downward force, so it changes the vertical motion and does nothing to the horizontal. That is why throwing a ball sideways doesn't make it fall any slower."
  },
  {
    topic: "projectile",
    q: "A bicycle travels around a curve at a constant speed. Is it accelerating?",
    choices: [
      "No — its speed is not changing",
      "Yes — its direction is changing, and that is a change in velocity",
      "Only if it speeds up on the curve",
      "Only at the very start of the curve"
    ],
    answer: 1,
    why: "Acceleration is a change in velocity, and velocity includes direction. Changing direction is accelerating even when the speed never changes."
  },
  {
    topic: "projectile",
    q: "What does \"centripetal\" mean?",
    choices: ["Away from the centre", "Toward the centre", "Around the edge", "Along a straight line"],
    answer: 1,
    why: "Toward the centre. Centripetal acceleration points toward the centre of the curved path, and a centripetal force is what causes circular motion."
  },
  {
    topic: "projectile",
    q: "What provides the centripetal force when a car rounds a curve on a highway?",
    choices: [
      "Gravity",
      "The friction between the tires and the road",
      "Air resistance",
      "The car's inertia"
    ],
    answer: 1,
    why: "Friction between the tires and the road surface pulls the car toward the centre of the curve and keeps it turning."
  },
  {
    topic: "projectile",
    q: "A car hits ice while rounding a curve and loses traction. What happens?",
    choices: [
      "It is flung outward away from the centre",
      "It continues in a straight line in the direction it was travelling",
      "It stops immediately",
      "It curves more sharply"
    ],
    answer: 1,
    why: "Without enough centripetal force it cannot follow the curve, so by the first law it keeps moving in a straight line in whatever direction it was going when it lost traction."
  },
  {
    topic: "projectile",
    q: "Astronauts float inside the space station. Is there gravity there?",
    choices: [
      "No — they are beyond gravity's reach",
      "Yes — gravity is what keeps the station in orbit",
      "Only a very small amount, which is why they float",
      "Only when the station passes the moon"
    ],
    answer: 1,
    why: "At 370 to 460 km up, gravity is still acting strongly — in fact gravity is what keeps the shuttle in orbit. They float because everything around them is falling at the same rate."
  },
  {
    topic: "projectile",
    q: "Why would a bathroom scale read zero if it were falling with you standing on it?",
    choices: [
      "Because gravity stops acting during a fall",
      "Because the scale is falling at the same rate, so it cannot push back on you",
      "Because your mass becomes zero",
      "Because the dial breaks"
    ],
    answer: 1,
    why: "A scale measures the upward force needed to offset gravity. If it is falling at 9.81 m/s² alongside you it cannot push back, so the dial reads zero — which is exactly what weightlessness is."
  },
  {
    topic: "projectile",
    q: "An object is in free fall when:",
    choices: [
      "It is influenced only by gravity",
      "It has reached terminal velocity",
      "It is beyond Earth's atmosphere",
      "It is falling faster than 9.81 m/s"
    ],
    answer: 0,
    why: "Free fall means gravity is the only influence. The orbiting space station and everything in it are in free fall around Earth."
  },

  /* ---------------- Motion Practice Problems ---------------- */
  {
    topic: "motion-practice",
    q: "What net force is required to accelerate a 3000 kg car at 2 m/s²?",
    choices: ["1500 N", "6000 N", "6000 kg", "29,430 N"],
    answer: 1,
    why: "F = ma = 3000 × 2 = 6000 N. The answer is a force, so the unit is newtons — writing 6000 kg loses the mark."
  },
  {
    topic: "motion-practice",
    q: "What is the mass of a falling rock that produces a force of 147 N?",
    choices: ["147 kg", "14.98 kg", "1442 kg", "9.81 kg"],
    answer: 1,
    why: "It is falling, so the acceleration is gravity: m = F ÷ 9.81 = 147 ÷ 9.81 = 14.98 kg."
  },
  {
    topic: "motion-practice",
    q: "A 0.5 kg softball hits a glove with a force of 25 N. What is its acceleration?",
    choices: ["12.5 m/s²", "50 m/s²", "25.5 m/s²", "0.02 m/s²"],
    answer: 1,
    why: "a = F ÷ m = 25 ÷ 0.5 = 50 m/s². Dividing by a number smaller than one makes the answer larger."
  },
  {
    topic: "motion-practice",
    q: "How far will you travel in 3 minutes running at 6 m/s?",
    choices: ["18 m", "1080 m", "180 m", "1080 N"],
    answer: 1,
    why: "Convert first: 3 minutes is 180 seconds. Then 6 × 180 = 1080 metres. The answer is a distance, so metres — not newtons."
  },
  {
    topic: "motion-practice",
    q: "How many seconds will it take a satellite to travel 450 km at 120 m/s?",
    choices: ["3.75 s", "3750 s", "54,000 s", "0.27 s"],
    answer: 1,
    why: "Convert 450 km to 450,000 m first, then 450,000 ÷ 120 = 3750 seconds. Dividing 450 by 120 without converting gives 3.75 and is the trap."
  },
  {
    topic: "motion-practice",
    q: "A meteoroid speeds up from 1.0 km/s to 1.8 km/s in 0.03 seconds. What is its acceleration?",
    choices: ["26.7 m/s²", "26,667 m/s²", "0.8 m/s²", "60 m/s²"],
    answer: 1,
    why: "The change is 0.8 km/s, which is 800 m/s. a = 800 ÷ 0.03 = 26,667 m/s². Leaving it in km/s gives 26.7 and is off by a thousand."
  },
  {
    topic: "motion-practice",
    q: "A ball rolling at 12 m/s comes to a stop in 36 seconds. What is its acceleration?",
    choices: ["0.333 m/s²", "−0.333 m/s²", "−3 m/s²", "432 m/s²"],
    answer: 1,
    why: "a = (0 − 12) ÷ 36 = −0.333 m/s². The minus sign matters — it says the ball is slowing down."
  },
  {
    topic: "motion-practice",
    q: "A 6000 kg elephant — what is its weight in newtons?",
    choices: ["6000 N", "58,860 N", "611 N", "13,244 N"],
    answer: 1,
    why: "W = m × 9.81 = 6000 × 9.81 = 58,860 N. Converting that to pounds at 0.225 lb per newton gives about 13,240 lb."
  },
  {
    topic: "motion-practice",
    q: "A football player weighs 1330 N. What is his mass?",
    choices: ["1330 kg", "135.6 kg", "13,047 kg", "300 kg"],
    answer: 1,
    why: "The question gives a weight and asks for a mass, so divide: m = 1330 ÷ 9.81 = 135.6 kg."
  },
  {
    topic: "motion-practice",
    q: "Sophia has a mass of 52 kg and feels a net force of 1800 N. What is her acceleration?",
    choices: ["93,600 m/s²", "34.6 m/s²", "0.029 m/s²", "1848 m/s²"],
    answer: 1,
    why: "a = F ÷ m = 1800 ÷ 52 = 34.6 m/s². The division is awkward, so it is worth checking — 52 × 34.6 ≈ 1800."
  },
  {
    topic: "motion-practice",
    q: "Natalya (46.8 kg) floats in a skydiving tunnel with 521 N of upward air resistance. What is her acceleration?",
    choices: ["11.13 m/s² upward", "1.32 m/s² upward", "9.81 m/s² downward", "521 m/s² upward"],
    answer: 1,
    why: "Air resistance isn't the only force — her weight is 46.8 × 9.81 = 459 N down. Net force = 521 − 459 = 62 N up, so a = 62 ÷ 46.8 = 1.32 m/s². Dividing 521 by 46.8 gives 11.13 and forgets gravity."
  },
  {
    topic: "motion-practice",
    q: "Shingles are dropped from a roof 8.52 m up. How long do they take to reach the ground?",
    choices: ["0.87 s", "1.3 s", "1.74 s", "4.3 s"],
    answer: 1,
    why: "Rearrange d = ½ × 9.81 × t²: t² = 2 × 8.52 ÷ 9.81 = 1.74, so t = √1.74 = 1.3 seconds. Stopping at 1.74 forgets the square root."
  },
  {
    topic: "motion-practice",
    q: "How far will an object fall in 5 seconds?",
    choices: ["49.1 m", "122.6 m", "245.3 m", "24.5 m"],
    answer: 1,
    why: "d = ½ × 9.81 × t² = ½ × 9.81 × 25 = 122.6 m. Forgetting to square the time gives 24.5."
  },
  {
    topic: "motion-practice",
    q: "How fast is a skydiver moving after accelerating downward for 12 seconds?",
    choices: ["117.7 m/s", "706.3 m/s", "9.81 m/s", "58.9 m/s"],
    answer: 0,
    why: "v = 9.81 × t = 9.81 × 12 = 117.7 m/s. Speed uses the simple formula — no squaring. Squaring the time here would give 706."
  },
  {
    topic: "motion-practice",
    q: "A ball falls 7.0 m from a roof. How fast is it going when it lands?",
    choices: ["1.2 m/s", "11.7 m/s", "68.7 m/s", "7.0 m/s"],
    answer: 1,
    why: "First the time: t² = 2 × 7.0 ÷ 9.81, so t = 1.2 s. Then v = 9.81 × 1.2 = 11.7 m/s. The 1.2 is the time, not the speed."
  },
  {
    topic: "motion-practice",
    q: "A problem asks how far a dropped object falls. Which formula do you need?",
    choices: [
      "v = 9.81 × t",
      "d = ½ × 9.81 × t²",
      "F = m × a",
      "W = m × 9.81"
    ],
    answer: 1,
    why: "Distance squares the time. Speed doesn't. That one difference decides which of the two falling formulas you need."
  }
];
