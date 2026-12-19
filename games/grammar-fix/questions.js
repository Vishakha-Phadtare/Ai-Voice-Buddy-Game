const questions = [
    {
        "incorrectFull": "We have finished the project last week.",
        "errorWord": "have finished",
        "options": [
            "We have finished the project last week.",
            "We had finished the project last week.",
            "We finish the project last week.",
            "We finished the project last week."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last week\"), use the simple past tense \"finished\"."
    },
    {
        "incorrectFull": "He don't play tennis.",
        "errorWord": "don't",
        "options": [
            "He don't play tennis.",
            "He doesn't plays tennis.",
            "He doesn't play tennis.",
            "He aren't play tennis."
        ],
        "correctIndex": 2,
        "explanation": "\"He doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "I bought a umbrella.",
        "errorWord": "a umbrella",
        "options": [
            "I bought a umbrella.",
            "I bought an umbrella.",
            "I bought the a umbrella.",
            "I bought some umbrella."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"umbrella\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The birds is playing football now.",
        "errorWord": "is",
        "options": [
            "The birds are playing football now.",
            "The birds is playing football now.",
            "The birds am playing football now.",
            "The birds playing football now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the birds\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "A few tooths are playing outside.",
        "errorWord": "tooths",
        "options": [
            "A few tooth are playing outside.",
            "A few teeth are playing outside.",
            "A few tooths are playing outside.",
            "A few teeths are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"tooth\" is the irregular noun \"teeth\"."
    },
    {
        "incorrectFull": "My parents have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "My parents have visited London last year.",
            "My parents had visited London last year.",
            "My parents visit London last year.",
            "My parents visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "Many foots were found.",
        "errorWord": "foots",
        "options": [
            "Many foot were found.",
            "Many feet were found.",
            "Many foots were found.",
            "Many feets were found."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"foot\" is the irregular noun \"feet\"."
    },
    {
        "incorrectFull": "He found an university.",
        "errorWord": "an university",
        "options": [
            "He found an university.",
            "He found a university.",
            "He found the an university.",
            "He found some university."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"university\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The kids is playing football now.",
        "errorWord": "is",
        "options": [
            "The kids are playing football now.",
            "The kids is playing football now.",
            "The kids am playing football now.",
            "The kids playing football now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the kids\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "A few womens are playing outside.",
        "errorWord": "womens",
        "options": [
            "A few woman are playing outside.",
            "A few women are playing outside.",
            "A few womens are playing outside.",
            "A few womens are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"woman\" is the irregular noun \"women\"."
    },
    {
        "incorrectFull": "I will see you on Christmas.",
        "errorWord": "on Christmas",
        "options": [
            "I will see you on Christmas.",
            "I will see you Christmas.",
            "I will see you at Christmas.",
            "I will see you for Christmas."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Christmas\" is \"at\"."
    },
    {
        "incorrectFull": "I saw a hour.",
        "errorWord": "a hour",
        "options": [
            "I saw a hour.",
            "I saw an hour.",
            "I saw the a hour.",
            "I saw some hour."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"hour\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "I will see you on 7 PM.",
        "errorWord": "on 7 PM",
        "options": [
            "I will see you on 7 PM.",
            "I will see you 7 PM.",
            "I will see you at 7 PM.",
            "I will see you for 7 PM."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"7 PM\" is \"at\"."
    },
    {
        "incorrectFull": "My parents have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "My parents have visited London last year.",
            "My parents had visited London last year.",
            "My parents visit London last year.",
            "My parents visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "Three childs need attention.",
        "errorWord": "childs",
        "options": [
            "Three child need attention.",
            "Three children need attention.",
            "Three childs need attention.",
            "Three childrens need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"child\" is the irregular noun \"children\"."
    },
    {
        "incorrectFull": "They left on 7 PM.",
        "errorWord": "on 7 PM",
        "options": [
            "They left on 7 PM.",
            "They left 7 PM.",
            "They left at 7 PM.",
            "They left for 7 PM."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"7 PM\" is \"at\"."
    },
    {
        "incorrectFull": "He don't eat fish.",
        "errorWord": "don't",
        "options": [
            "He don't eat fish.",
            "He doesn't eat fish.",
            "He doesn't eat fish.",
            "He aren't eat fish."
        ],
        "correctIndex": 2,
        "explanation": "\"He doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The kids is jumping now.",
        "errorWord": "is",
        "options": [
            "The kids are jumping now.",
            "The kids is jumping now.",
            "The kids am jumping now.",
            "The kids jumping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the kids\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "He found a honest person.",
        "errorWord": "a honest person",
        "options": [
            "He found a honest person.",
            "He found an honest person.",
            "He found the a honest person.",
            "He found some honest person."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"honest person\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Four childs are playing outside.",
        "errorWord": "childs",
        "options": [
            "Four child are playing outside.",
            "Four children are playing outside.",
            "Four childs are playing outside.",
            "Four childrens are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"child\" is the irregular noun \"children\"."
    },
    {
        "incorrectFull": "I have finished the project last week.",
        "errorWord": "have finished",
        "options": [
            "I have finished the project last week.",
            "I had finished the project last week.",
            "I finish the project last week.",
            "I finished the project last week."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last week\"), use the simple past tense \"finished\"."
    },
    {
        "incorrectFull": "Where he went yesterday?",
        "errorWord": "he went",
        "options": [
            "Where he went yesterday?",
            "Where did he go yesterday?",
            "Where did he went yesterday?",
            "Where was he go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did he go\"."
    },
    {
        "incorrectFull": "I bought a honest person.",
        "errorWord": "a honest person",
        "options": [
            "I bought a honest person.",
            "I bought an honest person.",
            "I bought the a honest person.",
            "I bought some honest person."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"honest person\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Sarah go to school every day.",
        "errorWord": "go",
        "options": [
            "Sarah go to school every day.",
            "Sarah goes to school every day.",
            "Sarah going to school every day.",
            "Sarah gone to school every day."
        ],
        "correctIndex": 1,
        "explanation": "\"Sarah goes\" is correct because \"sarah\" is a singular subject."
    },
    {
        "incorrectFull": "My friend go to the gym every day.",
        "errorWord": "go",
        "options": [
            "My friend go to the gym every day.",
            "My friend goes to the gym every day.",
            "My friend going to the gym every day.",
            "My friend gone to the gym every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My friend goes\" is correct because \"my friend\" is a singular subject."
    },
    {
        "incorrectFull": "She go to the store every day.",
        "errorWord": "go",
        "options": [
            "She go to the store every day.",
            "She goes to the store every day.",
            "She going to the store every day.",
            "She gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"She goes\" is correct because \"she\" is a singular subject."
    },
    {
        "incorrectFull": "We have finished the project last week.",
        "errorWord": "have finished",
        "options": [
            "We have finished the project last week.",
            "We had finished the project last week.",
            "We finish the project last week.",
            "We finished the project last week."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last week\"), use the simple past tense \"finished\"."
    },
    {
        "incorrectFull": "The team have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "The team have seen that movie yesterday.",
            "The team had saw that movie yesterday.",
            "The team see that movie yesterday.",
            "The team saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "David don't like apples.",
        "errorWord": "don't",
        "options": [
            "David don't like apples.",
            "David doesn't likes apples.",
            "David doesn't like apples.",
            "David aren't like apples."
        ],
        "correctIndex": 2,
        "explanation": "\"David doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Where we said to her?",
        "errorWord": "we said",
        "options": [
            "Where we said to her?",
            "Where did we say to her?",
            "Where did we said to her?",
            "Where was we say to her?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did we say\"."
    },
    {
        "incorrectFull": "He go to the office every day.",
        "errorWord": "go",
        "options": [
            "He go to the office every day.",
            "He goes to the office every day.",
            "He going to the office every day.",
            "He gone to the office every day."
        ],
        "correctIndex": 1,
        "explanation": "\"He goes\" is correct because \"he\" is a singular subject."
    },
    {
        "incorrectFull": "The cat don't watch movies.",
        "errorWord": "don't",
        "options": [
            "The cat don't watch movies.",
            "The cat doesn't watches movies.",
            "The cat doesn't watch movies.",
            "The cat aren't watch movies."
        ],
        "correctIndex": 2,
        "explanation": "\"The cat doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "He don't read books.",
        "errorWord": "don't",
        "options": [
            "He don't read books.",
            "He doesn't read books.",
            "He doesn't read books.",
            "He aren't read books."
        ],
        "correctIndex": 2,
        "explanation": "\"He doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "My friend go to work every day.",
        "errorWord": "go",
        "options": [
            "My friend go to work every day.",
            "My friend goes to work every day.",
            "My friend going to work every day.",
            "My friend gone to work every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My friend goes\" is correct because \"my friend\" is a singular subject."
    },
    {
        "incorrectFull": "She wants a elephant.",
        "errorWord": "a elephant",
        "options": [
            "She wants a elephant.",
            "She wants an elephant.",
            "She wants the a elephant.",
            "She wants some elephant."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"elephant\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The party starts on Christmas.",
        "errorWord": "on Christmas",
        "options": [
            "The party starts on Christmas.",
            "The party starts Christmas.",
            "The party starts at Christmas.",
            "The party starts for Christmas."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Christmas\" is \"at\"."
    },
    {
        "incorrectFull": "The students have met him two days ago.",
        "errorWord": "have met",
        "options": [
            "The students have met him two days ago.",
            "The students had met him two days ago.",
            "The students meet him two days ago.",
            "The students met him two days ago."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"two days ago\"), use the simple past tense \"met\"."
    },
    {
        "incorrectFull": "We have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "We have seen that movie yesterday.",
            "We had saw that movie yesterday.",
            "We see that movie yesterday.",
            "We saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "The kids is playing football now.",
        "errorWord": "is",
        "options": [
            "The kids are playing football now.",
            "The kids is playing football now.",
            "The kids am playing football now.",
            "The kids playing football now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the kids\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "I have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "I have visited London last year.",
            "I had visited London last year.",
            "I visit London last year.",
            "I visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "The meeting is in night.",
        "errorWord": "in night",
        "options": [
            "The meeting is in night.",
            "The meeting is night.",
            "The meeting is at night.",
            "The meeting is for night."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"night\" is \"at\"."
    },
    {
        "incorrectFull": "We arrived in night.",
        "errorWord": "in night",
        "options": [
            "We arrived in night.",
            "We arrived night.",
            "We arrived at night.",
            "We arrived for night."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"night\" is \"at\"."
    },
    {
        "incorrectFull": "A few mans are playing outside.",
        "errorWord": "mans",
        "options": [
            "A few man are playing outside.",
            "A few men are playing outside.",
            "A few mans are playing outside.",
            "A few mens are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"man\" is the irregular noun \"men\"."
    },
    {
        "incorrectFull": "I saw a umbrella.",
        "errorWord": "a umbrella",
        "options": [
            "I saw a umbrella.",
            "I saw an umbrella.",
            "I saw the a umbrella.",
            "I saw some umbrella."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"umbrella\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The meeting is on Christmas.",
        "errorWord": "on Christmas",
        "options": [
            "The meeting is on Christmas.",
            "The meeting is Christmas.",
            "The meeting is at Christmas.",
            "The meeting is for Christmas."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Christmas\" is \"at\"."
    },
    {
        "incorrectFull": "Several mouses are over there.",
        "errorWord": "mouses",
        "options": [
            "Several mouse are over there.",
            "Several mice are over there.",
            "Several mouses are over there.",
            "Several mices are over there."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"mouse\" is the irregular noun \"mice\"."
    },
    {
        "incorrectFull": "It happened on the morning.",
        "errorWord": "on the morning",
        "options": [
            "It happened on the morning.",
            "It happened the morning.",
            "It happened in the morning.",
            "It happened for the morning."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"the morning\" is \"in\"."
    },
    {
        "incorrectFull": "My friend go to the store every day.",
        "errorWord": "go",
        "options": [
            "My friend go to the store every day.",
            "My friend goes to the store every day.",
            "My friend going to the store every day.",
            "My friend gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My friend goes\" is correct because \"my friend\" is a singular subject."
    },
    {
        "incorrectFull": "I saw an university.",
        "errorWord": "an university",
        "options": [
            "I saw an university.",
            "I saw a university.",
            "I saw the an university.",
            "I saw some university."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"university\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Two foots need attention.",
        "errorWord": "foots",
        "options": [
            "Two foot need attention.",
            "Two feet need attention.",
            "Two foots need attention.",
            "Two feets need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"foot\" is the irregular noun \"feet\"."
    },
    {
        "incorrectFull": "He go to school every day.",
        "errorWord": "go",
        "options": [
            "He go to school every day.",
            "He goes to school every day.",
            "He going to school every day.",
            "He gone to school every day."
        ],
        "correctIndex": 1,
        "explanation": "\"He goes\" is correct because \"he\" is a singular subject."
    },
    {
        "incorrectFull": "The dogs is running fast now.",
        "errorWord": "is",
        "options": [
            "The dogs are running fast now.",
            "The dogs is running fast now.",
            "The dogs am running fast now.",
            "The dogs running fast now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the dogs\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "My friend go to the office every day.",
        "errorWord": "go",
        "options": [
            "My friend go to the office every day.",
            "My friend goes to the office every day.",
            "My friend going to the office every day.",
            "My friend gone to the office every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My friend goes\" is correct because \"my friend\" is a singular subject."
    },
    {
        "incorrectFull": "I saw a umbrella.",
        "errorWord": "a umbrella",
        "options": [
            "I saw a umbrella.",
            "I saw an umbrella.",
            "I saw the a umbrella.",
            "I saw some umbrella."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"umbrella\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where we saw at the park?",
        "errorWord": "we saw",
        "options": [
            "Where we saw at the park?",
            "Where did we see at the park?",
            "Where did we saw at the park?",
            "Where was we see at the park?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did we see\"."
    },
    {
        "incorrectFull": "Three womens are over there.",
        "errorWord": "womens",
        "options": [
            "Three woman are over there.",
            "Three women are over there.",
            "Three womens are over there.",
            "Three womens are over there."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"woman\" is the irregular noun \"women\"."
    },
    {
        "incorrectFull": "A few womens need attention.",
        "errorWord": "womens",
        "options": [
            "A few woman need attention.",
            "A few women need attention.",
            "A few womens need attention.",
            "A few womens need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"woman\" is the irregular noun \"women\"."
    },
    {
        "incorrectFull": "The meeting is on 7 PM.",
        "errorWord": "on 7 PM",
        "options": [
            "The meeting is on 7 PM.",
            "The meeting is 7 PM.",
            "The meeting is at 7 PM.",
            "The meeting is for 7 PM."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"7 PM\" is \"at\"."
    },
    {
        "incorrectFull": "The players is sleeping now.",
        "errorWord": "is",
        "options": [
            "The players are sleeping now.",
            "The players is sleeping now.",
            "The players am sleeping now.",
            "The players sleeping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the players\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "The kids is jumping now.",
        "errorWord": "is",
        "options": [
            "The kids are jumping now.",
            "The kids is jumping now.",
            "The kids am jumping now.",
            "The kids jumping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the kids\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "The cat don't eat fish.",
        "errorWord": "don't",
        "options": [
            "The cat don't eat fish.",
            "The cat doesn't eat fish.",
            "The cat doesn't eat fish.",
            "The cat aren't eat fish."
        ],
        "correctIndex": 2,
        "explanation": "\"The cat doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Several childs are over there.",
        "errorWord": "childs",
        "options": [
            "Several child are over there.",
            "Several children are over there.",
            "Several childs are over there.",
            "Several childrens are over there."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"child\" is the irregular noun \"children\"."
    },
    {
        "incorrectFull": "The dogs is playing football now.",
        "errorWord": "is",
        "options": [
            "The dogs are playing football now.",
            "The dogs is playing football now.",
            "The dogs am playing football now.",
            "The dogs playing football now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the dogs\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "She don't like apples.",
        "errorWord": "don't",
        "options": [
            "She don't like apples.",
            "She doesn't likes apples.",
            "She doesn't like apples.",
            "She aren't like apples."
        ],
        "correctIndex": 2,
        "explanation": "\"She doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "My friends is running fast now.",
        "errorWord": "is",
        "options": [
            "My friends are running fast now.",
            "My friends is running fast now.",
            "My friends am running fast now.",
            "My friends running fast now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"my friends\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "It happened in night.",
        "errorWord": "in night",
        "options": [
            "It happened in night.",
            "It happened night.",
            "It happened at night.",
            "It happened for night."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"night\" is \"at\"."
    },
    {
        "incorrectFull": "Where we found in the box?",
        "errorWord": "we found",
        "options": [
            "Where we found in the box?",
            "Where did we find in the box?",
            "Where did we found in the box?",
            "Where was we find in the box?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did we find\"."
    },
    {
        "incorrectFull": "Emma don't like apples.",
        "errorWord": "don't",
        "options": [
            "Emma don't like apples.",
            "Emma doesn't likes apples.",
            "Emma doesn't like apples.",
            "Emma aren't like apples."
        ],
        "correctIndex": 2,
        "explanation": "\"Emma doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Three mans are playing outside.",
        "errorWord": "mans",
        "options": [
            "Three man are playing outside.",
            "Three men are playing outside.",
            "Three mans are playing outside.",
            "Three mens are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"man\" is the irregular noun \"men\"."
    },
    {
        "incorrectFull": "The teacher go to the office every day.",
        "errorWord": "go",
        "options": [
            "The teacher go to the office every day.",
            "The teacher goes to the office every day.",
            "The teacher going to the office every day.",
            "The teacher gone to the office every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The teacher goes\" is correct because \"the teacher\" is a singular subject."
    },
    {
        "incorrectFull": "He don't watch movies.",
        "errorWord": "don't",
        "options": [
            "He don't watch movies.",
            "He doesn't watches movies.",
            "He doesn't watch movies.",
            "He aren't watch movies."
        ],
        "correctIndex": 2,
        "explanation": "\"He doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "She wants an university.",
        "errorWord": "an university",
        "options": [
            "She wants an university.",
            "She wants a university.",
            "She wants the an university.",
            "She wants some university."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"university\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "They have finished the project last week.",
        "errorWord": "have finished",
        "options": [
            "They have finished the project last week.",
            "They had finished the project last week.",
            "They finish the project last week.",
            "They finished the project last week."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last week\"), use the simple past tense \"finished\"."
    },
    {
        "incorrectFull": "David don't eat fish.",
        "errorWord": "don't",
        "options": [
            "David don't eat fish.",
            "David doesn't eat fish.",
            "David doesn't eat fish.",
            "David aren't eat fish."
        ],
        "correctIndex": 2,
        "explanation": "\"David doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Where you found in the box?",
        "errorWord": "you found",
        "options": [
            "Where you found in the box?",
            "Where did you find in the box?",
            "Where did you found in the box?",
            "Where was you find in the box?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did you find\"."
    },
    {
        "incorrectFull": "The students have finished the project last week.",
        "errorWord": "have finished",
        "options": [
            "The students have finished the project last week.",
            "The students had finished the project last week.",
            "The students finish the project last week.",
            "The students finished the project last week."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last week\"), use the simple past tense \"finished\"."
    },
    {
        "incorrectFull": "My parents have met him two days ago.",
        "errorWord": "have met",
        "options": [
            "My parents have met him two days ago.",
            "My parents had met him two days ago.",
            "My parents meet him two days ago.",
            "My parents met him two days ago."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"two days ago\"), use the simple past tense \"met\"."
    },
    {
        "incorrectFull": "They have a hour.",
        "errorWord": "a hour",
        "options": [
            "They have a hour.",
            "They have an hour.",
            "They have the a hour.",
            "They have some hour."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"hour\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Several mans are playing outside.",
        "errorWord": "mans",
        "options": [
            "Several man are playing outside.",
            "Several men are playing outside.",
            "Several mans are playing outside.",
            "Several mens are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"man\" is the irregular noun \"men\"."
    },
    {
        "incorrectFull": "The teacher go to the park every day.",
        "errorWord": "go",
        "options": [
            "The teacher go to the park every day.",
            "The teacher goes to the park every day.",
            "The teacher going to the park every day.",
            "The teacher gone to the park every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The teacher goes\" is correct because \"the teacher\" is a singular subject."
    },
    {
        "incorrectFull": "Emma don't watch movies.",
        "errorWord": "don't",
        "options": [
            "Emma don't watch movies.",
            "Emma doesn't watches movies.",
            "Emma doesn't watch movies.",
            "Emma aren't watch movies."
        ],
        "correctIndex": 2,
        "explanation": "\"Emma doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The dogs is running fast now.",
        "errorWord": "is",
        "options": [
            "The dogs are running fast now.",
            "The dogs is running fast now.",
            "The dogs am running fast now.",
            "The dogs running fast now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the dogs\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "She wants a umbrella.",
        "errorWord": "a umbrella",
        "options": [
            "She wants a umbrella.",
            "She wants an umbrella.",
            "She wants the a umbrella.",
            "She wants some umbrella."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"umbrella\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where the boss went yesterday?",
        "errorWord": "the boss went",
        "options": [
            "Where the boss went yesterday?",
            "Where did the boss go yesterday?",
            "Where did the boss went yesterday?",
            "Where was the boss go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did the boss go\"."
    },
    {
        "incorrectFull": "My friend go to school every day.",
        "errorWord": "go",
        "options": [
            "My friend go to school every day.",
            "My friend goes to school every day.",
            "My friend going to school every day.",
            "My friend gone to school every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My friend goes\" is correct because \"my friend\" is a singular subject."
    },
    {
        "incorrectFull": "I have met him two days ago.",
        "errorWord": "have met",
        "options": [
            "I have met him two days ago.",
            "I had met him two days ago.",
            "I meet him two days ago.",
            "I met him two days ago."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"two days ago\"), use the simple past tense \"met\"."
    },
    {
        "incorrectFull": "A few mouses are playing outside.",
        "errorWord": "mouses",
        "options": [
            "A few mouse are playing outside.",
            "A few mice are playing outside.",
            "A few mouses are playing outside.",
            "A few mices are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"mouse\" is the irregular noun \"mice\"."
    },
    {
        "incorrectFull": "He found an user.",
        "errorWord": "an user",
        "options": [
            "He found an user.",
            "He found a user.",
            "He found the an user.",
            "He found some user."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"user\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The manager don't play tennis.",
        "errorWord": "don't",
        "options": [
            "The manager don't play tennis.",
            "The manager doesn't plays tennis.",
            "The manager doesn't play tennis.",
            "The manager aren't play tennis."
        ],
        "correctIndex": 2,
        "explanation": "\"The manager doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Four mans were found.",
        "errorWord": "mans",
        "options": [
            "Four man were found.",
            "Four men were found.",
            "Four mans were found.",
            "Four mens were found."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"man\" is the irregular noun \"men\"."
    },
    {
        "incorrectFull": "Where we said to her?",
        "errorWord": "we said",
        "options": [
            "Where we said to her?",
            "Where did we say to her?",
            "Where did we said to her?",
            "Where was we say to her?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did we say\"."
    },
    {
        "incorrectFull": "Where she found in the box?",
        "errorWord": "she found",
        "options": [
            "Where she found in the box?",
            "Where did she find in the box?",
            "Where did she found in the box?",
            "Where was she find in the box?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did she find\"."
    },
    {
        "incorrectFull": "The students have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "The students have seen that movie yesterday.",
            "The students had saw that movie yesterday.",
            "The students see that movie yesterday.",
            "The students saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "John go to the office every day.",
        "errorWord": "go",
        "options": [
            "John go to the office every day.",
            "John goes to the office every day.",
            "John going to the office every day.",
            "John gone to the office every day."
        ],
        "correctIndex": 1,
        "explanation": "\"John goes\" is correct because \"john\" is a singular subject."
    },
    {
        "incorrectFull": "The cars is eating lunch now.",
        "errorWord": "is",
        "options": [
            "The cars are eating lunch now.",
            "The cars is eating lunch now.",
            "The cars am eating lunch now.",
            "The cars eating lunch now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the cars\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Sarah go to the gym every day.",
        "errorWord": "go",
        "options": [
            "Sarah go to the gym every day.",
            "Sarah goes to the gym every day.",
            "Sarah going to the gym every day.",
            "Sarah gone to the gym every day."
        ],
        "correctIndex": 1,
        "explanation": "\"Sarah goes\" is correct because \"sarah\" is a singular subject."
    },
    {
        "incorrectFull": "She go to the store every day.",
        "errorWord": "go",
        "options": [
            "She go to the store every day.",
            "She goes to the store every day.",
            "She going to the store every day.",
            "She gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"She goes\" is correct because \"she\" is a singular subject."
    },
    {
        "incorrectFull": "The cars is sleeping now.",
        "errorWord": "is",
        "options": [
            "The cars are sleeping now.",
            "The cars is sleeping now.",
            "The cars am sleeping now.",
            "The cars sleeping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the cars\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Where he found in the box?",
        "errorWord": "he found",
        "options": [
            "Where he found in the box?",
            "Where did he find in the box?",
            "Where did he found in the box?",
            "Where was he find in the box?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did he find\"."
    },
    {
        "incorrectFull": "The kids is eating lunch now.",
        "errorWord": "is",
        "options": [
            "The kids are eating lunch now.",
            "The kids is eating lunch now.",
            "The kids am eating lunch now.",
            "The kids eating lunch now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the kids\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "They have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "They have visited London last year.",
            "They had visited London last year.",
            "They visit London last year.",
            "They visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "We need a elephant.",
        "errorWord": "a elephant",
        "options": [
            "We need a elephant.",
            "We need an elephant.",
            "We need the a elephant.",
            "We need some elephant."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"elephant\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "David don't watch movies.",
        "errorWord": "don't",
        "options": [
            "David don't watch movies.",
            "David doesn't watches movies.",
            "David doesn't watch movies.",
            "David aren't watch movies."
        ],
        "correctIndex": 2,
        "explanation": "\"David doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "They is jumping now.",
        "errorWord": "is",
        "options": [
            "They are jumping now.",
            "They is jumping now.",
            "They am jumping now.",
            "They jumping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"they\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "He found a elephant.",
        "errorWord": "a elephant",
        "options": [
            "He found a elephant.",
            "He found an elephant.",
            "He found the a elephant.",
            "He found some elephant."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"elephant\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Four foots were in the room.",
        "errorWord": "foots",
        "options": [
            "Four foot were in the room.",
            "Four feet were in the room.",
            "Four foots were in the room.",
            "Four feets were in the room."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"foot\" is the irregular noun \"feet\"."
    },
    {
        "incorrectFull": "The cars is jumping now.",
        "errorWord": "is",
        "options": [
            "The cars are jumping now.",
            "The cars is jumping now.",
            "The cars am jumping now.",
            "The cars jumping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the cars\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "She don't drink coffee.",
        "errorWord": "don't",
        "options": [
            "She don't drink coffee.",
            "She doesn't drink coffee.",
            "She doesn't drink coffee.",
            "She aren't drink coffee."
        ],
        "correctIndex": 2,
        "explanation": "\"She doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "They is eating lunch now.",
        "errorWord": "is",
        "options": [
            "They are eating lunch now.",
            "They is eating lunch now.",
            "They am eating lunch now.",
            "They eating lunch now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"they\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "The meeting is in Monday.",
        "errorWord": "in Monday",
        "options": [
            "The meeting is in Monday.",
            "The meeting is Monday.",
            "The meeting is on Monday.",
            "The meeting is for Monday."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Monday\" is \"on\"."
    },
    {
        "incorrectFull": "Several foots are playing outside.",
        "errorWord": "foots",
        "options": [
            "Several foot are playing outside.",
            "Several feet are playing outside.",
            "Several foots are playing outside.",
            "Several feets are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"foot\" is the irregular noun \"feet\"."
    },
    {
        "incorrectFull": "They have finished the project last week.",
        "errorWord": "have finished",
        "options": [
            "They have finished the project last week.",
            "They had finished the project last week.",
            "They finish the project last week.",
            "They finished the project last week."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last week\"), use the simple past tense \"finished\"."
    },
    {
        "incorrectFull": "It happened on the morning.",
        "errorWord": "on the morning",
        "options": [
            "It happened on the morning.",
            "It happened the morning.",
            "It happened in the morning.",
            "It happened for the morning."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"the morning\" is \"in\"."
    },
    {
        "incorrectFull": "The birds is eating lunch now.",
        "errorWord": "is",
        "options": [
            "The birds are eating lunch now.",
            "The birds is eating lunch now.",
            "The birds am eating lunch now.",
            "The birds eating lunch now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the birds\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "He found an university.",
        "errorWord": "an university",
        "options": [
            "He found an university.",
            "He found a university.",
            "He found the an university.",
            "He found some university."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"university\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where the boss ate last night?",
        "errorWord": "the boss ate",
        "options": [
            "Where the boss ate last night?",
            "Where did the boss eat last night?",
            "Where did the boss ate last night?",
            "Where was the boss eat last night?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did the boss eat\"."
    },
    {
        "incorrectFull": "I bought an user.",
        "errorWord": "an user",
        "options": [
            "I bought an user.",
            "I bought a user.",
            "I bought the an user.",
            "I bought some user."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"user\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "David don't read books.",
        "errorWord": "don't",
        "options": [
            "David don't read books.",
            "David doesn't read books.",
            "David doesn't read books.",
            "David aren't read books."
        ],
        "correctIndex": 2,
        "explanation": "\"David doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "I bought a honest person.",
        "errorWord": "a honest person",
        "options": [
            "I bought a honest person.",
            "I bought an honest person.",
            "I bought the a honest person.",
            "I bought some honest person."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"honest person\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "It happened in Monday.",
        "errorWord": "in Monday",
        "options": [
            "It happened in Monday.",
            "It happened Monday.",
            "It happened on Monday.",
            "It happened for Monday."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Monday\" is \"on\"."
    },
    {
        "incorrectFull": "It happened on 7 PM.",
        "errorWord": "on 7 PM",
        "options": [
            "It happened on 7 PM.",
            "It happened 7 PM.",
            "It happened at 7 PM.",
            "It happened for 7 PM."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"7 PM\" is \"at\"."
    },
    {
        "incorrectFull": "He found an university.",
        "errorWord": "an university",
        "options": [
            "He found an university.",
            "He found a university.",
            "He found the an university.",
            "He found some university."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"university\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where she found in the box?",
        "errorWord": "she found",
        "options": [
            "Where she found in the box?",
            "Where did she find in the box?",
            "Where did she found in the box?",
            "Where was she find in the box?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did she find\"."
    },
    {
        "incorrectFull": "Many mans are over there.",
        "errorWord": "mans",
        "options": [
            "Many man are over there.",
            "Many men are over there.",
            "Many mans are over there.",
            "Many mens are over there."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"man\" is the irregular noun \"men\"."
    },
    {
        "incorrectFull": "Emma don't eat fish.",
        "errorWord": "don't",
        "options": [
            "Emma don't eat fish.",
            "Emma doesn't eat fish.",
            "Emma doesn't eat fish.",
            "Emma aren't eat fish."
        ],
        "correctIndex": 2,
        "explanation": "\"Emma doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Several childs need attention.",
        "errorWord": "childs",
        "options": [
            "Several child need attention.",
            "Several children need attention.",
            "Several childs need attention.",
            "Several childrens need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"child\" is the irregular noun \"children\"."
    },
    {
        "incorrectFull": "The dogs is playing football now.",
        "errorWord": "is",
        "options": [
            "The dogs are playing football now.",
            "The dogs is playing football now.",
            "The dogs am playing football now.",
            "The dogs playing football now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the dogs\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Five tooths were in the room.",
        "errorWord": "tooths",
        "options": [
            "Five tooth were in the room.",
            "Five teeth were in the room.",
            "Five tooths were in the room.",
            "Five teeths were in the room."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"tooth\" is the irregular noun \"teeth\"."
    },
    {
        "incorrectFull": "Where they bought at the store?",
        "errorWord": "they bought",
        "options": [
            "Where they bought at the store?",
            "Where did they buy at the store?",
            "Where did they bought at the store?",
            "Where was they buy at the store?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did they buy\"."
    },
    {
        "incorrectFull": "They have met him two days ago.",
        "errorWord": "have met",
        "options": [
            "They have met him two days ago.",
            "They had met him two days ago.",
            "They meet him two days ago.",
            "They met him two days ago."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"two days ago\"), use the simple past tense \"met\"."
    },
    {
        "incorrectFull": "My brother go to the office every day.",
        "errorWord": "go",
        "options": [
            "My brother go to the office every day.",
            "My brother goes to the office every day.",
            "My brother going to the office every day.",
            "My brother gone to the office every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My brother goes\" is correct because \"my brother\" is a singular subject."
    },
    {
        "incorrectFull": "Where you found in the box?",
        "errorWord": "you found",
        "options": [
            "Where you found in the box?",
            "Where did you find in the box?",
            "Where did you found in the box?",
            "Where was you find in the box?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did you find\"."
    },
    {
        "incorrectFull": "They have a elephant.",
        "errorWord": "a elephant",
        "options": [
            "They have a elephant.",
            "They have an elephant.",
            "They have the a elephant.",
            "They have some elephant."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"elephant\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where we found in the box?",
        "errorWord": "we found",
        "options": [
            "Where we found in the box?",
            "Where did we find in the box?",
            "Where did we found in the box?",
            "Where was we find in the box?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did we find\"."
    },
    {
        "incorrectFull": "She wants a honest person.",
        "errorWord": "a honest person",
        "options": [
            "She wants a honest person.",
            "She wants an honest person.",
            "She wants the a honest person.",
            "She wants some honest person."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"honest person\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where you bought at the store?",
        "errorWord": "you bought",
        "options": [
            "Where you bought at the store?",
            "Where did you buy at the store?",
            "Where did you bought at the store?",
            "Where was you buy at the store?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did you buy\"."
    },
    {
        "incorrectFull": "The cars is jumping now.",
        "errorWord": "is",
        "options": [
            "The cars are jumping now.",
            "The cars is jumping now.",
            "The cars am jumping now.",
            "The cars jumping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the cars\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Where he saw at the park?",
        "errorWord": "he saw",
        "options": [
            "Where he saw at the park?",
            "Where did he see at the park?",
            "Where did he saw at the park?",
            "Where was he see at the park?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did he see\"."
    },
    {
        "incorrectFull": "She go to the office every day.",
        "errorWord": "go",
        "options": [
            "She go to the office every day.",
            "She goes to the office every day.",
            "She going to the office every day.",
            "She gone to the office every day."
        ],
        "correctIndex": 1,
        "explanation": "\"She goes\" is correct because \"she\" is a singular subject."
    },
    {
        "incorrectFull": "The party starts on Christmas.",
        "errorWord": "on Christmas",
        "options": [
            "The party starts on Christmas.",
            "The party starts Christmas.",
            "The party starts at Christmas.",
            "The party starts for Christmas."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Christmas\" is \"at\"."
    },
    {
        "incorrectFull": "She wants an university.",
        "errorWord": "an university",
        "options": [
            "She wants an university.",
            "She wants a university.",
            "She wants the an university.",
            "She wants some university."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"university\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "John go to school every day.",
        "errorWord": "go",
        "options": [
            "John go to school every day.",
            "John goes to school every day.",
            "John going to school every day.",
            "John gone to school every day."
        ],
        "correctIndex": 1,
        "explanation": "\"John goes\" is correct because \"john\" is a singular subject."
    },
    {
        "incorrectFull": "Where he found in the box?",
        "errorWord": "he found",
        "options": [
            "Where he found in the box?",
            "Where did he find in the box?",
            "Where did he found in the box?",
            "Where was he find in the box?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did he find\"."
    },
    {
        "incorrectFull": "I bought a honest person.",
        "errorWord": "a honest person",
        "options": [
            "I bought a honest person.",
            "I bought an honest person.",
            "I bought the a honest person.",
            "I bought some honest person."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"honest person\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The cat don't read books.",
        "errorWord": "don't",
        "options": [
            "The cat don't read books.",
            "The cat doesn't read books.",
            "The cat doesn't read books.",
            "The cat aren't read books."
        ],
        "correctIndex": 2,
        "explanation": "\"The cat doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "We have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "We have seen that movie yesterday.",
            "We had saw that movie yesterday.",
            "We see that movie yesterday.",
            "We saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "The teacher go to the store every day.",
        "errorWord": "go",
        "options": [
            "The teacher go to the store every day.",
            "The teacher goes to the store every day.",
            "The teacher going to the store every day.",
            "The teacher gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The teacher goes\" is correct because \"the teacher\" is a singular subject."
    },
    {
        "incorrectFull": "I bought a apple.",
        "errorWord": "a apple",
        "options": [
            "I bought a apple.",
            "I bought an apple.",
            "I bought the a apple.",
            "I bought some apple."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"apple\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "He don't play tennis.",
        "errorWord": "don't",
        "options": [
            "He don't play tennis.",
            "He doesn't plays tennis.",
            "He doesn't play tennis.",
            "He aren't play tennis."
        ],
        "correctIndex": 2,
        "explanation": "\"He doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Emma don't watch movies.",
        "errorWord": "don't",
        "options": [
            "Emma don't watch movies.",
            "Emma doesn't watches movies.",
            "Emma doesn't watch movies.",
            "Emma aren't watch movies."
        ],
        "correctIndex": 2,
        "explanation": "\"Emma doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "She wants a idea.",
        "errorWord": "a idea",
        "options": [
            "She wants a idea.",
            "She wants an idea.",
            "She wants the a idea.",
            "She wants some idea."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"idea\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "They have finished the project last week.",
        "errorWord": "have finished",
        "options": [
            "They have finished the project last week.",
            "They had finished the project last week.",
            "They finish the project last week.",
            "They finished the project last week."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last week\"), use the simple past tense \"finished\"."
    },
    {
        "incorrectFull": "Where they went yesterday?",
        "errorWord": "they went",
        "options": [
            "Where they went yesterday?",
            "Where did they go yesterday?",
            "Where did they went yesterday?",
            "Where was they go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did they go\"."
    },
    {
        "incorrectFull": "I have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "I have seen that movie yesterday.",
            "I had saw that movie yesterday.",
            "I see that movie yesterday.",
            "I saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "The players is eating lunch now.",
        "errorWord": "is",
        "options": [
            "The players are eating lunch now.",
            "The players is eating lunch now.",
            "The players am eating lunch now.",
            "The players eating lunch now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the players\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Sarah go to the gym every day.",
        "errorWord": "go",
        "options": [
            "Sarah go to the gym every day.",
            "Sarah goes to the gym every day.",
            "Sarah going to the gym every day.",
            "Sarah gone to the gym every day."
        ],
        "correctIndex": 1,
        "explanation": "\"Sarah goes\" is correct because \"sarah\" is a singular subject."
    },
    {
        "incorrectFull": "The manager don't read books.",
        "errorWord": "don't",
        "options": [
            "The manager don't read books.",
            "The manager doesn't read books.",
            "The manager doesn't read books.",
            "The manager aren't read books."
        ],
        "correctIndex": 2,
        "explanation": "\"The manager doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "My parents have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "My parents have seen that movie yesterday.",
            "My parents had saw that movie yesterday.",
            "My parents see that movie yesterday.",
            "My parents saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "We arrived on 7 PM.",
        "errorWord": "on 7 PM",
        "options": [
            "We arrived on 7 PM.",
            "We arrived 7 PM.",
            "We arrived at 7 PM.",
            "We arrived for 7 PM."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"7 PM\" is \"at\"."
    },
    {
        "incorrectFull": "The team have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "The team have seen that movie yesterday.",
            "The team had saw that movie yesterday.",
            "The team see that movie yesterday.",
            "The team saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "My parents have gone to the beach last month.",
        "errorWord": "have gone",
        "options": [
            "My parents have gone to the beach last month.",
            "My parents had went to the beach last month.",
            "My parents go to the beach last month.",
            "My parents went to the beach last month."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last month\"), use the simple past tense \"went\"."
    },
    {
        "incorrectFull": "My parents have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "My parents have visited London last year.",
            "My parents had visited London last year.",
            "My parents visit London last year.",
            "My parents visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "Many childs were found.",
        "errorWord": "childs",
        "options": [
            "Many child were found.",
            "Many children were found.",
            "Many childs were found.",
            "Many childrens were found."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"child\" is the irregular noun \"children\"."
    },
    {
        "incorrectFull": "We need an university.",
        "errorWord": "an university",
        "options": [
            "We need an university.",
            "We need a university.",
            "We need the an university.",
            "We need some university."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"university\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "John go to the store every day.",
        "errorWord": "go",
        "options": [
            "John go to the store every day.",
            "John goes to the store every day.",
            "John going to the store every day.",
            "John gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"John goes\" is correct because \"john\" is a singular subject."
    },
    {
        "incorrectFull": "The meeting is on March.",
        "errorWord": "on March",
        "options": [
            "The meeting is on March.",
            "The meeting is March.",
            "The meeting is in March.",
            "The meeting is for March."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"March\" is \"in\"."
    },
    {
        "incorrectFull": "Those people is swimming now.",
        "errorWord": "is",
        "options": [
            "Those people are swimming now.",
            "Those people is swimming now.",
            "Those people am swimming now.",
            "Those people swimming now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"those people\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Where they went yesterday?",
        "errorWord": "they went",
        "options": [
            "Where they went yesterday?",
            "Where did they go yesterday?",
            "Where did they went yesterday?",
            "Where was they go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did they go\"."
    },
    {
        "incorrectFull": "My sister don't read books.",
        "errorWord": "don't",
        "options": [
            "My sister don't read books.",
            "My sister doesn't read books.",
            "My sister doesn't read books.",
            "My sister aren't read books."
        ],
        "correctIndex": 2,
        "explanation": "\"My sister doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Many persons are over there.",
        "errorWord": "persons",
        "options": [
            "Many person are over there.",
            "Many people are over there.",
            "Many persons are over there.",
            "Many peoples are over there."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"person\" is the irregular noun \"people\"."
    },
    {
        "incorrectFull": "Three childs were found.",
        "errorWord": "childs",
        "options": [
            "Three child were found.",
            "Three children were found.",
            "Three childs were found.",
            "Three childrens were found."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"child\" is the irregular noun \"children\"."
    },
    {
        "incorrectFull": "The dog go to the store every day.",
        "errorWord": "go",
        "options": [
            "The dog go to the store every day.",
            "The dog goes to the store every day.",
            "The dog going to the store every day.",
            "The dog gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The dog goes\" is correct because \"the dog\" is a singular subject."
    },
    {
        "incorrectFull": "Where we saw at the park?",
        "errorWord": "we saw",
        "options": [
            "Where we saw at the park?",
            "Where did we see at the park?",
            "Where did we saw at the park?",
            "Where was we see at the park?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did we see\"."
    },
    {
        "incorrectFull": "It happened on 7 PM.",
        "errorWord": "on 7 PM",
        "options": [
            "It happened on 7 PM.",
            "It happened 7 PM.",
            "It happened at 7 PM.",
            "It happened for 7 PM."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"7 PM\" is \"at\"."
    },
    {
        "incorrectFull": "He go to the gym every day.",
        "errorWord": "go",
        "options": [
            "He go to the gym every day.",
            "He goes to the gym every day.",
            "He going to the gym every day.",
            "He gone to the gym every day."
        ],
        "correctIndex": 1,
        "explanation": "\"He goes\" is correct because \"he\" is a singular subject."
    },
    {
        "incorrectFull": "Four mouses were in the room.",
        "errorWord": "mouses",
        "options": [
            "Four mouse were in the room.",
            "Four mice were in the room.",
            "Four mouses were in the room.",
            "Four mices were in the room."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"mouse\" is the irregular noun \"mice\"."
    },
    {
        "incorrectFull": "David don't play tennis.",
        "errorWord": "don't",
        "options": [
            "David don't play tennis.",
            "David doesn't plays tennis.",
            "David doesn't play tennis.",
            "David aren't play tennis."
        ],
        "correctIndex": 2,
        "explanation": "\"David doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "We have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "We have seen that movie yesterday.",
            "We had saw that movie yesterday.",
            "We see that movie yesterday.",
            "We saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "The dog go to the store every day.",
        "errorWord": "go",
        "options": [
            "The dog go to the store every day.",
            "The dog goes to the store every day.",
            "The dog going to the store every day.",
            "The dog gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The dog goes\" is correct because \"the dog\" is a singular subject."
    },
    {
        "incorrectFull": "Those people is playing football now.",
        "errorWord": "is",
        "options": [
            "Those people are playing football now.",
            "Those people is playing football now.",
            "Those people am playing football now.",
            "Those people playing football now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"those people\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "The manager don't like apples.",
        "errorWord": "don't",
        "options": [
            "The manager don't like apples.",
            "The manager doesn't likes apples.",
            "The manager doesn't like apples.",
            "The manager aren't like apples."
        ],
        "correctIndex": 2,
        "explanation": "\"The manager doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "We have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "We have visited London last year.",
            "We had visited London last year.",
            "We visit London last year.",
            "We visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "Four childs need attention.",
        "errorWord": "childs",
        "options": [
            "Four child need attention.",
            "Four children need attention.",
            "Four childs need attention.",
            "Four childrens need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"child\" is the irregular noun \"children\"."
    },
    {
        "incorrectFull": "She wants a honest person.",
        "errorWord": "a honest person",
        "options": [
            "She wants a honest person.",
            "She wants an honest person.",
            "She wants the a honest person.",
            "She wants some honest person."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"honest person\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where we went yesterday?",
        "errorWord": "we went",
        "options": [
            "Where we went yesterday?",
            "Where did we go yesterday?",
            "Where did we went yesterday?",
            "Where was we go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did we go\"."
    },
    {
        "incorrectFull": "She don't like apples.",
        "errorWord": "don't",
        "options": [
            "She don't like apples.",
            "She doesn't likes apples.",
            "She doesn't like apples.",
            "She aren't like apples."
        ],
        "correctIndex": 2,
        "explanation": "\"She doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Many leafs are playing outside.",
        "errorWord": "leafs",
        "options": [
            "Many leaf are playing outside.",
            "Many leaves are playing outside.",
            "Many leafs are playing outside.",
            "Many leavess are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"leaf\" is the irregular noun \"leaves\"."
    },
    {
        "incorrectFull": "He go to the store every day.",
        "errorWord": "go",
        "options": [
            "He go to the store every day.",
            "He goes to the store every day.",
            "He going to the store every day.",
            "He gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"He goes\" is correct because \"he\" is a singular subject."
    },
    {
        "incorrectFull": "John go to the gym every day.",
        "errorWord": "go",
        "options": [
            "John go to the gym every day.",
            "John goes to the gym every day.",
            "John going to the gym every day.",
            "John gone to the gym every day."
        ],
        "correctIndex": 1,
        "explanation": "\"John goes\" is correct because \"john\" is a singular subject."
    },
    {
        "incorrectFull": "I have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "I have seen that movie yesterday.",
            "I had saw that movie yesterday.",
            "I see that movie yesterday.",
            "I saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "Four tooths need attention.",
        "errorWord": "tooths",
        "options": [
            "Four tooth need attention.",
            "Four teeth need attention.",
            "Four tooths need attention.",
            "Four teeths need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"tooth\" is the irregular noun \"teeth\"."
    },
    {
        "incorrectFull": "My brother go to school every day.",
        "errorWord": "go",
        "options": [
            "My brother go to school every day.",
            "My brother goes to school every day.",
            "My brother going to school every day.",
            "My brother gone to school every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My brother goes\" is correct because \"my brother\" is a singular subject."
    },
    {
        "incorrectFull": "The cars is playing football now.",
        "errorWord": "is",
        "options": [
            "The cars are playing football now.",
            "The cars is playing football now.",
            "The cars am playing football now.",
            "The cars playing football now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the cars\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "My parents have finished the project last week.",
        "errorWord": "have finished",
        "options": [
            "My parents have finished the project last week.",
            "My parents had finished the project last week.",
            "My parents finish the project last week.",
            "My parents finished the project last week."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last week\"), use the simple past tense \"finished\"."
    },
    {
        "incorrectFull": "I have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "I have visited London last year.",
            "I had visited London last year.",
            "I visit London last year.",
            "I visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "He found a honest person.",
        "errorWord": "a honest person",
        "options": [
            "He found a honest person.",
            "He found an honest person.",
            "He found the a honest person.",
            "He found some honest person."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"honest person\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "It happened on Christmas.",
        "errorWord": "on Christmas",
        "options": [
            "It happened on Christmas.",
            "It happened Christmas.",
            "It happened at Christmas.",
            "It happened for Christmas."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Christmas\" is \"at\"."
    },
    {
        "incorrectFull": "It happened on 2024.",
        "errorWord": "on 2024",
        "options": [
            "It happened on 2024.",
            "It happened 2024.",
            "It happened in 2024.",
            "It happened for 2024."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"2024\" is \"in\"."
    },
    {
        "incorrectFull": "He found a umbrella.",
        "errorWord": "a umbrella",
        "options": [
            "He found a umbrella.",
            "He found an umbrella.",
            "He found the a umbrella.",
            "He found some umbrella."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"umbrella\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "My sister don't like apples.",
        "errorWord": "don't",
        "options": [
            "My sister don't like apples.",
            "My sister doesn't likes apples.",
            "My sister doesn't like apples.",
            "My sister aren't like apples."
        ],
        "correctIndex": 2,
        "explanation": "\"My sister doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "My parents have met him two days ago.",
        "errorWord": "have met",
        "options": [
            "My parents have met him two days ago.",
            "My parents had met him two days ago.",
            "My parents meet him two days ago.",
            "My parents met him two days ago."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"two days ago\"), use the simple past tense \"met\"."
    },
    {
        "incorrectFull": "Where we said to her?",
        "errorWord": "we said",
        "options": [
            "Where we said to her?",
            "Where did we say to her?",
            "Where did we said to her?",
            "Where was we say to her?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did we say\"."
    },
    {
        "incorrectFull": "The cars is making noise now.",
        "errorWord": "is",
        "options": [
            "The cars are making noise now.",
            "The cars is making noise now.",
            "The cars am making noise now.",
            "The cars making noise now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the cars\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "She wants a idea.",
        "errorWord": "a idea",
        "options": [
            "She wants a idea.",
            "She wants an idea.",
            "She wants the a idea.",
            "She wants some idea."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"idea\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where they went yesterday?",
        "errorWord": "they went",
        "options": [
            "Where they went yesterday?",
            "Where did they go yesterday?",
            "Where did they went yesterday?",
            "Where was they go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did they go\"."
    },
    {
        "incorrectFull": "They is playing football now.",
        "errorWord": "is",
        "options": [
            "They are playing football now.",
            "They is playing football now.",
            "They am playing football now.",
            "They playing football now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"they\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "The meeting is in night.",
        "errorWord": "in night",
        "options": [
            "The meeting is in night.",
            "The meeting is night.",
            "The meeting is at night.",
            "The meeting is for night."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"night\" is \"at\"."
    },
    {
        "incorrectFull": "The cars is making noise now.",
        "errorWord": "is",
        "options": [
            "The cars are making noise now.",
            "The cars is making noise now.",
            "The cars am making noise now.",
            "The cars making noise now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the cars\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "She wants an university.",
        "errorWord": "an university",
        "options": [
            "She wants an university.",
            "She wants a university.",
            "She wants the an university.",
            "She wants some university."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"university\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The cat don't read books.",
        "errorWord": "don't",
        "options": [
            "The cat don't read books.",
            "The cat doesn't read books.",
            "The cat doesn't read books.",
            "The cat aren't read books."
        ],
        "correctIndex": 2,
        "explanation": "\"The cat doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "I saw a elephant.",
        "errorWord": "a elephant",
        "options": [
            "I saw a elephant.",
            "I saw an elephant.",
            "I saw the a elephant.",
            "I saw some elephant."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"elephant\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where they went yesterday?",
        "errorWord": "they went",
        "options": [
            "Where they went yesterday?",
            "Where did they go yesterday?",
            "Where did they went yesterday?",
            "Where was they go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did they go\"."
    },
    {
        "incorrectFull": "I saw a apple.",
        "errorWord": "a apple",
        "options": [
            "I saw a apple.",
            "I saw an apple.",
            "I saw the a apple.",
            "I saw some apple."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"apple\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where the boss ate last night?",
        "errorWord": "the boss ate",
        "options": [
            "Where the boss ate last night?",
            "Where did the boss eat last night?",
            "Where did the boss ate last night?",
            "Where was the boss eat last night?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did the boss eat\"."
    },
    {
        "incorrectFull": "John go to work every day.",
        "errorWord": "go",
        "options": [
            "John go to work every day.",
            "John goes to work every day.",
            "John going to work every day.",
            "John gone to work every day."
        ],
        "correctIndex": 1,
        "explanation": "\"John goes\" is correct because \"john\" is a singular subject."
    },
    {
        "incorrectFull": "My brother go to the store every day.",
        "errorWord": "go",
        "options": [
            "My brother go to the store every day.",
            "My brother goes to the store every day.",
            "My brother going to the store every day.",
            "My brother gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My brother goes\" is correct because \"my brother\" is a singular subject."
    },
    {
        "incorrectFull": "Where she ate last night?",
        "errorWord": "she ate",
        "options": [
            "Where she ate last night?",
            "Where did she eat last night?",
            "Where did she ate last night?",
            "Where was she eat last night?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did she eat\"."
    },
    {
        "incorrectFull": "Where we ate last night?",
        "errorWord": "we ate",
        "options": [
            "Where we ate last night?",
            "Where did we eat last night?",
            "Where did we ate last night?",
            "Where was we eat last night?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did we eat\"."
    },
    {
        "incorrectFull": "Five foots were in the room.",
        "errorWord": "foots",
        "options": [
            "Five foot were in the room.",
            "Five feet were in the room.",
            "Five foots were in the room.",
            "Five feets were in the room."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"foot\" is the irregular noun \"feet\"."
    },
    {
        "incorrectFull": "Where he saw at the park?",
        "errorWord": "he saw",
        "options": [
            "Where he saw at the park?",
            "Where did he see at the park?",
            "Where did he saw at the park?",
            "Where was he see at the park?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did he see\"."
    },
    {
        "incorrectFull": "We need a hour.",
        "errorWord": "a hour",
        "options": [
            "We need a hour.",
            "We need an hour.",
            "We need the a hour.",
            "We need some hour."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"hour\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Four mouses need attention.",
        "errorWord": "mouses",
        "options": [
            "Four mouse need attention.",
            "Four mice need attention.",
            "Four mouses need attention.",
            "Four mices need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"mouse\" is the irregular noun \"mice\"."
    },
    {
        "incorrectFull": "Where you bought at the store?",
        "errorWord": "you bought",
        "options": [
            "Where you bought at the store?",
            "Where did you buy at the store?",
            "Where did you bought at the store?",
            "Where was you buy at the store?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did you buy\"."
    },
    {
        "incorrectFull": "The meeting is on 2024.",
        "errorWord": "on 2024",
        "options": [
            "The meeting is on 2024.",
            "The meeting is 2024.",
            "The meeting is in 2024.",
            "The meeting is for 2024."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"2024\" is \"in\"."
    },
    {
        "incorrectFull": "Emma don't drink coffee.",
        "errorWord": "don't",
        "options": [
            "Emma don't drink coffee.",
            "Emma doesn't drink coffee.",
            "Emma doesn't drink coffee.",
            "Emma aren't drink coffee."
        ],
        "correctIndex": 2,
        "explanation": "\"Emma doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The manager don't like apples.",
        "errorWord": "don't",
        "options": [
            "The manager don't like apples.",
            "The manager doesn't likes apples.",
            "The manager doesn't like apples.",
            "The manager aren't like apples."
        ],
        "correctIndex": 2,
        "explanation": "\"The manager doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Those people is making noise now.",
        "errorWord": "is",
        "options": [
            "Those people are making noise now.",
            "Those people is making noise now.",
            "Those people am making noise now.",
            "Those people making noise now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"those people\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Many tooths are over there.",
        "errorWord": "tooths",
        "options": [
            "Many tooth are over there.",
            "Many teeth are over there.",
            "Many tooths are over there.",
            "Many teeths are over there."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"tooth\" is the irregular noun \"teeth\"."
    },
    {
        "incorrectFull": "The party starts on March.",
        "errorWord": "on March",
        "options": [
            "The party starts on March.",
            "The party starts March.",
            "The party starts in March.",
            "The party starts for March."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"March\" is \"in\"."
    },
    {
        "incorrectFull": "I will see you on 7 PM.",
        "errorWord": "on 7 PM",
        "options": [
            "I will see you on 7 PM.",
            "I will see you 7 PM.",
            "I will see you at 7 PM.",
            "I will see you for 7 PM."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"7 PM\" is \"at\"."
    },
    {
        "incorrectFull": "The manager don't play tennis.",
        "errorWord": "don't",
        "options": [
            "The manager don't play tennis.",
            "The manager doesn't plays tennis.",
            "The manager doesn't play tennis.",
            "The manager aren't play tennis."
        ],
        "correctIndex": 2,
        "explanation": "\"The manager doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The party starts on 2024.",
        "errorWord": "on 2024",
        "options": [
            "The party starts on 2024.",
            "The party starts 2024.",
            "The party starts in 2024.",
            "The party starts for 2024."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"2024\" is \"in\"."
    },
    {
        "incorrectFull": "Where he went yesterday?",
        "errorWord": "he went",
        "options": [
            "Where he went yesterday?",
            "Where did he go yesterday?",
            "Where did he went yesterday?",
            "Where was he go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did he go\"."
    },
    {
        "incorrectFull": "The team have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "The team have visited London last year.",
            "The team had visited London last year.",
            "The team visit London last year.",
            "The team visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "He found a umbrella.",
        "errorWord": "a umbrella",
        "options": [
            "He found a umbrella.",
            "He found an umbrella.",
            "He found the a umbrella.",
            "He found some umbrella."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"umbrella\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "It happened in night.",
        "errorWord": "in night",
        "options": [
            "It happened in night.",
            "It happened night.",
            "It happened at night.",
            "It happened for night."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"night\" is \"at\"."
    },
    {
        "incorrectFull": "Many foots need attention.",
        "errorWord": "foots",
        "options": [
            "Many foot need attention.",
            "Many feet need attention.",
            "Many foots need attention.",
            "Many feets need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"foot\" is the irregular noun \"feet\"."
    },
    {
        "incorrectFull": "She go to the office every day.",
        "errorWord": "go",
        "options": [
            "She go to the office every day.",
            "She goes to the office every day.",
            "She going to the office every day.",
            "She gone to the office every day."
        ],
        "correctIndex": 1,
        "explanation": "\"She goes\" is correct because \"she\" is a singular subject."
    },
    {
        "incorrectFull": "Four persons are playing outside.",
        "errorWord": "persons",
        "options": [
            "Four person are playing outside.",
            "Four people are playing outside.",
            "Four persons are playing outside.",
            "Four peoples are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"person\" is the irregular noun \"people\"."
    },
    {
        "incorrectFull": "He go to work every day.",
        "errorWord": "go",
        "options": [
            "He go to work every day.",
            "He goes to work every day.",
            "He going to work every day.",
            "He gone to work every day."
        ],
        "correctIndex": 1,
        "explanation": "\"He goes\" is correct because \"he\" is a singular subject."
    },
    {
        "incorrectFull": "I saw an university.",
        "errorWord": "an university",
        "options": [
            "I saw an university.",
            "I saw a university.",
            "I saw the an university.",
            "I saw some university."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"university\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where the boss found in the box?",
        "errorWord": "the boss found",
        "options": [
            "Where the boss found in the box?",
            "Where did the boss find in the box?",
            "Where did the boss found in the box?",
            "Where was the boss find in the box?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did the boss find\"."
    },
    {
        "incorrectFull": "I saw an university.",
        "errorWord": "an university",
        "options": [
            "I saw an university.",
            "I saw a university.",
            "I saw the an university.",
            "I saw some university."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"university\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "David don't watch movies.",
        "errorWord": "don't",
        "options": [
            "David don't watch movies.",
            "David doesn't watches movies.",
            "David doesn't watch movies.",
            "David aren't watch movies."
        ],
        "correctIndex": 2,
        "explanation": "\"David doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "I have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "I have seen that movie yesterday.",
            "I had saw that movie yesterday.",
            "I see that movie yesterday.",
            "I saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "The students have gone to the beach last month.",
        "errorWord": "have gone",
        "options": [
            "The students have gone to the beach last month.",
            "The students had went to the beach last month.",
            "The students go to the beach last month.",
            "The students went to the beach last month."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last month\"), use the simple past tense \"went\"."
    },
    {
        "incorrectFull": "He don't like apples.",
        "errorWord": "don't",
        "options": [
            "He don't like apples.",
            "He doesn't likes apples.",
            "He doesn't like apples.",
            "He aren't like apples."
        ],
        "correctIndex": 2,
        "explanation": "\"He doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The dog go to the store every day.",
        "errorWord": "go",
        "options": [
            "The dog go to the store every day.",
            "The dog goes to the store every day.",
            "The dog going to the store every day.",
            "The dog gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The dog goes\" is correct because \"the dog\" is a singular subject."
    },
    {
        "incorrectFull": "Emma don't drink coffee.",
        "errorWord": "don't",
        "options": [
            "Emma don't drink coffee.",
            "Emma doesn't drink coffee.",
            "Emma doesn't drink coffee.",
            "Emma aren't drink coffee."
        ],
        "correctIndex": 2,
        "explanation": "\"Emma doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The party starts on March.",
        "errorWord": "on March",
        "options": [
            "The party starts on March.",
            "The party starts March.",
            "The party starts in March.",
            "The party starts for March."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"March\" is \"in\"."
    },
    {
        "incorrectFull": "Where they found in the box?",
        "errorWord": "they found",
        "options": [
            "Where they found in the box?",
            "Where did they find in the box?",
            "Where did they found in the box?",
            "Where was they find in the box?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did they find\"."
    },
    {
        "incorrectFull": "The birds is sleeping now.",
        "errorWord": "is",
        "options": [
            "The birds are sleeping now.",
            "The birds is sleeping now.",
            "The birds am sleeping now.",
            "The birds sleeping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the birds\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "The cars is sleeping now.",
        "errorWord": "is",
        "options": [
            "The cars are sleeping now.",
            "The cars is sleeping now.",
            "The cars am sleeping now.",
            "The cars sleeping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the cars\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "I have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "I have seen that movie yesterday.",
            "I had saw that movie yesterday.",
            "I see that movie yesterday.",
            "I saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "Where you went yesterday?",
        "errorWord": "you went",
        "options": [
            "Where you went yesterday?",
            "Where did you go yesterday?",
            "Where did you went yesterday?",
            "Where was you go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did you go\"."
    },
    {
        "incorrectFull": "Where you said to her?",
        "errorWord": "you said",
        "options": [
            "Where you said to her?",
            "Where did you say to her?",
            "Where did you said to her?",
            "Where was you say to her?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did you say\"."
    },
    {
        "incorrectFull": "Those people is running fast now.",
        "errorWord": "is",
        "options": [
            "Those people are running fast now.",
            "Those people is running fast now.",
            "Those people am running fast now.",
            "Those people running fast now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"those people\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "The manager don't play tennis.",
        "errorWord": "don't",
        "options": [
            "The manager don't play tennis.",
            "The manager doesn't plays tennis.",
            "The manager doesn't play tennis.",
            "The manager aren't play tennis."
        ],
        "correctIndex": 2,
        "explanation": "\"The manager doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Where we saw at the park?",
        "errorWord": "we saw",
        "options": [
            "Where we saw at the park?",
            "Where did we see at the park?",
            "Where did we saw at the park?",
            "Where was we see at the park?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did we see\"."
    },
    {
        "incorrectFull": "The party starts on Christmas.",
        "errorWord": "on Christmas",
        "options": [
            "The party starts on Christmas.",
            "The party starts Christmas.",
            "The party starts at Christmas.",
            "The party starts for Christmas."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Christmas\" is \"at\"."
    },
    {
        "incorrectFull": "He go to the park every day.",
        "errorWord": "go",
        "options": [
            "He go to the park every day.",
            "He goes to the park every day.",
            "He going to the park every day.",
            "He gone to the park every day."
        ],
        "correctIndex": 1,
        "explanation": "\"He goes\" is correct because \"he\" is a singular subject."
    },
    {
        "incorrectFull": "Where you saw at the park?",
        "errorWord": "you saw",
        "options": [
            "Where you saw at the park?",
            "Where did you see at the park?",
            "Where did you saw at the park?",
            "Where was you see at the park?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did you see\"."
    },
    {
        "incorrectFull": "Several womens are playing outside.",
        "errorWord": "womens",
        "options": [
            "Several woman are playing outside.",
            "Several women are playing outside.",
            "Several womens are playing outside.",
            "Several womens are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"woman\" is the irregular noun \"women\"."
    },
    {
        "incorrectFull": "The teacher go to the gym every day.",
        "errorWord": "go",
        "options": [
            "The teacher go to the gym every day.",
            "The teacher goes to the gym every day.",
            "The teacher going to the gym every day.",
            "The teacher gone to the gym every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The teacher goes\" is correct because \"the teacher\" is a singular subject."
    },
    {
        "incorrectFull": "Two mans were found.",
        "errorWord": "mans",
        "options": [
            "Two man were found.",
            "Two men were found.",
            "Two mans were found.",
            "Two mens were found."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"man\" is the irregular noun \"men\"."
    },
    {
        "incorrectFull": "The players is making noise now.",
        "errorWord": "is",
        "options": [
            "The players are making noise now.",
            "The players is making noise now.",
            "The players am making noise now.",
            "The players making noise now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the players\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Those people is jumping now.",
        "errorWord": "is",
        "options": [
            "Those people are jumping now.",
            "Those people is jumping now.",
            "Those people am jumping now.",
            "Those people jumping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"those people\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Those people is sleeping now.",
        "errorWord": "is",
        "options": [
            "Those people are sleeping now.",
            "Those people is sleeping now.",
            "Those people am sleeping now.",
            "Those people sleeping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"those people\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "A few foots are playing outside.",
        "errorWord": "foots",
        "options": [
            "A few foot are playing outside.",
            "A few feet are playing outside.",
            "A few foots are playing outside.",
            "A few feets are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"foot\" is the irregular noun \"feet\"."
    },
    {
        "incorrectFull": "The dog go to work every day.",
        "errorWord": "go",
        "options": [
            "The dog go to work every day.",
            "The dog goes to work every day.",
            "The dog going to work every day.",
            "The dog gone to work every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The dog goes\" is correct because \"the dog\" is a singular subject."
    },
    {
        "incorrectFull": "The students have gone to the beach last month.",
        "errorWord": "have gone",
        "options": [
            "The students have gone to the beach last month.",
            "The students had went to the beach last month.",
            "The students go to the beach last month.",
            "The students went to the beach last month."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last month\"), use the simple past tense \"went\"."
    },
    {
        "incorrectFull": "I will see you on 7 PM.",
        "errorWord": "on 7 PM",
        "options": [
            "I will see you on 7 PM.",
            "I will see you 7 PM.",
            "I will see you at 7 PM.",
            "I will see you for 7 PM."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"7 PM\" is \"at\"."
    },
    {
        "incorrectFull": "We need a honest person.",
        "errorWord": "a honest person",
        "options": [
            "We need a honest person.",
            "We need an honest person.",
            "We need the a honest person.",
            "We need some honest person."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"honest person\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The party starts on March.",
        "errorWord": "on March",
        "options": [
            "The party starts on March.",
            "The party starts March.",
            "The party starts in March.",
            "The party starts for March."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"March\" is \"in\"."
    },
    {
        "incorrectFull": "The dogs is making noise now.",
        "errorWord": "is",
        "options": [
            "The dogs are making noise now.",
            "The dogs is making noise now.",
            "The dogs am making noise now.",
            "The dogs making noise now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the dogs\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "I bought a elephant.",
        "errorWord": "a elephant",
        "options": [
            "I bought a elephant.",
            "I bought an elephant.",
            "I bought the a elephant.",
            "I bought some elephant."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"elephant\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The dogs is running fast now.",
        "errorWord": "is",
        "options": [
            "The dogs are running fast now.",
            "The dogs is running fast now.",
            "The dogs am running fast now.",
            "The dogs running fast now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the dogs\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "My brother go to school every day.",
        "errorWord": "go",
        "options": [
            "My brother go to school every day.",
            "My brother goes to school every day.",
            "My brother going to school every day.",
            "My brother gone to school every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My brother goes\" is correct because \"my brother\" is a singular subject."
    },
    {
        "incorrectFull": "Where she saw at the park?",
        "errorWord": "she saw",
        "options": [
            "Where she saw at the park?",
            "Where did she see at the park?",
            "Where did she saw at the park?",
            "Where was she see at the park?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did she see\"."
    },
    {
        "incorrectFull": "She wants a umbrella.",
        "errorWord": "a umbrella",
        "options": [
            "She wants a umbrella.",
            "She wants an umbrella.",
            "She wants the a umbrella.",
            "She wants some umbrella."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"umbrella\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where the boss went yesterday?",
        "errorWord": "the boss went",
        "options": [
            "Where the boss went yesterday?",
            "Where did the boss go yesterday?",
            "Where did the boss went yesterday?",
            "Where was the boss go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did the boss go\"."
    },
    {
        "incorrectFull": "Where you went yesterday?",
        "errorWord": "you went",
        "options": [
            "Where you went yesterday?",
            "Where did you go yesterday?",
            "Where did you went yesterday?",
            "Where was you go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did you go\"."
    },
    {
        "incorrectFull": "I will see you in the weekend.",
        "errorWord": "in the weekend",
        "options": [
            "I will see you in the weekend.",
            "I will see you the weekend.",
            "I will see you on the weekend.",
            "I will see you for the weekend."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"the weekend\" is \"on\"."
    },
    {
        "incorrectFull": "Where you saw at the park?",
        "errorWord": "you saw",
        "options": [
            "Where you saw at the park?",
            "Where did you see at the park?",
            "Where did you saw at the park?",
            "Where was you see at the park?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did you see\"."
    },
    {
        "incorrectFull": "The dog go to the store every day.",
        "errorWord": "go",
        "options": [
            "The dog go to the store every day.",
            "The dog goes to the store every day.",
            "The dog going to the store every day.",
            "The dog gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The dog goes\" is correct because \"the dog\" is a singular subject."
    },
    {
        "incorrectFull": "We have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "We have visited London last year.",
            "We had visited London last year.",
            "We visit London last year.",
            "We visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "My sister don't play tennis.",
        "errorWord": "don't",
        "options": [
            "My sister don't play tennis.",
            "My sister doesn't plays tennis.",
            "My sister doesn't play tennis.",
            "My sister aren't play tennis."
        ],
        "correctIndex": 2,
        "explanation": "\"My sister doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The kids is playing football now.",
        "errorWord": "is",
        "options": [
            "The kids are playing football now.",
            "The kids is playing football now.",
            "The kids am playing football now.",
            "The kids playing football now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the kids\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "She don't like apples.",
        "errorWord": "don't",
        "options": [
            "She don't like apples.",
            "She doesn't likes apples.",
            "She doesn't like apples.",
            "She aren't like apples."
        ],
        "correctIndex": 2,
        "explanation": "\"She doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The birds is swimming now.",
        "errorWord": "is",
        "options": [
            "The birds are swimming now.",
            "The birds is swimming now.",
            "The birds am swimming now.",
            "The birds swimming now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the birds\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "He don't eat fish.",
        "errorWord": "don't",
        "options": [
            "He don't eat fish.",
            "He doesn't eat fish.",
            "He doesn't eat fish.",
            "He aren't eat fish."
        ],
        "correctIndex": 2,
        "explanation": "\"He doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "We have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "We have visited London last year.",
            "We had visited London last year.",
            "We visit London last year.",
            "We visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "They is jumping now.",
        "errorWord": "is",
        "options": [
            "They are jumping now.",
            "They is jumping now.",
            "They am jumping now.",
            "They jumping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"they\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Where you ate last night?",
        "errorWord": "you ate",
        "options": [
            "Where you ate last night?",
            "Where did you eat last night?",
            "Where did you ate last night?",
            "Where was you eat last night?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did you eat\"."
    },
    {
        "incorrectFull": "The birds is running fast now.",
        "errorWord": "is",
        "options": [
            "The birds are running fast now.",
            "The birds is running fast now.",
            "The birds am running fast now.",
            "The birds running fast now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the birds\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "The cars is jumping now.",
        "errorWord": "is",
        "options": [
            "The cars are jumping now.",
            "The cars is jumping now.",
            "The cars am jumping now.",
            "The cars jumping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the cars\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "A few mouses are playing outside.",
        "errorWord": "mouses",
        "options": [
            "A few mouse are playing outside.",
            "A few mice are playing outside.",
            "A few mouses are playing outside.",
            "A few mices are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"mouse\" is the irregular noun \"mice\"."
    },
    {
        "incorrectFull": "The dog go to work every day.",
        "errorWord": "go",
        "options": [
            "The dog go to work every day.",
            "The dog goes to work every day.",
            "The dog going to work every day.",
            "The dog gone to work every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The dog goes\" is correct because \"the dog\" is a singular subject."
    },
    {
        "incorrectFull": "The dogs is sleeping now.",
        "errorWord": "is",
        "options": [
            "The dogs are sleeping now.",
            "The dogs is sleeping now.",
            "The dogs am sleeping now.",
            "The dogs sleeping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the dogs\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Where she went yesterday?",
        "errorWord": "she went",
        "options": [
            "Where she went yesterday?",
            "Where did she go yesterday?",
            "Where did she went yesterday?",
            "Where was she go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did she go\"."
    },
    {
        "incorrectFull": "We have met him two days ago.",
        "errorWord": "have met",
        "options": [
            "We have met him two days ago.",
            "We had met him two days ago.",
            "We meet him two days ago.",
            "We met him two days ago."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"two days ago\"), use the simple past tense \"met\"."
    },
    {
        "incorrectFull": "The kids is sleeping now.",
        "errorWord": "is",
        "options": [
            "The kids are sleeping now.",
            "The kids is sleeping now.",
            "The kids am sleeping now.",
            "The kids sleeping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the kids\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "My friend go to the office every day.",
        "errorWord": "go",
        "options": [
            "My friend go to the office every day.",
            "My friend goes to the office every day.",
            "My friend going to the office every day.",
            "My friend gone to the office every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My friend goes\" is correct because \"my friend\" is a singular subject."
    },
    {
        "incorrectFull": "The cars is swimming now.",
        "errorWord": "is",
        "options": [
            "The cars are swimming now.",
            "The cars is swimming now.",
            "The cars am swimming now.",
            "The cars swimming now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the cars\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "He go to the store every day.",
        "errorWord": "go",
        "options": [
            "He go to the store every day.",
            "He goes to the store every day.",
            "He going to the store every day.",
            "He gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"He goes\" is correct because \"he\" is a singular subject."
    },
    {
        "incorrectFull": "They is making noise now.",
        "errorWord": "is",
        "options": [
            "They are making noise now.",
            "They is making noise now.",
            "They am making noise now.",
            "They making noise now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"they\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "My friends is jumping now.",
        "errorWord": "is",
        "options": [
            "My friends are jumping now.",
            "My friends is jumping now.",
            "My friends am jumping now.",
            "My friends jumping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"my friends\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "A few leafs need attention.",
        "errorWord": "leafs",
        "options": [
            "A few leaf need attention.",
            "A few leaves need attention.",
            "A few leafs need attention.",
            "A few leavess need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"leaf\" is the irregular noun \"leaves\"."
    },
    {
        "incorrectFull": "Where we went yesterday?",
        "errorWord": "we went",
        "options": [
            "Where we went yesterday?",
            "Where did we go yesterday?",
            "Where did we went yesterday?",
            "Where was we go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did we go\"."
    },
    {
        "incorrectFull": "The meeting is on 2024.",
        "errorWord": "on 2024",
        "options": [
            "The meeting is on 2024.",
            "The meeting is 2024.",
            "The meeting is in 2024.",
            "The meeting is for 2024."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"2024\" is \"in\"."
    },
    {
        "incorrectFull": "It happened on March.",
        "errorWord": "on March",
        "options": [
            "It happened on March.",
            "It happened March.",
            "It happened in March.",
            "It happened for March."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"March\" is \"in\"."
    },
    {
        "incorrectFull": "It happened on Christmas.",
        "errorWord": "on Christmas",
        "options": [
            "It happened on Christmas.",
            "It happened Christmas.",
            "It happened at Christmas.",
            "It happened for Christmas."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Christmas\" is \"at\"."
    },
    {
        "incorrectFull": "Three childs are playing outside.",
        "errorWord": "childs",
        "options": [
            "Three child are playing outside.",
            "Three children are playing outside.",
            "Three childs are playing outside.",
            "Three childrens are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"child\" is the irregular noun \"children\"."
    },
    {
        "incorrectFull": "My brother go to the office every day.",
        "errorWord": "go",
        "options": [
            "My brother go to the office every day.",
            "My brother goes to the office every day.",
            "My brother going to the office every day.",
            "My brother gone to the office every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My brother goes\" is correct because \"my brother\" is a singular subject."
    },
    {
        "incorrectFull": "It happened on Christmas.",
        "errorWord": "on Christmas",
        "options": [
            "It happened on Christmas.",
            "It happened Christmas.",
            "It happened at Christmas.",
            "It happened for Christmas."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Christmas\" is \"at\"."
    },
    {
        "incorrectFull": "We have met him two days ago.",
        "errorWord": "have met",
        "options": [
            "We have met him two days ago.",
            "We had met him two days ago.",
            "We meet him two days ago.",
            "We met him two days ago."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"two days ago\"), use the simple past tense \"met\"."
    },
    {
        "incorrectFull": "I have met him two days ago.",
        "errorWord": "have met",
        "options": [
            "I have met him two days ago.",
            "I had met him two days ago.",
            "I meet him two days ago.",
            "I met him two days ago."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"two days ago\"), use the simple past tense \"met\"."
    },
    {
        "incorrectFull": "She go to the gym every day.",
        "errorWord": "go",
        "options": [
            "She go to the gym every day.",
            "She goes to the gym every day.",
            "She going to the gym every day.",
            "She gone to the gym every day."
        ],
        "correctIndex": 1,
        "explanation": "\"She goes\" is correct because \"she\" is a singular subject."
    },
    {
        "incorrectFull": "Where they found in the box?",
        "errorWord": "they found",
        "options": [
            "Where they found in the box?",
            "Where did they find in the box?",
            "Where did they found in the box?",
            "Where was they find in the box?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did they find\"."
    },
    {
        "incorrectFull": "The meeting is on Christmas.",
        "errorWord": "on Christmas",
        "options": [
            "The meeting is on Christmas.",
            "The meeting is Christmas.",
            "The meeting is at Christmas.",
            "The meeting is for Christmas."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Christmas\" is \"at\"."
    },
    {
        "incorrectFull": "Emma don't read books.",
        "errorWord": "don't",
        "options": [
            "Emma don't read books.",
            "Emma doesn't read books.",
            "Emma doesn't read books.",
            "Emma aren't read books."
        ],
        "correctIndex": 2,
        "explanation": "\"Emma doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "I saw a idea.",
        "errorWord": "a idea",
        "options": [
            "I saw a idea.",
            "I saw an idea.",
            "I saw the a idea.",
            "I saw some idea."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"idea\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "David don't watch movies.",
        "errorWord": "don't",
        "options": [
            "David don't watch movies.",
            "David doesn't watches movies.",
            "David doesn't watch movies.",
            "David aren't watch movies."
        ],
        "correctIndex": 2,
        "explanation": "\"David doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "They have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "They have seen that movie yesterday.",
            "They had saw that movie yesterday.",
            "They see that movie yesterday.",
            "They saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "Where you bought at the store?",
        "errorWord": "you bought",
        "options": [
            "Where you bought at the store?",
            "Where did you buy at the store?",
            "Where did you bought at the store?",
            "Where was you buy at the store?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did you buy\"."
    },
    {
        "incorrectFull": "We arrived on 2024.",
        "errorWord": "on 2024",
        "options": [
            "We arrived on 2024.",
            "We arrived 2024.",
            "We arrived in 2024.",
            "We arrived for 2024."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"2024\" is \"in\"."
    },
    {
        "incorrectFull": "He found a umbrella.",
        "errorWord": "a umbrella",
        "options": [
            "He found a umbrella.",
            "He found an umbrella.",
            "He found the a umbrella.",
            "He found some umbrella."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"umbrella\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "She wants a apple.",
        "errorWord": "a apple",
        "options": [
            "She wants a apple.",
            "She wants an apple.",
            "She wants the a apple.",
            "She wants some apple."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"apple\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The students have finished the project last week.",
        "errorWord": "have finished",
        "options": [
            "The students have finished the project last week.",
            "The students had finished the project last week.",
            "The students finish the project last week.",
            "The students finished the project last week."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last week\"), use the simple past tense \"finished\"."
    },
    {
        "incorrectFull": "She go to work every day.",
        "errorWord": "go",
        "options": [
            "She go to work every day.",
            "She goes to work every day.",
            "She going to work every day.",
            "She gone to work every day."
        ],
        "correctIndex": 1,
        "explanation": "\"She goes\" is correct because \"she\" is a singular subject."
    },
    {
        "incorrectFull": "Several tooths were in the room.",
        "errorWord": "tooths",
        "options": [
            "Several tooth were in the room.",
            "Several teeth were in the room.",
            "Several tooths were in the room.",
            "Several teeths were in the room."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"tooth\" is the irregular noun \"teeth\"."
    },
    {
        "incorrectFull": "My parents have gone to the beach last month.",
        "errorWord": "have gone",
        "options": [
            "My parents have gone to the beach last month.",
            "My parents had went to the beach last month.",
            "My parents go to the beach last month.",
            "My parents went to the beach last month."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last month\"), use the simple past tense \"went\"."
    },
    {
        "incorrectFull": "We need a hour.",
        "errorWord": "a hour",
        "options": [
            "We need a hour.",
            "We need an hour.",
            "We need the a hour.",
            "We need some hour."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"hour\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The dogs is playing football now.",
        "errorWord": "is",
        "options": [
            "The dogs are playing football now.",
            "The dogs is playing football now.",
            "The dogs am playing football now.",
            "The dogs playing football now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the dogs\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "The students have finished the project last week.",
        "errorWord": "have finished",
        "options": [
            "The students have finished the project last week.",
            "The students had finished the project last week.",
            "The students finish the project last week.",
            "The students finished the project last week."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last week\"), use the simple past tense \"finished\"."
    },
    {
        "incorrectFull": "My friend go to the park every day.",
        "errorWord": "go",
        "options": [
            "My friend go to the park every day.",
            "My friend goes to the park every day.",
            "My friend going to the park every day.",
            "My friend gone to the park every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My friend goes\" is correct because \"my friend\" is a singular subject."
    },
    {
        "incorrectFull": "The cat don't read books.",
        "errorWord": "don't",
        "options": [
            "The cat don't read books.",
            "The cat doesn't read books.",
            "The cat doesn't read books.",
            "The cat aren't read books."
        ],
        "correctIndex": 2,
        "explanation": "\"The cat doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "A few foots were in the room.",
        "errorWord": "foots",
        "options": [
            "A few foot were in the room.",
            "A few feet were in the room.",
            "A few foots were in the room.",
            "A few feets were in the room."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"foot\" is the irregular noun \"feet\"."
    },
    {
        "incorrectFull": "It happened in Monday.",
        "errorWord": "in Monday",
        "options": [
            "It happened in Monday.",
            "It happened Monday.",
            "It happened on Monday.",
            "It happened for Monday."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Monday\" is \"on\"."
    },
    {
        "incorrectFull": "The party starts in night.",
        "errorWord": "in night",
        "options": [
            "The party starts in night.",
            "The party starts night.",
            "The party starts at night.",
            "The party starts for night."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"night\" is \"at\"."
    },
    {
        "incorrectFull": "They have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "They have seen that movie yesterday.",
            "They had saw that movie yesterday.",
            "They see that movie yesterday.",
            "They saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "He don't drink coffee.",
        "errorWord": "don't",
        "options": [
            "He don't drink coffee.",
            "He doesn't drink coffee.",
            "He doesn't drink coffee.",
            "He aren't drink coffee."
        ],
        "correctIndex": 2,
        "explanation": "\"He doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The cat don't eat fish.",
        "errorWord": "don't",
        "options": [
            "The cat don't eat fish.",
            "The cat doesn't eat fish.",
            "The cat doesn't eat fish.",
            "The cat aren't eat fish."
        ],
        "correctIndex": 2,
        "explanation": "\"The cat doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Where we went yesterday?",
        "errorWord": "we went",
        "options": [
            "Where we went yesterday?",
            "Where did we go yesterday?",
            "Where did we went yesterday?",
            "Where was we go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did we go\"."
    },
    {
        "incorrectFull": "Where the boss ate last night?",
        "errorWord": "the boss ate",
        "options": [
            "Where the boss ate last night?",
            "Where did the boss eat last night?",
            "Where did the boss ate last night?",
            "Where was the boss eat last night?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did the boss eat\"."
    },
    {
        "incorrectFull": "It happened on March.",
        "errorWord": "on March",
        "options": [
            "It happened on March.",
            "It happened March.",
            "It happened in March.",
            "It happened for March."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"March\" is \"in\"."
    },
    {
        "incorrectFull": "Emma don't eat fish.",
        "errorWord": "don't",
        "options": [
            "Emma don't eat fish.",
            "Emma doesn't eat fish.",
            "Emma doesn't eat fish.",
            "Emma aren't eat fish."
        ],
        "correctIndex": 2,
        "explanation": "\"Emma doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The manager don't play tennis.",
        "errorWord": "don't",
        "options": [
            "The manager don't play tennis.",
            "The manager doesn't plays tennis.",
            "The manager doesn't play tennis.",
            "The manager aren't play tennis."
        ],
        "correctIndex": 2,
        "explanation": "\"The manager doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "I bought an university.",
        "errorWord": "an university",
        "options": [
            "I bought an university.",
            "I bought a university.",
            "I bought the an university.",
            "I bought some university."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"university\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "It happened in night.",
        "errorWord": "in night",
        "options": [
            "It happened in night.",
            "It happened night.",
            "It happened at night.",
            "It happened for night."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"night\" is \"at\"."
    },
    {
        "incorrectFull": "They left on March.",
        "errorWord": "on March",
        "options": [
            "They left on March.",
            "They left March.",
            "They left in March.",
            "They left for March."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"March\" is \"in\"."
    },
    {
        "incorrectFull": "They have an user.",
        "errorWord": "an user",
        "options": [
            "They have an user.",
            "They have a user.",
            "They have the an user.",
            "They have some user."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"user\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The birds is running fast now.",
        "errorWord": "is",
        "options": [
            "The birds are running fast now.",
            "The birds is running fast now.",
            "The birds am running fast now.",
            "The birds running fast now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the birds\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "He don't like apples.",
        "errorWord": "don't",
        "options": [
            "He don't like apples.",
            "He doesn't likes apples.",
            "He doesn't like apples.",
            "He aren't like apples."
        ],
        "correctIndex": 2,
        "explanation": "\"He doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The cat don't read books.",
        "errorWord": "don't",
        "options": [
            "The cat don't read books.",
            "The cat doesn't read books.",
            "The cat doesn't read books.",
            "The cat aren't read books."
        ],
        "correctIndex": 2,
        "explanation": "\"The cat doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Where the boss said to her?",
        "errorWord": "the boss said",
        "options": [
            "Where the boss said to her?",
            "Where did the boss say to her?",
            "Where did the boss said to her?",
            "Where was the boss say to her?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did the boss say\"."
    },
    {
        "incorrectFull": "She don't drink coffee.",
        "errorWord": "don't",
        "options": [
            "She don't drink coffee.",
            "She doesn't drink coffee.",
            "She doesn't drink coffee.",
            "She aren't drink coffee."
        ],
        "correctIndex": 2,
        "explanation": "\"She doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The students have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "The students have visited London last year.",
            "The students had visited London last year.",
            "The students visit London last year.",
            "The students visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "The teacher go to the gym every day.",
        "errorWord": "go",
        "options": [
            "The teacher go to the gym every day.",
            "The teacher goes to the gym every day.",
            "The teacher going to the gym every day.",
            "The teacher gone to the gym every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The teacher goes\" is correct because \"the teacher\" is a singular subject."
    },
    {
        "incorrectFull": "He go to the gym every day.",
        "errorWord": "go",
        "options": [
            "He go to the gym every day.",
            "He goes to the gym every day.",
            "He going to the gym every day.",
            "He gone to the gym every day."
        ],
        "correctIndex": 1,
        "explanation": "\"He goes\" is correct because \"he\" is a singular subject."
    },
    {
        "incorrectFull": "John go to the gym every day.",
        "errorWord": "go",
        "options": [
            "John go to the gym every day.",
            "John goes to the gym every day.",
            "John going to the gym every day.",
            "John gone to the gym every day."
        ],
        "correctIndex": 1,
        "explanation": "\"John goes\" is correct because \"john\" is a singular subject."
    },
    {
        "incorrectFull": "The dogs is swimming now.",
        "errorWord": "is",
        "options": [
            "The dogs are swimming now.",
            "The dogs is swimming now.",
            "The dogs am swimming now.",
            "The dogs swimming now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the dogs\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "My parents have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "My parents have seen that movie yesterday.",
            "My parents had saw that movie yesterday.",
            "My parents see that movie yesterday.",
            "My parents saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "The party starts on March.",
        "errorWord": "on March",
        "options": [
            "The party starts on March.",
            "The party starts March.",
            "The party starts in March.",
            "The party starts for March."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"March\" is \"in\"."
    },
    {
        "incorrectFull": "David don't drink coffee.",
        "errorWord": "don't",
        "options": [
            "David don't drink coffee.",
            "David doesn't drink coffee.",
            "David doesn't drink coffee.",
            "David aren't drink coffee."
        ],
        "correctIndex": 2,
        "explanation": "\"David doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The manager don't play tennis.",
        "errorWord": "don't",
        "options": [
            "The manager don't play tennis.",
            "The manager doesn't plays tennis.",
            "The manager doesn't play tennis.",
            "The manager aren't play tennis."
        ],
        "correctIndex": 2,
        "explanation": "\"The manager doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The meeting is on 2024.",
        "errorWord": "on 2024",
        "options": [
            "The meeting is on 2024.",
            "The meeting is 2024.",
            "The meeting is in 2024.",
            "The meeting is for 2024."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"2024\" is \"in\"."
    },
    {
        "incorrectFull": "They have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "They have seen that movie yesterday.",
            "They had saw that movie yesterday.",
            "They see that movie yesterday.",
            "They saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "The team have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "The team have seen that movie yesterday.",
            "The team had saw that movie yesterday.",
            "The team see that movie yesterday.",
            "The team saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "Five persons are over there.",
        "errorWord": "persons",
        "options": [
            "Five person are over there.",
            "Five people are over there.",
            "Five persons are over there.",
            "Five peoples are over there."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"person\" is the irregular noun \"people\"."
    },
    {
        "incorrectFull": "My friend go to work every day.",
        "errorWord": "go",
        "options": [
            "My friend go to work every day.",
            "My friend goes to work every day.",
            "My friend going to work every day.",
            "My friend gone to work every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My friend goes\" is correct because \"my friend\" is a singular subject."
    },
    {
        "incorrectFull": "The teacher go to school every day.",
        "errorWord": "go",
        "options": [
            "The teacher go to school every day.",
            "The teacher goes to school every day.",
            "The teacher going to school every day.",
            "The teacher gone to school every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The teacher goes\" is correct because \"the teacher\" is a singular subject."
    },
    {
        "incorrectFull": "We arrived on March.",
        "errorWord": "on March",
        "options": [
            "We arrived on March.",
            "We arrived March.",
            "We arrived in March.",
            "We arrived for March."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"March\" is \"in\"."
    },
    {
        "incorrectFull": "Several leafs are over there.",
        "errorWord": "leafs",
        "options": [
            "Several leaf are over there.",
            "Several leaves are over there.",
            "Several leafs are over there.",
            "Several leavess are over there."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"leaf\" is the irregular noun \"leaves\"."
    },
    {
        "incorrectFull": "David don't eat fish.",
        "errorWord": "don't",
        "options": [
            "David don't eat fish.",
            "David doesn't eat fish.",
            "David doesn't eat fish.",
            "David aren't eat fish."
        ],
        "correctIndex": 2,
        "explanation": "\"David doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "He found a elephant.",
        "errorWord": "a elephant",
        "options": [
            "He found a elephant.",
            "He found an elephant.",
            "He found the a elephant.",
            "He found some elephant."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"elephant\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Four childs are over there.",
        "errorWord": "childs",
        "options": [
            "Four child are over there.",
            "Four children are over there.",
            "Four childs are over there.",
            "Four childrens are over there."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"child\" is the irregular noun \"children\"."
    },
    {
        "incorrectFull": "The cars is making noise now.",
        "errorWord": "is",
        "options": [
            "The cars are making noise now.",
            "The cars is making noise now.",
            "The cars am making noise now.",
            "The cars making noise now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the cars\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Those people is running fast now.",
        "errorWord": "is",
        "options": [
            "Those people are running fast now.",
            "Those people is running fast now.",
            "Those people am running fast now.",
            "Those people running fast now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"those people\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Where the boss went yesterday?",
        "errorWord": "the boss went",
        "options": [
            "Where the boss went yesterday?",
            "Where did the boss go yesterday?",
            "Where did the boss went yesterday?",
            "Where was the boss go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did the boss go\"."
    },
    {
        "incorrectFull": "They left on Christmas.",
        "errorWord": "on Christmas",
        "options": [
            "They left on Christmas.",
            "They left Christmas.",
            "They left at Christmas.",
            "They left for Christmas."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Christmas\" is \"at\"."
    },
    {
        "incorrectFull": "Several childs need attention.",
        "errorWord": "childs",
        "options": [
            "Several child need attention.",
            "Several children need attention.",
            "Several childs need attention.",
            "Several childrens need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"child\" is the irregular noun \"children\"."
    },
    {
        "incorrectFull": "He don't read books.",
        "errorWord": "don't",
        "options": [
            "He don't read books.",
            "He doesn't read books.",
            "He doesn't read books.",
            "He aren't read books."
        ],
        "correctIndex": 2,
        "explanation": "\"He doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The manager don't read books.",
        "errorWord": "don't",
        "options": [
            "The manager don't read books.",
            "The manager doesn't read books.",
            "The manager doesn't read books.",
            "The manager aren't read books."
        ],
        "correctIndex": 2,
        "explanation": "\"The manager doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "She go to the office every day.",
        "errorWord": "go",
        "options": [
            "She go to the office every day.",
            "She goes to the office every day.",
            "She going to the office every day.",
            "She gone to the office every day."
        ],
        "correctIndex": 1,
        "explanation": "\"She goes\" is correct because \"she\" is a singular subject."
    },
    {
        "incorrectFull": "Many leafs need attention.",
        "errorWord": "leafs",
        "options": [
            "Many leaf need attention.",
            "Many leaves need attention.",
            "Many leafs need attention.",
            "Many leavess need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"leaf\" is the irregular noun \"leaves\"."
    },
    {
        "incorrectFull": "I will see you in the weekend.",
        "errorWord": "in the weekend",
        "options": [
            "I will see you in the weekend.",
            "I will see you the weekend.",
            "I will see you on the weekend.",
            "I will see you for the weekend."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"the weekend\" is \"on\"."
    },
    {
        "incorrectFull": "I bought a hour.",
        "errorWord": "a hour",
        "options": [
            "I bought a hour.",
            "I bought an hour.",
            "I bought the a hour.",
            "I bought some hour."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"hour\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where she bought at the store?",
        "errorWord": "she bought",
        "options": [
            "Where she bought at the store?",
            "Where did she buy at the store?",
            "Where did she bought at the store?",
            "Where was she buy at the store?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did she buy\"."
    },
    {
        "incorrectFull": "Five leafs were in the room.",
        "errorWord": "leafs",
        "options": [
            "Five leaf were in the room.",
            "Five leaves were in the room.",
            "Five leafs were in the room.",
            "Five leavess were in the room."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"leaf\" is the irregular noun \"leaves\"."
    },
    {
        "incorrectFull": "Many tooths are playing outside.",
        "errorWord": "tooths",
        "options": [
            "Many tooth are playing outside.",
            "Many teeth are playing outside.",
            "Many tooths are playing outside.",
            "Many teeths are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"tooth\" is the irregular noun \"teeth\"."
    },
    {
        "incorrectFull": "Many persons were in the room.",
        "errorWord": "persons",
        "options": [
            "Many person were in the room.",
            "Many people were in the room.",
            "Many persons were in the room.",
            "Many peoples were in the room."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"person\" is the irregular noun \"people\"."
    },
    {
        "incorrectFull": "The meeting is on the morning.",
        "errorWord": "on the morning",
        "options": [
            "The meeting is on the morning.",
            "The meeting is the morning.",
            "The meeting is in the morning.",
            "The meeting is for the morning."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"the morning\" is \"in\"."
    },
    {
        "incorrectFull": "Many mans were found.",
        "errorWord": "mans",
        "options": [
            "Many man were found.",
            "Many men were found.",
            "Many mans were found.",
            "Many mens were found."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"man\" is the irregular noun \"men\"."
    },
    {
        "incorrectFull": "My parents have finished the project last week.",
        "errorWord": "have finished",
        "options": [
            "My parents have finished the project last week.",
            "My parents had finished the project last week.",
            "My parents finish the project last week.",
            "My parents finished the project last week."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last week\"), use the simple past tense \"finished\"."
    },
    {
        "incorrectFull": "The players is jumping now.",
        "errorWord": "is",
        "options": [
            "The players are jumping now.",
            "The players is jumping now.",
            "The players am jumping now.",
            "The players jumping now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the players\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "It happened in night.",
        "errorWord": "in night",
        "options": [
            "It happened in night.",
            "It happened night.",
            "It happened at night.",
            "It happened for night."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"night\" is \"at\"."
    },
    {
        "incorrectFull": "The cat don't eat fish.",
        "errorWord": "don't",
        "options": [
            "The cat don't eat fish.",
            "The cat doesn't eat fish.",
            "The cat doesn't eat fish.",
            "The cat aren't eat fish."
        ],
        "correctIndex": 2,
        "explanation": "\"The cat doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Where she bought at the store?",
        "errorWord": "she bought",
        "options": [
            "Where she bought at the store?",
            "Where did she buy at the store?",
            "Where did she bought at the store?",
            "Where was she buy at the store?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did she buy\"."
    },
    {
        "incorrectFull": "Two persons need attention.",
        "errorWord": "persons",
        "options": [
            "Two person need attention.",
            "Two people need attention.",
            "Two persons need attention.",
            "Two peoples need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"person\" is the irregular noun \"people\"."
    },
    {
        "incorrectFull": "I will see you in Monday.",
        "errorWord": "in Monday",
        "options": [
            "I will see you in Monday.",
            "I will see you Monday.",
            "I will see you on Monday.",
            "I will see you for Monday."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Monday\" is \"on\"."
    },
    {
        "incorrectFull": "I saw a elephant.",
        "errorWord": "a elephant",
        "options": [
            "I saw a elephant.",
            "I saw an elephant.",
            "I saw the a elephant.",
            "I saw some elephant."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"elephant\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The manager don't watch movies.",
        "errorWord": "don't",
        "options": [
            "The manager don't watch movies.",
            "The manager doesn't watches movies.",
            "The manager doesn't watch movies.",
            "The manager aren't watch movies."
        ],
        "correctIndex": 2,
        "explanation": "\"The manager doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "My brother go to work every day.",
        "errorWord": "go",
        "options": [
            "My brother go to work every day.",
            "My brother goes to work every day.",
            "My brother going to work every day.",
            "My brother gone to work every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My brother goes\" is correct because \"my brother\" is a singular subject."
    },
    {
        "incorrectFull": "Three mouses were found.",
        "errorWord": "mouses",
        "options": [
            "Three mouse were found.",
            "Three mice were found.",
            "Three mouses were found.",
            "Three mices were found."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"mouse\" is the irregular noun \"mice\"."
    },
    {
        "incorrectFull": "The team have gone to the beach last month.",
        "errorWord": "have gone",
        "options": [
            "The team have gone to the beach last month.",
            "The team had went to the beach last month.",
            "The team go to the beach last month.",
            "The team went to the beach last month."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last month\"), use the simple past tense \"went\"."
    },
    {
        "incorrectFull": "It happened on Christmas.",
        "errorWord": "on Christmas",
        "options": [
            "It happened on Christmas.",
            "It happened Christmas.",
            "It happened at Christmas.",
            "It happened for Christmas."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Christmas\" is \"at\"."
    },
    {
        "incorrectFull": "Three tooths need attention.",
        "errorWord": "tooths",
        "options": [
            "Three tooth need attention.",
            "Three teeth need attention.",
            "Three tooths need attention.",
            "Three teeths need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"tooth\" is the irregular noun \"teeth\"."
    },
    {
        "incorrectFull": "The team have gone to the beach last month.",
        "errorWord": "have gone",
        "options": [
            "The team have gone to the beach last month.",
            "The team had went to the beach last month.",
            "The team go to the beach last month.",
            "The team went to the beach last month."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last month\"), use the simple past tense \"went\"."
    },
    {
        "incorrectFull": "Five mans were in the room.",
        "errorWord": "mans",
        "options": [
            "Five man were in the room.",
            "Five men were in the room.",
            "Five mans were in the room.",
            "Five mens were in the room."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"man\" is the irregular noun \"men\"."
    },
    {
        "incorrectFull": "The cars is running fast now.",
        "errorWord": "is",
        "options": [
            "The cars are running fast now.",
            "The cars is running fast now.",
            "The cars am running fast now.",
            "The cars running fast now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the cars\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "He don't read books.",
        "errorWord": "don't",
        "options": [
            "He don't read books.",
            "He doesn't read books.",
            "He doesn't read books.",
            "He aren't read books."
        ],
        "correctIndex": 2,
        "explanation": "\"He doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "She go to the park every day.",
        "errorWord": "go",
        "options": [
            "She go to the park every day.",
            "She goes to the park every day.",
            "She going to the park every day.",
            "She gone to the park every day."
        ],
        "correctIndex": 1,
        "explanation": "\"She goes\" is correct because \"she\" is a singular subject."
    },
    {
        "incorrectFull": "We have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "We have visited London last year.",
            "We had visited London last year.",
            "We visit London last year.",
            "We visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "The meeting is in night.",
        "errorWord": "in night",
        "options": [
            "The meeting is in night.",
            "The meeting is night.",
            "The meeting is at night.",
            "The meeting is for night."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"night\" is \"at\"."
    },
    {
        "incorrectFull": "They left on the morning.",
        "errorWord": "on the morning",
        "options": [
            "They left on the morning.",
            "They left the morning.",
            "They left in the morning.",
            "They left for the morning."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"the morning\" is \"in\"."
    },
    {
        "incorrectFull": "Where she found in the box?",
        "errorWord": "she found",
        "options": [
            "Where she found in the box?",
            "Where did she find in the box?",
            "Where did she found in the box?",
            "Where was she find in the box?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did she find\"."
    },
    {
        "incorrectFull": "He don't watch movies.",
        "errorWord": "don't",
        "options": [
            "He don't watch movies.",
            "He doesn't watches movies.",
            "He doesn't watch movies.",
            "He aren't watch movies."
        ],
        "correctIndex": 2,
        "explanation": "\"He doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The players is making noise now.",
        "errorWord": "is",
        "options": [
            "The players are making noise now.",
            "The players is making noise now.",
            "The players am making noise now.",
            "The players making noise now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the players\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "Two foots are over there.",
        "errorWord": "foots",
        "options": [
            "Two foot are over there.",
            "Two feet are over there.",
            "Two foots are over there.",
            "Two feets are over there."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"foot\" is the irregular noun \"feet\"."
    },
    {
        "incorrectFull": "He don't like apples.",
        "errorWord": "don't",
        "options": [
            "He don't like apples.",
            "He doesn't likes apples.",
            "He doesn't like apples.",
            "He aren't like apples."
        ],
        "correctIndex": 2,
        "explanation": "\"He doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Where she said to her?",
        "errorWord": "she said",
        "options": [
            "Where she said to her?",
            "Where did she say to her?",
            "Where did she said to her?",
            "Where was she say to her?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did she say\"."
    },
    {
        "incorrectFull": "They left on March.",
        "errorWord": "on March",
        "options": [
            "They left on March.",
            "They left March.",
            "They left in March.",
            "They left for March."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"March\" is \"in\"."
    },
    {
        "incorrectFull": "Sarah go to work every day.",
        "errorWord": "go",
        "options": [
            "Sarah go to work every day.",
            "Sarah goes to work every day.",
            "Sarah going to work every day.",
            "Sarah gone to work every day."
        ],
        "correctIndex": 1,
        "explanation": "\"Sarah goes\" is correct because \"sarah\" is a singular subject."
    },
    {
        "incorrectFull": "They have a idea.",
        "errorWord": "a idea",
        "options": [
            "They have a idea.",
            "They have an idea.",
            "They have the a idea.",
            "They have some idea."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"idea\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Emma don't play tennis.",
        "errorWord": "don't",
        "options": [
            "Emma don't play tennis.",
            "Emma doesn't plays tennis.",
            "Emma doesn't play tennis.",
            "Emma aren't play tennis."
        ],
        "correctIndex": 2,
        "explanation": "\"Emma doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The party starts on the morning.",
        "errorWord": "on the morning",
        "options": [
            "The party starts on the morning.",
            "The party starts the morning.",
            "The party starts in the morning.",
            "The party starts for the morning."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"the morning\" is \"in\"."
    },
    {
        "incorrectFull": "The dog go to the office every day.",
        "errorWord": "go",
        "options": [
            "The dog go to the office every day.",
            "The dog goes to the office every day.",
            "The dog going to the office every day.",
            "The dog gone to the office every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The dog goes\" is correct because \"the dog\" is a singular subject."
    },
    {
        "incorrectFull": "The dog go to the gym every day.",
        "errorWord": "go",
        "options": [
            "The dog go to the gym every day.",
            "The dog goes to the gym every day.",
            "The dog going to the gym every day.",
            "The dog gone to the gym every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The dog goes\" is correct because \"the dog\" is a singular subject."
    },
    {
        "incorrectFull": "The meeting is in the weekend.",
        "errorWord": "in the weekend",
        "options": [
            "The meeting is in the weekend.",
            "The meeting is the weekend.",
            "The meeting is on the weekend.",
            "The meeting is for the weekend."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"the weekend\" is \"on\"."
    },
    {
        "incorrectFull": "She go to the store every day.",
        "errorWord": "go",
        "options": [
            "She go to the store every day.",
            "She goes to the store every day.",
            "She going to the store every day.",
            "She gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"She goes\" is correct because \"she\" is a singular subject."
    },
    {
        "incorrectFull": "My friends is playing football now.",
        "errorWord": "is",
        "options": [
            "My friends are playing football now.",
            "My friends is playing football now.",
            "My friends am playing football now.",
            "My friends playing football now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"my friends\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "I bought a elephant.",
        "errorWord": "a elephant",
        "options": [
            "I bought a elephant.",
            "I bought an elephant.",
            "I bought the a elephant.",
            "I bought some elephant."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"elephant\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "We have met him two days ago.",
        "errorWord": "have met",
        "options": [
            "We have met him two days ago.",
            "We had met him two days ago.",
            "We meet him two days ago.",
            "We met him two days ago."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"two days ago\"), use the simple past tense \"met\"."
    },
    {
        "incorrectFull": "The party starts in the weekend.",
        "errorWord": "in the weekend",
        "options": [
            "The party starts in the weekend.",
            "The party starts the weekend.",
            "The party starts on the weekend.",
            "The party starts for the weekend."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"the weekend\" is \"on\"."
    },
    {
        "incorrectFull": "The dog go to the office every day.",
        "errorWord": "go",
        "options": [
            "The dog go to the office every day.",
            "The dog goes to the office every day.",
            "The dog going to the office every day.",
            "The dog gone to the office every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The dog goes\" is correct because \"the dog\" is a singular subject."
    },
    {
        "incorrectFull": "She go to the office every day.",
        "errorWord": "go",
        "options": [
            "She go to the office every day.",
            "She goes to the office every day.",
            "She going to the office every day.",
            "She gone to the office every day."
        ],
        "correctIndex": 1,
        "explanation": "\"She goes\" is correct because \"she\" is a singular subject."
    },
    {
        "incorrectFull": "They have a umbrella.",
        "errorWord": "a umbrella",
        "options": [
            "They have a umbrella.",
            "They have an umbrella.",
            "They have the a umbrella.",
            "They have some umbrella."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"umbrella\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "My sister don't drink coffee.",
        "errorWord": "don't",
        "options": [
            "My sister don't drink coffee.",
            "My sister doesn't drink coffee.",
            "My sister doesn't drink coffee.",
            "My sister aren't drink coffee."
        ],
        "correctIndex": 2,
        "explanation": "\"My sister doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Emma don't watch movies.",
        "errorWord": "don't",
        "options": [
            "Emma don't watch movies.",
            "Emma doesn't watches movies.",
            "Emma doesn't watch movies.",
            "Emma aren't watch movies."
        ],
        "correctIndex": 2,
        "explanation": "\"Emma doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "Where she saw at the park?",
        "errorWord": "she saw",
        "options": [
            "Where she saw at the park?",
            "Where did she see at the park?",
            "Where did she saw at the park?",
            "Where was she see at the park?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did she see\"."
    },
    {
        "incorrectFull": "The team have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "The team have seen that movie yesterday.",
            "The team had saw that movie yesterday.",
            "The team see that movie yesterday.",
            "The team saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "They have gone to the beach last month.",
        "errorWord": "have gone",
        "options": [
            "They have gone to the beach last month.",
            "They had went to the beach last month.",
            "They go to the beach last month.",
            "They went to the beach last month."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last month\"), use the simple past tense \"went\"."
    },
    {
        "incorrectFull": "The teacher go to the store every day.",
        "errorWord": "go",
        "options": [
            "The teacher go to the store every day.",
            "The teacher goes to the store every day.",
            "The teacher going to the store every day.",
            "The teacher gone to the store every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The teacher goes\" is correct because \"the teacher\" is a singular subject."
    },
    {
        "incorrectFull": "She wants a idea.",
        "errorWord": "a idea",
        "options": [
            "She wants a idea.",
            "She wants an idea.",
            "She wants the a idea.",
            "She wants some idea."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"idea\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The students have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "The students have visited London last year.",
            "The students had visited London last year.",
            "The students visit London last year.",
            "The students visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "The dogs is swimming now.",
        "errorWord": "is",
        "options": [
            "The dogs are swimming now.",
            "The dogs is swimming now.",
            "The dogs am swimming now.",
            "The dogs swimming now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the dogs\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "He found an university.",
        "errorWord": "an university",
        "options": [
            "He found an university.",
            "He found a university.",
            "He found the an university.",
            "He found some university."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"university\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Three mans need attention.",
        "errorWord": "mans",
        "options": [
            "Three man need attention.",
            "Three men need attention.",
            "Three mans need attention.",
            "Three mens need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"man\" is the irregular noun \"men\"."
    },
    {
        "incorrectFull": "He go to school every day.",
        "errorWord": "go",
        "options": [
            "He go to school every day.",
            "He goes to school every day.",
            "He going to school every day.",
            "He gone to school every day."
        ],
        "correctIndex": 1,
        "explanation": "\"He goes\" is correct because \"he\" is a singular subject."
    },
    {
        "incorrectFull": "The students have finished the project last week.",
        "errorWord": "have finished",
        "options": [
            "The students have finished the project last week.",
            "The students had finished the project last week.",
            "The students finish the project last week.",
            "The students finished the project last week."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last week\"), use the simple past tense \"finished\"."
    },
    {
        "incorrectFull": "Three foots are playing outside.",
        "errorWord": "foots",
        "options": [
            "Three foot are playing outside.",
            "Three feet are playing outside.",
            "Three foots are playing outside.",
            "Three feets are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"foot\" is the irregular noun \"feet\"."
    },
    {
        "incorrectFull": "Where they ate last night?",
        "errorWord": "they ate",
        "options": [
            "Where they ate last night?",
            "Where did they eat last night?",
            "Where did they ate last night?",
            "Where was they eat last night?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did they eat\"."
    },
    {
        "incorrectFull": "Where you saw at the park?",
        "errorWord": "you saw",
        "options": [
            "Where you saw at the park?",
            "Where did you see at the park?",
            "Where did you saw at the park?",
            "Where was you see at the park?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did you see\"."
    },
    {
        "incorrectFull": "I will see you on the morning.",
        "errorWord": "on the morning",
        "options": [
            "I will see you on the morning.",
            "I will see you the morning.",
            "I will see you in the morning.",
            "I will see you for the morning."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"the morning\" is \"in\"."
    },
    {
        "incorrectFull": "My parents have seen that movie yesterday.",
        "errorWord": "have seen",
        "options": [
            "My parents have seen that movie yesterday.",
            "My parents had saw that movie yesterday.",
            "My parents see that movie yesterday.",
            "My parents saw that movie yesterday."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"yesterday\"), use the simple past tense \"saw\"."
    },
    {
        "incorrectFull": "My sister don't like apples.",
        "errorWord": "don't",
        "options": [
            "My sister don't like apples.",
            "My sister doesn't likes apples.",
            "My sister doesn't like apples.",
            "My sister aren't like apples."
        ],
        "correctIndex": 2,
        "explanation": "\"My sister doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "I have met him two days ago.",
        "errorWord": "have met",
        "options": [
            "I have met him two days ago.",
            "I had met him two days ago.",
            "I meet him two days ago.",
            "I met him two days ago."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"two days ago\"), use the simple past tense \"met\"."
    },
    {
        "incorrectFull": "They left in Monday.",
        "errorWord": "in Monday",
        "options": [
            "They left in Monday.",
            "They left Monday.",
            "They left on Monday.",
            "They left for Monday."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"Monday\" is \"on\"."
    },
    {
        "incorrectFull": "Where the boss found in the box?",
        "errorWord": "the boss found",
        "options": [
            "Where the boss found in the box?",
            "Where did the boss find in the box?",
            "Where did the boss found in the box?",
            "Where was the boss find in the box?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did the boss find\"."
    },
    {
        "incorrectFull": "The birds is swimming now.",
        "errorWord": "is",
        "options": [
            "The birds are swimming now.",
            "The birds is swimming now.",
            "The birds am swimming now.",
            "The birds swimming now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the birds\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "I saw a hour.",
        "errorWord": "a hour",
        "options": [
            "I saw a hour.",
            "I saw an hour.",
            "I saw the a hour.",
            "I saw some hour."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"hour\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "My parents have finished the project last week.",
        "errorWord": "have finished",
        "options": [
            "My parents have finished the project last week.",
            "My parents had finished the project last week.",
            "My parents finish the project last week.",
            "My parents finished the project last week."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last week\"), use the simple past tense \"finished\"."
    },
    {
        "incorrectFull": "The dog go to the park every day.",
        "errorWord": "go",
        "options": [
            "The dog go to the park every day.",
            "The dog goes to the park every day.",
            "The dog going to the park every day.",
            "The dog gone to the park every day."
        ],
        "correctIndex": 1,
        "explanation": "\"The dog goes\" is correct because \"the dog\" is a singular subject."
    },
    {
        "incorrectFull": "The kids is making noise now.",
        "errorWord": "is",
        "options": [
            "The kids are making noise now.",
            "The kids is making noise now.",
            "The kids am making noise now.",
            "The kids making noise now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the kids\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "The players is running fast now.",
        "errorWord": "is",
        "options": [
            "The players are running fast now.",
            "The players is running fast now.",
            "The players am running fast now.",
            "The players running fast now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the players\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "The dogs is making noise now.",
        "errorWord": "is",
        "options": [
            "The dogs are making noise now.",
            "The dogs is making noise now.",
            "The dogs am making noise now.",
            "The dogs making noise now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the dogs\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "A few mans were found.",
        "errorWord": "mans",
        "options": [
            "A few man were found.",
            "A few men were found.",
            "A few mans were found.",
            "A few mens were found."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"man\" is the irregular noun \"men\"."
    },
    {
        "incorrectFull": "He found an user.",
        "errorWord": "an user",
        "options": [
            "He found an user.",
            "He found a user.",
            "He found the an user.",
            "He found some user."
        ],
        "correctIndex": 1,
        "explanation": "Use \"a\" before \"user\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Where the boss bought at the store?",
        "errorWord": "the boss bought",
        "options": [
            "Where the boss bought at the store?",
            "Where did the boss buy at the store?",
            "Where did the boss bought at the store?",
            "Where was the boss buy at the store?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did the boss buy\"."
    },
    {
        "incorrectFull": "I saw a idea.",
        "errorWord": "a idea",
        "options": [
            "I saw a idea.",
            "I saw an idea.",
            "I saw the a idea.",
            "I saw some idea."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"idea\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The meeting is in the weekend.",
        "errorWord": "in the weekend",
        "options": [
            "The meeting is in the weekend.",
            "The meeting is the weekend.",
            "The meeting is on the weekend.",
            "The meeting is for the weekend."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"the weekend\" is \"on\"."
    },
    {
        "incorrectFull": "Where she saw at the park?",
        "errorWord": "she saw",
        "options": [
            "Where she saw at the park?",
            "Where did she see at the park?",
            "Where did she saw at the park?",
            "Where was she see at the park?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did she see\"."
    },
    {
        "incorrectFull": "Four leafs are playing outside.",
        "errorWord": "leafs",
        "options": [
            "Four leaf are playing outside.",
            "Four leaves are playing outside.",
            "Four leafs are playing outside.",
            "Four leavess are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"leaf\" is the irregular noun \"leaves\"."
    },
    {
        "incorrectFull": "My brother go to work every day.",
        "errorWord": "go",
        "options": [
            "My brother go to work every day.",
            "My brother goes to work every day.",
            "My brother going to work every day.",
            "My brother gone to work every day."
        ],
        "correctIndex": 1,
        "explanation": "\"My brother goes\" is correct because \"my brother\" is a singular subject."
    },
    {
        "incorrectFull": "Where they went yesterday?",
        "errorWord": "they went",
        "options": [
            "Where they went yesterday?",
            "Where did they go yesterday?",
            "Where did they went yesterday?",
            "Where was they go yesterday?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did they go\"."
    },
    {
        "incorrectFull": "Where she said to her?",
        "errorWord": "she said",
        "options": [
            "Where she said to her?",
            "Where did she say to her?",
            "Where did she said to her?",
            "Where was she say to her?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did she say\"."
    },
    {
        "incorrectFull": "She go to the park every day.",
        "errorWord": "go",
        "options": [
            "She go to the park every day.",
            "She goes to the park every day.",
            "She going to the park every day.",
            "She gone to the park every day."
        ],
        "correctIndex": 1,
        "explanation": "\"She goes\" is correct because \"she\" is a singular subject."
    },
    {
        "incorrectFull": "She wants a idea.",
        "errorWord": "a idea",
        "options": [
            "She wants a idea.",
            "She wants an idea.",
            "She wants the a idea.",
            "She wants some idea."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"idea\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "She wants a apple.",
        "errorWord": "a apple",
        "options": [
            "She wants a apple.",
            "She wants an apple.",
            "She wants the a apple.",
            "She wants some apple."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"apple\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "The kids is swimming now.",
        "errorWord": "is",
        "options": [
            "The kids are swimming now.",
            "The kids is swimming now.",
            "The kids am swimming now.",
            "The kids swimming now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the kids\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "A few womens were in the room.",
        "errorWord": "womens",
        "options": [
            "A few woman were in the room.",
            "A few women were in the room.",
            "A few womens were in the room.",
            "A few womens were in the room."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"woman\" is the irregular noun \"women\"."
    },
    {
        "incorrectFull": "The kids is eating lunch now.",
        "errorWord": "is",
        "options": [
            "The kids are eating lunch now.",
            "The kids is eating lunch now.",
            "The kids am eating lunch now.",
            "The kids eating lunch now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the kids\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "The cars is making noise now.",
        "errorWord": "is",
        "options": [
            "The cars are making noise now.",
            "The cars is making noise now.",
            "The cars am making noise now.",
            "The cars making noise now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the cars\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "She wants a hour.",
        "errorWord": "a hour",
        "options": [
            "She wants a hour.",
            "She wants an hour.",
            "She wants the a hour.",
            "She wants some hour."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"hour\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Several mouses are playing outside.",
        "errorWord": "mouses",
        "options": [
            "Several mouse are playing outside.",
            "Several mice are playing outside.",
            "Several mouses are playing outside.",
            "Several mices are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"mouse\" is the irregular noun \"mice\"."
    },
    {
        "incorrectFull": "The players is playing football now.",
        "errorWord": "is",
        "options": [
            "The players are playing football now.",
            "The players is playing football now.",
            "The players am playing football now.",
            "The players playing football now."
        ],
        "correctIndex": 0,
        "explanation": "The subject \"the players\" is plural, so we use the plural form of the \"to be\" verb, which is \"are\"."
    },
    {
        "incorrectFull": "I will see you in the weekend.",
        "errorWord": "in the weekend",
        "options": [
            "I will see you in the weekend.",
            "I will see you the weekend.",
            "I will see you on the weekend.",
            "I will see you for the weekend."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"the weekend\" is \"on\"."
    },
    {
        "incorrectFull": "David don't like apples.",
        "errorWord": "don't",
        "options": [
            "David don't like apples.",
            "David doesn't likes apples.",
            "David doesn't like apples.",
            "David aren't like apples."
        ],
        "correctIndex": 2,
        "explanation": "\"David doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "I bought a honest person.",
        "errorWord": "a honest person",
        "options": [
            "I bought a honest person.",
            "I bought an honest person.",
            "I bought the a honest person.",
            "I bought some honest person."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"honest person\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "David don't eat fish.",
        "errorWord": "don't",
        "options": [
            "David don't eat fish.",
            "David doesn't eat fish.",
            "David doesn't eat fish.",
            "David aren't eat fish."
        ],
        "correctIndex": 2,
        "explanation": "\"David doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "We need a honest person.",
        "errorWord": "a honest person",
        "options": [
            "We need a honest person.",
            "We need an honest person.",
            "We need the a honest person.",
            "We need some honest person."
        ],
        "correctIndex": 1,
        "explanation": "Use \"an\" before \"honest person\" based on its vowel/consonant sound."
    },
    {
        "incorrectFull": "Several leafs need attention.",
        "errorWord": "leafs",
        "options": [
            "Several leaf need attention.",
            "Several leaves need attention.",
            "Several leafs need attention.",
            "Several leavess need attention."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"leaf\" is the irregular noun \"leaves\"."
    },
    {
        "incorrectFull": "My parents have gone to the beach last month.",
        "errorWord": "have gone",
        "options": [
            "My parents have gone to the beach last month.",
            "My parents had went to the beach last month.",
            "My parents go to the beach last month.",
            "My parents went to the beach last month."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last month\"), use the simple past tense \"went\"."
    },
    {
        "incorrectFull": "Where you saw at the park?",
        "errorWord": "you saw",
        "options": [
            "Where you saw at the park?",
            "Where did you see at the park?",
            "Where did you saw at the park?",
            "Where was you see at the park?"
        ],
        "correctIndex": 1,
        "explanation": "To form a question in simple past, use \"did\" + subject + base verb: \"did you see\"."
    },
    {
        "incorrectFull": "She don't drink coffee.",
        "errorWord": "don't",
        "options": [
            "She don't drink coffee.",
            "She doesn't drink coffee.",
            "She doesn't drink coffee.",
            "She aren't drink coffee."
        ],
        "correctIndex": 2,
        "explanation": "\"She doesn't\" is correct because singular subjects use \"doesn't\" + base verb."
    },
    {
        "incorrectFull": "The team have visited London last year.",
        "errorWord": "have visited",
        "options": [
            "The team have visited London last year.",
            "The team had visited London last year.",
            "The team visit London last year.",
            "The team visited London last year."
        ],
        "correctIndex": 3,
        "explanation": "When referring to a specific completed time in the past (\"last year\"), use the simple past tense \"visited\"."
    },
    {
        "incorrectFull": "They left on the morning.",
        "errorWord": "on the morning",
        "options": [
            "They left on the morning.",
            "They left the morning.",
            "They left in the morning.",
            "They left for the morning."
        ],
        "correctIndex": 2,
        "explanation": "The correct preposition for \"the morning\" is \"in\"."
    },
    {
        "incorrectFull": "Three mouses are playing outside.",
        "errorWord": "mouses",
        "options": [
            "Three mouse are playing outside.",
            "Three mice are playing outside.",
            "Three mouses are playing outside.",
            "Three mices are playing outside."
        ],
        "correctIndex": 1,
        "explanation": "The plural of \"mouse\" is the irregular noun \"mice\"."
    },
    {
        "incorrectFull": "Sarah go to school every day.",
        "errorWord": "go",
        "options": [
            "Sarah go to school every day.",
            "Sarah goes to school every day.",
            "Sarah going to school every day.",
            "Sarah gone to school every day."
        ],
        "correctIndex": 1,
        "explanation": "\"Sarah goes\" is correct because \"sarah\" is a singular subject."
    }
];