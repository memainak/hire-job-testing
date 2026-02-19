const appData = {
    jobs: [
        { id: 1, title: "Frontend Developer", company: "TechNova", location: "Remote", salary: "$120k - $150k", type: "Full-time", tags: ["React", "CSS", "JS"] },
        { id: 2, title: "Software Engineer", company: "CyberSystems", location: "Bangalore", salary: "₹18L - ₹25L", type: "Full-time", tags: ["Java", "Spring Boot"] },
        { id: 3, title: "SDE-1", company: "CloudScale", location: "Hyderabad", salary: "₹12L - ₹15L", type: "Full-time", tags: ["Node.js", "AWS"] },
        { id: 4, title: "Python Developer", company: "DataSync", location: "Pune", salary: "₹10L - ₹14L", type: "Full-time", tags: ["Python", "Django"] }
    ],
    prepSubjects: [
        {
            id: 'aptitude',
            title: "Aptitude",
            icon: "📊",
            topics: [
                { name: "Quantitative", notes: "Focus on Time & Work, Speed, Distance, and Profit/Loss.", practice: "50+ Questions" },
                { name: "Logical Reasoning", notes: "Puzzles, Seating arrangements, and Blood relations are key.", practice: "40+ Questions" },
                { name: "Verbal Ability", notes: "Grammar and Comprehension exercises.", practice: "30+ Questions" }
            ]
        },
        {
            id: 'dsa',
            title: "DSA Prep",
            icon: "🧠",
            topics: [
                { name: "Arrays", notes: "Master sliding window and two-pointer techniques.", practice: "30+ Problems" },
                { name: "Dynamic Programming", notes: "Understand memoization vs tabulation.", practice: "25+ Problems" },
                { name: "Graphs", notes: "BFS/DFS and Shortest Path algorithms.", practice: "20+ Problems" }
            ]
        },
        {
            id: 'technical',
            title: "Technical",
            icon: "💻",
            topics: [
                { name: "Operating Systems", notes: "Process Synchronization, Paging, and Deadlocks.", practice: "Quiz available" },
                { name: "DBMS", notes: "Normalization, SQL Queries, and Indexing.", practice: "Quiz available" }
            ]
        },
        {
            id: 'hr',
            title: "HR Interview",
            icon: "🤝",
            topics: [
                { name: "Introduction", notes: "Crafting a perfect elevator pitch.", practice: "Role-play guide" },
                { name: "Behavioral", notes: "Using the STAR method for answers.", practice: "Sample answers" }
            ]
        }
    ],
    companies: [
        {
            id: 'google',
            name: "Google",
            logo: "G",
            pattern: "1 OA + 5 Technical Rounds",
            syllabus: "Advanced Algorithms, System Design (L4+), Go/C++/Java.",
            eligibility: "No active backlogs, Degree in CS/Related fields.",
            process: ["Phone Screen", "Onsite 1 (Coding)", "Onsite 2 (Coding)", "Onsite 3 (System Design)", "Googliness"]
        },
        {
            id: 'microsoft',
            name: "Microsoft",
            logo: "M",
            pattern: "OA + 4 Rounds",
            syllabus: "DSA, OS, DBMS, System Design.",
            eligibility: "7.5 CGPA+",
            process: ["Online Assessment", "Technical 1", "Technical 2", "AA Round"]
        }
    ],
    dsaSheet: [
        {
            category: "Arrays", problems: [
                { name: "Two Sum", difficulty: "Easy", link: "#" },
                { name: "Container With Most Water", difficulty: "Medium", link: "#" }
            ]
        },
        {
            category: "Strings", problems: [
                { name: "Longest Substring Without Repeating Characters", difficulty: "Medium", link: "#" }
            ]
        },
        {
            category: "Trees", problems: [
                { name: "Inorder Traversal", difficulty: "Easy", link: "#" },
                { name: "LCA of Binary Tree", difficulty: "Medium", link: "#" }
            ]
        }
    ]
};
