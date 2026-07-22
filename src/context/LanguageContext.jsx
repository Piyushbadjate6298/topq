import { createContext, useContext, useEffect, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import en from "../locales/en.json";
import hi from "../locales/hi.json";
import mr from "../locales/mr.json";

const localeUi = { en, mr, hi };

const legacyUi = {
  en: {
    join: "Join TOPIQ",
    vision: "Vision & Future Roadmap",
    groups: "Learning Groups",
    recognition: "Recognition System",
    scholarships: "Scholarship Structure",
    partner: "Partner With Us",
    contact: "Contact Us",
    footer: "Building India’s most trusted talent recognition and scholarship platform.",
    rights: "© 2026 Balmitra Kids Private Limited. All rights reserved.",
  },
  mr: {
    join: "TOPIQ मध्ये सामील व्हा",
    vision: "दृष्टी आणि भविष्यातील आराखडा",
    groups: "शिक्षण गट",
    recognition: "सन्मान प्रणाली",
    scholarships: "शिष्यवृत्ती रचना",
    partner: "आमच्यासोबत भागीदारी करा",
    contact: "संपर्क साधा",
    footer: "भारताचे सर्वात विश्वासार्ह प्रतिभा ओळख आणि शिष्यवृत्ती व्यासपीठ उभारत आहोत.",
    rights: "© २०२६ बालमित्र किड्स प्रायव्हेट लिमिटेड. सर्व हक्क राखीव.",
  },
  hi: {
    join: "TOPIQ से जुड़ें",
    vision: "दृष्टि और भविष्य की रूपरेखा",
    groups: "अध्ययन समूह",
    recognition: "सम्मान प्रणाली",
    scholarships: "छात्रवृत्ति संरचना",
    partner: "हमारे साथ भागीदार बनें",
    contact: "संपर्क करें",
    footer: "भारत का सबसे विश्वसनीय प्रतिभा पहचान और छात्रवृत्ति मंच बना रहे हैं।",
    rights: "© २०२६ बालमित्र किड्स प्राइवेट लिमिटेड। सर्वाधिकार सुरक्षित।",
  },
};
const phrases = {
  mr: {
    "Our Vision & Future Roadmap": "आमची दृष्टी आणि भविष्यातील आराखडा",
    "Building India’s Most Trusted Talent Recognition Platform":
      "भारताचे सर्वात विश्वासार्ह प्रतिभा ओळख व्यासपीठ उभारत आहोत",
    "Our Vision": "आमची दृष्टी",
    "Future Roadmap": "भविष्यातील आराखडा",
    "Our Mission": "आमचे ध्येय",
    "One connected learning ecosystem": "एक जोडलेली शिक्षण परिसंस्था",
    "Future Achievers": "भविष्यातील यशस्वी विद्यार्थी",
    "Recognition & Scholarship Structure": "सन्मान आणि शिष्यवृत्ती रचना",
    "Recognizing Every Effort. Rewarding Every Achievement.":
      "प्रत्येक प्रयत्नाची दखल. प्रत्येक यशाचा गौरव.",
    Recognition: "सन्मान",
    Certificate: "प्रमाणपत्र",
    Memento: "स्मृतिचिन्ह",
    Gift: "भेट",
    "Cash Scholarship": "रोख शिष्यवृत्ती",
    "Every participant receives": "प्रत्येक सहभागीला मिळते",
    "Digital Participation Certificate": "डिजिटल सहभाग प्रमाणपत्र",
    "Why Partner With TOPIQ?": "TOPIQ सोबत भागीदारी का करावी?",
    "Build a Business That Builds Futures": "भविष्य घडवणारा व्यवसाय उभारा",
    "Why Choose TOPIQ?": "TOPIQ का निवडावे?",
    "Together, we aim to": "एकत्रितपणे आमचे ध्येय",
    "Partner with TOPIQ Today": "आजच TOPIQ सोबत भागीदारी करा",
    "Recognition System": "सन्मान प्रणाली",
    "Learn • Improve • Achieve • Get Recognized": "शिका • सुधारा • यश मिळवा • सन्मानित व्हा",
    "Every effort matters": "प्रत्येक प्रयत्न महत्त्वाचा",
    "Daily Recognition": "दैनिक सन्मान",
    "Every 10-Day Achievement Awards": "प्रत्येक १० दिवसांचे यश पुरस्कार",
    "Grand Scholarship Awards": "भव्य शिष्यवृत्ती पुरस्कार",
    "Learning Groups": "शिक्षण गट",
    "Structured Learning for Every Stage of Academic Growth":
      "शैक्षणिक वाढीच्या प्रत्येक टप्प्यासाठी संरचित शिक्षण",
    "Focus:": "लक्ष:",
    "Prepares for:": "तयारी:",
    "Age-appropriate learning": "वयानुरूप शिक्षण",
    "Step-by-step growth": "टप्प्याटप्प्याने प्रगती",
    "Fair competition for all": "सर्वांसाठी निष्पक्ष स्पर्धा",
    "Better preparation, brighter future": "उत्तम तयारी, उज्ज्वल भविष्य",
    "Group 1": "गट १",
    "Group 2": "गट २",
    "Group 3": "गट ३",
    "Group 4": "गट ४",
    "Group 5": "गट ५",
  },
  hi: {
    "Our Vision & Future Roadmap": "हमारी दृष्टि और भविष्य की रूपरेखा",
    "Building India’s Most Trusted Talent Recognition Platform":
      "भारत का सबसे विश्वसनीय प्रतिभा पहचान मंच बना रहे हैं",
    "Our Vision": "हमारी दृष्टि",
    "Future Roadmap": "भविष्य की रूपरेखा",
    "Our Mission": "हमारा मिशन",
    "One connected learning ecosystem": "एक जुड़ा हुआ शिक्षण तंत्र",
    "Future Achievers": "भविष्य के विजेता",
    "Recognition & Scholarship Structure": "सम्मान और छात्रवृत्ति संरचना",
    "Recognizing Every Effort. Rewarding Every Achievement.":
      "हर प्रयास की पहचान। हर उपलब्धि का पुरस्कार।",
    Recognition: "सम्मान",
    Certificate: "प्रमाणपत्र",
    Memento: "स्मृति-चिह्न",
    Gift: "उपहार",
    "Cash Scholarship": "नकद छात्रवृत्ति",
    "Every participant receives": "हर प्रतिभागी को मिलता है",
    "Digital Participation Certificate": "डिजिटल सहभागिता प्रमाणपत्र",
    "Why Partner With TOPIQ?": "TOPIQ के साथ भागीदारी क्यों?",
    "Build a Business That Builds Futures": "ऐसा व्यवसाय बनाएँ जो भविष्य बनाए",
    "Why Choose TOPIQ?": "TOPIQ क्यों चुनें?",
    "Together, we aim to": "मिलकर हमारा लक्ष्य",
    "Partner with TOPIQ Today": "आज ही TOPIQ के भागीदार बनें",
    "Recognition System": "सम्मान प्रणाली",
    "Learn • Improve • Achieve • Get Recognized": "सीखें • सुधारें • सफल हों • सम्मान पाएँ",
    "Every effort matters": "हर प्रयास मायने रखता है",
    "Daily Recognition": "दैनिक सम्मान",
    "Every 10-Day Achievement Awards": "हर १० दिन के उपलब्धि पुरस्कार",
    "Grand Scholarship Awards": "विशेष छात्रवृत्ति पुरस्कार",
    "Learning Groups": "अध्ययन समूह",
    "Structured Learning for Every Stage of Academic Growth":
      "शैक्षणिक विकास के हर चरण के लिए संरचित अध्ययन",
    "Focus:": "केंद्र:",
    "Prepares for:": "तैयारी:",
    "Age-appropriate learning": "आयु-अनुकूल शिक्षा",
    "Step-by-step growth": "चरणबद्ध विकास",
    "Fair competition for all": "सभी के लिए निष्पक्ष प्रतिस्पर्धा",
    "Better preparation, brighter future": "बेहतर तैयारी, उज्ज्वल भविष्य",
    "Group 1": "समूह १",
    "Group 2": "समूह २",
    "Group 3": "समूह ३",
    "Group 4": "समूह ४",
    "Group 5": "समूह ५",
  },
};
const more = {
  mr: {
    "TOPIQ Talent Test is not just a 100-day challenge—it is a long-term mission to transform the way students learn, compete and grow.":
      "TOPIQ टॅलेंट टेस्ट हे केवळ १०० दिवसांचे आव्हान नाही—विद्यार्थ्यांच्या शिकण्याची, स्पर्धेची आणि प्रगतीची पद्धत बदलण्याचे हे दीर्घकालीन ध्येय आहे.",
    "Our vision is to build a technology-driven education ecosystem that recognizes talent, encourages continuous learning and prepares students for future academic and competitive success.":
      "प्रतिभेला ओळख देणारी, सातत्यपूर्ण शिक्षणाला प्रोत्साहन देणारी आणि विद्यार्थ्यांना भविष्यातील यशासाठी तयार करणारी तंत्रज्ञान-आधारित शिक्षण परिसंस्था उभारणे ही आमची दृष्टी आहे.",
    "To create India’s most trusted Talent Recognition & Scholarship Platform.":
      "भारताचे सर्वात विश्वासार्ह प्रतिभा ओळख आणि शिष्यवृत्ती व्यासपीठ निर्माण करणे.",
    "To encourage every student to develop a daily learning habit.":
      "प्रत्येक विद्यार्थ्याला दररोज शिकण्याची सवय लावण्यास प्रोत्साहित करणे.",
    "To make quality competitive learning accessible to every student.":
      "दर्जेदार स्पर्धात्मक शिक्षण प्रत्येक विद्यार्थ्यापर्यंत पोहोचवणे.",
    "To recognize talent through a transparent and technology-driven evaluation system.":
      "पारदर्शक आणि तंत्रज्ञान-आधारित मूल्यमापनाद्वारे प्रतिभेला ओळख देणे.",
    "To empower students with knowledge, confidence and future-ready skills.":
      "विद्यार्थ्यांना ज्ञान, आत्मविश्वास आणि भविष्योपयोगी कौशल्यांनी सक्षम करणे.",
    "Expansion across Maharashtra through Franchise Network.":
      "फ्रँचायझी नेटवर्कद्वारे महाराष्ट्रभर विस्तार.",
    "Thousands of students participating in every 100-Day Challenge.":
      "प्रत्येक १०० दिवसांच्या आव्हानात हजारो विद्यार्थ्यांचा सहभाग.",
    "Advanced AI-powered learning and performance analytics.":
      "प्रगत AI-सक्षम शिक्षण आणि कामगिरी विश्लेषण.",
    "Mobile App & Student Learning Ecosystem.": "मोबाइल ॲप आणि विद्यार्थी शिक्षण परिसंस्था.",
    "Parent Dashboard & Progress Tracking.": "पालक डॅशबोर्ड आणि प्रगतीचा मागोवा.",
    "National Expansion across India.": "भारतभर राष्ट्रीय विस्तार.",
    "New academic and skill-based competitions in the future.":
      "भविष्यात नवीन शैक्षणिक आणि कौशल्य-आधारित स्पर्धा.",
    "AI-Powered Learning": "AI-सक्षम शिक्षण",
    "Performance Analytics": "कामगिरी विश्लेषण",
    "Scholarships & Rewards": "शिष्यवृत्ती आणि बक्षिसे",
    "Recognition & Awards": "सन्मान आणि पुरस्कार",
    "Parent Dashboard": "पालक डॅशबोर्ड",
    "Learn Every Day.": "दररोज शिका.",
    "Compete Fairly.": "निष्पक्ष स्पर्धा करा.",
    "Get Recognized.": "सन्मान मिळवा.",
    "Earn Scholarships.": "शिष्यवृत्ती मिळवा.",
    "Together, we are creating future achievers.":
      "एकत्रितपणे आपण भविष्यातील यशस्वी विद्यार्थी घडवत आहोत.",
    "TOPIQ follows a structured recognition system throughout the 100-Day Challenge. Students are recognized at Branch, District and Scholarship levels, ensuring continuous motivation and fair opportunities for all.":
      "TOPIQ १०० दिवसांच्या आव्हानात संरचित सन्मान प्रणाली राबवते. शाखा, जिल्हा आणि शिष्यवृत्ती स्तरावर विद्यार्थ्यांचा गौरव केला जातो.",
    "Rewarding commitment at every level": "प्रत्येक स्तरावरील प्रयत्नांचा गौरव",
    "Earn recognition locally, progress through district rankings, and compete for national scholarship honours.":
      "स्थानिक सन्मान मिळवा, जिल्हा क्रमवारीत प्रगती करा आणि राष्ट्रीय शिष्यवृत्तीसाठी स्पर्धा करा.",
    "TOPIQ Talent Test is more than an educational program—it is a long-term education business opportunity designed to create value for students, parents and franchise partners.":
      "TOPIQ टॅलेंट टेस्ट हा शैक्षणिक कार्यक्रमापेक्षा अधिक—विद्यार्थी, पालक आणि भागीदारांसाठी दीर्घकालीन व्यावसायिक संधी आहे.",
    "As a TOPIQ Franchise Partner, you become a part of a growing education network committed to promoting learning, talent recognition and academic excellence across Maharashtra.":
      "TOPIQ फ्रँचायझी भागीदार म्हणून आपण महाराष्ट्रभर शिक्षण, प्रतिभा ओळख आणि शैक्षणिक उत्कृष्टतेला चालना देणाऱ्या नेटवर्कचा भाग बनता.",
    "Create opportunities for students while building a sustainable and impactful education network.":
      "शाश्वत आणि प्रभावी शिक्षण नेटवर्क उभारत विद्यार्थ्यांसाठी संधी निर्माण करणे.",
    "Create Impact. Build Success. Grow with a trusted education mission.":
      "प्रभाव निर्माण करा. यश घडवा. विश्वासार्ह शिक्षण ध्येयासोबत वाढा.",
    "TOPIQ believes that every student’s effort deserves appreciation. Recognition is provided throughout the entire 100-Day Challenge.":
      "प्रत्येक विद्यार्थ्याचा प्रयत्न कौतुकास पात्र आहे. संपूर्ण १०० दिवसांच्या आव्हानात सन्मान दिला जातो.",
    "Every Effort is Valued. Every Achievement is Celebrated.":
      "प्रत्येक प्रयत्नाला मूल्य. प्रत्येक यशाचा उत्सव.",
    "Award: Certificate + Memento": "पुरस्कार: प्रमाणपत्र + स्मृतिचिन्ह",
    "TOPIQ Talent Test is designed according to the learning needs of students at different academic levels. Each group follows a dedicated syllabus, question pattern and difficulty level to ensure age-appropriate learning and fair competition.":
      "TOPIQ टॅलेंट टेस्ट विविध शैक्षणिक स्तरांवरील विद्यार्थ्यांच्या गरजेनुसार तयार केली आहे. प्रत्येक गटासाठी स्वतंत्र अभ्यासक्रम, प्रश्नपद्धती आणि काठिण्य पातळी आहे.",
  },
  hi: {
    "TOPIQ Talent Test is not just a 100-day challenge—it is a long-term mission to transform the way students learn, compete and grow.":
      "TOPIQ टैलेंट टेस्ट केवल १०० दिनों की चुनौती नहीं—छात्रों के सीखने, प्रतिस्पर्धा करने और आगे बढ़ने के तरीके को बदलने का दीर्घकालीन मिशन है।",
    "Our vision is to build a technology-driven education ecosystem that recognizes talent, encourages continuous learning and prepares students for future academic and competitive success.":
      "प्रतिभा को पहचानने, निरंतर सीखने को प्रोत्साहित करने और छात्रों को भविष्य की सफलता के लिए तैयार करने वाला तकनीक-आधारित शिक्षा तंत्र बनाना हमारी दृष्टि है।",
    "To create India’s most trusted Talent Recognition & Scholarship Platform.":
      "भारत का सबसे विश्वसनीय प्रतिभा पहचान और छात्रवृत्ति मंच बनाना।",
    "To encourage every student to develop a daily learning habit.":
      "हर छात्र को प्रतिदिन सीखने की आदत विकसित करने के लिए प्रेरित करना।",
    "To make quality competitive learning accessible to every student.":
      "हर छात्र तक गुणवत्तापूर्ण प्रतियोगी शिक्षा पहुँचाना।",
    "To recognize talent through a transparent and technology-driven evaluation system.":
      "पारदर्शी और तकनीक-आधारित मूल्यांकन से प्रतिभा को पहचान देना।",
    "To empower students with knowledge, confidence and future-ready skills.":
      "छात्रों को ज्ञान, आत्मविश्वास और भविष्योपयोगी कौशल से सशक्त बनाना।",
    "Expansion across Maharashtra through Franchise Network.":
      "फ्रेंचाइज़ नेटवर्क से पूरे महाराष्ट्र में विस्तार।",
    "Thousands of students participating in every 100-Day Challenge.":
      "हर १००-दिवसीय चुनौती में हजारों छात्रों की भागीदारी।",
    "Advanced AI-powered learning and performance analytics.":
      "उन्नत AI-संचालित शिक्षा और प्रदर्शन विश्लेषण।",
    "Mobile App & Student Learning Ecosystem.": "मोबाइल ऐप और छात्र शिक्षण तंत्र।",
    "Parent Dashboard & Progress Tracking.": "अभिभावक डैशबोर्ड और प्रगति ट्रैकिंग।",
    "National Expansion across India.": "पूरे भारत में राष्ट्रीय विस्तार।",
    "New academic and skill-based competitions in the future.":
      "भविष्य में नई शैक्षणिक और कौशल-आधारित प्रतियोगिताएँ।",
    "AI-Powered Learning": "AI-संचालित शिक्षा",
    "Performance Analytics": "प्रदर्शन विश्लेषण",
    "Scholarships & Rewards": "छात्रवृत्ति और पुरस्कार",
    "Recognition & Awards": "सम्मान और पुरस्कार",
    "Parent Dashboard": "अभिभावक डैशबोर्ड",
    "Learn Every Day.": "हर दिन सीखें।",
    "Compete Fairly.": "निष्पक्ष प्रतिस्पर्धा करें।",
    "Get Recognized.": "पहचान पाएँ।",
    "Earn Scholarships.": "छात्रवृत्ति पाएँ।",
    "Together, we are creating future achievers.": "मिलकर हम भविष्य के विजेता बना रहे हैं।",
    "TOPIQ follows a structured recognition system throughout the 100-Day Challenge. Students are recognized at Branch, District and Scholarship levels, ensuring continuous motivation and fair opportunities for all.":
      "TOPIQ १००-दिवसीय चुनौती में संरचित सम्मान प्रणाली अपनाता है। शाखा, जिला और छात्रवृत्ति स्तर पर छात्रों को सम्मानित किया जाता है।",
    "Rewarding commitment at every level": "हर स्तर पर समर्पण का सम्मान",
    "Earn recognition locally, progress through district rankings, and compete for national scholarship honours.":
      "स्थानीय सम्मान पाएँ, जिला रैंकिंग में आगे बढ़ें और राष्ट्रीय छात्रवृत्ति के लिए प्रतिस्पर्धा करें।",
    "TOPIQ Talent Test is more than an educational program—it is a long-term education business opportunity designed to create value for students, parents and franchise partners.":
      "TOPIQ टैलेंट टेस्ट एक शैक्षिक कार्यक्रम से बढ़कर छात्रों, अभिभावकों और भागीदारों के लिए दीर्घकालीन अवसर है।",
    "As a TOPIQ Franchise Partner, you become a part of a growing education network committed to promoting learning, talent recognition and academic excellence across Maharashtra.":
      "TOPIQ फ्रेंचाइज़ भागीदार के रूप में आप महाराष्ट्र में शिक्षा, प्रतिभा पहचान और शैक्षणिक उत्कृष्टता बढ़ाने वाले नेटवर्क का हिस्सा बनते हैं।",
    "Create opportunities for students while building a sustainable and impactful education network.":
      "स्थायी और प्रभावी शिक्षा नेटवर्क बनाते हुए छात्रों के लिए अवसर तैयार करना।",
    "Create Impact. Build Success. Grow with a trusted education mission.":
      "प्रभाव बनाएँ। सफलता गढ़ें। विश्वसनीय शिक्षा मिशन के साथ बढ़ें।",
    "TOPIQ believes that every student’s effort deserves appreciation. Recognition is provided throughout the entire 100-Day Challenge.":
      "TOPIQ का विश्वास है कि हर छात्र का प्रयास सराहना योग्य है। पूरे १००-दिवसीय अभियान में सम्मान दिया जाता है।",
    "Every Effort is Valued. Every Achievement is Celebrated.":
      "हर प्रयास मूल्यवान। हर उपलब्धि का उत्सव।",
    "Award: Certificate + Memento": "पुरस्कार: प्रमाणपत्र + स्मृति-चिह्न",
    "TOPIQ Talent Test is designed according to the learning needs of students at different academic levels. Each group follows a dedicated syllabus, question pattern and difficulty level to ensure age-appropriate learning and fair competition.":
      "TOPIQ टैलेंट टेस्ट विभिन्न शैक्षणिक स्तरों के छात्रों की आवश्यकताओं के अनुसार बनाया गया है। प्रत्येक समूह का अलग पाठ्यक्रम, प्रश्न-पद्धति और कठिनाई स्तर है।",
  },
};
const C = createContext(null);
const extra = {
  mr: {
    "Why TOPIQ": "TOPIQ का?",
    "Talent Test": "टॅलेंट टेस्ट",
    "Vision & Roadmap": "दृष्टी आणि आराखडा",
    Scholarships: "शिष्यवृत्ती",
    "Partner With TOPIQ": "TOPIQ सोबत भागीदारी",
    "Join the Movement": "चळवळीत सामील व्हा",
    "Every Talent Deserves Recognition.": "प्रत्येक प्रतिभेला ओळख मिळाली पाहिजे.",
    Days: "दिवस",
    "Every Day": "दररोज",
    Minutes: "मिनिटे",
    Daily: "दररोज",
    "For students of": "या विद्यार्थ्यांसाठी",
    "Class 3 to 12 & Competitive (12th Above)": "इयत्ता ३ ते १२ आणि स्पर्धात्मक (१२वी नंतर)",
    "Building Future Achievers Through Learning, Competition & Recognition":
      "शिक्षण, स्पर्धा आणि सन्मानातून भविष्यातील यशस्वी विद्यार्थी घडवत आहोत",
    "Daily Topper Recognition": "दैनिक टॉपर सन्मान",
    "10-Day Achievement Awards": "१०-दिवसीय यश पुरस्कार",
    "Cash Scholarship Awards": "रोख शिष्यवृत्ती पुरस्कार",
    "AI-Powered Smart Examination": "AI-सक्षम स्मार्ट परीक्षा",
    "Digital Certificate for Every Participant": "प्रत्येक सहभागीला डिजिटल प्रमाणपत्र",
    "Join the TOPIQ Movement": "TOPIQ चळवळीत सामील व्हा",
    "Learn Today. Lead Tomorrow.": "आज शिका. उद्या नेतृत्व करा.",
    "Why Join TOPIQ?": "TOPIQ मध्ये का सामील व्हावे?",
    "Contact Us": "संपर्क साधा",
    "Powered By": "द्वारे संचालित",
    Name: "नाव",
    Email: "ईमेल",
    Phone: "फोन",
    Message: "संदेश",
    "Your name": "तुमचे नाव",
    "Tell us how you would like to join TOPIQ":
      "तुम्हाला TOPIQ मध्ये कसे सामील व्हायचे आहे ते सांगा",
    "Send Enquiry": "चौकशी पाठवा",
    "Name is required.": "नाव आवश्यक आहे.",
    "Enter a valid email address.": "वैध ईमेल पत्ता प्रविष्ट करा.",
    "Enter a valid 10-digit phone number.": "वैध १० अंकी फोन नंबर प्रविष्ट करा.",
    "Message is required.": "संदेश आवश्यक आहे.",
    "Your details are valid. Online submission is not configured yet; please contact TOPIQ by email or phone.":
      "तुमची माहिती वैध आहे. ऑनलाइन सबमिशन अद्याप उपलब्ध नाही; कृपया TOPIQ शी ईमेल किंवा फोनद्वारे संपर्क साधा.",
  },
  hi: {
    "Why TOPIQ": "TOPIQ क्यों",
    "Talent Test": "टैलेंट टेस्ट",
    "Vision & Roadmap": "दृष्टि और रूपरेखा",
    Scholarships: "छात्रवृत्तियाँ",
    "Partner With TOPIQ": "TOPIQ के साथ भागीदारी",
    "Join the Movement": "अभियान से जुड़ें",
    "Every Talent Deserves Recognition.": "हर प्रतिभा पहचान की हकदार है।",
    Days: "दिन",
    "Every Day": "हर दिन",
    Minutes: "मिनट",
    Daily: "प्रतिदिन",
    "For students of": "इन छात्रों के लिए",
    "Class 3 to 12 & Competitive (12th Above)": "कक्षा ३ से १२ और प्रतियोगी (१२वीं के बाद)",
    "Building Future Achievers Through Learning, Competition & Recognition":
      "शिक्षा, प्रतिस्पर्धा और पहचान से भविष्य के विजेता बना रहे हैं",
    "Daily Topper Recognition": "दैनिक टॉपर सम्मान",
    "10-Day Achievement Awards": "१०-दिवसीय उपलब्धि पुरस्कार",
    "Cash Scholarship Awards": "नकद छात्रवृत्ति पुरस्कार",
    "AI-Powered Smart Examination": "AI-संचालित स्मार्ट परीक्षा",
    "Digital Certificate for Every Participant": "हर प्रतिभागी को डिजिटल प्रमाणपत्र",
    "Join the TOPIQ Movement": "TOPIQ अभियान से जुड़ें",
    "Learn Today. Lead Tomorrow.": "आज सीखें। कल नेतृत्व करें।",
    "Why Join TOPIQ?": "TOPIQ से क्यों जुड़ें?",
    "Contact Us": "संपर्क करें",
    "Powered By": "द्वारा संचालित",
    Name: "नाम",
    Email: "ईमेल",
    Phone: "फ़ोन",
    Message: "संदेश",
    "Your name": "आपका नाम",
    "Tell us how you would like to join TOPIQ": "बताएँ कि आप TOPIQ से कैसे जुड़ना चाहते हैं",
    "Send Enquiry": "पूछताछ भेजें",
    "Name is required.": "नाम आवश्यक है।",
    "Enter a valid email address.": "मान्य ईमेल पता दर्ज करें।",
    "Enter a valid 10-digit phone number.": "मान्य १० अंकों का फ़ोन नंबर दर्ज करें।",
    "Message is required.": "संदेश आवश्यक है।",
    "Your details are valid. Online submission is not configured yet; please contact TOPIQ by email or phone.":
      "आपकी जानकारी मान्य है। ऑनलाइन सबमिशन अभी उपलब्ध नहीं है; कृपया TOPIQ से ईमेल या फ़ोन द्वारा संपर्क करें।",
  },
};
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useLocalStorage("topiq-language", "en");
  useEffect(() => {
    localStorage.setItem("topiq-language", language);
    document.documentElement.lang = language;
    document.body.classList.toggle("devanagari", language !== "en");
  }, [language]);
  const value = useMemo(
    () => ({
      language,
      setLanguage,
      ui: localeUi[language],
      t: (text) =>
        language === "en"
          ? text
          : phrases[language][text] || more[language][text] || extra[language][text] || text,
    }),
    [language]
  );
  return <C.Provider value={value}>{children}</C.Provider>;
}
export const useLanguage = () => useContext(C);
