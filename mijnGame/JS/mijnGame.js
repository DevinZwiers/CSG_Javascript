/*  **********************************************************
    **                 BEGIN klasse Spel                    **
    ********************************************************** */
//     function preload() {
//     banaan = loadImage('images/sprites/banaan/Banaan.jpg');
// }


class Spel {
  constructor() {
    this.level = 0;
    this.score = null;
    this.toestand = null;
    this.tijd = 0;
    this.tijdtimerstart = 0;
  }

  update() {
    if (this.toestand == 'spelen') {
      this.updateTijd();
      speler.beweeg();
      speler.eet();
    }
  }

  nieuwSpel() {
    this.level = 0;
    this.score = 0;
    this.toestand = 'begin';
    
  }

  opnieuwSpelen() {
    this.score = 0;
    this.toestand = 'spelen';
    
    speler.spelerOnderdelen = [{x: 0, y: 300}];
    speler.richtingX = 1;
    speler.richtingY = 0;
    
    
    voedsel = new Voedsel();


    if (this.level == 0) {
     
  }   
    else  if (this.level == 1) {
      raster = new Raster()
    
   // Dit stukje opgezocht op het internet R 31 - 36//
}
  }

  updateTijd() {
    this.tijd = millis();
  }
  


  verwerkInvoer() {
    console.log('key: '+key+'   keyCode: '+keyCode);

    if (this.toestand == 'begin') {
      if (keyCode == 32) {
        this.level = 0;
        this.opnieuwSpelen();
        this.tijdtimerstart = millis();
      }
      if (key == 'l' || key == 'L') {
        this.toestand = 'levels';
      }
    }

    if (this.toestand == 'einde') {
      if (key == 'n') {
        this.opnieuwSpelen();
        this.tijdtimerstart = millis();
      }
    }

    if (this.toestand == 'help') {
      if (keyCode == ESCAPE) {
        this.toestand = 'begin';
      }
    }

    if (this.toestand == 'levels') {
      if (keyCode == 32) {
        this.level = 1;
        this.opnieuwSpelen();
      }
    }
  }

  tekenScorebord() {
    push();
    noStroke();
    fill('#EEEEEE');
    rect(0,0,canvas.width,24);
    fill('black');
    textSize(16);
    textAlign(LEFT);
    text('Score: '+this.score,10,20);

    if (this.level == 0) {
       textSize(16);
      fill('black');
      textAlign(CENTER);
      text('Tijd:  ' + floor((this.tijd - this.tijdtimerstart) / 1000), width / 2, 17);
    }
    pop();
  }

  tekenTekst(tekst,kleur) {
    push();
    textStyle(BOLD);
    fill(kleur);
    textSize(20);
    textAlign(CENTER,CENTER);
    text(tekst,0,0,canvas.width,canvas.height);
    pop();
  }

  tekenBeginScherm() {
    background('#202020');

    fill('#00cc66')
    textSize(50);
    textAlign(CENTER);
    text('Snake', 500, 250);

    fill('white');
    textSize(25);
    text('Druk op spatie om te starten', 500, 400);
    

    fill('white');
    rect(900, 20, 70, 70);
    
    fill('black');
    textSize(25);
    text('?', 935, 62);

    fill('white');
    textSize(20);
    text('Druk op L om naar levels te gaan', 500, 450);
  }

  tekenLevelsScherm() {
    background('#1D3557');

    fill('white');
    textAlign(CENTER);
    textSize(40);
    text('Levels', width / 2, 200);
    textSize(22);
    text('Level 1: Begin', width / 2, 300);
    text('Behaal 500 punten binnen de tijd!', width / 2, 350);

    textSize(18);
    text('Druk op SPATIE om te beginnen', width / 2, 500);
  }



  

  tekenSpeelScherm() {
    background('#c4bfea');

    push();
     
    translate(width/2-raster.aantalKolommen*raster.celGrootte/2, 50);

    speler.teken();
    voedsel.teken();
    raster.teken();

    pop();

    this.tekenScorebord();
  }

  

  tekenVerliesScherm() {
    background('#B50016');
    
    fill('white');
    rect(400, 20, 200, 50);

    fill('black');
    textSize(20);
    text('Terug naar begin', 500, 52);

    this.tekenTekst('Je hebt verloren!\nJe score: '+this.score+'.\n\nDruk op n om een nieuw spel te starten','white');
  }

  tekenHelpscherm() {
    background('#aa2626');
  }

  

  teken() {
    if (this.toestand == 'begin') {
      this.tekenBeginScherm();
    }
    if (this.toestand == 'help') {
        this.tekenHelpscherm();
    }
    if (this.toestand == 'spelen') {
      this.tekenSpeelScherm();
    }
    if (this.toestand == 'einde') {
      this.tekenVerliesScherm();
    }
    if (this.toestand == 'levels') {
      this.tekenLevelsScherm();
    }
  }
}

/*  **********************************************************
    **      EINDE klasse Spel      BEGIN hoofdprogramma     **
    ********************************************************** */


function setup() {
  frameRate(60);

  canvas = createCanvas(1000,750);
  canvas.parent('processing');

  spel = new Spel();
  raster = new Raster(13,15);
  speler = new Speler();
  voedsel = new Voedsel();
  

  speler.stapGrootte = 1*raster.celGrootte;

  spel.nieuwSpel();
  spel.teken();
}

function keyPressed() {
  spel.verwerkInvoer(); 
}

function mousePressed() {
  if (spel.toestand == 'begin') {
    if (mouseX > 900 && mouseX < 970 && mouseY > 20 && mouseY < 90) {
      spel.toestand = 'help';
    }
  }

  if (spel.toestand == 'einde') {
    if (mouseX > 400 && mouseX < 600 && mouseY > 20 && mouseY < 70) {
      spel.toestand = 'begin';
    }
  }
}

function draw() { 
  spel.update();
  spel.teken();

  // if (spel.toestand == 'spelen') {
  //   background('#c4bfea');

  //   push();

  //   translate(width/2-raster.aantalKolommen*raster.celGrootte/2, 50);
    
  //   speler.beweeg();
  //   voedsel.teken();
  //   raster.teken();
  //   speler.teken();
  //   speler.eet();
  //   pop();

  //   spel.tekenScorebord();
    
  // }
}






/*  **********************************************************
    **               EINDE hoofdprogramma                   **
    ********************************************************** */
