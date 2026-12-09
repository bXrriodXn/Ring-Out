
class ResultsScene extends Phaser.Scene {

    constructor() {
        super('ResultsScene');
    }

    init(data) {
        this.winner = data.winner;
        this.scores = data.scores;
    }

    create() {
        const centerX = this.scale.width / 2;
        const winnerColor = this.winner === 'bolt' ? '#38caff' : '#ff5577';
        const winnerColorHex = this.winner === 'bolt'? 0x38caff : 0xff5577;


        // Fondo del menú principal
        const fondo = this.add.image(
            centerX,
            this.scale.height / 2,
            'fondoMenu'
        );

        fondo.setDisplaySize(this.scale.width, this.scale.height);
        fondo.setDepth(-2);

        // Capa oscura para mejorar la legibilidad
        this.add.rectangle(
            centerX,
            this.scale.height / 2,
            this.scale.width,
            this.scale.height,
            0x000000,
            0.25
        ).setDepth(-1);

        // Titulo
        this.add.text(centerX, 75, 'FIN DE LA PARTIDA', {
            fontFamily: 'Arial',
            fontSize: '36px',
            color: '#ffffff'
        }).setOrigin(0.5);

        // Panel central
        // Marco exterior con brillo del ganador
        this.add.rectangle(
            centerX, 285, 656, 302, winnerColorHex, 0.12
        ).setStrokeStyle(5, winnerColorHex);

        // Panel interior
        this.add.rectangle(
            centerX, 285, 640, 286, 0x263e52, 0.97
        ).setStrokeStyle(2, winnerColorHex);

        // Franja superior decorativa
        this.add.rectangle(
            centerX, 153, 640, 16, winnerColorHex, 0.22
        );

        // Separador entre victoria y marcador
        this.add.rectangle(
            centerX, 253, 210, 2, winnerColorHex, 0.65
        );

        // Ganador
        this.add.text(centerX, 220, `VICTORIA DE ${this.winner.toUpperCase()}`, {
            fontFamily: 'Arial',
            fontSize: '32px',
            color: winnerColor,
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Marcador definitivo
       // Etiqueta pequeña
        this.add.text(centerX, 285, 'MARCADOR FINAL', {
            fontFamily: 'Arial',
            fontSize: '16px',
            color: '#d8e3ea'
        }).setOrigin(0.5);

        // Marcador definitivo
        this.add.text(
            centerX, 325,
            `${this.scores.bolt}  -  ${this.scores.rivet}`,
            {
                fontFamily: 'Arial',
                fontSize: '42px',
                color: '#ffffff',
                fontStyle: 'bold'
            }
        ).setOrigin(0.5);

        // Personajes
        const bolt = this.add.sprite(240, 310, 'bolt').setScale(1.5);
        const rivet = this.add.sprite(720, 310, 'rivet').setScale(1.5);

        rivet.setFlipX(true);

        // Ganador animado y perdedor con muerte estática
        if (this.winner === 'bolt') {
            bolt.play('bolt-idle');
            rivet.setFrame(33);
            rivet.setAngle(90);
            rivet.y += 15; // Si pierde Rivet

        } else {
            rivet.play('rivet-idle');
            bolt.setFrame(33);
            bolt.setAngle(-90);
            bolt.y += 15;  // Si pierde Bolt
        }

        // Corona del ganador
        
        // Corona del ganador con glow y flotación
        const winnerSprite = this.winner === 'bolt' ? bolt : rivet;
        const crownFrame = this.winner === 'bolt' ? 0 : 1;
        const glowColor = this.winner === 'bolt' ? 0x38caff : 0xff5577;

        const crownGroup = this.add.container(
            winnerSprite.x,
            winnerSprite.y - 77
        ).setDepth(10);

        // Resplandor dorado detrás de la corona
        const glow = this.add.circle(
            0, 0, 28, glowColor, 0.25
        ).setScale(1.5);

        const crown = this.add.sprite(
            0, 0, 'crowns', crownFrame
        );

        crownGroup.add([glow, crown]);

        // Latido del resplandor
        this.tweens.add({
            targets: glow,
            scale: 1.1,
            alpha: 0.42,
            duration: 850,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });

        // Movimiento flotante de la corona y el glow
        this.tweens.add({
            targets: crownGroup,
            y: crownGroup.y - 7,
            duration: 1100,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });



        // Botones de navegación
        const createButton = (x, frame, text, target) => {
            const button = this.add.sprite(x, 445, 'navButtons', frame)
                .setScale(2)
                .setInteractive({ useHandCursor: true });

            // Efecto hover
            button.on('pointerover', () => {
                button.setFrame(frame + 1);
            });

            button.on('pointerout', () => {
                button.setFrame(frame);
            });

            // Texto debajo del botón
            this.add.text(x, 495, text, {
                fontFamily: 'Arial',
                fontSize: '17px',
                color: '#ffffff',
                fontStyle: 'bold'
            }).setOrigin(0.5);

            // Acción
            button.on('pointerdown', () => {
                const sound = target === 'MenuScene'
                    ? 'sfxBack'
                    : 'sfxClick';

                this.sound.play(sound, { volume: 0.6 });
                this.scene.start(target);
            });
        };

        // Amarillo: revancha
        createButton(330, 2, 'REVANCHA', 'GameScene');

        // Azul: menú principal
        createButton(630, 4, 'MENU PRINCIPAL', 'MenuScene');


       
    }
}
