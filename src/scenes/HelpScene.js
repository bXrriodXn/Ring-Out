
class HelpScene extends Phaser.Scene {

    constructor() {
        super('HelpScene');
    }

    create() {
        const centerX = this.scale.width / 2;
        const centerY = this.scale.height / 2;

        // Obtener los controles actuales de ambos jugadores
        const controls = loadGameSettings().controls;
        const boltKeys = controls.bolt;
        const rivetKeys = controls.rivet;

         // Fondo del menú
        const fondo = this.add.image(centerX, centerY, 'fondoMenu');
        fondo.setDisplaySize(this.scale.width, this.scale.height);
        fondo.setDepth(-1);

        // Capa oscura semitransparente
        this.add.rectangle(
        centerX,
        centerY,
        this.scale.width,
        this.scale.height,
        0x000000,
        0.5
        ).setDepth(-0.5);

       // Título
        this.add.text(centerX, 50, 'COMO JUGAR', {
            fontFamily: 'Arial',
            fontSize: '46px',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Línea decorativa izquierda
        this.add.rectangle(120, 105, 180, 4, 0x163247, 0.9).setOrigin(0.5);

        // Línea decorativa derecha
        this.add.rectangle(840, 105, 180, 4, 0x163247, 0.9).setOrigin(0.5);

        // Texto objetivo
        this.add.text(
            centerX,
            112,
            'Empuja a tu rival fuera de la arena o contra los pinchos',
            {
                fontFamily: 'Arial',
                fontSize: '20px',
                color: '#d8e3ea'
            }
        ).setOrigin(0.5);

        // Regla principal
        this.add.text(centerX, 155, 'VICRORIA = Primero en ganar 3 rondas', {
            fontFamily: 'Arial',
            fontSize: '24px',
            color: '#ffcc66',
            fontStyle: 'bold'
        }).setOrigin(0.5);


        // Panel Bolt
        // Mejora Visual con Bordes estilo Cyberpunk


        this.add.rectangle(255, 310, 400, 240, 0x263e52, 0.96)
            .setStrokeStyle(3, 0x38caff);

        this.add.rectangle(255, 205, 400, 24, 0x38caff, 0.18)
            .setStrokeStyle(1, 0x38caff);

        // Panel Rivet
        this.add.rectangle(705, 310, 400, 240, 0x263e52, 0.96)
            .setStrokeStyle(3, 0xff5577);

        this.add.rectangle(705, 205, 400, 24, 0xff5577, 0.18)
            .setStrokeStyle(1, 0xff5577);

        // Sprites decorativos
        this.add.sprite(120, 315, 'bolt').setScale(2.1);
        this.add.sprite(570, 315, 'rivet').setScale(2.1);

  
        // Se muestra el control actualizado

        // Mostrar controles con teclas en casillas
        const createControlRows = (keys, textX, keyX, color) => {
            const actions = [
                ['IZQUIERDA', 'left'],
                ['DERECHA', 'right'],
                ['SALTAR', 'jump'],
                ['ATACAR', 'attack'],
                ['PAUSA', 'pause']
            ];

            actions.forEach(([label, action], index) => {
                const y = 245 + index * 37;

                // Nombre de la acción
                this.add.text(textX, y, label, {
                    fontFamily: 'Arial',
                    fontSize: '18px',
                    color: '#d8e3ea',
                    fontStyle: 'bold'
                }).setOrigin(0, 0.5);

                // Casilla de la tecla
                this.add.rectangle(
                    keyX, y, 104, 30, 0x111c2c
                ).setStrokeStyle(2, color);

                // Tecla configurada
                this.add.text(keyX, y, keyLabel(keys[action]), {
                    fontFamily: 'Arial',
                    fontSize: '17px',
                    color: '#ffe5a0',
                    fontStyle: 'bold'
                }).setOrigin(0.5);
            });
        };

        // Columna Bolt
        createControlRows(boltKeys, 205, 379, 0x38caff);

        // Columna Rivet
        createControlRows(rivetKeys, 655, 829, 0xff5577);



        // Botón para volver
        const backButton = this.add.rectangle(
            centerX, 465, 240, 45, 0x263e52
        );

        backButton.setStrokeStyle(2, 0x5aa5ce);

        this.add.text(centerX, 465, 'VOLVER AL MENU', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#ffffff'
        }).setOrigin(0.5);

        backButton.setInteractive({ useHandCursor: true });

        backButton.on('pointerover', () => {
            backButton.setFillStyle(0x3b6481);
        });

        backButton.on('pointerout', () => {
            backButton.setFillStyle(0x263e52);
        });

        backButton.on('pointerdown', () => {
             this.sound.play('sfxBack', { volume: 0.6 });
            this.scene.start('MenuScene');
        });
    }
}
