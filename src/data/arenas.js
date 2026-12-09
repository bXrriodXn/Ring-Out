

const ARENAS = [
    {
        id: 'training',
        name: 'ENTRENAMIENTO',
        fallLimit: 620,

        playerSpawns: {
            bolt: { x: 300, y: 370 },
            rivet: { x: 660, y: 370 }
        },

        platforms: [
            { x: 480, y: 453, width: 672, height: 24 },
            { x: 270, y: 303, width: 192, height: 24 },
            { x: 690, y: 303, width: 192, height: 24 }
        ],

        weaponSpawns: [
            { x: 280, y: 265 },
            { x: 680, y: 265 }
        ]

        
    },

    {
        id: 'walkway',
        name: 'PASARELA',
        fallLimit: 620,

        playerSpawns: {
            bolt: { x: 50, y: 340 },
            rivet: { x: 910, y: 340 }
        },

        
        platforms: [
            // Laterales: 3 piezas
            { x: 50, y: 403, width: 96, height: 24 },
            { x: 910, y: 403, width: 96, height: 24 },

            // Centrales: 6 piezas
            { x: 480, y: 203, width: 192, height: 24 },
            { x: 480, y: 303, width: 192, height: 24 },
            { x: 480, y: 403, width: 192, height: 24 },

            // Pequeñas: sprite individual
            //Width = 32 porque el tile es de 16x16
            // Pero es x2 porque la resolución de pantalla
            // Es para tiles de 32x32

            { x: 150, y: 407, width: 32, height: 24 },
            { x: 250, y: 407, width: 32, height: 24 },
            { x: 350, y: 407, width: 32, height: 24 },

            { x: 610, y: 407, width: 32, height: 24 },
            { x: 710, y: 407, width: 32, height: 24 },
            { x: 810, y: 407, width: 32, height: 24 }
        ],


        weaponSpawns: [
            { x: 450, y: 150},
            { x: 500, y: 150}
        ],

        spikes: [
            { x: 480, y: 530, width: 1008, height: 24 }
            
        ]
    }


];
