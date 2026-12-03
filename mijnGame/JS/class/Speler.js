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
        
        // var dx = 0
        // var dy = 0
        if (frameCount % this.snelheid != 0) { 
            return
        }

        //  var dx = this.richtingX * this.stapGrootte;
        //  var dy = this.richtingY * this.stapGrootte;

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

         var dx = this.richtingX * this.stapGrootte;
         var dy = this.richtingY * this.stapGrootte;
       

        var nieuweX = this.spelerOnderdelen[0].x + dx;
        var nieuweY = this.spelerOnderdelen[0].y + dy;

        if (nieuweX < 0 || nieuweX > 700 || nieuweY < 0 || nieuweY > 600) {
            spel.toestand = 'einde'
            return;
        }


     
     
        for (var b = this.spelerOnderdelen.length - 1; b > 0; b--) {
            this.spelerOnderdelen[b].x = this.spelerOnderdelen[b - 1].x;
            this.spelerOnderdelen[b].y = this.spelerOnderdelen[b - 1].y;
        }

        this.spelerOnderdelen[0].x = nieuweX;
        this.spelerOnderdelen[0].y = nieuweY;

       
        // this.spelerOnderdelen.push({x:nieuweX, y:nieuweY});

        
        



        //      if (this.x + dx < 0 || this.x + dx > 700 || 
        //      this.y + dy < 0 || this.y + dy > 600) {
        //     spel.toestand = 'einde';
        // }
        //  else {
        //     this.x += dx 
        //     this.y += dy
        // }

        
     
        // this.x = constrain(this.x, 0, 700);
        // this.y = constrain(this.y, 0, 600);  
    }



    eet() {
        if (this.spelerOnderdelen[0].x == voedsel.x && this.spelerOnderdelen[0].y == voedsel.y) {
            spel.score += 10;
             
            var laatste = this.spelerOnderdelen[this.spelerOnderdelen.length - 1];

            this.spelerOnderdelen.push({ x: laatste.x, y: laatste.y});
           
             voedsel = new Voedsel();
        }
      
    }

    teken() {
        fill('white');
        for (var b = 0;b < this.spelerOnderdelen.length; b++) {
            circle(this.spelerOnderdelen[b].x + 25, this.spelerOnderdelen[b].y + 25, 50);
        }
        
    }


    
   

     

}