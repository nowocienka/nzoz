
    var elzapraszamy  = document.getElementById('zapraszamy');
    var elpacjent  = document.getElementById('pacjent');
    var elaktualnosci  = document.getElementById('aktualnosci');
    var elbadanie  = document.getElementById('badanie');
    var elkontakt  = document.getElementById('kontakt');
    var elmapka = document.getElementById('mapka');

    var elzapraszamyFooter = document.getElementById('zapraszamy-');
    var elaktualnosciFooter = document.getElementById('aktualnosci-');
    var elkontaktFooter = document.getElementById('kontakt-');

    var elkontaktLeft = document.getElementById('kontakt-m');


    elzapraszamy.addEventListener('click',changeDisplay,false);
    elpacjent.addEventListener('click',changeDisplay,false);
    elaktualnosci.addEventListener('click',changeDisplay,false);
    elbadanie.addEventListener('click',changeDisplay,false);
    elkontakt.addEventListener('click',changeDisplay,false);
    elmapka.addEventListener('click',changeDisplay,false);

    elzapraszamyFooter.addEventListener('click',changeDisplayFooter,false);
    elaktualnosciFooter.addEventListener('click',changeDisplayFooter,false);
    elkontaktFooter.addEventListener('click',changeDisplayFooter,false);

    elkontaktLeft.addEventListener('click',changeDisplayLeft,false);


    function changeDisplay(){
        var activeEl = document.getElementsByClassName('module-active');
        activeEl[0].className = 'module';
       document.getElementById(this.id+'-module').className = 'module-active';

    }

    function changeDisplayFooter() {
        var activeEl = document.getElementsByClassName('module-active');
        activeEl[0].className = 'module';
        document.getElementById(this.id+'module').className = 'module-active';

    }

    function changeDisplayLeft() {
        var activeEl = document.getElementsByClassName('module-active');
        activeEl[0].className = 'module';
        document.getElementById(this.id+'odule').className = 'module-active';

    }
