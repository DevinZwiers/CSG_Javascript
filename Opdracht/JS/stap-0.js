/*  **********************************************************
    **                 BEGIN klasse Spel                    **
    ********************************************************** */


class Spel {
  constructor() {
    this.level = null;
    this.score = null;
    this.toestand = null;
  }

  nieuwSpel() {
    this.level = 1;
    this.score = 0;
    this.toestand = 'begin';
  }

  verwerkInvoer() {
    console.log('key: '+key+'   keyCode: '+keyCode);
    if (this.toestand == 'begin') {
      if (keyCode == 32) {
        this.toestand = 'spelen'
      }
    }

    if (this.toestand == 'spelen') {
      if (keyCode == 86) {
        this.toestand = 'levelGehaald'
      }
    }
    // hier komt de code die bepaalt wat er gebeurt als je een toets indrukt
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
    background('#e4510e');
    this.tekenTekst('Klaar voor het spel?\nDruk spatie om te starten','black');
  }

   tekenSpeelScherm() {
    background('#0e95e4');
    this.tekenTekst('Dit is level 1.\nDruk V om naar het volgende level te gaan','black');
   }

   tekenTussenScherm() {
    background('#1c4f6d');
    this.tekenTekst('Klaar voor het volgende level?\nDruk spatie om te starten.','black');
   }

 

  teken() {
    if (this.toestand == 'begin') {
      this.tekenBeginScherm();
    }
    if (this.toestand == 'spelen') {
      this.tekenSpeelScherm();
    }
    if (this.toestand == 'levelGehaald') {
      this.tekenTussenScherm();
    }

  }
}

/*  **********************************************************
    **      EINDE klasse Spel      BEGIN hoofdprogramma     **
    ********************************************************** */


function setup() {
  canvas = createCanvas(450,450);
  canvas.parent('processing');
  spel = new Spel();
  spel.nieuwSpel();
  spel.teken();
}

function keyPressed() {
  spel.verwerkInvoer();
  spel.teken();
}

/*  **********************************************************
    **               EINDE hoofdprogramma                   **
    ********************************************************** */
