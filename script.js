const TALKS_DATA = [
    {
        title: "Introduction to WebAssembly",
        speakers: ["Alice Johnson"],
        category: ["Web Development", "Performance"],
        duration: 60,
        description: "Explore the basics of WebAssembly and its potential to bring high-performance applications to the web."
    },
    {
        title: "Modern CSS Techniques",
        speakers: ["Bob Williams", "Carol Davis"],
        category: ["Frontend", "CSS", "Design"],
        duration: 60,
        description: "Dive into the latest CSS features like Grid, Flexbox, and custom properties to build stunning UIs."
    },
    {
        title: "Node.js Microservices Best Practices",
        speakers: ["David Lee"],
        category: ["Backend", "Node.js", "Microservices"],
        duration: 60,
        description: "Learn how to design, implement, and deploy scalable microservices using Node.js and related technologies."
    },
    {
        title: "Securing Your JavaScript Applications",
        speakers: ["Eve Martinez"],
        category: ["Security", "JavaScript"],
        duration: 60,
        description: "Understand common security vulnerabilities in JavaScript applications and how to protect against them."
    },
    {
        title: "Deep Dive into React Hooks",
        speakers: ["Frank White"],
        category: ["Frontend", "React", "JavaScript"],
        duration: 60,
        description: "Master advanced React Hooks patterns and best practices for building robust and maintainable components."
    },
    {
        title: "AI in the Browser: On-device Machine Learning",
        speakers: ["Grace Taylor", "Henry Clark"],
        category: ["AI", "Machine Learning", "Web Development"],
        duration: 60,
        description: "Discover how to leverage machine learning models directly in the browser for enhanced user experiences."
    }
];

const EVENT_START_HOUR = 10; // 10:00 AM
const LUNCH_BREAK_DURATION_MINS = 60;
const TRANSITION_DURATION_MINS = 10;

document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('searchInput');
    const clearSearchButton = document.getElementById('clearSearchButton');

    let currentSchedule = [];

    function formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function generateFullSchedule() {
        let currentTime = new Date();
        currentTime.setHours(EVENT_START_HOUR, 0, 0, 0); // Set to 10:00 AM

        const schedule = [];
        let talkIndex = 0;

        for (let i = 0; i < TALKS_DATA.length + 1; i++) { // +1 for lunch break
            if (i === Math.floor(TALKS_DATA.length / 2)) { // Insert lunch in the middle
                const lunchStartTime = new Date(currentTime);
                const lunchEndTime = new Date(currentTime.getTime() + LUNCH_BREAK_DURATION_MINS * 60 * 1000);
                schedule.push({
                    type: 'lunch',
                    title: 'Lunch Break',
                    time: `${formatTime(lunchStartTime)} - ${formatTime(lunchEndTime)}`,
                    duration: LUNCH_BREAK_DURATION_MINS
                });
                currentTime = new Date(lunchEndTime);
                // No transition after lunch break for the next item, it's just the start of the next session
            }

            if (talkIndex < TALKS_DATA.length) {
                const talkStartTime = new Date(currentTime);
                const talkEndTime = new Date(currentTime.getTime() + TALKS_DATA[talkIndex].duration * 60 * 1000);
                schedule.push({
                    type: 'talk',
                    ...TALKS_DATA[talkIndex],
                    time: `${formatTime(talkStartTime)} - ${formatTime(talkEndTime)}`
                });
                currentTime = new Date(talkEndTime);
                talkIndex++;

                if (talkIndex < TALKS_DATA.length && !(i === Math.floor(TALKS_DATA.length / 2))) { // Add transition unless it's before lunch
                    currentTime = new Date(currentTime.getTime() + TRANSITION_DURATION_MINS * 60 * 1000);
                }
            }
        }
        return schedule;
    }

    function renderSchedule(filterText = '') {
        scheduleContainer.innerHTML = ''; // Clear previous schedule

        const lowerCaseFilter = filterText.toLowerCase();
        const filteredSchedule = currentSchedule.filter(item => {
            if (item.type === 'lunch') return true; // Always show lunch
            return item.category.some(cat => cat.toLowerCase().includes(lowerCaseFilter));
        });

        if (filteredSchedule.length === 0) {
            scheduleContainer.innerHTML = '<p class="no-results">No talks found matching your search criteria.</p>';
            return;
        }

        filteredSchedule.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('schedule-item', item.type);

            if (item.type === 'talk') {
                itemElement.innerHTML = `
                    <p class="time">${item.time}</p>
                    <h3>${item.title}</h3>
                    <p class="speakers"><strong>Speakers:</strong> ${item.speakers.join(', ')}</p>
                    <p class="category"><strong>Category:</strong> ${item.category.join(', ')}</p>
                    <p class="description">${item.description}</p>
                `;
            } else if (item.type === 'lunch') {
                itemElement.innerHTML = `
                    <p class="time">${item.time}</p>
                    <h3>${item.title}</h3>
                `;
            }
            scheduleContainer.appendChild(itemElement);
        });
    }

    // Initialize schedule and render
    currentSchedule = generateFullSchedule();
    renderSchedule();

    // Event listeners for search
    searchInput.addEventListener('keyup', (event) => {
        renderSchedule(event.target.value);
    });

    clearSearchButton.addEventListener('click', () => {
        searchInput.value = '';
        renderSchedule();
    });
});
