import exLogo from "../assets/excalidraw.svg"
import chatgptLogo from "../assets/chatgpt.svg"
import mtLogo from "../assets/monkeytype.svg"
import demo from "../assets/chatgpt-demo.mp4"

const projects = [
    {
        logo: chatgptLogo,
        video: demo,
        title: "ChatGPT",
        description: "An AI chatbot that can answer questions, help with writing, explain concepts, and have conversations.",
        href: "https://chatgpt.com",
    },
    {
        logo: mtLogo,
        video: demo,
        title: "monkeytype",
        description: "A fast, minimalist typing test website that helps improve typing speed and accuracy.",
        href: "https://monkeytype.com/",
    },
    {
        logo: exLogo,
        video: demo,
        title: "ExcaliDraw",
        description: "An online tool for creating sketches, diagrams, and flowcharts with a hand-drawn style.",
        href: "https://excalidraw.com/",
    },
];

export default projects;
