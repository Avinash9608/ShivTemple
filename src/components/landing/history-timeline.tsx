"use client";
import React, { useEffect, useState } from 'react';
import { Landmark, Construction, Wrench, Siren, Users, TrendingDown, Droplets, ShieldAlert, Goal } from 'lucide-react';


const timelineData = {
    events: [
        {
          date: "लगभग 1800 ई.",
          title: "पूर्वजों द्वारा स्थापना",
          icon: "Landmark",
          content: "हमारे पूर्वजों ने भगवान शिव के प्रति श्रद्धा भाव से इस मंदिर की स्थापना की थी। एक विधिवत शिवलिंग स्थापित किया गया और नियमित पूजा-अर्चना आरंभ हुई। उसी समय से यह मंदिर गाँव का आध्यात्मिक केंद्र बन गया।",
        },
        {
          date: "लगभग 1900 ई.",
          title: "विकास और विस्तार",
          icon: "Construction",
          content: "समय के साथ, मंदिर का कुछ विकास हुआ। ग्रामीणों ने गर्भगृह के चारों ओर साधारण संरचनाएँ बनाईं। सभी स्थानीय परिवार यहाँ पूजा करते थे, विशेषकर महाशिवरात्रि और सावन के महीनों में।",
        },
        {
          date: "लगभग मध्य 1900 ई.",
          title: "ध्यान में कमी",
          icon: "TrendingDown",
          content: "जैसे-जैसे गाँव के अन्य हिस्सों में और मंदिर बने, इस मंदिर में भीड़ कम हो गई। धीरे-धीरे, इसका विकास धीमा पड़ गया और रखरखाव पर अधिक ध्यान नहीं दिया गया।",
        },
        {
          date: "लगभग 1970-1990 ई.",
          title: "स्थिति का कमजोर होना",
          icon: "Droplets",
          content: "देखभाल के अभाव में, संरचना कमजोर होने लगी। उसी समय, गाँव की सड़कों और गलियों को विकास कार्यों के दौरान ऊँचा कर दिया गया, जिससे मंदिर का स्तर आसपास के क्षेत्र से नीचे हो गया। परिणामस्वरूप, बारिश के दौरान पानी सीधे मंदिर परिसर में बहने लगा।",
        },
        {
          date: "2000-2020 ई.",
          title: "पूजा जारी, पर चुनौतियाँ बनी रहीं",
          icon: "ShieldAlert",
          content: "कठिन परिस्थितियों के बावजूद, ग्रामीणों ने पूजा जारी रखी। हालाँकि, जलभराव और उपेक्षा के कारण मंदिर की संरचना, फर्श और आसपास का क्षेत्र साल-दर-साल खराब होता गया।",
        },
        {
          date: "2024–2025",
          title: "पुनर्निर्माण का आरंभ",
          icon: "Goal",
          content: "वर्तमान में, जीर्णोद्धार और नवीनीकरण का कार्य चल रहा है। समुदाय ने इस धरोहर को बचाने के महत्व को समझा है, और आने वाली पीढ़ियों के लिए मंदिर को पुनर्स्थापित करने के प्रयास किए जा रहे हैं।",
        }
    ]
};

const icons: { [key: string]: React.ReactElement } = {
    Landmark: <Landmark className="timeline-icon-path" />,
    Construction: <Construction className="timeline-icon-path" />,
    Users: <Users className="timeline-icon-path" />,
    Wrench: <Wrench className="timeline-icon-path" />,
    Droplets: <Droplets className="timeline-icon-path" />,
    TrendingDown: <TrendingDown className="timeline-icon-path" />,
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
                <h1>शिव मंदिर का संक्षिप्त इतिहास</h1>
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
                        <h2>डेवलपर की टिप्पणी:</h2>
                        <p>इस मंदिर का सटीक और प्रामाणिक इतिहास अभी भी एकत्र किया जा रहा है। डेवलपर स्थानीय लोगों, बुजुर्गों से बातचीत कर रहा है और एक पूर्ण रिकॉर्ड तैयार करने के लिए पुराने संदर्भों की खोज कर रहा है। उपरोक्त समयरेखा केवल एक **मोटा अनुमान** है और सत्यापन के बाद इसे अपडेट किया जाएगा।</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

    