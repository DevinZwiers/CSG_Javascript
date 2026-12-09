class Speler {
    constructor() {
    this.snelheid = 10;
    this.stapGrootte = 50;
    this.spelerOnderdelen = [];
    this.spelerOnderdelen.push({x:0, y:300});
    this.richtingX = 1;
    this.richtingY  = 0;

    }

    beweeg() {
        
        if (frameCount % this.snelheid != 0) { 
            return
        }

         var dx = this.richtingX * this.stapGrootte;
         var dy = this.richtingY * this.stapGrootte;
       

        var nieuweX = this.spelerOnderdelen[0].x + dx;
        var nieuweY = this.spelerOnderdelen[0].y + dy;

        for (var b = 1; b < this.spelerOnderdelen.length; b++) {
            if (nieuweX == this.spelerOnderdelen[b].x && nieuweY == this.spelerOnderdelen[b].y) {
                spel.toestand = 'einde';
                return;
            }
        }


        if (spel.level == 0) {
            if (nieuweX < 0 || nieuweX > 700 || nieuweY < 0 || nieuweY > 600) {
            spel.toestand = 'einde'
            return;
        }
    }

        if (spel.level == 1) {
            if (nieuweX < 0 || nieuweX > 450 || nieuweY < 0 || nieuweY > 400) {
            spel.toestand = 'einde';
            return;
          } 
     }  

        if (spel.level == 2) {
            if (nieuweX < 0 || nieuweX > 600 || nieuweY < 0 || nieuweY > 600) {
            spel.toestand = 'einde';
            return;
          } 
     }  


        if (spel.level == 3) {
            if (nieuweX < 0 || nieuweX > 700 || nieuweY < 0 || nieuweY > 600) {
            spel.toestand = 'einde';
            return;
          } 
     }  

     
     
        for (var b = this.spelerOnderdelen.length - 1; b > 0; b--) {
            this.spelerOnderdelen[b].x = this.spelerOnderdelen[b - 1].x;
            this.spelerOnderdelen[b].y = this.spelerOnderdelen[b - 1].y;
        }

        this.spelerOnderdelen[0].x = nieuweX;
        this.spelerOnderdelen[0].y = nieuweY;

          
    }



    eet() {
        if (this.spelerOnderdelen[0].x == voedsel.x && this.spelerOnderdelen[0].y == voedsel.y) {
            spel.score += 250;
             
            var laatste = this.spelerOnderdelen[this.spelerOnderdelen.length - 1];

            this.spelerOnderdelen.push({ x: laatste.x, y: laatste.y});
           
             voedsel = new Voedsel();
        }
        
        if  (spel.level == 0 || spel.level == 1) {
           if (this.spelerOnderdelen[0].x == giftig.x && this.spelerOnderdelen[0].y == giftig.y) {
            spel.score -= 10;
             
            var laatste = this.spelerOnderdelen[this.spelerOnderdelen.length - 1];

            this.spelerOnderdelen.push({ x: laatste.x, y: laatste.y});
           
            giftig = new Giftig();
        }
    }

    if (spel.level == 2 || spel.level == 3) {
         for (var g = 0; g < giftig.length; g++) {
             if (this.spelerOnderdelen[0].x == giftig[g].x && this.spelerOnderdelen[0].y == giftig[g].y) {    
            spel.score -= 10;

            var laatste = this.spelerOnderdelen[this.spelerOnderdelen.length - 1];

            this.spelerOnderdelen.push({x: laatste.x, y: laatste.y});

            giftig[g] = new Giftig();
        }
    }
}

        if (spel.score < 0) {
            spel.toestand = 'einde';
            return;
        }
    }

    teken() {
        fill('white');
        for (var b = 0;b < this.spelerOnderdelen.length; b++) {
            
            var x = this.spelerOnderdelen[b].x;
            var y = this.spelerOnderdelen[b].y; 
            
            if (b == 0) {
            fill('#baff39');
            circle(x + 25, y + 25, 50);

            fill('black');
            circle(x + 15, y + 15, 7);
            circle(x + 35, y + 15, 7);
        }
        else {
            fill('#baff39');
            circle(x + 25, y + 25, 50);
        }
        }
        
    }

    verwerkRichting() {
        if (keyCode == 37) {
            this.richtingX = -1;
            this.richtingY = 0; 
        }
        if (keyCode == 39) {
            this.richtingX = 1;
            this.richtingY = 0;  
        }
        if (keyCode == 38) {
            this.richtingX = 0;
            this.richtingY = -1;  
        }
        if (keyCode == 40) {
            this.richtingX = 0;
            this.richtingY = 1; 
        }
    }

    
   

     

}