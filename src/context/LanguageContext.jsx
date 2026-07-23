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
    "Franchise Business Model": "फ्रँचायझी व्यवसाय मॉडेल",
"Build Your Own Education Business with TOPIQ": "TOPIQ सोबत स्वतःचा शिक्षण व्यवसाय उभारा",
"Partner with Purpose • Grow with Confidence": "उद्दिष्टपूर्ण भागीदारी • आत्मविश्वासाने प्रगती",
"Franchise Requirements": "फ्रँचायझी आवश्यकता",
"Office Space:": "कार्यालयीन जागा:",
"Investment:": "गुंतवणूक:",
"One-Time | Non-Refundable": "एकदाच | परत न मिळणारी",
"Revenue Sharing": "महसूल वाटप",
"Company": "कंपनी",
"Franchise Partner": "फ्रँचायझी भागीदार",
"Company Support": "कंपनीकडून सहाय्य",
"Business Growth Opportunities": "व्यवसाय वाढीच्या संधी",
"Legal Franchise Agreement": "कायदेशीर फ्रँचायझी करार",

"Marketing & Branding Support": "मार्केटिंग व ब्रँडिंग सहाय्य",
"Salary Support for 1 Branch Manager": "१ शाखा व्यवस्थापकासाठी वेतन सहाय्य",
"Salary Support for 2 Sales Executives": "२ विक्री अधिकाऱ्यांसाठी वेतन सहाय्य",
"Salary Support for 1 Receptionist cum Tele-Sales Executive": "१ रिसेप्शनिस्ट व टेली-सेल्स कार्यकारीसाठी वेतन सहाय्य",
"AI-Powered Online Examination Platform": "AI-सक्षम ऑनलाइन परीक्षा प्लॅटफॉर्म",
"Student Admission Management System": "विद्यार्थी प्रवेश व्यवस्थापन प्रणाली",
"Website & Mobile App Support": "वेबसाइट व मोबाईल अॅप सहाय्य",
"Complete Training & Operational Guidance": "संपूर्ण प्रशिक्षण व कार्यप्रणाली मार्गदर्शन",
"Technical Support": "तांत्रिक सहाय्य",
"Promotional Materials": "प्रचार साहित्य",
"Digital Marketing Support": "डिजिटल मार्केटिंग सहाय्य",
"Business Development Support": "व्यवसाय विकास सहाय्य",

"Opportunity to build a trusted education brand in your region.": "आपल्या परिसरात विश्वासार्ह शैक्षणिक ब्रँड उभारण्याची संधी.",
"Opportunity to Build a Strong Student Network": "मजबूत विद्यार्थी नेटवर्क तयार करण्याची संधी",
"Long-Term & Scalable Business Model": "दीर्घकालीन व विस्तारयोग्य व्यवसाय मॉडेल",
"Opportunity to Build a Trusted Education Brand": "विश्वासार्ह शैक्षणिक ब्रँड उभारण्याची संधी",
"Continuous Support from TOPIQ Head Office": "TOPIQ मुख्य कार्यालयाकडून सतत सहाय्य",

"Rights & Responsibilities": "हक्क व जबाबदाऱ्या",
"Revenue Sharing Terms": "महसूल वाटपाच्या अटी",
"Brand Usage Policy": "ब्रँड वापर धोरण",
"Operational Guidelines": "कार्यपद्धती मार्गदर्शक तत्त्वे",
"Training & Company Support": "प्रशिक्षण व कंपनी सहाय्य",
"Confidentiality & Code of Conduct": "गोपनीयता व आचारसंहिता",
"Renewal & Termination Terms": "नूतनीकरण व समाप्तीच्या अटी",
"Other Terms & Conditions": "इतर अटी व शर्ती",

"All franchise operations shall be governed strictly by the Legal Franchise Agreement.": "सर्व फ्रँचायझी कामकाज कायदेशीर फ्रँचायझी करारानुसारच चालवले जाईल.",
"Be a Part of a Mission that": "या ध्येयाचा भाग बना जे",
"Transforms Education": "शिक्षणात परिवर्तन घडवते",
"and Builds Futures.": "आणि उज्ज्वल भविष्य घडवते.",

"The Franchise Partner may appoint Admission Agents as per the company's approved policies to expand admissions and business operations.": "प्रवेश व व्यवसाय वाढवण्यासाठी कंपनीच्या मान्य धोरणांनुसार फ्रँचायझी भागीदार प्रवेश प्रतिनिधी नियुक्त करू शकतो.",

"Every Franchise Partner shall execute a Legal Franchise Agreement with Balmitra Kids Private Limited before commencing operations.": "कामकाज सुरू करण्यापूर्वी प्रत्येक फ्रँचायझी भागीदाराने बालमित्र किड्स प्रायव्हेट लिमिटेडसोबत कायदेशीर फ्रँचायझी करार करणे आवश्यक आहे.",

"TOPIQ Talent Test franchise centre": "TOPIQ टॅलेंट टेस्ट फ्रँचायझी केंद्र"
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
