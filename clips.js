/* Praman: the fixed spoken lines. record.html uses this list to record them; the app plays audio/<lang>-<key>.wav. */
(function (root) {
  var ORDER = ['consent', 'speak', 'didntHear', 'repeatYN', 'askAmount', 'fail', 'confirmB', 'confirmA', 'fixIt',
    'noConsent', 'savedMsg', 'delB', 'delA', 'deleted', 'delCancel', 'perDay', 'rupees', 'daysWord', 'totalWord', 'correct',
    'askLang', 'askNameA', 'askNameB', 'askPurpose', 'askTerms',
    'd0', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'd9'];

  var LANGS = {
    te: {
      name: 'తెలుగు (Telugu)',
      lines: {
        askLang: 'మీ భాష చెప్పండి: తెలుగు, హిందీ, లేదా ఇంగ్లీష్.',
        askNameA: 'మొదటి వ్యక్తి, డబ్బు ఇచ్చేవారు, మీ పేరు చెప్పండి.',
        askNameB: 'రెండో వ్యక్తి, డబ్బు తీసుకునేవారు, మీ పేరు చెప్పండి.',
        askPurpose: 'ఈ డబ్బు దేనికి? ఉదాహరణకు కూలి, అప్పు, లేదా డిపాజిట్.',
        askTerms: 'ఎన్ని రోజులకు, లేదా ఏ తేదీకి తిరిగి ఇస్తారు? చెప్పండి.',
        consent: 'మీరిద్దరూ రికార్డ్ చేయడానికి ఒప్పుకుంటారా? ఇద్దరూ అవును అని చెప్పండి.',
        speak: 'ఒప్పందం చెప్పండి. ఇద్దరూ ఫోన్ దగ్గరగా ఉండండి.',
        didntHear: 'నాకు వినిపించలేదు, మళ్ళీ చెప్పండి.',
        repeatYN: 'అవును లేదా కాదు అని చెప్పండి.',
        askAmount: 'మొత్తం ఎంత? అంకెలలో చెప్పండి.',
        fail: 'అర్థం కాలేదు, మళ్ళీ ప్రయత్నించండి.',
        confirmB: 'రెండో వ్యక్తి, అవును అని చెప్పండి.',
        confirmA: 'మొదటి వ్యక్తి, అవును అని చెప్పండి.',
        fixIt: 'సరే, మళ్ళీ చెప్పండి.',
        noConsent: 'సరే, రికార్డ్ చేయడం లేదు.',
        savedMsg: 'సేవ్ అయ్యింది. మీ ఒప్పందం భద్రంగా ఉంది.',
        delB: 'రెండో వ్యక్తి, ఈ ఒప్పందాన్ని తొలగించడానికి అవును అని చెప్పండి.',
        delA: 'మొదటి వ్యక్తి, ఈ ఒప్పందాన్ని తొలగించడానికి అవును అని చెప్పండి.',
        deleted: 'ఒప్పందం తొలగించబడింది.', delCancel: 'సరే, తొలగించడం లేదు.',
        perDay: 'రోజుకు', rupees: 'రూపాయలు', daysWord: 'రోజులు', totalWord: 'మొత్తం', correct: 'ఇది సరైనదేనా?',
        d0: 'సున్నా', d1: 'ఒకటి', d2: 'రెండు', d3: 'మూడు', d4: 'నాలుగు', d5: 'ఐదు', d6: 'ఆరు', d7: 'ఏడు', d8: 'ఎనిమిది', d9: 'తొమ్మిది'
      }
    },
    hi: {
      name: 'हिन्दी (Hindi)',
      lines: {
        askLang: 'अपनी भाषा बोलिए: तेलुगु, हिन्दी, या अंग्रेज़ी।',
        askNameA: 'पहला व्यक्ति, पैसे देने वाले, अपना नाम बोलिए।',
        askNameB: 'दूसरा व्यक्ति, पैसे लेने वाले, अपना नाम बोलिए।',
        askPurpose: 'यह पैसा किसलिए है? जैसे मज़दूरी, उधार, या जमा।',
        askTerms: 'कितने दिनों के लिए, या किस तारीख को लौटाएँगे? बोलिए।',
        consent: 'क्या आप दोनों रिकॉर्ड होने के लिए सहमत हैं? दोनों हाँ बोलिए।',
        speak: 'समझौता बोलिए। दोनों फ़ोन के पास रहें।',
        didntHear: 'मुझे सुनाई नहीं दिया, दोबारा बोलिए।',
        repeatYN: 'हाँ या नहीं बोलिए।',
        askAmount: 'रकम कितनी है? अंकों में बोलिए।',
        fail: 'समझ नहीं आया, दोबारा कोशिश करें।',
        confirmB: 'दूसरा व्यक्ति, हाँ बोलिए।',
        confirmA: 'पहला व्यक्ति, हाँ बोलिए।',
        fixIt: 'ठीक है, दोबारा बोलिए।',
        noConsent: 'ठीक है, रिकॉर्ड नहीं कर रहे।',
        savedMsg: 'सेव हो गया। आपका समझौता सुरक्षित है।',
        delB: 'दूसरा व्यक्ति, इस समझौते को हटाने के लिए हाँ बोलिए।',
        delA: 'पहला व्यक्ति, इस समझौते को हटाने के लिए हाँ बोलिए।',
        deleted: 'समझौता हटा दिया गया।', delCancel: 'ठीक है, नहीं हटा रहे।',
        perDay: 'रोज़', rupees: 'रुपये', daysWord: 'दिन', totalWord: 'कुल', correct: 'क्या यह सही है?',
        d0: 'शून्य', d1: 'एक', d2: 'दो', d3: 'तीन', d4: 'चार', d5: 'पाँच', d6: 'छह', d7: 'सात', d8: 'आठ', d9: 'नौ'
      }
    },
    en: {
      name: 'English',
      lines: {
        askLang: 'Say your language: Telugu, Hindi, or English.',
        askNameA: 'First person, the one giving the money, say your name.',
        askNameB: 'Second person, the one receiving the money, say your name.',
        askPurpose: 'What is this money for? For example wages, a loan, or a deposit.',
        askTerms: 'For how many days, or by which date will it be returned? Say it.',
        consent: 'Do you both agree to be recorded? Both of you say yes.',
        speak: 'Tell me the agreement. Both stay close to the phone.',
        didntHear: "I didn't hear you, please say it again.",
        repeatYN: 'Please say yes or no.',
        askAmount: 'How much is the amount? Say it in numbers.',
        fail: "I couldn't understand, let's try again.",
        confirmB: 'Second person, please say yes.',
        confirmA: 'First person, please say yes.',
        fixIt: 'Okay, please say it again.',
        noConsent: 'Okay, not recording.',
        savedMsg: 'Saved. Your agreement is safe.',
        delB: 'Second person, say yes to delete this agreement.',
        delA: 'First person, say yes to delete this agreement.',
        deleted: 'The agreement was deleted.', delCancel: 'Okay, not deleting.',
        perDay: 'per day for', rupees: 'rupees', daysWord: 'days', totalWord: 'total', correct: 'Is this correct?',
        d0: 'zero', d1: 'one', d2: 'two', d3: 'three', d4: 'four', d5: 'five', d6: 'six', d7: 'seven', d8: 'eight', d9: 'nine'
      }
    }
  };

  var api = {
    order: ORDER,
    langs: LANGS,
    fileName: function (code, key) { return code + '-' + key + '.wav'; }
  };
  root.PramanClips = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
