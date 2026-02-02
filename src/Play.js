class Play extends Phaser.Scene {
    constructor() {
        super('playScene')
    }

    init() {
		this.SHOT_SPEED = 1200.0;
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
		wall_2.setVelocityX(120.0);
		wall_2.setCollideWorldBounds(true);
		wall_2.body.setBounce(1.0);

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
			let new_velocity = new Phaser.Math.Vector2(-pointer.x, -pointer.y);
			new_velocity.add(new Phaser.Math.Vector2(this.ball.x, this.ball.y));
			new_velocity.setLength(this.SHOT_SPEED);

			this.ball.body.setVelocity(new_velocity.x, new_velocity.y);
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
[x] Add ball reset logic on successful shot
[x] Improve shot logic by making pointer’s relative x-position shoot the ball in correct x-direction
[x] Make one obstacle move left/right and bounce against screen edges
[ ] Create and display shot counter, score, and successful shot percentage
*/
