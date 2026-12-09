/*  **********************************************************
    **                 BEGIN klasse Spel                    **
    ********************************************************** */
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

    if (this.level == 1 && this.score >= 250) {
      this.toestand = 'levelVoltooid';
     }  

     if (this.level == 2 && this.score >= 400) {
      this.toestand = 'levelVoltooid2';
     }

     if (this.level == 3 && this.score >= 500) {
      this.toestand = 'gewonnen';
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

    if  (this.level == 0) {
      raster = new Raster(13,15);
      
    }
    
    if (this.level == 1) {
      this.level1 = new Level1();
      speler.snelheid = this.level1.snelheid;
      raster = this.level1.raster;
      raster.celGrootte = this.level1.celgrootte;
  }

  if (this.level == 2) {
    this.level2 = new Level2();
    speler.snelheid = this.level2.snelheid;
    raster = this.level2.raster;
    raster.celGrootte = this.level2.celgrootte;
  }

  if (this.level == 3) {
    this.level3 = new Level3();
    speler.snelheid = this.level3.snelheid;
    raster = this.level3.raster;
    raster.celGrootte = this.level3.celgrootte;
  }

    voedsel = new Voedsel();

    if (this.level > 1) {
      giftig = [];

      for (var g = 0; g < 7; g++) {
          giftig.push(new Giftig()); }
      
     } else {
        giftig = new Giftig();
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
      if (this.level == 0) {
        if (key == 'n') {
          this.opnieuwSpelen();
          this.tijdtimerstart = millis();
      }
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
    fill('#183d2c');
    rect(0, 0, width, 45);

    fill('#24543b');
    rect(15, 5, 200, 35, 8);

    fill('#BAFF39');
    textSize(17);
    textStyle(BOLD);
    textAlign(LEFT, CENTER);
    text('★ SCORE: ' + this.score, 28, 22);

    fill('white');
    textAlign(CENTER);
    text('LEVEL ' + this.level, width / 2, 22);
   

    if (this.level == 0) {
      fill('#24543b');
      rect(785, 5, 200, 35, 8);

      fill('#baff39');
      textAlign(RIGHT, CENTER);
      text('◷ Tijd:  ' + floor((this.tijd - this.tijdtimerstart) / 1000) + 'sec', 972, 22);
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
    background('#101C18');

    noStroke();
    fill('#183d2c');
    circle(100, 100, 220);
    circle(900, 650, 280);

    fill('#24543b');
    rect(80, 550, 35, 35, 6);
    rect(850, 130, 35, 35, 6);
    rect(780, 600, 20, 20, 4);

    fill('#baff39');
    circle(245, 205, 100);
    
    fill('black');
    circle(225, 190, 11);
    circle(265, 190, 11);

    fill('#baff39');
    circle(745, 205, 100);
    
    fill('black');
    circle(725, 190, 11);
    circle(765, 190, 11);

    textAlign(CENTER);
    textStyle(BOLD);
    textSize(75);
    fill('#00cc66');
    text('SNAKE', width / 2, 150);

    fill('#baff39');
    rect(350, 400, 300, 65, 14);
    
    textStyle(BOLD);
    textSize(20);
    fill('black');
    text('Druk op spatie om te starten', width / 2, 432.5);

    fill('#baff39');
    rect(340, 515, 320, 65, 14);

    textStyle(BOLD);
    textSize(20);
    fill('black');
    text('Druk op L om naar levels te gaan', width / 2, 547.5);

    fill('white');
    rect(900, 20, 70, 70, 10);

    fill('black');
    textStyle(BOLD);
    textSize(25);
    text('?', 935, 62);
  }

  tekenLevelsScherm() {
    background('#101c18');

    noStroke();
    fill('#183d2c');
    circle(100, 100, 220);
    circle(900, 650, 280);

    fill('#24543b');
    rect(80, 550, 35, 35, 6);
    rect(850, 130, 35, 35, 6);
    rect(780, 600, 20, 20, 4);

    textAlign(CENTER);
    textSize(BOLD);
    textSize(55);
    fill('#baff39');
    text('Levels', width / 2, 200);

    fill('#24543b');
    rect(200, 260, 600, 90, 15);

    fill('white');
    textSize(17);
    textStyle(NORMAL);
    text('Level 1:', width / 2, 300);
    text('Begin met spelen - verzamel een score van 250', width / 2, 350);

    textSize(18);
    text('Druk op SPATIE om te beginnen', width / 2, 500);
  }

  tekenSpeelScherm() {
    background('#0d5e0a');

    if (this.level == 1) {
      this.level1.teken();
    } 
    
    else if (this.level == 2) {
      this.level2.teken();
    }

    else if (this.level == 3) {
      this.level3.teken();
    }
    
    else {
    push();
     
    translate(width/2-raster.aantalKolommen*raster.celGrootte/2, 50);

    speler.teken();
    voedsel.teken();
    raster.teken();
    giftig.teken();
    
    pop();
    }

    this.tekenScorebord();
  }

  tekenVerliesScherm() {
    background('#151515');

    textAlign(CENTER);
    textSize(65);
    textStyle(BOLD);
    fill('#ff3333');
    text('GAME OVER', width / 2, 180);

    textSize(25);
    fill('white');
    textStyle(NORMAL);
    text('Je score: ' + this.score, width / 2, 280);
   
    textSize(18);
    fill('#aaaaaa');
    text('Helaas! Probeer het nog een keer.', width / 2, 340);   
    
    fill('#baff39');
    rect(250, 450, 210, 70, 12);

    fill('black');
    textSize(20);
    textStyle(BOLD);
    text('OPNIEUW', 355, 485);

    fill('#333333');
    rect(540, 450, 210, 70, 12);

    fill('white');
    text('BEGINMENU', 645, 485);

    textSize(15);
    fill('#888888');
    text('SNAKE', width / 2, 620);
  }

  tekenHelpscherm() {
    background('#101c18');

    noStroke();
    fill('#183d2c');
    circle(80, 650, 200);
    circle(930, 100, 220);

    textAlign(CENTER);
    textStyle(BOLD);
    textSize(60);
    fill('#baff39');
    text('Hoe speel je', width / 2, 110);

    fill('#24543b');
    rect(150, 345, 700, 145, 15);

    fill('#baff39');
    textStyle(BOLD);
    textSize(25);
    text('BESTURING', width / 2, 385);

    fill('white');
    textStyle(NORMAL);
    textSize(19);
    text('↑ Omhoog    ↓ Omlaag', width / 2, 425);
    text('← Links     → Rechts', width / 2, 460);

    fill('#24543b');
    rect(150, 515, 700, 105, 15);

    fill('#baff39');
    textStyle(BOLD);
    textSize(25);
    text('LEVELS', width / 2, 550);

    fill('white');
    textStyle(NORMAL);
    textSize(18);
    text('Er zijn 3 levels die steeds moeilijker worden', width / 2, 590);

    fill('#baff39');
    textStyle(BOLD);
    textSize(20);
    text('DRUK OP ESC OM TERUG TE GAAN', width / 2, 690);

  }

  tekenLevelVoltooid() {
    background('#101c18');

    textAlign(CENTER, CENTER);
    fill('#baff39');
    textSize(65);
    textStyle(BOLD);
    text('LEVEL 1 VOLTOOID!', width / 2, 200);
  
    fill('white');
    textSize(27);
    textStyle(NORMAL);
    text('Lekker bezig!', width / 2, 300);

    fill('#baff39');
    textSize(22);
    text('Je een score van 250 punten behaald!', width / 2, 350);

    fill('#aaaaaa');
    textSize(18);
    text('Klik op VERDER om naar het volgende level te gaan', 500, 420);

    fill('#00cc66');
    rect(400, 500, 200, 60, 12);

    fill('#101c18');
    textStyle(BOLD);
    textSize(23);
    text('VERDER', 500 ,530);
  }

  tekenLevelVoltooid2() {
    background('#101c18');
   
    textAlign(CENTER, CENTER);
    fill('#baff39');
    textSize(65);
    textStyle(BOLD);
    text('LEVEL 2 VOLTOOID!', width / 2, 200);
  
    fill('white');
    textSize(27);
    textStyle(NORMAL);
    text('Lekker bezig!', width / 2, 300);

    fill('#baff39');
    textSize(22);
    text('Je een score van 400 punten behaald!', width / 2, 350);

    fill('#aaaaaa');
    textSize(18);
    text('Klik op VERDER om naar het laatste level te gaan', 500, 420);

    fill('#00cc66');
    rect(400, 500, 200, 60, 12);

    fill('#101c18');
    textStyle(BOLD);
    textSize(23);
    text('VERDER', 500 ,530);
  }

  tekenGewonnenScherm() {
    background('#101c18');

    textAlign(CENTER, CENTER);
    fill('#baff39');
    textSize(65);
    textStyle(BOLD);
    text('Gewonnen!', width / 2, 200);
  
    fill('white');
    textSize(27);
    textStyle(NORMAL);
    text('Lekker bezig!', width / 2, 300);

    fill('#baff39');
    textSize(22);
    text('Je hebt de levels uitgespeeld!!!', width / 2, 350);

    fill('#00cc66');
    rect(250, 450, 210, 70, 12);

     fill('#00cc66');
    rect(540, 450, 210, 70, 12);


    fill('#101c18');
    textStyle(BOLD);
    textSize(23);
    text('OPNIEUW SPELEN', 355 ,485);

    fill('#101c18');
    textStyle(BOLD);
    textSize(23);
    text('STOPPEN', 645 ,485);
    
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
    if (this.toestand == 'levelVoltooid') {
      this.tekenLevelVoltooid();
    }
    if (this.toestand == 'levelVoltooid2') {
      this.tekenLevelVoltooid2();
    }
    if (this.toestand == 'gewonnen') {
      this.tekenGewonnenScherm();
    }
      
  }
}

/*  **********************************************************
    **      EINDE klasse Spel      BEGIN hoofdprogramma     **
    ********************************************************** */
  var voedselPlaatje;
  var giftigPlaatje;

function preload() {
  voedselPlaatje = loadImage("images/Appel.png");
  giftigPlaatje = loadImage("images/VerrotteAppel.png");
}

  function setup() {
  frameRate(60);

  canvas = createCanvas(1000,750);
  canvas.parent('processing');

  spel = new Spel();
  raster = new Raster(13,15);
  speler = new Speler();
  voedsel = new Voedsel();
  giftig = new Giftig();
  
  speler.stapGrootte = 1*raster.celGrootte;

  spel.nieuwSpel();
  spel.teken();
}



function keyPressed() {
  spel.verwerkInvoer();
  
  if (spel.toestand == 'spelen') {
    speler.verwerkRichting();
  }
}

function mousePressed() {
  if (spel.toestand == 'begin') {
    if (mouseX > 900 && mouseX < 970 && mouseY > 20 && mouseY < 90) {
      spel.toestand = 'help';
    }
  }

  if (spel.toestand == 'einde') {
    if (mouseX > 250 && mouseX < 460 && mouseY > 450 && mouseY < 520) {
      spel.opnieuwSpelen();
      return;
    }
  

  if (mouseX > 540 && mouseX < 750 && mouseY > 450 && mouseY < 520) {
    spel.toestand = 'begin';
    spel.level = 0;
  }
}

  if (spel.toestand == 'levelVoltooid') {
    if (mouseX > 400 && mouseX < 600 && mouseY > 500 && mouseY < 560) {
      spel.level = 2;
      spel.opnieuwSpelen();
    }
  }

  if (spel.toestand == 'levelVoltooid2') {
    if (mouseX > 400 && mouseX < 600 && mouseY > 500 && mouseY < 560) {
      spel.level = 3;
      spel.opnieuwSpelen();
    }
  }

  if (spel.toestand == 'gewonnen') {
     if (mouseX > 250 && mouseX < 460 && mouseY > 450 && mouseY < 520) {
      spel.level = 1;
      spel.opnieuwSpelen();
  }
}
  if (spel.toestand == 'gewonnen') {
    if (mouseX > 540 && mouseX < 750 && mouseY > 450 && mouseY < 520) {
      spel.toestand = 'begin';
      spel.level = 0;
  }
 }
}

function draw() { 
  spel.update();
  spel.teken();
}

/*  **********************************************************
    **               EINDE hoofdprogramma                   **
    ********************************************************** */
