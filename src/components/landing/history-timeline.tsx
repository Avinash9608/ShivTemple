"use client";
import React, { useEffect, useState } from 'react';
import { Landmark, Construction, Wrench, Siren, Users, TrendingDown, Droplets, ShieldAlert, Goal } from 'lucide-react';


const timelineData = {
    events: [
        {
          date: "c. 1800s",
          title: "Establishment by Forefathers",
          icon: "Landmark",
          content: "Our forefathers established this temple with devotion to Lord Shiva. A proper Shivling was placed, and regular worship began. From that time, the mandir became the spiritual center of the village.",
        },
        {
          date: "c. 1900s",
          title: "Growth and Development",
          icon: "Construction",
          content: "With time, the temple saw some development. Villagers added simple structures around the sanctum. All local families offered prayers here, especially during Mahashivratri and Sawan months.",
        },
        {
          date: "c. Mid 1900s",
          title: "Decline in Attention",
          icon: "TrendingDown",
          content: "As more temples were built in nearby parts of the village, the crowd at this temple reduced. Gradually, its development slowed down and maintenance was not given much priority.",
        },
        {
          date: "c. 1970s–1990s",
          title: "Condition Weakens",
          icon: "Droplets",
          content: "Due to lack of care, the structure started becoming weak. At the same time, the village roads and lanes were raised during development work, which made the temple level go lower than the surroundings. As a result, during rains, water started flowing directly inside the temple premises.",
        },
        {
          date: "2000s–2020s",
          title: "Worship Continues, But Challenges Remain",
          icon: "ShieldAlert",
          content: "Even with difficult conditions, villagers continued puja. However, the temple structure, floor, and surroundings kept deteriorating year by year due to waterlogging and neglect.",
        },
        {
          date: "2024–2025",
          title: "Renovation Begins",
          icon: "Goal",
          content: "Currently, renovation and renewal work is going on. The community has realized the importance of saving this heritage, and efforts are being made to restore the temple for future generations.",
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
                <h1>Rough History of the Shiv Mandir</h1>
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
                        <h2>Developer’s Note:</h2>
                        <p>The exact and accurate history of this temple is still being collected. The developer is interacting with locals, elders, and searching for old references to prepare a complete record. The above timeline is only a **rough placeholder** and will be updated once verified.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

    