class Play extends Phaser.Scene {
    constructor() {
        super('playScene')
    }

    init() {
        // useful variables
		this.SHOT_VELOCITY_X = 200.0;
		this.SHOT_VELOCITY_Y_MIN = 700;
		this.SHOT_VELOCITY_Y_MAX = 1100;
    }

    preload() {
        this.load.path = './assets/img/'
        this.load.image('grass', 'grass.jpg')
        this.load.image('cup', 'cup.jpg')
        this.load.image('ball', 'ball.png')
        this.load.image('wall', 'wall.png')
        this.load.image('oneway', 'one_way_wall.png')
    }

    create() {
        // add background grass
        this.grass = this.add.image(0, 0, 'grass').setOrigin(0)

        // add cup
		this.cup = this.physics.add.sprite(width / 2.0, height / 10.0, 'cup');
		this.cup.body.setCircle(this.cup.width / 4.0);
		this.cup.body.setOffset(this.cup.width / 4.0);
		this.cup.body.setImmovable(true);
        
        // add walls
		let wall_1 = this.physics.add.sprite(0, height / 4, 'wall');
		wall_1.setX(Phaser.Math.Between(0.0 + wall_1.width / 2.0, width - wall_1.width / 2.0));
		wall_1.body.setImmovable(true);

		let wall_2 = this.physics.add.sprite(0, height / 2, 'wall');
		wall_2.setX(Phaser.Math.Between(0.0 + wall_2.width / 2.0, width - wall_2.width / 2.0));
		wall_2.body.setImmovable(true);

		this.walls = this.add.group([wall_1, wall_2]);

        // add one-way
		this.one_way = this.physics.add.sprite(width / 2.0, height / 4.0 * 3.0, 'oneway');
		this.one_way.setX(Phaser.Math.Between(0 + this.one_way.width / 2.0, width - this.one_way.width / 2.0));
		this.one_way.body.setImmovable(true);
		this.one_way.body.checkCollision.down = false;

        // add ball
		this.spawn_ball();

        // add pointer input
		this.input.on('pointerdown', (pointer) => {
			let shot_direction = Number(pointer.y <= this.ball.y) - Number(pointer.y > this.ball.y);

			this.ball.body.setVelocityX(Phaser.Math.Between(-this.SHOT_VELOCITY_X, this.SHOT_VELOCITY_X));
			this.ball.body.setVelocityY(shot_direction * Phaser.Math.Between(this.SHOT_VELOCITY_Y_MIN, this.SHOT_VELOCITY_Y_MAX));
		});
    }

    update() {

    }

	spawn_ball() {
		this.ball = this.physics.add.sprite(width / 2.0, height - height / 10.0, 'ball');
		this.ball.body.setCircle(this.ball.width / 2.0);
		this.ball.body.setCollideWorldBounds(true);
		this.ball.body.setBounce(0.5);
		this.ball.body.setDamping(true).setDrag(0.5);


        // cup/ball collision
		this.physics.add.collider(this.ball, this.cup, (ball, cup) => {
			ball.destroy();
			this.spawn_ball();
		});

        // ball/wall collision
		this.physics.add.collider(this.ball, this.walls);

        // ball/one-way collision
		this.physics.add.collider(this.ball, this.one_way);
	}
}
/*
CODE CHALLENGE
Try to implement at least 3/4 of the following features during the remainder of class (hint: each takes roughly 15 or fewer lines of code to implement):
[ ] Add ball reset logic on successful shot
[ ] Improve shot logic by making pointer’s relative x-position shoot the ball in correct x-direction
[ ] Make one obstacle move left/right and bounce against screen edges
[ ] Create and display shot counter, score, and successful shot percentage
*/
