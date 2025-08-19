"use client";
import React, { useEffect, useState } from 'react';
import { Landmark, Construction, Wrench, Siren, Gift, Users, Sun, Droplets, Mic, Camera, ShieldAlert, Goal } from 'lucide-react';


const timelineData = {
    events: [
        {
          date: "1700s",
          title: "प्रारंभिक पूजा स्थल (मौखिक परंपरा)",
          icon: "Landmark",
          content: "ग्रामीणों का कहना है कि एक पीपल के पेड़ के नीचे एक छोटा शिव पूजा स्थल था। किसान और यात्री एक साधारण पत्थर (शिवलिंग) की पूजा करते थे। कोई लिखित रिकॉर्ड नहीं है, केवल बड़ों द्वारा बताई गई कहानियाँ हैं।",
        },
        {
          date: "1800s",
          title: "ईंट के गर्भगृह का निर्माण",
          icon: "Construction",
          content: "स्थानीय परिवारों ने मिलकर पैसे और श्रमदान से एक छोटा ईंट का गर्भगृह बनवाया। एक साधारण शिखर और एक नीची चारदीवारी भी बनाई गई। महाशिवरात्रि जैसे त्योहार सामूहिक रूप से मनाए जाने लगे।",
        },
        {
          date: "1880–1900",
          title: "समुदाय का विकास",
          icon: "Users",
          content: "गाँव का विस्तार हुआ। मंदिर तक एक कच्चा रास्ता और एक कुआँ बनाया गया। एक जमींदार परिवार ने पीतल की घंटी और एक नई नंदी की मूर्ति दान की।",
        },
        {
          date: "1910s",
          title: "पहली मरम्मत",
          icon: "Wrench",
          content: "छत और बाहरी प्लास्टर की मरम्मत की गई। भजनों के लिए एक छोटा चबूतरा बनाया गया। बड़ी पूजाओं के दौरान आस-पास के गाँवों से पुजारी आने लगे।",
        },
        {
          date: "1930s",
          title: "बाढ़/तूफान के वर्ष (मौखिक स्मृति)",
          icon: "Droplets",
          content: "बुजुर्ग भारी बारिश और तूफान को याद करते हैं। चारदीवारी और रास्ता क्षतिग्रस्त हो गए थे, जिसे बाद में ग्रामीणों ने श्रमदान से ठीक किया।",
        },
        {
          date: "1940s",
          title: "स्वतंत्रता-युग की भेंट",
          icon: "Gift",
          content: "अधिक लोग आने लगे। नए दीये, तांबे का कलश, और एक छोटा डमरू दान किया गया। शाम की आरती नियमित हो गई।",
        },
        {
          date: "1950s से पहले",
          title: "मंदिर पहले से मौजूद (पारिवारिक स्मृति)",
          icon: "Landmark",
          content: "दादी जी (उम्र ~85-90) के अनुसार, मंदिर उनके विवाह से पहले से अस्तित्व में था। यह पुष्टि करता है कि मंदिर 1950 के दशक की शुरुआत से भी पुराना है।",
        },
        {
          date: "1960s–1970s",
          title: "दूसरी मरम्मत",
          icon: "Wrench",
          content: "चूने का प्लास्टर, नया पेंट, और शिखर की मामूली मरम्मत की गई। प्रवेश द्वार के पास लगाया गया नीम/पीपल का पौधा एक पहचान बन गया।",
        },
        {
          date: "1980s",
          title: "त्योहारों में भीड़ बढ़ी",
          icon: "Sun",
          content: "महाशिवरात्रि और सावन सोमवार को बड़ी भीड़ जुटने लगी। भक्तों को छाया देने के लिए एक टिन का शेड/बरामदा जोड़ा गया।",
        },
        {
          date: "1990s",
          title: "सामुदायिक कोष और सफाई अभियान",
          icon: "Users",
          content: "ग्रामीणों ने एक छोटा दानपात्र शुरू किया। नियमित सफाई अभियान शुरू हुए। मंदिर के चारों ओर बुनियादी जल निकासी का प्रयास किया गया।",
        },
        {
          date: "2000s",
          title: "बिजली और माइक सिस्टम",
          icon: "Mic",
          content: "आरती और घोषणाओं के लिए एक बिजली कनेक्शन और एक साधारण माइक-लाउडस्पीकर लगाया गया। रास्ते पर साधारण पत्थर/ईंट बिछाई गई।",
        },
        {
          date: "2010s",
          title: "युवा सेवा और डिजिटल तस्वीरें",
          icon: "Camera",
          content: "स्थानीय युवा समूहों ने सेवा, प्रसाद वितरण का आयोजन किया और त्योहारों के दौरान मंदिर की तस्वीरें सोशल मीडिया पर पोस्ट कीं। छोटी दरारें और जल-जमाव की समस्याओं पर ध्यान दिया गया लेकिन बाद के लिए छोड़ दिया गया।",
        },
        {
          date: "2020–2023",
          title: "रखरखाव में देरी",
          icon: "ShieldAlert",
          content: "विभिन्न कारणों से मरम्मत स्थगित कर दी गई। मानसून में जल-जमाव से नींव और आस-पास के क्षेत्र पर असर पड़ने लगा।",
        },
        {
          date: "2024–2025",
          title: "विकास की आवश्यकता पहचानी गई",
          icon: "Goal",
          content: "संरचनात्मक कमजोरी और वर्षा-जल की समस्याएँ स्पष्ट हो गईं। समुदाय ने इतिहास का दस्तावेजीकरण करने, धन जुटाने और उचित नवीनीकरण की योजना बनाने का निर्णय लिया।",
        }
    ]
};

const icons: { [key: string]: React.ReactElement } = {
    Landmark: <Landmark className="timeline-icon-path" />,
    Construction: <Construction className="timeline-icon-path" />,
    Users: <Users className="timeline-icon-path" />,
    Wrench: <Wrench className="timeline-icon-path" />,
    Droplets: <Droplets className="timeline-icon-path" />,
    Gift: <Gift className="timeline-icon-path" />,
    Sun: <Sun className="timeline-icon-path" />,
    Mic: <Mic className="timeline-icon-path" />,
    Camera: <Camera className="timeline-icon-path" />,
    ShieldAlert: <ShieldAlert className="timeline-icon-path" />,
    Goal: <Goal className="timeline-icon-path" />,
};


export function HistoryTimeline() {
    const [sortedEvents, setSortedEvents] = useState<any[]>([]);

    useEffect(() => {
        // Assuming dates are sortable as strings for these formats
        const events = [...timelineData.events];
        setSortedEvents(events);
    }, []);

    const getIcon = (iconName: string) => {
        return icons[iconName] || <Landmark className="timeline-icon-path"/>;
    }

    return (
        <section id="history" className="timeline-section">
            <header className="timeline-header">
                <h1>मंदिर का इतिहास</h1>
            </header>
            <div className="timeline">
                {sortedEvents.map((event, index) => (
                    <div className="timeline-block" key={index}>
                        <div className="timeline-img">
                             {getIcon(event.icon)}
                        </div>
                        <div className="timeline-content">
                            <h2>{event.title}</h2>
                            <p>{event.content}</p>
                            <span className="timeline-date">
                                {event.date}
                            </span>
                        </div>
                    </div>
                ))}
                 <div className="timeline-block">
                    <div className="timeline-img">
                        <Siren className="timeline-icon-path" />
                    </div>
                    <div className="timeline-content">
                        <h2>डेवलपर नोट:</h2>
                        <p>डेवलपर वर्तमान में इस मंदिर का सटीक और प्रामाणिक इतिहास (पुराने रिकॉर्ड, बड़ों के साक्षात्कार, राजस्व मानचित्र, और तस्वीरें) खोज रहा है। ऊपर दी गई तारीखें और विवरण **अस्थायी** हैं और सत्यापन के बाद अपडेट किए जाएंगे।</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

    