<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My Portfolio</title>
    <link rel="stylesheet" href="{{ url_for('static', filename='css/style.css') }}">
    <script defer src="{{ url_for('static', filename='js/main.js') }}"></script>
</head>
<body>

<header>
    <img src="{{ url_for('static', filename='images/profile.jpg') }}" alt="Profile">
    <h1>Your Name</h1>
    <p>HTML5 | CSS | JavaScript | Flask Developer</p>
</header>

<section id="about">
    <h2>About Me</h2>
    <p>
        I am a web developer skilled in HTML5, CSS, JavaScript, and Flask.
        I create responsive and dynamic web applications.
    </p>
</section>

<section id="skills">
    <h2>Skills</h2>
    <ul>
        <li>HTML5</li>
        <li>CSS3</li>
        <li>JavaScript</li>
        <li>Flask (Python)</li>
    </ul>
</section>

<section id="projects">
    <h2>Projects</h2>
    <div class="project">
        <h3>Portfolio Website</h3>
        <p>Personal portfolio built using Flask and modern web technologies.</p>
    </div>
</section>

<footer>
    <p>© 2026 Your Name</p>
</footer>

</body>
</html>
