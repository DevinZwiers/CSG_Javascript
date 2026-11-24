/*  **********************************************************
    **                 BEGIN klasse Spel                    **
    ********************************************************** */


class Spel {
  constructor() {
    this.level = null;
    this.score = null;
    this.toestand = null;
    this.gewonnen = null;
  }

  nieuwSpel() {
    this.level = 1;
    this.score = 0;
    this.toestand = 'begin';
    this.gewonnen = false;
  }

  volgendeLevel() {
    this.level++;
    this.toestand = 'spelen';
  }

  verwerkInvoer() {
    console.log('key: '+key+'   keyCode: '+keyCode);

    if (this.toestand == 'begin') {
      // Spatie
      if (keyCode == 32) {
        this.toestand = 'spelen';
      }
    }

    if (this.toestand == 'spelen') {
      if (key == 'v') {
        this.score += round(random(1,10));
        this.toestand = 'levelGehaald';
      }

      if (key == 'w') {
        this.gewonnen = true;
        this.toestand = 'einde';
      }

      if (key == 'l') {
        this.gewonnen = false;
        this.toestand = 'einde';
      }
    }

    if (this.toestand == 'levelGehaald') {
      // Spatie
      if (keyCode == 32) {
        this.volgendeLevel();
      }
    }

    if (this.toestand == 'einde') {
      if (key == 'n') {
        this.nieuwSpel();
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
    textAlign(RIGHT);
    text('❤ ❤ ❤ ❤ ❤',canvas.width - 10,20);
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
    this.tekenTekst('Snake', 500, 250);

    fill('white');
    textSize(25);
    text('Druk op spatie om te starten', 500, 400);
    

    fill('white');
    rect(900, 20, 70, 70);
    
    fill('black');
    textSize(25);
    text('?', 935, 62);
  }




  tekenLevelScherm() {
    background('#ba087d');
    this.tekenScorebord();
    this.tekenTekst('Klaar voor het volgende level?\nDruk spatie om te starten','white');
  }

  tekenSpeelScherm() {
    background('#c4bfea');
    this.tekenScorebord();
    speler.teken();
  }

  tekenWinScherm() {
    background('#198B26');
    this.tekenTekst('Je hebt gewonnen!\nJe score: '+this.score+'.\n\nDruk op n om een nieuw spel te starten','white');
  }

  tekenVerliesScherm() {
    background('#B50016');
    this.tekenTekst('Je hebt verloren!\nJe score: '+this.score+'.\n\nDruk op n om een nieuw spel te starten','white');
  }

  tekenEindScherm() {
    if (this.gewonnen) {
      this.tekenWinScherm();
    }
    else {
      this.tekenVerliesScherm();
    }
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
    if (this.toestand == 'levelGehaald') {
      this.tekenLevelScherm();
    }
    if (this.toestand == 'einde') {
      this.tekenEindScherm();
    }
  }
}

/*  **********************************************************
    **      EINDE klasse Spel      BEGIN hoofdprogramma     **
    ********************************************************** */


function setup() {
  canvas = createCanvas(1000,750);
  canvas.parent('processing');
  spel = new Spel();
  speler = new Speler();
  spel.nieuwSpel();
  spel.teken();
}

function keyPressed() {
  spel.verwerkInvoer();
  spel.teken();
}

function draw() {
  if (spel.toestand == 'spelen') {
    background('#c4bfea');
    spel.tekenScorebord();

    speler.beweeg();
    speler.teken();
  }
}

/*  **********************************************************
    **               EINDE hoofdprogramma                   **
    ********************************************************** */
