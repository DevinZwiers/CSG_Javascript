class Level3 {
    constructor() {
    this.raster = new Raster(13, 15);    
    this.snelheid = 8;
    this.celgrootte = 50;
    }


   teken() {
    push();

    translate(width/2-this.raster.aantalKolommen*this.raster.celGrootte/2, height/2-this.raster.aantalRijen*this.raster.celGrootte/2);

    this.raster.teken();
    speler.teken();
    voedsel.teken();
    
    for (var g = 0; g < giftig.length; g++) {
        giftig[g].teken();
    }
    pop();
   } 


}