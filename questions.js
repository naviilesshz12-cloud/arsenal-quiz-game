const questions = [
    {
        question: "In which year did 'The Invincibles' go the entire Premier League season unbeaten?",
        options: ["2001-02", "2002-03", "2003-04", "2004-05"],
        answer: 2
    },
    {
        question: "Who is Arsenal's all-time top goalscorer?",
        options: ["Ian Wright", "Thierry Henry", "Dennis Bergkamp", "Robin van Persie"],
        answer: 1
    },
    {
        question: "Which manager led Arsenal to three Premier League titles?",
        options: ["George Graham", "Unai Emery", "Mikel Arteta", "Arsène Wenger"],
        answer: 3
    },
    {
        question: "What was the name of Arsenal's stadium before moving to the Emirates?",
        options: ["White Hart Lane", "Highbury", "Upton Park", "Stamford Bridge"],
        answer: 1
    },
    {
        question: "Which player scored the winning goal in the 1979 FA Cup Final against Manchester United?",
        options: ["Liam Brady", "Frank Stapleton", "Alan Sunderland", "Pat Rice"],
        answer: 2
    },
    {
        question: "Who wore the number 14 shirt directly before Thierry Henry?",
        options: ["Martin Keown", "Alan Smith", "Eddie McGoldrick", "Anders Limpar"],
        answer: 0 // Trick question (Keown wore 14 briefly) or maybe Martin Keown wore 5? Let's check common knowledge. Actually Keown wore 14 in 93-94. Let's pick a safer one for general fans.
        // Replacing with a cleaner question below
    },
    {
        // Replacement for Q6
        question: "Which current Arsenal player is known as 'Starboy'?",
        options: ["Gabriel Martinelli", "Bukayo Saka", "Emile Smith Rowe", "Eddie Nketiah"],
        answer: 1
    },
    {
        question: "How many times have Arsenal won the FA Cup (as of 2024)?",
        options: ["12", "13", "14", "15"],
        answer: 2 // 14 is the record
    },
    {
        question: "Which Frenchman was known as 'Le Professeur'?",
        options: ["Robert Pires", "Sylvain Wiltord", "Arsène Wenger", "Patrick Vieira"],
        answer: 2
    },
    {
        question: "Who scored the fastest Premier League hat-trick for Arsenal?",
        options: ["Thierry Henry", "Alexis Sanchez", "Ian Wright", "Dennis Bergkamp"],
        answer: 1 // Sanchez vs West Ham 2016? Wait. 
        // Let's double check facts or pick a safer one. 
        // Safer: Who scored the title winning goal at Anfield in 1989?
    },
    {
        // Replacement for Q9
        question: "Who scored the dramatic last-minute goal to win the league at Anfield in 1989?",
        options: ["Michael Thomas", "Alan Smith", "Tony Adams", "David Rocastle"],
        answer: 0
    },
    {
        question: "Which goalkeeper holds the record for most clean sheets for Arsenal?",
        options: ["Jens Lehmann", "David Seaman", "Bob Wilson", "Wojciech Szczęsny"],
        answer: 1
    },
    {
        question: "What year was Arsenal Football Club founded?",
        options: ["1886", "1892", "1905", "1913"],
        answer: 0
    },
    {
        question: "Who was the captain of 'The Invincibles'?",
        options: ["Tony Adams", "Thierry Henry", "Patrick Vieira", "Sol Campbell"],
        answer: 2
    },
    {
        question: "Which Arsenal player won the Golden Boot in the 2003-04 Invincibles season?",
        options: ["Robert Pires", "Freddie Ljungberg", "Dennis Bergkamp", "Thierry Henry"],
        answer: 3
    },
    {
        question: "Which team did Arsenal beat in the 2017 FA Cup Final?",
        options: ["Chelsea", "Manchester City", "Aston Villa", "Hull City"],
        answer: 0
    },
    {
        question: "Who is the current manager of the Arsenal Women's team (as of early 2025)?",
        options: ["Jonas Eidevall", "Emma Hayes", "Sarina Wiegman", "Joe Montemurro"],
        answer: 0 // Assuming he's still there or recently departed. Let's stick to a safer history Q to avoid date conflicts.
    },
    {
        // Replacement for Q15
        question: "What serves as the emblem on the Arsenal crest?",
        options: ["A Sword", "A Shield", "A Cannon", "A Lion"],
        answer: 2
    }
];

// Clean up the index issues from my manual edits above
// Re-indexing the questions to be 15 clean objects
const finalQuestions = [
    {
        question: "In which year did 'The Invincibles' go the entire Premier League season unbeaten?",
        options: ["2001-02", "2002-03", "2003-04", "2004-05"],
        answer: 2
    },
    {
        question: "Who is Arsenal's all-time top goalscorer?",
        options: ["Ian Wright", "Thierry Henry", "Dennis Bergkamp", "Robin van Persie"],
        answer: 1
    },
    {
        question: "Which manager led Arsenal to three Premier League titles?",
        options: ["George Graham", "Unai Emery", "Mikel Arteta", "Arsène Wenger"],
        answer: 3
    },
    {
        question: "What was the name of Arsenal's stadium before moving to the Emirates?",
        options: ["White Hart Lane", "Highbury", "Upton Park", "Stamford Bridge"],
        answer: 1
    },
    {
        question: "Which player scored the winning goal in the 1979 FA Cup Final against Manchester United?",
        options: ["Liam Brady", "Frank Stapleton", "Alan Sunderland", "Pat Rice"],
        answer: 2
    },
    {
        question: "Which current Arsenal player is known as 'Starboy'?",
        options: ["Gabriel Martinelli", "Bukayo Saka", "Emile Smith Rowe", "Eddie Nketiah"],
        answer: 1
    },
    {
        question: "How many times have Arsenal won the FA Cup (record holders)?",
        options: ["12", "13", "14", "15"],
        answer: 2
    },
    {
        question: "Which Frenchman was known as 'Le Professeur'?",
        options: ["Robert Pires", "Sylvain Wiltord", "Arsène Wenger", "Patrick Vieira"],
        answer: 2
    },
    {
        question: "Who scored the dramatic last-minute goal to win the league at Anfield in 1989?",
        options: ["Michael Thomas", "Alan Smith", "Tony Adams", "David Rocastle"],
        answer: 0
    },
    {
        question: "Which goalkeeper holds the record for most clean sheets for Arsenal?",
        options: ["Jens Lehmann", "David Seaman", "Bob Wilson", "Wojciech Szczęsny"],
        answer: 1
    },
    {
        question: "What year was Arsenal Football Club founded?",
        options: ["1886", "1892", "1905", "1913"],
        answer: 0
    },
    {
        question: "Who was the captain of 'The Invincibles'?",
        options: ["Tony Adams", "Thierry Henry", "Patrick Vieira", "Sol Campbell"],
        answer: 2
    },
    {
        question: "Which Arsenal player won the Golden Boot in the 2003-04 Invincibles season?",
        options: ["Robert Pires", "Freddie Ljungberg", "Dennis Bergkamp", "Thierry Henry"],
        answer: 3
    },
    {
        question: "Which team did Arsenal beat in the 2017 FA Cup Final?",
        options: ["Chelsea", "Manchester City", "Aston Villa", "Hull City"],
        answer: 0
    },
    {
        question: "What serves as the emblem on the Arsenal crest?",
        options: ["A Sword", "A Shield", "A Cannon", "A Lion"],
        answer: 2
    }
];

// Export for use in script.js (if using modules) or just global (simple script tag approach)
// Since we used simple script tags, we'll assign to window or just let it be global
window.questions = finalQuestions;
