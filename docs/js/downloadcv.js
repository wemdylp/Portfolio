
    document.getElementById('downloadCV').addEventListener('click', function() {
        const link = document.createElement('a');
        link.href = './images/Wendy-Pesimo-Resume.pdf'; 
        link.download = 'Wendy-Pesimo-Resume.pdf'; //file name
        link.click(); // triggers the download
    });

