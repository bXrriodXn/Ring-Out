
class BootScene extends Phaser.Scene {

    constructor() {
        super('BootScene');
    }
    // es uno de los métodos principales del ciclo de vida de Phaser. Permite 
    // cargar recursos antes de crear los objetos de una escena.
    preload() {

    // Efectos de sonido
    this.load.audio('sfxClick', 'assets/audio/sfx/click.mp3');
    this.load.audio('sfxHit', 'assets/audio/sfx/hit.mp3');
    this.load.audio('sfxBack', 'assets/audio/sfx/back.mp3');

    // Música
    this.load.audio('musicMenu', 'assets/audio/music/menu.mp3');
    this.load.audio('musicGame', 'assets/audio/music/battle.mp3');

    this.load.image('logo', 'img/logo_pixel.png');
    this.load.image('plataformaIzq', 'assets/sprites/plataforma_izquierda.png');
    this.load.image('plataformaDrch', 'assets/sprites/plataforma_derecha.png');
    
    // Fondo del menú principal
    this.load.image('fondoMenu', 'assets/backgrounds/fondoMenu.png');
    this.load.image('bgTraining', 'assets/backgrounds/fondoEntrenamiento.png');
    this.load.image('bgPasarela', 'assets/backgrounds/fondoPasarela.png');

       this.load.spritesheet('bolt', 'assets/sprites/bolt.png', {
            frameWidth: 64,
            frameHeight: 64
        });

        this.load.spritesheet('rivet', 'assets/sprites/rivet.png', {
            frameWidth: 64,
            frameHeight: 64
        });

        // Imágenes de los botones del menú principal
    this.load.image('botonLocal', 'assets/sprites/botonLocal.png');
    this.load.image('botonOnline', 'assets/sprites/botonOnline.png');
    this.load.image('botonSettings', 'assets/sprites/botonSettings.png');
    this.load.image('botonHelp', 'assets/sprites/botonHelp.png');
    this.load.image('botonCredits', 'assets/sprites/botonCredits.png');
        
        // Sprites de armas
    this.load.image('weapon_gloves', 'assets/sprites/weapon_gloves.png');
    this.load.image('weapon_sword', 'assets/sprites/weapon_sword.png');
    this.load.image('weapon_spear', 'assets/sprites/weapon_spear.png');
    this.load.image('weapon_hammer', 'assets/sprites/weapon_hammer.png');

    this.load.spritesheet('roundMarkers', 'assets/sprites/rondas_120x40.png', {
        frameWidth: 40,
        frameHeight: 40
    });

    this.load.image('hudBolt', 'assets/sprites/hud_bolt_base_276x146.png');
    this.load.image('hudRivet', 'assets/sprites/hud_rivet_base_276x146.png');


    // Plataformas 3x1
    this.load.spritesheet('pasarelaTiles',
        'assets/tiles/ringout_pasarela.png',
        { frameWidth: 16, frameHeight: 16 }
    );

    //Plataformas pequeñas 1x1
    this.load.image('pasarelaSingle',
        'assets/tiles/ringout_pasarelaSingle.png'
    );

    this.load.spritesheet('rondas', 'assets/sprites/rondas.png', {
        frameWidth: 130,
        frameHeight: 34
    });

    this.load.spritesheet('navButtons', 'assets/sprites/botonesNavegacion.png', {
        frameWidth: 44,
        frameHeight: 28
    });
    
    this.load.spritesheet('crowns','assets/sprites/coronas.png',
    {
        frameWidth: 64,
        frameHeight: 64
    }
    );

}


    create() {
    
    // Esto permite recuperar el volumen almacenado 
    // cuando arrancamos el juego.    
    this.sound.volume = loadGameSettings().volume;
     
        
    // Registrar las animaciones de ambos robots
     registerRobotAnimations(this, 'bolt');
        registerRobotAnimations(this, 'rivet');

    // Pasar al menú principal
    this.scene.start('MenuScene');
    
   
    
    }
}
