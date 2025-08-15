"use client";
import React, { useEffect, useState } from 'react';

const SwordIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" className="timeline-icon">
    <path d="M26.2 11.2L30 8 30 14.1 30 41.8 26.2 41.8 26.2 11.2ZM33.8 11.2L30 8 30 14.1 30 41.8 33.8 41.8 33.8 11.2Z" className="timeline-icon-path"/>
    <rect x="27.7" y="44.8" width="4.6" height="8.3" className="timeline-icon-path"/>
    <path d="M28.1 46.6L31.9 46.6"/>
    <path d="M28.1 48.1L31.9 48.1" className="timeline-icon-path"/>
    <rect x="20" y="40.3" width="7.7" height="4.5" className="timeline-icon-path"/>
    <rect x="32.3" y="40.3" width="7.7" height="4.5" className="timeline-icon-path"/>
    <path d="M28.1 49.6L31.9 49.6"/>
    <path d="M28.1 48.1L31.9 48.1"/>
    <path d="M28.1 51.1L31.9 51.1"/>
  </svg>
);

const HammerIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" className="timeline-icon">
    <path d="M34.1 20.9L34.1 52.6 27.6 52.3 27.6 20.5 34.1 20.9Z" className="timeline-icon-path"/>
    <rect x="15.4" y="8" width="30.3" height="14" className="timeline-icon-path"/>
    <path d="M18.2 8.4L18.2 21.6"/>
    <path d="M42.8 8.4L42.8 21.6"/>
    <path d="M28.3 49.7L33.4 49.7"/>
  </svg>
);

const MonumentIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" className="timeline-icon">
    <path className="timeline-icon-path" d="M13.1 51.1C12 51.1 11.6 48.4 12 46.6 13.4 40 16.1 25.9 16.1 25.9 16.6 23.5 18.9 22 21.4 22.6L18.8 21.9C21.2 22.5 24 21.2 24.3 20.6 24.3 20.6 24.3 20.4 24.3 20.6 24.4 22.6 24.3 41.3 24.3 47.7 24.3 47.9 24.1 48.6 24.1 48.6 23.6 51 21.1 53 20.9 53L20.9 53 20.8 53C18.3 53 14.6 52 13.1 51.1L13.1 51.1Z"/>
    <path className="timeline-icon-path" d="M34.3 42.4C34.3 37.5 35.3 29.1 35.3 29.1 35.7 25.3 39.2 22.2 43.1 22.2L39.7 22.2C43.6 22.2 47.1 25.3 47.4 29.1 47.4 29.1 49.2 42.9 47.8 48.8 46.4 54.7 47.8 48.8 47.8 48.8 47.2 50.7 43.6 52.6 40.4 53L40.4 53 40.4 53C38 52.5 35.5 49.1 34.7 45.3 34.7 45.3 34.3 43.6 34.3 42.4Z"/>
    <path className="timeline-icon-path" d="M17.8 10.4L39.3 8.6C39.5 8.6 44.1 8.6 44.3 8.6 47.4 8.9 48.8 10.9 48.8 14.4L48.8 17.2C48.8 20.8 45.8 25 42.5 25L16.6 23.7C13.3 23.7 11.2 21.5 11.2 17.9L11.2 15.9C11.2 12.2 14.5 10.4 17.8 10.4Z"/>
  </svg>
);


const timelineData = {
    events: [
        {
          date: "-2300",
          title: "Bronze Age",
          icon: "hammer",
          content: "The skill of casting metal arrives in Britain from the Iberian Peninsula. The first items were cast in copper, but by around 2,150 BC smiths had discovered how to smelt the stronger compound of bronze from a mixture of copper and tin. Bronze gradually replaced stone as the material of choice for making tools, jewellery and weapons. During this time great reserves of tin were found in the Southwest of England, and many trade links were established with the continent.",
          link: "https://en.wikipedia.org/wiki/Bronze_Age_Britain"
        },
        {
          date: "-3000",
          title: "Stonehenge",
          icon: "monument",
          content: "The iconic monument of Stonehenge began construction in Wiltshire, England. The surrounding earth bank and ditch were created first, and the first stones were probably raised into place around 2400-2200 BC. The site was being used as a place of burial right from the beginning, and continued to be used for more than 500 years, resulting in hundreds of burial mounds.",
          link: "https://en.wikipedia.org/wiki/Stonehenge"
        },
        {
          date: "-750",
          title: "Iron Age",
          icon: "hammer",
          content: "Techniques for working with the stronger and more plentiful metal iron reached Britain from Southern Europe. The introduction of iron working revolutionised many aspects of life, especially with relation to agriculture. An influx on new and improved tools (such as iron tipped ploughs, or iron axes) that could work the land far more efficiently led to a significant increase in arable, pasture and managed woodland. This in turn led to an increase in enclosed settlements, and an emphasis on land ownership.",
          link: "https://en.wikipedia.org/wiki/British_Iron_Age"
        },
        {
          date: "43",
          title: "Roman Conquest",
          icon: "sword",
          content: "The Roman Conquest of Britain happened gradually over the next few years. Emperor Claudius gave his general Aulus Plautius command of four Roman Legions totally over 20,000 men. The British were pushed back along the Thames, and eventually the Roman's secured the surrender of 11 British Tribes. They made their capital in modern day Colchester.",
          link: "https://en.wikipedia.org/wiki/Roman_conquest_of_Britain"
        },
    ]
};

const icons: { [key: string]: React.ComponentType } = {
    sword: SwordIcon,
    hammer: HammerIcon,
    monument: MonumentIcon,
};

export function HistoryTimeline() {
    const [sortedEvents, setSortedEvents] = useState<any[]>([]);

    useEffect(() => {
        const events = [...timelineData.events].sort((a, b) => Number(a.date) - Number(b.date));
        setSortedEvents(events);
    }, []);

    const getIcon = (iconName: string) => {
        const IconComponent = icons[iconName];
        return IconComponent ? <IconComponent /> : null;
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
                                {Number(event.date) < 0 ? `${Math.abs(Number(event.date))} BC` : `AD ${event.date}`}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
